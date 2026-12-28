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

// The look stands in the save, and the browser remembers a copy of it.
const forgetLook = () => browser.run('queue.then(() => new Promise((r) => { localStorage.clear(); const gone = indexedDB.deleteDatabase("paradise-companion"); gone.onsuccess = r; gone.onerror = r; })).then(() => 0)');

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

test('the underline of a link has no gaps and lies just below the letters', async () => {
  for (const address of ['#credits', '#settings', '#privacy', '#plan']) {
    await browser.open(page + address);
    const r = await browser.run("[...new Set([...document.querySelectorAll('a, button')].map((e) => getComputedStyle(e)).map((c) => `${c.textDecorationSkipInk} ${c.textUnderlineOffset}`))]");
    assert.deepEqual(r, ['none 3px'], address);
  }
});

test('a look that another page has saved does not count', async () => {
  const other = await browser.onEveryPage('localStorage.setItem("look", "compact"); localStorage.setItem("paradise-look", "compact");');
  await browser.open(page);
  await browser.run('document.getElementById("look").click()');
  assert.equal(await browser.run('document.getElementById("look").innerText.trim()'), 'Light look');
  await other();
  await forgetLook();
});

test('the lightbulb changes the look, and the app remembers it', async () => {
  const look = () => browser.run(`({ words: document.getElementById('look').innerText.trim(), dark: document.documentElement.classList.contains('dark'), paper: parseInt(getComputedStyle(document.body).getPropertyValue('--card').trim().slice(1, 3), 16) < 128 })`);
  const press = () => browser.run('document.getElementById("look").click()');
  await browser.dark(false);
  const forgets = await browser.onEveryPage('if (!sessionStorage.clean) { localStorage.removeItem("paradise-look"); indexedDB.deleteDatabase("paradise-companion"); sessionStorage.clean = 1; }');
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

test('the lightbulb stays in the top right corner of the window, has a picture for each look and never covers a button or a headline', async () => {
  await browser.stillness(true);
  for (const address of ['', '#pink-land', '#field/land-field', '#pink-land/mametchi', '#pink-land/chart/all', '#neon-planets/chart/all', '#pink-land/nobody']) {
    // The page that says somebody is not there is nearly empty. Its bar stays as long as the footer does not push it away.
    const height = address.endsWith('nobody') ? 800 : 700;
    await browser.size(2400, height);
    await browser.open(page + address);
    // The window gets narrower on the open page.
    for (const width of [2200, 1920, 1536, 1440, 1300, 1200, 900, 899, 820, 744, 700, 390]) {
      await browser.size(width, height);
      await browser.run('new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)))');
      const where = `${width} ${address}`;
      const at = () => browser.run(`(() => {
        // Of a headline only its letters count, not the empty end of its line.
        const box = (e) => { if (!e.matches('h1, p')) return e.getBoundingClientRect(); const words = document.createRange(); words.selectNodeContents(e); return words.getBoundingClientRect(); };
        const look = document.querySelector('#look');
        const [r, w] = [box(look), box(look.querySelector('.words'))];
        const hit = document.elementFromPoint(r.right - 8, r.top + r.height / 2);
        const meet = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
        const seen = w.width > 60 && Number(getComputedStyle(look.querySelector('.words')).opacity) === 1 && w.left >= 0 && w.right <= document.documentElement.clientWidth;
        const others = [...document.querySelectorAll('.top .button, .top h1, .views .button, .hello h1, .hello p, .switch .button')].filter((e) => e !== look && e.offsetWidth);
        return { top: r.top, right: document.documentElement.clientWidth - r.right, wide: r.width, mine: !!hit?.closest('#look'), words: seen, covers: others.filter((e) => meet(box(e), r) || (seen && meet(box(e), w))).map((e) => e.innerText) };
      })()`);
      await browser.run('document.querySelector("#look").classList.remove("told"); document.activeElement.blur(); scrollTo(0, 0)');
      const start = await at();
      const beside = await browser.run('(document.documentElement.clientWidth - document.querySelector(".top, .hello").offsetWidth) / 2');
      assert.ok(start.top >= 0 && start.top < 24 && start.wide < 50 && start.mine && !start.words, `${where} ${JSON.stringify(start)}`);
      // In the corner of the window itself where there is room beside the page, else in the corner of the bar.
      assert.ok(start.right <= (beside >= 60 ? 16 : beside + 16) + 1, `${where} ${JSON.stringify(start)} ${beside}`);
      assert.deepEqual(start.covers, [], where);
      // At the top of the page, where most buttons stand, and further down.
      await browser.run('document.querySelector("#look").focus({ focusVisible: true })');
      assert.deepEqual([(await at()).words, (await at()).covers], [width >= 700, []], where);
      await browser.run('document.activeElement.blur(); scrollTo(0, 900)');
      assert.ok((await at()).top < 24 && (await at()).mine, where);
      assert.equal((await at()).right, start.right, where);
      // The keyboard shows its words, and so does a click for a moment. On a phone only a screen reader has them.
      await browser.run('document.querySelector("#look").focus({ focusVisible: true })');
      const open = await at();
      assert.deepEqual([open.words, open.covers, Math.abs(open.right - start.right) < 1], [width >= 700, [], true], where);
      await browser.run('document.activeElement.blur()');
      assert.equal((await at()).words, false, where);
      await browser.run('document.querySelector("#look").click()');
      assert.deepEqual([(await at()).words, (await at()).covers], [width >= 700, []], where);
      assert.ok(['Follow device', 'Light look', 'Dark look'].includes(await browser.run('document.querySelector("#look").innerText.trim()')), where);
    }
  }
  const pictures = await browser.run(`[1, 2, 3].map(() => { document.querySelector('#look').click(); return document.querySelector('#look svg').innerHTML; })`);
  assert.equal(new Set(pictures).size, 3);
  // The words go again by themselves.
  await browser.size(1200);
  await browser.open(page);
  await browser.run('document.querySelector("#look").click()');
  assert.equal(await browser.run('document.querySelector("#look").classList.contains("told")'), true);
  await browser.run('new Promise((r) => setTimeout(r, 2300))');
  await forgetLook();
  assert.equal(await browser.run('document.querySelector("#look").classList.contains("told")'), false);
  await browser.stillness(false);
});

test('the words of the lightbulb do not flash up when it changes its place', async () => {
  const flash = (act) => browser.run(`(async () => {
    const seen = () => { const w = document.querySelector('#look .words'); return Number(getComputedStyle(w).opacity) > 0.05 && w.offsetWidth > 20; };
    let many = 0;
    ${act};
    for (let i = 0; i < 25; i += 1) { await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 4))); if (seen()) many += 1; }
    return many;
  })()`);
  await browser.size(1700, 800);
  await browser.open(`${page}#pink-land`);
  assert.equal(await flash('document.body.classList.remove("lamp-wide")'), 0);
  await browser.open(`${page}#pink-land`);
  assert.equal(await flash('[...document.querySelectorAll(".views a")][1].click()'), 0);
  // When it closes beside the page, the words go together with the room for them.
  await browser.open(`${page}#pink-land`);
  const closing = await browser.run(`(async () => {
    const look = document.querySelector('#look'); const w = look.querySelector('.words'); const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    look.classList.add('told'); await wait(400); const open = look.offsetWidth; look.classList.remove('told');
    let empty = 0; for (let i = 0; i < 12; i += 1) { await wait(15); if (look.offsetWidth > 80 && Number(getComputedStyle(w).opacity) < 0.5) empty += 1; }
    await wait(400); return { open: open > 120, empty, shut: look.offsetWidth < 50 };
  })()`);
  assert.deepEqual(closing, { open: true, empty: 0, shut: true });
  await browser.size(1200);
});

test('the words that open in the corner beside the page are whole, up to the edge of each letter', async () => {
  // Drawn at four times the size, a button looks the same when nothing may cut its words.
  const drawn = async (i) => {
    const clip = await browser.run(`(() => { const r = document.querySelectorAll('#look, #links .button')[${i}].getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height, scale: 4 }; })()`);
    return (await browser.send('Page.captureScreenshot', { format: 'png', clip })).data;
  };
  await browser.stillness(true);
  try {
    await browser.size(1900, 950);
    await browser.open(page);
    assert.equal(await browser.run('document.querySelectorAll("#look, #links .button").length'), 6);
    for (let i = 0; i < 6; i += 1) {
      const at = await browser.run(`(() => { const e = document.querySelectorAll('#look, #links .button')[${i}]; const r = e.getBoundingClientRect(); return { x: r.right - 20, y: r.y + r.height / 2, shut: r.width }; })()`);
      assert.equal(at.shut, 44, 'shut it is as wide as it is high');
      await browser.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: at.x, y: at.y });
      // A busy computer needs a moment until the button has opened and is drawn.
      let same = false;
      for (let tries = 0; tries < 12 && !same; tries += 1) {
        await browser.run('new Promise((r) => setTimeout(r, 120))');
        const both = [];
        for (const overflow of ['', 'visible']) {
          await browser.run(`document.querySelectorAll('#look, #links .button')[${i}].querySelector('.words').style.overflow = '${overflow}'; new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))`);
          both.push(await drawn(i));
        }
        same = both[0] === both[1] && await browser.run(`document.querySelectorAll('#look, #links .button')[${i}].offsetWidth > 60`);
      }
      assert.equal(same, true, await browser.run(`document.querySelectorAll('#look, #links .button')[${i}].href ?? 'lightbulb'`));
    }
  } finally {
    await browser.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5, y: 500 });
    await browser.stillness(false);
    await browser.size(1200);
  }
});

test('the lightbulb finds its corner again when the window changes or All needs the whole width', async () => {
  const right = () => browser.run('document.documentElement.clientWidth - document.querySelector("#look").getBoundingClientRect().right');
  await browser.size(1600, 800);
  await browser.open(`${page}#pink-land`);
  assert.equal(await right(), 16);
  await browser.size(1200, 800);
  await browser.run('new Promise((r) => setTimeout(r, 100))');
  assert.ok(await right() > 16 && await right() < 40);
  await browser.size(1600, 800);
  await browser.run('new Promise((r) => setTimeout(r, 100))');
  assert.equal(await right(), 16);
  await browser.click('Growth chart');
  assert.ok(await browser.run('(() => { const [a, b] = [document.querySelector("#to-all"), document.querySelector("#look")].map((e) => e.getBoundingClientRect()); return a.right <= b.left; })()'));
});

test('a page you go to pops up, the first one does not, and nothing has to wait for it', async () => {
  await browser.size(1200, 800);
  await browser.open(page);
  assert.equal((await pops()).many, 0);
  // Every step of a walk through the app, each started while the one before still moves. The browser holds each move at its start, so
  // that none is over before the test looks.
  await browser.send('Animation.enable');
  await browser.send('Animation.setPlaybackRate', { playbackRate: 0 });
  for (const [to, address, what] of [['Pink Land', '#pink-land', '.card'], ['Growth chart', '#pink-land/chart/all', '.plant'], ['Sky', '#pink-land/chart/sky-field', '.plant'], ['Peacotchi', '#pink-land/peacotchi', '.step'],
    ['Home', '', '.version'], ['Land Field', '#field/land-field', '.card'], ['Gumax', '#field/land-field/gumax', '.step'], ['Back to Land Field', '#field/land-field', '.card']]) {
    await browser.click(to);
    assert.equal(await browser.run('location.hash'), address);
    const r = await pops(what);
    assert.ok(r.many > 0 && r.longest <= 400, `${to}: ${JSON.stringify(r)}`);
  }
  await browser.send('Animation.setPlaybackRate', { playbackRate: 1 });
  await browser.send('Animation.disable');
  await browser.reload();
  assert.equal((await pops()).many, 0);
});

test('the filter and the two ways in pop up what they show, and the look changes softly', async () => {
  await browser.size(1200, 800);
  await browser.open(`${page}#field/land-field`);
  // The predators, and then the neutral ones.
  await browser.run('document.querySelector("[data-sift=kind]").click()');
  await browser.run('document.querySelector("[data-sift=kind]").click()');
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
  await forgetLook();
  await browser.size(1200);
});

test('the filter moves the cards and not the picture of the field, also on the first page of a visit', async () => {
  await browser.open(`${page}#field/land-field`);
  // The tab still knows the picks of the test before.
  await browser.run('document.querySelector("[data-sift=all]").click()');
  await browser.run('document.querySelector("[data-sift=kind]").click()');
  assert.deepEqual([(await pops('.field')).many, (await pops('.card')).many > 0], [0, true]);
  await browser.run('document.querySelector("[data-sift=kind]").click()');
  assert.deepEqual([(await pops('.field')).many, (await pops('.card')).many], [0, 13]);
});

test('with less motion nothing pops up and nothing changes slowly', async () => {
  await browser.stillness(true);
  await browser.open(page);
  for (const to of ['Pink Land', 'Growth chart', 'Home', 'Land Field']) {
    await browser.click(to);
    assert.equal(await browser.run('document.getAnimations().length'), 0, to);
  }
  await browser.run('document.querySelector("[data-sift=kind]").click(); document.querySelector("#look").click()');
  assert.equal(await browser.run('document.getAnimations().length'), 0);
  await forgetLook();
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

test('no move of a character or a star is like the one before', async () => {
  await browser.size(1200);
  for (const [address, what, names] of [['#pink-land', '.face', ['--up', '--side', '--tilt', '--back']], ['', '.version .star', ['--glow', '--turn']]]) {
    await browser.open(page + address);
    const r = await browser.run(`(() => {
      const e = document.querySelector('${what}');
      const now = () => ${JSON.stringify(names)}.map((n) => e.style.getPropertyValue(n)).join();
      const seen = new Set([now()]);
      for (let i = 0; i < 5; i += 1) { e.dispatchEvent(new Event('animationiteration', { bubbles: true })); seen.add(now()); }
      const times = [...document.querySelectorAll('${what}')].map((x) => parseFloat(getComputedStyle(x).animationDuration));
      return { seen: seen.size, spread: Math.max(...times) - Math.min(...times) > 1 };
    })()`);
    assert.deepEqual(r, { seen: 6, spread: true }, what);
  }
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
    assert.deepEqual(r, { many: 24, moved: 120, allIn: true, off: true, seen: true });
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
        for (const [words, on] of [['--on', '--shell'], ['--on', '--light'], ['--strong', '--tint'], ['--strong', '--card'], ['--quiet', '--tint'], ['--quiet', '--card'], ['--ink', '--tint'], ['--ink', '--card'], ['--on-strong', '--strong'], ['--strong', '--floor'], ['--strong', '--floor-mid'], ['--quiet', '--floor'], ['--quiet', '--floor-mid'], ['--ink', '--floor']]) {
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

test('the corner leads to the settings, the credits, the page on privacy, the source and the coffee page, and loads nothing from them', async () => {
  await browser.open(page);
  const links = await browser.run('[...document.querySelectorAll("#bottom .button")].map((a) => [a.getAttribute("href"), a.innerText.trim(), a.getAttribute("aria-label"), a.title])');
  assert.deepEqual(links, [
    ['#settings', 'Settings', null, ''],
    ['#credits', 'Credits', null, ''],
    ['#privacy', 'Privacy', null, ''],
    ['https://github.com/razingo/paradise-companion', 'Source on GitHub', null, ''],
    ['https://buymeacoffee.com/razingo', '', 'Buy me a coffee', 'Buy me a coffee'],
  ]);
  assert.deepEqual(browser.requests.filter((u) => !/^(file|data|about):/.test(u)), []);
});

test('a tap leaves no coloured box of the browser on anything one can press', async () => {
  for (const address of ['', '#calendar', '#pink-land', '#pink-land/chart/all', '#purple-sky/yayacorntchi']) {
    await browser.open(page + address);
    const coloured = await browser.run(`[...document.querySelectorAll('a, button, select, label')].filter((e) => getComputedStyle(e).webkitTapHighlightColor !== 'rgba(0, 0, 0, 0)').length`);
    assert.equal(coloured, 0, address);
  }
});

// The links in the lower right corner.
const corner = () => browser.run(`(() => {
  const box = (e) => { const r = e.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height }; };
  const links = [...document.querySelectorAll('#bottom .button')].filter((e) => e.getClientRects().length && getComputedStyle(e).visibility === 'visible');
  const pull = document.querySelector('.pull');
  const main = document.querySelector('main').getBoundingClientRect();
  return { links: links.map(box), pull: pull.getClientRects().length ? box(pull) : null, open: pull.getAttribute('aria-expanded'), page: main.right, width: document.documentElement.clientWidth, height: innerHeight,
    words: links.map((l) => { const w = l.querySelector('.words'); return Number(getComputedStyle(w).opacity) > 0.9 && w.getBoundingClientRect().width > 40; }) };
})()`);

test('beside the page the links stand in the lower right corner, and their words come like those of the lightbulb', async () => {
  for (const width of [1320, 1700]) {
    await browser.size(width);
    for (const address of ['', '#calendar', '#pink-land']) {
      await browser.open(page + address);
      for (const down of [false, true]) {
        if (down) await browser.run('scrollTo(0, document.documentElement.scrollHeight)');
        const r = await corner();
        const where = `${width} ${address} ${JSON.stringify(r)}`;
        assert.equal(r.pull, null, where);
        assert.equal(r.links.length, 5, where);
        assert.ok(r.links.every((l) => l.width >= 44 && l.width < 50 && l.height >= 44 && l.left >= r.page - 1 && l.right <= r.width && l.bottom <= r.height), where);
        assert.ok(r.height - Math.max(...r.links.map((l) => l.bottom)) < 30, where);
        assert.ok(!r.words.some(Boolean), where);
      }
      for (const i of [0, 1, 2, 3, 4]) {
        await browser.run(`document.querySelectorAll('#bottom .button')[${i}].focus({ focusVisible: true }); new Promise((r) => setTimeout(r, 450))`);
        const r = await corner();
        assert.deepEqual(r.words, [0, 1, 2, 3, 4].map((n) => n === i), `${width} ${address}`);
      }
      await browser.run('document.activeElement.blur()');
    }
  }
  await browser.size(1200);
});

test('where there is no room beside the page, a small drawer in the corner holds the links', async () => {
  for (const [width, address] of [[320, ''], [390, '#calendar'], [820, '#pink-land'], [1200, ''], [1700, '#pink-land/chart/all']]) {
    await browser.size(width, 700);
    await browser.open(page + address);
    const shut = await corner();
    const where = `${width} ${address} ${JSON.stringify(shut)}`;
    assert.deepEqual([shut.links.length, shut.open], [0, 'false'], where);
    assert.ok(shut.pull.width >= 44 && shut.pull.height >= 44 && shut.width - shut.pull.right < 24 && shut.height - shut.pull.bottom < 24, where);
    await browser.run('document.querySelector(".pull").click(); new Promise((r) => setTimeout(r, 300))');
    const open = await corner();
    assert.deepEqual([open.links.length, open.open, open.words], [5, 'true', [true, true, true, true, true]], where);
    assert.ok(open.links.every((l) => l.left >= 0 && l.right <= open.width && l.top >= 0 && l.bottom <= open.pull.top && l.height >= 44), where);
    // A press beside it, or Escape, closes it again.
    await browser.run('document.querySelector("h1").click()');
    assert.equal((await corner()).links.length, 0, where);
    await browser.run('document.querySelector(".pull").click(); document.querySelector("#bottom .button").focus()');
    for (const type of ['rawKeyDown', 'keyUp']) await browser.send('Input.dispatchKeyEvent', { type, key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    assert.deepEqual([(await corner()).links.length, await browser.run('document.activeElement.className')], [0, 'pull'], where);
    // At the end of the page it covers no words and no button.
    const covered = await browser.run(`(() => { scrollTo(0, document.documentElement.scrollHeight); const p = document.querySelector('.pull').getBoundingClientRect(); const f = document.querySelector('.foot').getBoundingClientRect(); return f.bottom > p.top; })()`);
    assert.equal(covered, false, where);
  }
  await browser.size(1200);
});

test('the drawer closes on the way back and with a finger beside it, and the keyboard goes from its button to the links', async () => {
  await browser.size(390, 700);
  await browser.open(page);
  await browser.run('location.hash = "calendar"; new Promise((r) => setTimeout(r, 60))');
  const open = () => browser.run('document.getElementById("links").getClientRects().length > 0');
  await browser.run('document.querySelector(".pull").click()');
  assert.equal(await open(), true);
  await browser.run('history.back(); new Promise((r) => setTimeout(r, 150))');
  assert.equal(await open(), false);
  // Safari on an iPhone tells the page about a finger on plain words, but not always about a click.
  for (const kind of ['pointerdown', 'touchstart']) {
    await browser.run('document.querySelector(".pull").click()');
    await browser.run(`document.querySelector('#bottom .button').dispatchEvent(new Event('${kind}', { bubbles: true }))`);
    assert.equal(await open(), true, kind);
    await browser.run(`document.querySelector('.hello p').dispatchEvent(new Event('${kind}', { bubbles: true }))`);
    assert.equal(await open(), false, kind);
  }
  await browser.run('document.querySelector(".pull").focus(); document.querySelector(".pull").click()');
  await browser.tab();
  assert.equal(await browser.run('document.activeElement.innerText.trim()'), 'Settings');
  await browser.size(1200);
});

test('on a low screen the list in the corner scrolls, so that every link can be reached', async () => {
  // A phone held sideways, a small one, and a wide window that is low.
  for (const [width, height] of [[740, 280], [320, 250], [1700, 300]]) {
    await browser.size(width, height);
    await browser.open(page);
    await browser.run('document.querySelector(".pull").click(); new Promise((r) => setTimeout(r, 300))');
    const seen = await browser.run(`[...document.querySelectorAll('#bottom .button')].map((b) => {
      b.scrollIntoView({ block: 'nearest' });
      const r = b.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return r.top >= 0 && r.left >= 0 && r.bottom <= document.querySelector('.pull').getBoundingClientRect().top && b.contains(hit);
    })`);
    assert.deepEqual(seen, [true, true, true, true, true], `${width}x${height}`);
    assert.equal(await browser.run('(() => { const l = document.getElementById("links"); l.scrollTop = 0; return l.querySelector(".button").getBoundingClientRect().top >= 0; })()'), true);
  }
  await browser.size(1200);
});
