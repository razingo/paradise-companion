// What the tests of the save need: the app in a browser, and hands that reach into its storage past the app.
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { openBrowser } from './browser.mjs';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const page = pathToFileURL(join(root, 'index.html')).href;
// What went wrong on the page. A copy without pictures misses them, and that is no fault.
const pictures = existsSync(join(root, 'images'));
export const faults = (browser) => browser.errors.filter((e) => pictures || !e.includes('ERR_FILE_NOT_FOUND'));
// The devices to tick are these and My Lab, which is the last one.
export const VERSIONS = ['pink-land', 'blue-water', 'purple-sky', 'jade-forest', 'orange-tropics', 'white-glacier', 'neon-planets'];
export const entry = (value, at) => ({ value, at });
export const saveOf = (entries, more = {}) => ({ app: 'paradise-companion', format: 1, saved: '2026-12-12T09:00:00.000Z', entries, ...more });

const STORE = `const store = (mode, work) => new Promise((yes, no) => {
  const r = indexedDB.open('paradise-companion', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('kept');
  r.onerror = () => no(r.error);
  r.onsuccess = () => {
    const t = r.result.transaction('kept', mode);
    const q = work(t.objectStore('kept'));
    t.oncomplete = () => { r.result.close(); yes(q.result); };
    t.onabort = () => no(t.error);
  };
});`;

export async function openSaves() {
  const browser = await openBrowser();
  const folder = mkdtempSync(join(tmpdir(), 'tama-save-'));
  const inStore = (mode, work) => browser.run(`(async () => { ${STORE} return (await store('${mode}', (s) => ${work})) ?? null; })()`);
  const plain = (text) => text.replace(/\s+/g, ' ').trim();
  const text = JSON.stringify;
  let number = 0;
  const s = {
    browser,
    folder,
    said: async (selector) => plain(await browser.run(`document.querySelector(${text(selector)})?.innerText ?? ''`)),
    // Presses a button and waits until what it set off is done.
    press: (selector) => browser.run(`(async () => {
      const b = document.querySelector(${text(selector)});
      if (!b) throw new Error('Nothing to press: ' + ${text(selector)});
      b.click();
      await new Promise((r) => setTimeout(r, 0));
      await queue;
    })()`),
    // Chooses a line of one of the two lists of the birthday, as a person does.
    choose: (id, value) => browser.run(`(async () => {
      const list = document.getElementById(${text(id)});
      list.value = ${text(value)};
      list.dispatchEvent(new Event('change', { bubbles: true }));
      await new Promise((r) => setTimeout(r, 0));
      await queue;
    })()`),
    go: (address) => browser.run(`location.hash = ${text(address)}; new Promise((r) => setTimeout(r, 60))`),
    ticked: () => browser.run('[...document.querySelectorAll(".check[aria-pressed=true]")].map((b) => b.dataset.own)'),
    order: () => browser.run('[...document.querySelectorAll(".version")].map((b) => b.dataset.version)'),
    birthLists: () => browser.run('["birth-day", "birth-month"].map((id) => document.getElementById(id).value)'),
    kept: (key) => inStore('readonly', `s.get(${text(key)})`),
    keys: () => inStore('readonly', 's.getAllKeys()'),
    put: (key, value) => inStore('readwrite', `s.put(${text(value)}, ${text(key)})`),
    empty: () => inStore('readwrite', 's.clear()'),
    values: async () => Object.fromEntries(Object.entries((await s.kept('save-1'))?.entries ?? {}).map(([k, e]) => [k, e.value])),
    async fresh() {
      await browser.size(1200);
      await browser.open(page);
      // The settings that the browser remembers would come into the next save. The question about the fields has been seen, as it would
      // stand on every welcome page. Its own tests bring it back.
      await browser.run('for (const name of ["look", "view", "fields", "asked", "asked-app"]) localStorage.removeItem(`paradise-${name}`); localStorage["paradise-asked-fields"] = "1"; queue');
      await s.empty();
      await browser.open(page);
      browser.errors.length = 0;
    },
    file(content) {
      number += 1;
      const name = join(folder, `file-${number}.json`);
      writeFileSync(name, typeof content === 'string' || Buffer.isBuffer(content) ? content : JSON.stringify(content));
      return name;
    },
    // Gives a file to Import Save and waits for the window.
    async bring(name) {
      const { result } = await browser.send('Runtime.evaluate', { expression: 'document.getElementById("file")' });
      await browser.send('DOM.setFileInputFiles', { files: [name], objectId: result.objectId });
      const came = await browser.run(`new Promise((r) => {
        let tries = 0;
        const look = setInterval(() => { tries += 1; const there = Boolean(document.querySelector('dialog[open]')); if (there || tries > 300) { clearInterval(look); r(there); } }, 10);
      })`);
      if (!came) throw new Error('No window came for the file');
    },
    // Opens the app once more in a second tab of the same browser.
    async otherTab(url) {
      const at = `http://127.0.0.1:${browser.port}/json`;
      const target = await (await fetch(`${at}/new?${encodeURIComponent(url)}`, { method: 'PUT' })).json();
      const socket = new WebSocket(target.webSocketDebuggerUrl);
      await new Promise((r) => { socket.onopen = r; });
      const waiting = new Map();
      let id = 0;
      socket.onmessage = ({ data }) => { const m = JSON.parse(data); waiting.get(m.id)?.(m.result?.result?.value); };
      const tab = {
        run: (expression) => new Promise((r) => {
          id += 1;
          waiting.set(id, r);
          socket.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } }));
        }),
        async until(check, what) {
          for (let i = 0; i < 200; i += 1) {
            if (await check()) return;
            await new Promise((r) => setTimeout(r, 25));
          }
          throw new Error(`Waited for ${what}`);
        },
        async close() { socket.close(); await fetch(`${at}/close/${target.id}`); },
      };
      await tab.until(() => tab.run('document.readyState === "complete" && !document.documentElement.classList.contains("waiting") && document.querySelectorAll(".check").length === 8'), 'the other tab');
      return tab;
    },
    async close() { await browser.close(); rmSync(folder, { recursive: true, force: true }); },
  };
  return s;
}
