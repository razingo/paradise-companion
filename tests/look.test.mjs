// How the look and the moves behave, in a hidden browser.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { openBrowser } from './browser.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const page = pathToFileURL(join(root, 'index.html')).href;

let browser;
before(async () => { browser = await openBrowser(); });
after(async () => { await browser?.close(); });

// How far two colours stand apart, from 1 to 21. Words need 4.5.
const CONTRAST = `
  const numbers = (c) => c.match(/[\\d.]+/g).map(Number);
  const channel = (v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const light = ([r, g, b]) => [r, g, b].map((v) => channel(v / 255)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const over = (top, below) => { const [r, g, b, a = 1] = top; return [r, g, b].map((v, i) => v * a + below[i] * (1 - a)); };
  const probe = document.body.appendChild(document.createElement('i'));
  const colour = (value) => { probe.style.color = value; return numbers(getComputedStyle(probe).color); };`;

// The names of the moves that run now, apart from the ones that never end, and the longest of them.
const pops = (selector = '#page') => browser.run(`(() => {
  const all = document.getAnimations().filter((a) => a.animationName?.startsWith('pop') && a.effect.target.closest(${JSON.stringify(selector)}));
  return { many: all.length, longest: Math.max(0, ...all.map((a) => a.effect.getComputedTiming().endTime)) };
})()`);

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
  await browser.open(`${page}#field/ice-field`);
  const ring = () => browser.run('(() => { document.querySelector(".to-chart").focus({ focusVisible: true }); return getComputedStyle(document.querySelector(".to-chart")).outlineColor; })()');
  const light = await ring();
  await browser.dark(true);
  await browser.open(`${page}#field/ice-field`);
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

test('the lightbulb changes the look, and the app remembers it', async () => {
  const look = () => browser.run(`({ words: document.getElementById('look').innerText.trim(), dark: document.documentElement.classList.contains('dark'), paper: getComputedStyle(document.body).getPropertyValue('--card').trim() !== '#fff' })`);
  const press = () => browser.run('document.getElementById("look").click()');
  await browser.dark(false);
  const forgets = await browser.onEveryPage('if (!sessionStorage.clean) { localStorage.removeItem("paradise-look"); sessionStorage.clean = 1; }');
  await browser.open(page);
  await forgets();
  assert.deepEqual(await look(), { words: 'Follow device', dark: false, paper: false });
  // It follows the device at once, also while the page is open.
  await browser.dark(true);
  // The browser tells the page with its next frame.
  await browser.run('new Promise((r, no) => { const wait = (n) => (document.documentElement.classList.contains("dark") ? r() : n ? requestAnimationFrame(() => wait(n - 1)) : no(new Error("The look stayed light"))); wait(120); })');
  assert.deepEqual(await look(), { words: 'Follow device', dark: true, paper: true });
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
  assert.deepEqual(await look(), { words: 'Follow device', dark: false, paper: false });
  await browser.reload();
  assert.deepEqual(await look(), { words: 'Follow device', dark: false, paper: false });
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

test('the lightbulb stays in the top right corner, has a picture for each look and says its words where there is room', async () => {
  await browser.stillness(true);
  for (const width of [1200, 390]) {
    await browser.size(width, 700);
    for (const address of ['', '#pink-land', '#field/land-field', '#pink-land/mametchi', '#pink-land/chart/all', '#pink-land/nobody']) {
      await browser.open(page + address);
      const where = `${width} ${address}`;
      const at = () => browser.run(`(() => { const r = document.querySelector('#look').getBoundingClientRect(); const hit = document.elementFromPoint(r.right - 8, r.top + r.height / 2); return { top: r.top, right: document.documentElement.clientWidth - r.right, wide: r.width, mine: !!hit?.closest('#look') }; })()`);
      const start = await at();
      assert.ok(start.top >= 0 && start.top < 24 && start.right < 40 && start.wide < 50 && start.mine, `${where} ${JSON.stringify(start)}`);
      await browser.run('scrollTo(0, 900)');
      assert.deepEqual(await at(), { ...start, top: (await at()).top }, where);
      assert.ok((await at()).top < 24 && (await at()).mine, where);
      // The keyboard opens it, to the left and over whatever stands there.
      await browser.run('document.querySelector("#look").focus({ focusVisible: true })');
      const open = await at();
      assert.ok((width < 700 ? open.wide === start.wide : open.wide > 100) && Math.abs(open.right - start.right) < 1 && open.mine, `${where} ${JSON.stringify(open)}`);
      await browser.run('document.activeElement.blur()');
      // After a click it says what it is for a moment. On a phone the words would cover the headline, so only a screen reader has them.
      await browser.run('document.querySelector("#look").click()');
      assert.ok(width < 700 ? (await at()).wide === start.wide : (await at()).wide > 80, where);
      assert.ok(['Follow device', 'Light look', 'Dark look'].includes(await browser.run('document.querySelector("#look").innerText.trim()')), where);
    }
  }
  const pictures = await browser.run(`[1, 2, 3].map(() => { document.querySelector('#look').click(); return document.querySelector('#look svg').innerHTML; })`);
  assert.equal(new Set(pictures).size, 3);
  await browser.run('localStorage.clear(); new Promise((r) => setTimeout(r, 2300))');
  assert.ok(await browser.run('document.querySelector("#look").offsetWidth') < 50, 'the words stay open');
  await browser.stillness(false);
  await browser.size(1200);
});

test('a page you go to pops up, the first one does not, and nothing has to wait for it', async () => {
  await browser.size(1200, 800);
  await browser.open(page);
  assert.equal((await pops()).many, 0);
  // Every step of a walk through the app, each started while the one before still moves.
  for (const [to, address, what] of [['Pink Land', '#pink-land', '.card'], ['Growth chart', '#pink-land/chart/all', '.plant'], ['Sky', '#pink-land/chart/sky-field', '.plant'], ['Peacotchi', '#pink-land/peacotchi', '.step'],
    ['Home', '', '.version'], ['Land Field', '#field/land-field', '.card'], ['Gumax', '#field/land-field/gumax', '.step'], ['Back to Land Field', '#field/land-field', '.card']]) {
    await browser.click(to);
    assert.equal(await browser.run('location.hash'), address);
    const r = await pops(what);
    assert.ok(r.many > 0 && r.longest <= 400, `${to}: ${JSON.stringify(r)}`);
  }
  await browser.reload();
  assert.equal((await pops()).many, 0);
});

test('the filter and the two ways in pop up what they show, and the look changes softly', async () => {
  await browser.size(1200, 800);
  await browser.open(`${page}#field/land-field`);
  await browser.run('document.querySelector("[data-role=Prey]").click()');
  await browser.run('document.querySelector("[data-role=Neutral]").click()');
  const r = await pops('.card');
  assert.ok(r.many === 13 && r.longest <= 400, JSON.stringify(r));
  await browser.size(390, 800);
  await browser.open(page);
  await browser.run('document.querySelector(".switch [data-way=device]").click(); document.querySelector(".switch [data-way=place]").click()');
  assert.equal((await pops('.land')).many, 9);
  const soft = await browser.run(`(async () => {
    document.querySelector('#look').click();
    document.querySelector('#look').click();
    const during = getComputedStyle(document.querySelector('h2')).transitionDuration.split(', ')[0];
    await new Promise((r) => setTimeout(r, 450));
    return [during, getComputedStyle(document.querySelector('h2')).transitionDuration];
  })()`);
  assert.deepEqual(soft, ['0.3s', '0s']);
  await browser.run('localStorage.clear()');
  await browser.size(1200);
});

test('the filter moves the cards and not the picture of the field, also on the first page of a visit', async () => {
  await browser.open(`${page}#field/land-field`);
  await browser.run('document.querySelector("[data-role=Prey]").click()');
  assert.deepEqual([(await pops('.field')).many, (await pops('.card')).many > 0], [0, true]);
  await browser.run('document.querySelector("[data-role=Neutral]").click()');
  assert.deepEqual([(await pops('.field')).many, (await pops('.card')).many], [0, 13]);
});

test('with less motion nothing pops up and nothing changes slowly', async () => {
  await browser.stillness(true);
  await browser.open(page);
  for (const to of ['Pink Land', 'Growth chart', 'Home', 'Land Field']) {
    await browser.click(to);
    assert.equal(await browser.run('document.getAnimations().length'), 0, to);
  }
  await browser.run('document.querySelector("[data-role=Prey]").click(); document.querySelector("#look").click()');
  assert.equal(await browser.run('document.getAnimations().length'), 0);
  await browser.run('localStorage.clear()');
  await browser.stillness(false);
});

test('a page that pops up stands where it would without it', async () => {
  for (const [width, height] of [[1200, 800], [390, 844]]) {
    await browser.size(width, height);
    const places = [];
    for (const still of [true, false]) {
      await browser.stillness(still);
      await browser.open(`${page}#pink-land/chart/all`);
      await browser.run('scrollTo(0, 500)');
      await browser.click('Peacotchi');
      await browser.size(height > width ? 844 : 1000, height > width ? 390 : 800);
      await browser.click('Back to the chart');
      await browser.run('new Promise((r) => setTimeout(r, 500))');
      places.push(await browser.run('[scrollY, Math.round(document.querySelector(\'a.adult[href$="/peacotchi"]\').getBoundingClientRect().top), [...document.querySelectorAll(".chart")].map((c) => c.offsetHeight).join()]'));
      await browser.size(width, height);
    }
    assert.deepEqual(places[0], places[1], `${width}`);
  }
  await browser.stillness(false);
  await browser.size(1200);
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
    // A phone shows the devices only when they were used last.
    await browser.run(`document.querySelector('[data-way="device"]').click(); (() => { const s = new CSSStyleSheet(); s.replaceSync(${JSON.stringify(font ? `* { font-family: ${font} !important; }` : '')}); document.adoptedStyleSheets = [s]; })()`);
    const r = await browser.run(`(async () => {
      const stars = [...document.querySelectorAll('.version .star')];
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
  ]);
  assert.deepEqual(browser.requests.filter((u) => !/^(file|data|about):/.test(u)), []);
});
