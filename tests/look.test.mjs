// How the bar, the look and the moves behave at every size, in a hidden browser.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { openBrowser } from './browser.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const page = pathToFileURL(join(root, 'index.html')).href;
const has = (text, ...parts) => parts.forEach((p) => assert.ok(text.includes(p), `"${p}" is not on the page:\n${text.slice(0, 1500)}`));

// The pictures belong to Bandai and are not part of the source. A copy without them skips what needs them.
const pictures = existsSync(join(root, 'images')) ? false : 'this copy has no pictures';

let browser;
before(async () => { browser = await openBrowser(); });
after(async () => { await browser?.close(); });

const SIZES = [[320, 568], [390, 844], [844, 390], [820, 1180]];
const PLACES = ['', '#pink-land', '#neon-planets', '#pink-land/mametchi', '#neon-planets/mimimimitchi', '#orange-tropics/namakemotchi', '#pink-land/chart/land-field', '#neon-planets/chart/all'];

// How far two colours stand apart, from 1 to 21. Words need 4.5.
const CONTRAST = `
  const numbers = (c) => c.match(/[\\d.]+/g).map(Number);
  const channel = (v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const light = ([r, g, b]) => [r, g, b].map((v) => channel(v / 255)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const over = (top, below) => { const [r, g, b, a = 1] = top; return [r, g, b].map((v, i) => v * a + below[i] * (1 - a)); };
  const probe = document.body.appendChild(document.createElement('i'));
  const colour = (value) => { probe.style.color = value; return numbers(getComputedStyle(probe).color); };`;

test('nothing is cut off on a phone, and the steps stand below each other there', async () => {
  const tops = () => browser.run('[...document.querySelectorAll(".step")].map((s) => Math.round(s.getBoundingClientRect().top))');
  await browser.size(1200);
  await browser.open(`${page}#pink-land/mametchi`);
  assert.equal(new Set(await tops()).size, 1);
  await browser.size(360);
  assert.equal(new Set(await tops()).size, 4);
  for (const address of ['', '#pink-land', '#neon-planets/mimimimitchi']) {
    await browser.open(page + address);
    assert.ok(await browser.run('document.documentElement.scrollWidth <= innerWidth'), address);
  }
  for (const width of [320, 360, 619, 620, 900, 1000, 1099, 1100, 1200]) {
    await browser.size(width);
    const out = await browser.run(`(() => {
      const out = new Set();
      for (const v of TAMA.versions) {
        for (const a of v.fields.flatMap((f) => f.groups.flatMap((g) => g.adults)).concat(v.special.adult)) {
          show(v.id + '/' + a.id);
          for (const step of document.querySelectorAll('.step')) if (step.scrollWidth > step.clientWidth) out.add(step.querySelector('h3').innerText);
        }
      }
      return [...out];
    })()`);
    assert.deepEqual(out, [], `names run out of their card at ${width}`);
  }
  await browser.size(1200);
});

test('at every size the page fits, also with a wide font, and every button is at least 44 high', async () => {
  for (const [width, height] of SIZES) {
    await browser.size(width, height);
    for (const address of PLACES) {
      await browser.open(page + address);
      const where = `${width}x${height} ${address}`;
      assert.ok(await browser.run('document.documentElement.scrollWidth <= innerWidth'), `${where} is too wide`);
      const small = await browser.run(`[...document.querySelectorAll('button, .button, .version, a.card')].filter((e) => e.getBoundingClientRect().height < 44).map((e) => e.innerText)`);
      assert.deepEqual(small, [], where);
      // Each device brings its own font. This one is about as wide as they get.
      for (const font of ['', 'Verdana, "DejaVu Sans"']) {
        await browser.run(`document.body.style.fontFamily = ${JSON.stringify(font)}`);
        assert.ok(await browser.run('document.documentElement.scrollWidth <= innerWidth'), `${where} is too wide in ${font || 'its own font'}`);
        const cut = await browser.run(`[...document.querySelectorAll('.button, .needs span, .needs b, h1, h2')].filter((e) => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline').map((e) => e.innerText)`);
        assert.deepEqual(cut, [], `words run out of their box at ${where} ${font}`);
      }
    }
  }
  await browser.size(1200);
});

test('the bar stays on top, and its buttons jump to the fields and to the steps of a life', async () => {
  for (const [width, height] of SIZES) {
    await browser.size(width, height);
    // The smooth way once, the other sizes with less motion, where a jump is over at once.
    await browser.stillness(width !== 390);
    for (const [address, names] of [['#pink-land', ['Land Field', 'Sky Field', 'Water Field']], ['#pink-land/mametchi', ['Baby', 'Kid', 'Young', 'Adult']]]) {
      await browser.open(page + address);
      for (const [i, name] of names.entries()) {
        const where = `${width}x${height} ${name}`;
        const r = await browser.run(`(async () => {
          document.querySelectorAll('[data-jump]')[${i}].click();
          let last = -1;
          while (last !== scrollY) { last = scrollY; await new Promise((r) => setTimeout(r, ${width === 390 ? 120 : 20})); }
          const bar = document.querySelector('.top').getBoundingClientRect();
          const part = document.activeElement.getBoundingClientRect();
          return { name: document.activeElement.innerText, barTop: bar.top, gap: part.top - bar.bottom, seen: part.bottom <= innerHeight, high: bar.height / innerHeight };
        })()`);
        assert.ok(r.name.startsWith(name), `${where}: ${r.name}`);
        assert.equal(r.barTop, 0, where);
        assert.ok(r.gap >= 0 && r.seen, `${where} is hidden: ${JSON.stringify(r)}`);
        assert.ok(r.high < 0.25, `the bar takes too much at ${where}`);
      }
    }
  }
  await browser.stillness(false);
  await browser.size(1200);
});

test('the Tab key goes through the bar in the order the eye does, with a ring that can be seen', async () => {
  for (const [width, height] of [...SIZES, [1200, 900]]) {
    await browser.size(width, height);
    for (const address of ['#neon-planets', '#pink-land/mametchi', '#neon-planets/chart/tamagotchi-planet']) {
      await browser.open(page + address);
      const count = await browser.run(`(() => {
        const probe = document.querySelector('.top').appendChild(document.createElement('p'));
        probe.style.color = 'var(--on)';
        window.on = getComputedStyle(probe).color;
        probe.remove();
        return document.querySelectorAll('.top .button').length;
      })()`);
      const way = [];
      for (let i = 0; i < count; i += 1) {
        await browser.tab();
        way.push(await browser.run(`(() => { const e = document.activeElement; const r = e.getBoundingClientRect(); return { words: e.innerText, row: Math.round(r.top + r.height / 2), left: r.left, inBar: !!e.closest('.top'), ring: getComputedStyle(e).outlineColor === window.on && getComputedStyle(e).outlineStyle === 'solid' }; })()`));
      }
      const where = `${width} ${address} ${JSON.stringify(way)}`;
      assert.ok(way.every((e) => e.inBar && e.ring), where);
      assert.deepEqual(way, [...way].sort((a, b) => (Math.abs(a.row - b.row) > 10 ? a.row - b.row : a.left - b.left)), where);
    }
  }
  await browser.size(1200);
});

test('turning the device puts the bar in order again and keeps the keyboard where it is', async () => {
  const bar = () => browser.run(`({ order: [...document.querySelector('.top').children].map((e) => e.className || e.tagName), focus: document.activeElement.innerText })`);
  const turn = async (width, height) => {
    await browser.size(width, height);
    await browser.run('new Promise((r) => requestAnimationFrame(() => setTimeout(r, 50)))');
  };
  await turn(844, 390);
  await browser.open(`${page}#pink-land`);
  for (const words of ['Change', 'Sky']) {
    await browser.run(`[...document.querySelectorAll('.top .button')].find((b) => b.innerText === '${words}').focus()`);
    await turn(390, 844);
    assert.deepEqual(await bar(), { order: ['H1', 'button back', 'jumps'], focus: words });
    await turn(844, 390);
    assert.deepEqual(await bar(), { order: ['H1', 'jumps', 'button back'], focus: words });
  }
  await turn(844, 390);
  await browser.open(`${page}#pink-land/chart/land-field`);
  await browser.run("[...document.querySelectorAll('.top .button')].find((b) => b.innerText === 'Sky').focus()");
  await turn(390, 844);
  assert.deepEqual(await bar(), { order: ['H1', 'button back', 'jumps'], focus: 'Sky' });
  await browser.size(1200);
});

test('from 700 wide the bar is one row, also with the longest titles', async () => {
  for (const width of [700, 768, 844, 1200]) {
    await browser.size(width, 390);
    for (const address of ['#orange-tropics/tropical-potsunentchi', '#white-glacier/namakemotchi', '#neon-planets/mimimimitchi', '#neon-planets', '#neon-planets/chart/all', '#orange-tropics/chart/ice-field']) {
      await browser.open(page + address);
      const rows = await browser.run(`[...document.querySelectorAll('.top > *')].map((e) => { const r = e.getBoundingClientRect(); return Math.round(r.top + r.height / 2); })`);
      assert.ok(Math.max(...rows) - Math.min(...rows) <= 2, `${width} ${address} ${rows}`);
      assert.ok(await browser.run('document.querySelector(".top").offsetHeight < 390 / 4'), `${width} ${address}`);
      assert.ok(await browser.run('document.documentElement.scrollWidth <= innerWidth'), `${width} ${address}`);
    }
  }
  await browser.size(1200);
});

test('the stages of a life that stand next to each other are equally high, and the foods stand below them all', async () => {
  for (const [width, perRow] of [[1200, 4], [820, 2], [390, 1]]) {
    await browser.size(width);
    for (const address of ['#pink-land/mametchi', '#neon-planets/mametchi', '#purple-sky/yayacorntchi']) {
      await browser.open(page + address);
      const r = await browser.run(`(() => {
        const boxes = [...document.querySelectorAll('.step')].map((s) => s.getBoundingClientRect());
        const rows = [];
        for (const b of boxes) { const row = rows.find((x) => Math.abs(x[0].top - b.top) < 2); if (row) row.push(b); else rows.push([b]); }
        const foods = document.querySelector('.steps + .foods').getBoundingClientRect();
        return { perRow: rows[0].length, high: rows.every((row) => row.every((b) => Math.abs(b.height - row[0].height) < 1)), below: boxes.every((b) => b.bottom <= foods.top), wide: document.documentElement.scrollWidth <= innerWidth, inside: document.querySelector('.step .meals, .step .foods') === null };
      })()`);
      assert.deepEqual(r, { perRow, high: true, below: true, wide: true, inside: true }, `${width} ${address}`);
    }
  }
  await browser.size(1200);
});

test('the ring of the keyboard on a field picture is dark in the dark look too', async () => {
  await browser.open(`${page}#white-glacier`);
  const ring = () => browser.run('(() => { document.querySelector(".to-chart").focus({ focusVisible: true }); return getComputedStyle(document.querySelector(".to-chart")).outlineColor; })()');
  const light = await ring();
  await browser.dark(true);
  await browser.open(`${page}#white-glacier`);
  assert.equal(await browser.run('document.documentElement.classList.contains("dark")'), true);
  assert.equal(await ring(), light);
  await browser.dark(false);
});

test('a look that another page has saved does not count', async () => {
  const other = await browser.onEveryPage('localStorage.setItem("look", "compact"); localStorage.setItem("paradise-look", "compact");');
  await browser.open(page);
  await browser.run('document.getElementById("look").click()');
  assert.equal(await browser.run('document.getElementById("look").innerText.trim()'), 'Light look');
  await other();
  await browser.run('localStorage.clear()');
});

test('the button at the bottom changes the look, and the app remembers it', async () => {
  const look = () => browser.run(`({ words: document.getElementById('look').innerText.trim(), dark: document.documentElement.classList.contains('dark'), paper: getComputedStyle(document.body).getPropertyValue('--card').trim() !== '#fff' })`);
  const press = () => browser.run('document.getElementById("look").click()');
  await browser.dark(false);
  const forgets = await browser.onEveryPage('if (!sessionStorage.clean) { localStorage.removeItem("paradise-look"); sessionStorage.clean = 1; }');
  await browser.open(page);
  await forgets();
  assert.deepEqual(await look(), { words: 'Look as the device', dark: false, paper: false });
  // It follows the device at once, also while the page is open.
  await browser.dark(true);
  // The browser tells the page with its next frame.
  await browser.run('new Promise((r, no) => { const wait = (n) => (document.documentElement.classList.contains("dark") ? r() : n ? requestAnimationFrame(() => wait(n - 1)) : no(new Error("The look stayed light"))); wait(120); })');
  assert.deepEqual(await look(), { words: 'Look as the device', dark: true, paper: true });
  await press();
  assert.deepEqual(await look(), { words: 'Light look', dark: false, paper: false });
  await browser.reload();
  assert.deepEqual(await look(), { words: 'Light look', dark: false, paper: false });
  await browser.dark(false);
  await press();
  assert.deepEqual(await look(), { words: 'Dark look', dark: true, paper: true });
  await browser.open(`${page}#pink-land/chart/all`);
  assert.deepEqual(await look(), { words: 'Dark look', dark: true, paper: true });
  await press();
  assert.deepEqual(await look(), { words: 'Look as the device', dark: false, paper: false });
  await browser.reload();
  assert.deepEqual(await look(), { words: 'Look as the device', dark: false, paper: false });
  // Without storage it works as long as the page is open.
  const allow = await browser.onEveryPage('Object.defineProperty(window, "localStorage", { get() { throw new Error("blocked"); } })');
  await browser.open(page);
  await press();
  await press();
  assert.deepEqual(await look(), { words: 'Dark look', dark: true, paper: true });
  await allow();
});

test('the page moves, and holds still where the device asks for less motion', async () => {
  const moving = () => browser.run('document.getAnimations().filter((a) => a.playState === "running").length');
  for (const address of ['', '#pink-land', '#pink-land/mametchi', '#pink-land/chart/land-field']) {
    await browser.open(page + address);
    assert.ok(await moving() > 0, `nothing moves at ${address}`);
    await browser.stillness(true);
    await browser.open(page + address);
    assert.equal(await moving(), 0, address);
    await browser.stillness(false);
  }
});

test('every character bobs and every star twinkles in its own time', async () => {
  const times = (what) => browser.run(`[...document.querySelectorAll('${what}')].map((e) => { const s = getComputedStyle(e); return s.animationDuration + ' ' + s.animationDelay; })`);
  for (const [address, what, least] of [['', '.star', 21], ['#pink-land', '.face', 12], ['#pink-land/mametchi', '.face', 4], ['#pink-land/chart/all', '.face', 12]]) {
    await browser.open(page + address);
    const first = await times(what);
    assert.ok(first.length >= least, `${first.length} at ${address}`);
    assert.equal(new Set(first).size, first.length, `some move in step at ${address}`);
    // No one waits before the first move.
    assert.ok(first.every((t) => Number.parseFloat(t.split(' ')[1]) <= 0), address);
    await browser.reload();
    assert.notDeepEqual(await times(what), first, `the same again at ${address}`);
  }
  // The drawing for a picture that is not there goes on with the move of the picture.
  await browser.open(`${page}#pink-land`);
  const before = await times('.face');
  await browser.run(`(async () => {
    for (const i of document.querySelectorAll('img.face')) { i.loading = 'eager'; i.src = 'images/not-there.png'; }
    for (let n = 0; n < 200 && document.querySelector('img.face'); n += 1) await new Promise((r) => setTimeout(r, 20));
  })()`);
  assert.equal(await browser.run('document.querySelectorAll("svg.face").length'), before.length);
  assert.deepEqual(await times('.face'), before);
});

test('a star comes back at another place after each twinkle, stays on its button and keeps off the name', async () => {
  for (const [width, font] of [[390, ''], [1200, ''], [1200, 'Verdana, "DejaVu Sans"']]) {
    await browser.size(width);
    await browser.open(page);
    await browser.run(`document.body.style.fontFamily = ${JSON.stringify(font)}`);
    const r = await browser.run(`(async () => {
      const stars = [...document.querySelectorAll('.star')];
      const place = (s) => s.style.left + ' ' + s.style.top;
      const inside = () => stars.every((s) => { const b = s.closest('.version'); const c = getComputedStyle(s);
        return parseFloat(c.left) >= b.clientWidth / 2 && parseFloat(c.left) + parseFloat(c.width) <= b.clientWidth && parseFloat(c.top) >= 0 && parseFloat(c.top) + parseFloat(c.height) <= b.clientHeight; });
      const frame = () => new Promise((r) => requestAnimationFrame(r));
      // The browser reports a twinkle as over only when the star has started and was drawn before.
      await Promise.all(stars.map((s) => s.getAnimations()[0].ready));
      await frame();
      await frame();
      const onName = () => stars.some((s) => { const b = s.closest('.version'); const n = b.querySelector('b'); const c = getComputedStyle(s);
        return parseFloat(c.left) < n.offsetLeft + n.offsetWidth && parseFloat(c.top) < n.offsetTop + n.offsetHeight - 4 && parseFloat(c.top) + parseFloat(c.height) > n.offsetTop + 4; });
      let off = !onName();
      let allIn = inside();
      let moved = 0;
      let seen = 0;
      for (let n = 0; n < 5; n += 1) {
        const before = stars.map(place);
        // Straight to the end of the twinkle.
        for (const s of stars) {
          const [a] = s.getAnimations();
          const { delay, duration } = a.effect.getTiming();
          a.currentTime = delay + duration * (Math.floor((a.currentTime - delay) / duration) + 1) - 1;
        }
        seen = Math.max(seen, ...stars.map((s) => Number(getComputedStyle(s).opacity)));
        for (let i = 0; i < 60 && stars.some((s, k) => place(s) === before[k]); i += 1) await frame();
        moved += stars.filter((s, i) => place(s) !== before[i]).length;
        allIn = allIn && inside();
        off = off && !onName();
      }
      return { many: stars.length, moved, allIn, off, seen: seen < 0.05 };
    })()`);
    assert.deepEqual(r, { many: 21, moved: 105, allIn: true, off: true, seen: true });
  }
});

test('words stand out enough from their background in every version, in the light and in the dark look', async () => {
  for (const dark of [false, true]) {
    await browser.dark(dark);
    await browser.open(page);
    const weak = await browser.run(`(() => {
      ${CONTRAST}
      const out = [];
      for (const v of [...TAMA.versions, { id: '', name: 'start' }]) {
        document.body.dataset.version = v.id;
        for (const [words, on] of [['--on', '--shell'], ['--on', '--light'], ['--strong', '--tint'], ['--strong', '--card'], ['--quiet', '--tint'], ['--quiet', '--card'], ['--ink', '--tint'], ['--ink', '--card'], ['--on-strong', '--strong']]) {
          const r = ratio(colour('var(' + words + ')'), colour('var(' + on + ')'));
          if (!(r >= 4.5)) out.push([v.name, words, on, r.toFixed(2)].join(' '));
        }
      }
      return out;
    })()`);
    assert.deepEqual(weak, [], dark ? 'dark' : 'light');
    if (dark) assert.ok(await browser.run(`(() => { ${CONTRAST} return light(colour('var(--card)')) < 0.1 && light(colour('var(--ink)')) > 0.7; })()`), 'the dark look is not dark');
  }
  await browser.dark(false);
});

test('every button has a colour of the toy, and its words can be read, also in the dark look', async () => {
  for (const dark of [false, true]) {
    await browser.dark(dark);
    for (const address of ['chart/all', '', 'special']) {
      await browser.open(page);
      const weak = await browser.run(`(() => {
        ${CONTRAST}
        const out = [];
        for (const v of TAMA.versions) {
          show(${JSON.stringify(address)} === 'special' ? v.id + '/' + v.special.adult.id : v.id + (${JSON.stringify(address)} && '/' + ${JSON.stringify(address)}));
          const buttons = [...document.querySelectorAll('.button, .pick')];
          if (buttons.length < 5) out.push(v.name + ' has few buttons');
          for (const b of buttons) {
            const s = getComputedStyle(b);
            const now = b.matches('[aria-current], [aria-pressed="true"]');
            const ground = numbers(s.backgroundColor);
            // The shine is lightest at the upper edge.
            const shine = s.backgroundImage === 'none' ? [0, 0, 0, 0] : numbers(s.backgroundImage.match(/rgba?\\([^)]*\\)/)[0]);
            const r = Math.min(ratio(numbers(s.color), ground), ratio(numbers(s.color), over(shine, ground)));
            if (!(r >= 4.5)) out.push([v.name, b.innerText.trim(), r.toFixed(2)].join(' '));
            if (light(ground) > 0.85) out.push(v.name + ' ' + b.innerText.trim() + ' is white');
            if (now === (String(ground) === String(colour('var(--cap)')))) out.push(v.name + ' ' + b.innerText.trim() + ' looks like ' + (now ? 'the others' : 'the one in use'));
          }
        }
        return [...new Set(out)];
      })()`);
      assert.deepEqual(weak, [], `${dark ? 'dark' : 'light'} ${address}`);
    }
  }
  await browser.dark(false);
});

test('the bottom leads to the source and to the coffee page, and loads nothing from them', async () => {
  await browser.open(page);
  const links = await browser.run('[...document.querySelectorAll("#bottom .button")].map((a) => [a.href, a.innerText.trim(), a.getAttribute("aria-label"), a.title])');
  assert.deepEqual(links, [
    ['https://github.com/razingo/paradise-companion', 'Source on GitHub', null, ''],
    ['https://buymeacoffee.com/razingo', '', 'Buy me a coffee', 'Buy me a coffee'],
    // The button for the look leads nowhere.
    [null, 'Look as the device', null, ''],
  ]);
  assert.deepEqual(browser.requests.filter((u) => !/^(file|data|about):/.test(u)), []);
});
