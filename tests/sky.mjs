// What the tests of the sky need: the app in a browser at any moment of the day, and ways to take its pictures away.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { openBrowser } from './browser.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
export const page = pathToFileURL(join(root, 'index.html')).href;
export const read = (name) => readFileSync(join(root, name), 'utf8');
export const pictures = existsSync(join(root, 'images')) ? false : 'this copy has no pictures';
export const SKY = vm.runInThisContext(`${read('sky.js')}\nSKY`);
// The picture of My Lab shows a room, which has no sky.
export const SCENES = '[...document.querySelectorAll("#page img.scene")].filter((i) => i.dataset.place !== LAB.name)';
// Fields and characters that became drawings, as without internet.
export const DRAW = `const drawField = (tile) => { const i = tile.querySelector('.ground.in img.scene, img.scene'); i.outerHTML = drawnScene(i.dataset.place); };
  const drawKid = (box) => { const i = box.querySelector('img.face'); i.outerHTML = standIn(i.dataset.name, Boolean(i.closest('.asleep'))); };`;
// From here on a picture that somebody waits for takes so long.
export const slowly = (ms) => `{ const Before = Image; window.Image = function () { const i = new Before(); let then; Object.defineProperty(i, 'onload', { set(f) { then = f; } }); i.addEventListener('load', () => setTimeout(() => then?.(), ${ms})); return i; }; }`;
export const STILL = { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] };
export async function alone(moment, still, work) {
  const own = await openBrowser();
  try {
    if (still) await own.send('Emulation.setEmulatedMedia', STILL);
    await own.clock(`2026-12-20T${moment}`);
    await own.size(1200, 800);
    await own.open(page);
    await work(own);
  } finally { await own.close(); }
}

export async function openSky() {
  const browser = await openBrowser();
  // Opens a page at a moment, and ends the moment again after the work.
  async function when(moment, address, work) {
    const end = await browser.clock(moment);
    try {
      await browser.open(page + address);
      await work();
    } finally { await end(); }
  }
  const state = () => browser.run(`({
    skies: [...new Set(${SCENES}.map((i) => i.getAttribute('src').match(/-(morning|day|evening|night)(-clouds)?\\.webp$/)?.[1]))],
    asleep: document.querySelectorAll('#page .resident.asleep').length, all: document.querySelectorAll('#page .resident').length,
    signs: document.querySelectorAll('#page .resident .zzz').length,
  })`);
  return { browser, when, state };
}
