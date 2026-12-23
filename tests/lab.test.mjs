// The page of My Lab Tamagotchi, and its 22 new characters there, on Neon Planets and on their own pages.
// The names, foods and planets were read by hand from the wiki and from source/my-lab.json.
import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { faults, openSaves, page, root, VERSIONS } from './saves.mjs';

const pictures = existsSync(join(root, 'images')) ? false : 'this copy has no pictures';
let s;
before(async () => { s = await openSaves(); });
after(async () => { await s?.close(); });
beforeEach(async () => { await s.fresh(); });

const run = (what) => s.browser.run(what);
const goTo = (address) => s.browser.open(page + address);
const calm = () => run('new Promise((r) => setTimeout(r, 80))');
const all = (selector, what = 'e.innerText.replace(/\\s+/g, " ").trim()') => run(`[...document.querySelectorAll(${JSON.stringify(selector)})].filter((e) => e.offsetHeight).map((e) => ${what})`);
const names = (selector) => all(`${selector} .tile > b`);
// The addresses of the new pages, and the ones that have changed.
const PLACES = ['', '#my-lab', '#neon-planets/zatchi', '#neon-planets/shyontchi', '#field/cosmic-planet/zatchi', '#neon-planets', '#field/tamagotchi-planet', '#all-fields'];

test('My Lab stands behind the seven versions, and its button opens its page and leads home again', async () => {
  assert.deepEqual(await s.order(), [...VERSIONS, 'my-lab']);
  await s.browser.click('My Lab Tamagotchi');
  assert.equal(await run('location.hash'), '#my-lab');
  assert.equal(await s.said('h1'), 'My Lab Tamagotchi');
  assert.equal(await run('document.body.dataset.version'), 'my-lab');
  assert.deepEqual(await all('main h2'), ['Who can come in Tama Search', '22 new characters', 'What decides who you get', 'Connect it with your Paradise']);
  await run('document.querySelector(".top a").click(); new Promise((r) => setTimeout(r, 80))');
  assert.equal(await s.said('h1'), 'Paradise Companion');
  assert.equal(await run('document.body.dataset.version'), '');
  assert.deepEqual(faults(s.browser), []);
});

test('a notice stands on top and says where to write to', async () => {
  await goTo('#my-lab');
  assert.equal(await s.said('.notice'), 'My knowledge about My Lab Tamagotchi might be lacking, so if you have anything to add or an idea for a change, feel free to contact me.');
  assert.equal(await run('document.querySelector(".notice a").getAttribute("href")'), 'mailto:contact@mk-compute.com');
  assert.ok(await run('document.querySelector(".notice").getBoundingClientRect().bottom < document.querySelector("main h2").getBoundingClientRect().top'));
});

test('the buttons of the bar jump to the parts of the page', async () => {
  await s.browser.size(390, 800);
  for (const [i, words] of ['Tama Search', 'New ones', 'Tips', 'Connect'].entries()) {
    await goTo('#my-lab');
    await run(`[...document.querySelectorAll('.jumps button')].find((b) => b.innerText === ${JSON.stringify(words)}).click(); new Promise((r) => setTimeout(r, 700))`);
    const [top, bar, focused] = await run(`(() => { const h = document.querySelectorAll('main h2')[${i}]; return [h.getBoundingClientRect().top, document.querySelector('.top').getBoundingClientRect().bottom, document.activeElement === h]; })()`);
    assert.ok(top >= bar - 1 && top < 400 && focused, `${words}: ${top}, ${bar}, ${focused}`);
  }
});

test('Tama Search shows one place at a time, with its foods, who comes and the rare one', async () => {
  await goTo('#my-lab');
  assert.deepEqual(await all('.places button'), ['Land', 'Water', 'Sky', 'Forest', 'Tropical', 'Ice', 'Cosmic', 'Tamagotchi']);
  assert.deepEqual(await all('.search h3'), ['Land Field']);
  assert.deepEqual(await all('.search h4'), ['Big Meat', 'Apples', 'Meal Bugs', 'Pellets', 'In a rare event']);
  assert.deepEqual((await names('.search')).slice(0, 6), ['Meowtchi', 'Pochitchi', 'Gumax', 'Ratchi', 'Shyontchi', 'T-retchi']);
  assert.equal((await names('.search')).at(-1), 'Chodracotchi');
  assert.deepEqual(await run('[...document.querySelectorAll("#search-land-field .tile")].filter((t) => t.querySelector(".tag")).map((t) => t.dataset.who).sort()'), ['carbuclutchi', 'shyontchi', 't-retchi']);
  await s.press('[data-place="tamagotchi-planet"]');
  assert.deepEqual(await all('.search h3'), ['Tamagotchi Planet']);
  assert.deepEqual(await all('.places [aria-pressed="true"]'), ['Tamagotchi']);
  assert.match(await s.said('#search-tamagotchi-planet'), /No rare character is known here\.$/);
  assert.equal(await run('document.querySelectorAll(".search .tile").length'), 157);
  // It comes at every place, and has no life here.
  assert.match(await s.said('#lab-search'), /At any place, when the ride ends early Bbmarutchi$/);
  assert.equal(await run('Boolean([...document.querySelectorAll("#lab-search .tile")].at(-1).closest("a"))'), false);
  assert.deepEqual(faults(s.browser), []);
});

test('a life opened from My Lab leads back to the same place and the same character', async () => {
  await s.browser.size(390, 800);
  await goTo('#my-lab');
  await s.press('[data-place="sky-field"]');
  await run('document.querySelector(\'#search-sky-field a[href="#field/sky-field/papillotchi"]\').focus(); document.activeElement.click(); new Promise((r) => setTimeout(r, 80))');
  assert.equal(await s.said('.back'), 'Back to My Lab');
  await run('document.querySelector(".back").click(); new Promise((r) => setTimeout(r, 80))');
  assert.deepEqual([await all('.search h3'), await run('document.activeElement.getAttribute("href")')], [['Sky Field'], '#field/sky-field/papillotchi']);
  // One of the new ones stands on the page twice. The one that was used gets the keyboard back.
  for (const part of ['#lab-search', '#lab-new']) {
    await run(`(() => { const a = document.querySelector('${part} a[href="#neon-planets/phoenitchi"]'); a.scrollIntoView({ block: 'center' }); a.click(); })(); new Promise((r) => setTimeout(r, 80))`);
    assert.equal(await s.said('h1'), 'The life of Phoenitchi');
    await run('history.back(); new Promise((r) => setTimeout(r, 150))');
    assert.ok(await run(`Boolean(document.activeElement.closest('${part}'))`), part);
  }
});

test('a visit to My Lab in between does not change where a life leads back to', async () => {
  for (const [from, words] of [['#neon-planets', 'Back to Neon Planets'], ['#field/cosmic-planet', 'Back to Cosmic Planet'], ['#all-fields', 'Back to All fields']]) {
    await goTo(from);
    await run('document.querySelector(\'.guests a[href$="/zatchi"]\').click(); new Promise((r) => setTimeout(r, 80))');
    for (const link of ['#page > .notice a', 'section.box a']) {
      await run(`document.querySelector(${JSON.stringify(link)}).click(); new Promise((r) => setTimeout(r, 80))`);
      assert.equal(await run('location.hash'), '#my-lab');
      await run('history.back(); new Promise((r) => setTimeout(r, 150))');
      assert.deepEqual([await s.said('h1'), await s.said('.back')], ['The life of Zatchi', words], `${from} ${link}`);
    }
  }
});

test('each visit to a life keeps its own way back', async () => {
  const tap = (selector) => run(`document.querySelector(${JSON.stringify(selector)}).click(); new Promise((r) => setTimeout(r, 80))`);
  const go = async (step) => { for (const _ of [1, 2]) await run(`history.go(${step}); new Promise((r) => setTimeout(r, 150))`); };
  const here = async () => [await run('location.hash'), await s.said('.back')];
  const zatchi = '#neon-planets/zatchi';
  await goTo('#neon-planets');
  await tap(`.guests a[href="${zatchi}"]`);
  await tap('#page > .notice a');
  // The same life once more, from My Lab.
  await tap(`a[href="${zatchi}"]`);
  assert.deepEqual(await here(), [zatchi, 'Back to My Lab']);
  await go(-1);
  assert.deepEqual(await here(), [zatchi, 'Back to Neon Planets'], 'the first visit');
  await go(1);
  assert.deepEqual(await here(), [zatchi, 'Back to My Lab'], 'the second visit');
  await s.browser.reload();
  assert.deepEqual(await here(), [zatchi, 'Back to My Lab'], 'loaded again');
});

test('a link of My Lab opened in another tab changes no way back', async () => {
  await goTo('#neon-planets');
  await run('document.querySelector(\'.guests a[href$="/zatchi"]\').click(); new Promise((r) => setTimeout(r, 80))');
  await run('document.querySelector("#page > .notice a").click(); new Promise((r) => setTimeout(r, 80))');
  // This tab stays where it is, as with a click that opens another one.
  await run('addEventListener("click", (e) => e.preventDefault(), { once: true }); document.querySelector(\'a[href="#neon-planets/zatchi"]\').click(); new Promise((r) => setTimeout(r, 80))');
  assert.equal(await run('location.hash'), '#my-lab');
  await run('history.back(); new Promise((r) => setTimeout(r, 150))');
  assert.deepEqual([await s.said('h1'), await s.said('.back')], ['The life of Zatchi', 'Back to Neon Planets']);
});

test('a life opened by its address keeps the way back to its own page after a visit to My Lab', async () => {
  await goTo('#neon-planets/zatchi');
  await run('document.querySelector("#page > .notice a").click(); new Promise((r) => setTimeout(r, 80))');
  await run('history.back(); new Promise((r) => setTimeout(r, 150))');
  assert.deepEqual([await s.said('h1'), await s.said('.back')], ['The life of Zatchi', 'Back to Neon Planets']);
});

test('a life that was open in 1.5.2 keeps its way back when the app is updated', async () => {
  for (const [life, from, words] of [['field/land-field/mametchi', 'all-fields', 'Back to All fields'], ['pink-land/mametchi', 'pink-land/chart/all', 'Back to the chart']]) {
    await goTo(`#${life}`);
    // What 1.5.2 kept in the memory of the tab: one view for each address, and nothing with the visit.
    await run(`places = { ${JSON.stringify(`${life} from`)}: ${JSON.stringify(from)} }; history.replaceState(null, '')`);
    for (const time of ['first', 'second']) {
      await s.browser.reload();
      assert.deepEqual([await run('location.hash'), await s.said('.back')], [`#${life}`, words], time);
    }
    // The same when the start page was open during the update, and one goes back to the life from there.
    await run(`places = { ${JSON.stringify(`${life} from`)}: ${JSON.stringify(from)} }; history.replaceState(null, ''); document.querySelector('.home').click(); new Promise((r) => setTimeout(r, 80))`);
    await s.browser.reload();
    await run('history.back(); new Promise((r) => setTimeout(r, 150))');
    assert.deepEqual([await run('location.hash'), await s.said('.back')], [`#${life}`, words], 'from the start page');
  }
});

test('the address of a life entered once more changes no way back', async () => {
  await goTo('#neon-planets');
  await run('document.querySelector(\'.guests a[href$="/zatchi"]\').click(); new Promise((r) => setTimeout(r, 80))');
  // As in the bar of the browser. The page stays, and its visit loses the number.
  await run('window.same = true');
  await s.browser.openEarly(`${page}#neon-planets/zatchi`, 'new Promise((r) => setTimeout(r, 80))');
  assert.deepEqual([await run('window.same'), await s.said('.back')], [true, 'Back to Neon Planets']);
  await run('document.querySelector("#page > .notice a").click(); new Promise((r) => setTimeout(r, 80))');
  assert.equal(await run('location.hash'), '#my-lab');
  await run('history.back(); new Promise((r) => setTimeout(r, 150))');
  assert.deepEqual([await s.said('h1'), await s.said('.back')], ['The life of Zatchi', 'Back to Neon Planets']);
});

test('a character opened from My Lab can be raised on every version that has it', async () => {
  await goTo('#my-lab');
  await run('document.querySelector(\'#search-land-field a[href="#field/land-field/mametchi"]\').click(); new Promise((r) => setTimeout(r, 80))');
  assert.equal(await s.said('.mine'), 'Favourite Raised');
  await s.press('[data-mark="had"]');
  assert.equal(await s.said('dialog'), 'On which versions have you raised Mametchi? Pink Land Blue Water Purple Sky Jade Forest Neon Planets Done');
});

test('the parts to open under Connect have the ring of the keyboard, open and closed', async () => {
  await goTo('#my-lab');
  const ring = () => run('(() => { const c = getComputedStyle(document.activeElement); return [document.activeElement.matches(".fold summary:focus-visible"), c.outlineStyle !== "none" && parseFloat(c.outlineWidth) >= 2]; })()');
  await run('document.querySelector("#lab-connect h2").focus()');
  await s.browser.tab();
  assert.deepEqual(await ring(), [true, true], 'closed');
  await run('document.activeElement.click()');
  assert.equal(await run('document.activeElement.parentNode.open'), true);
  assert.deepEqual(await ring(), [true, true], 'open');
});

test('the pictures of the lab and of the 22 have dots enough', { skip: pictures }, async () => {
  await goTo('#my-lab');
  const r = await run(`(async () => {
    const side = async (n) => { const i = new Image(); i.src = 'images/' + n; await i.decode(); return Math.max(i.naturalWidth, i.naturalHeight); };
    return [LAB.newcomers.length, Math.min(...await Promise.all(LAB.newcomers.map((n) => side(n.picture)))), await side('my-lab-tamagotchi.webp')];
  })()`);
  assert.ok(r[0] === 22 && r[1] >= 180 && r[2] >= 1536, String(r));
});

test('the 22 stand on My Lab under the planet where one raises them', async () => {
  await goTo('#my-lab');
  assert.deepEqual(await all('#lab-new h3'), ['Raise on Cosmic Planet', 'Raise on New Tamagotchi Planet', 'Raise on Tamagotchi Planet']);
  assert.deepEqual(await run('[...document.querySelectorAll("#lab-new .part")].map((p) => p.querySelectorAll(".tile").length)'), [2, 17, 3]);
  assert.match(await s.said('#lab-new'), /For the ones on New Tamagotchi Planet the planet is not certain yet\. Your device shows the planet before you take the food\. If it is another one, follow your device\.$/);
  assert.match(await s.said('#lab-new'), /choose one of them three times in the Docking Simulator, and try to raise it on Neon Planets with Special Food\./);
});

test('on Neon Planets the new ones stand at the end of their planet, with a notice that leads to My Lab', async () => {
  const NOTICE = 'These come from My Lab Tamagotchi. Choose one of them there three times in the Docking Simulator, and try to raise it here with Special Food';
  await goTo('#neon-planets');
  assert.deepEqual(await run('[...document.querySelectorAll(".guests")].map((g) => [[...document.querySelectorAll(".field h2")].filter((h) => h.compareDocumentPosition(g) & 4).at(-1).innerText.replace(/\\s+(start|unlocks)[^]*$/, ""), g.querySelectorAll(".tile").length, g.nextElementSibling === null])'), [['Cosmic Planet', 2, true], ['New Tamagotchi Planet', 17, true], ['Tamagotchi Planet', 3, true]]);
  assert.deepEqual(await all('.guests .notice'), [`${NOTICE}.`, `${NOTICE}. The planet is not certain yet.`, `${NOTICE}.`]);
  assert.equal(await run('document.querySelector(".guests .notice a").getAttribute("href")'), '#my-lab');
  await goTo('#field/cosmic-planet');
  assert.deepEqual([await all('.guests .notice'), await names('.guests')], [[`${NOTICE}, only on Neon Planets.`], ['Flatoohtchi', 'Zatchi']]);
  assert.equal(await run('document.querySelector(".guests .tile").getAttribute("href")'), '#field/cosmic-planet/flatoohtchi');
  await goTo('#all-fields');
  assert.equal(await run('document.querySelectorAll(".guests .tile").length'), 22);
  for (const address of ['#pink-land', '#field/land-field', '#white-glacier']) {
    await goTo(address);
    assert.equal(await run('document.querySelectorAll(".guests").length'), 0, address);
  }
});

test('the life of a new one has the four stages, where to give the Special Food, and gaps', async () => {
  await goTo('#neon-planets/zatchi');
  assert.equal(await s.said('h1'), 'The life of Zatchi');
  assert.equal(await s.said('#page > .notice'), 'Zatchi comes from My Lab Tamagotchi. Choose it there three times in the Docking Simulator, and try to raise it on Cosmic Planet with Special Food. If your device shows another planet, follow your device.');
  assert.deepEqual(await all('.step h2'), ['Baby', 'Kid', 'Young', 'Adult']);
  assert.deepEqual(await run('[...document.querySelectorAll(".step .face")].map((f) => f.dataset.name)'), ['Babymarutchi', 'Galaxy Kid', 'Piko Young', 'Zatchi']);
  assert.match(await s.said('#part-1'), /^Kid Give it the Special Food\. /);
  assert.match(await s.said('#part-2'), /^Young Give it the Special Food again\. .*This young form is not certain yet\. The Special Food may work with another one too\.$/);
  assert.match(await s.said('#part-3'), /Needs Not known yet How to get it Give the Special Food as a kid and as a young on Cosmic Planet\. It may then grow into Zatchi, but that is not certain\. If you mixed it with other Tamas, it has something of each and looks different\. Prey or predator: not known yet$/);
  assert.deepEqual(await all('section.box li'), [
    'Meet Zatchi on My Lab. In Tama Search it can come to Pellets on Cosmic Planet.',
    'In the Docking Simulator choose Zatchi three times. That gives you a plain one. With other Tamas you get a mix that has something of each. Save the result.',
    'Send the result as Special Food to Neon Planets while your Tama there is an adult. That Tama leaves then, and a new egg comes.',
  ]);
  await goTo('#neon-planets/shyontchi');
  assert.match(await s.said('#page > .notice'), /try to raise it on New Tamagotchi Planet with Special Food\. The planet is not certain yet\. If your device shows another planet/);
  assert.match(await s.said('section.box'), /it can come to Big Meat in the Land Field\./);
  // The doubt on the planet is gone where My Lab has them on the same one.
  for (const id of ['flatoohtchi', 'shykutchi', 'omarutchi', 'pooptchi']) {
    await goTo(`#neon-planets/${id}`);
    assert.doesNotMatch(await s.said('#page > .notice'), /not certain/, id);
  }
  assert.deepEqual(faults(s.browser), []);
});

test('the lives of all 22 open from Neon Planets, from their planet and from All fields, and lead back', async () => {
  for (const [from, words] of [['#neon-planets', 'Back to Neon Planets'], ['#field/new-tamagotchi-planet', 'Back to New Tamagotchi Planet'], ['#all-fields', 'Back to All fields']]) {
    await goTo(from);
    const links = await run('[...document.querySelectorAll(".guests .tile")].map((a) => [a.getAttribute("href"), a.querySelector("b").innerText])');
    assert.equal(links.length, from.includes('new-') ? 17 : 22, from);
    for (const [href, name] of links) {
      await run(`document.querySelector('.guests a[href="${href}"]').click(); new Promise((r) => setTimeout(r, 40))`);
      assert.deepEqual([await s.said('h1'), await s.said('.back'), await run('document.querySelectorAll(".step").length')], [`The life of ${name}`, words, 4]);
      await run('document.querySelector(".back").click(); new Promise((r) => setTimeout(r, 40))');
      assert.equal(await run('document.activeElement.getAttribute("href")'), href);
    }
  }
  // On another version or planet nobody can raise them.
  for (const [address, where] of [['#pink-land/zatchi', 'on Pink Land'], ['#field/tamagotchi-planet/zatchi', 'on Tamagotchi Planet']]) {
    await goTo(address);
    assert.match(await s.said('h1'), new RegExp(`^This character is not ${where}`), address);
  }
  assert.deepEqual(faults(s.browser), []);
});

test('the table says what each version can do with My Lab, and the warnings come before the steps', async () => {
  await goTo('#my-lab');
  assert.deepEqual(await all('.can thead th'), ['Items', 'Playdate', 'Special Food', 'Lab Invite']);
  const rows = await run('[...document.querySelectorAll(".can tbody tr")].map((r) => [r.querySelector("th").innerText.trim(), ...[...r.querySelectorAll("td")].map((d) => d.querySelector("[aria-label]")?.getAttribute("aria-label") ?? d.innerText)])');
  assert.deepEqual(rows.map((r) => r[0]), ['Pink Land', 'Blue Water', 'Purple Sky', 'Jade Forest', 'Orange Tropics', 'White Glacier', 'Neon Planets']);
  assert.deepEqual(rows.map((r) => r.slice(1).join(' ')), [...Array(6).fill('yes yes no no'), 'yes yes yes yes']);
  const folds = await run('[...document.querySelectorAll(".fold")].map((f) => { const was = f.open; f.querySelector("summary").click(); const w = f.querySelector(".warning"); return [f.querySelector("b").innerText, was, f.open, f.querySelectorAll("li").length, w ? Boolean(w.compareDocumentPosition(f.querySelector("ol")) & 4) : null]; })');
  assert.deepEqual(folds, [['Send an item', false, true, 5, null], ['Go on a playdate', false, true, 5, null], ['Raise a mixed Tama with Special Food', false, true, 7, true], ['Move your Tama to My Lab', false, true, 4, true]]);
});

test('the page of My Lab names only Bandai and the wiki as its sources', async () => {
  await goTo('#my-lab');
  assert.match(await s.said('.sources'), /^Sources: Bandai's manual, its manuals of the Paradise and lab report, the list of characters and the list of unlocks on the Tamagotchi Wiki, read on \d+ \w+ \d{4}\.$/);
  assert.deepEqual([...new Set(await run('[...document.querySelectorAll("#page a[href^=http]")].map((a) => a.hostname)'))].sort(), ['tamagotchi-official.com', 'tamagotchi.fandom.com']);
});

test('all small cards have one size, on My Lab, Neon Planets and All fields', async () => {
  await s.browser.stillness(true);
  for (const width of [320, 360, 390, 768, 1280]) {
    await s.browser.size(width, 900);
    for (const address of ['#my-lab', '#neon-planets', '#all-fields']) {
      await goTo(address);
      const sizes = await run(`(() => { const seen = new Set(); for (const button of [null, ...document.querySelectorAll('.places button')]) { button?.click(); for (const t of document.querySelectorAll('.tile')) if (t.offsetHeight) seen.add(Math.round(t.getBoundingClientRect().height)); } return [...seen]; })()`);
      assert.deepEqual(sizes, [115], `${address} ${width}`);
    }
  }
  await s.browser.stillness(false);
});

test('the new pages fit from 320 wide up, also in a wide font, with buttons big enough and no level of the headlines left out', async () => {
  for (const [width, height] of [[320, 568], [390, 844], [844, 390], [820, 1180], [1200, 900]]) {
    await s.browser.size(width, height);
    for (const address of PLACES) {
      await goTo(address);
      await run('document.querySelectorAll("details").forEach((d) => { d.open = true; })');
      for (const font of ['', 'Verdana, "DejaVu Sans"']) {
        const r = await run(`(() => {
          const sheet = new CSSStyleSheet(); sheet.replaceSync(${JSON.stringify(font ? `* { font-family: ${font} !important; }` : '')}); document.adoptedStyleSheets = [sheet]; arrangeBar();
          const levels = [...document.querySelectorAll('h1, h2, h3, h4')].map((h) => Number(h.tagName[1]));
          return {
            wide: document.documentElement.scrollWidth > innerWidth,
            cut: [...document.querySelectorAll('.button, .notice, .tile, .can th, .can td, .box, h1, h2')].filter((e) => e.offsetHeight && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline').map((e) => e.className + ' ' + e.innerText),
            small: [...document.querySelectorAll('.places button, .fold summary, .tile, .check')].filter((e) => e.offsetHeight && Math.min(e.offsetHeight, e.offsetWidth) < 44).map((e) => e.innerText),
            levels: levels[0] === 1 && levels.every((l, i) => i === 0 || l <= levels[i - 1] + 1),
          };
        })()`);
        assert.deepEqual(r, { wide: false, cut: [], small: [], levels: true }, `${address} ${width} ${font}`);
      }
    }
  }
});

test('the words of the new parts can be read in the light and in the dark look', async () => {
  for (const dark of [false, true]) {
    await s.browser.dark(dark);
    for (const address of ['#my-lab', '#neon-planets/zatchi', '#field/new-tamagotchi-planet']) {
      await goTo(address);
      assert.ok(await run('document.querySelectorAll(".notice").length > 0'), address);
      const weak = await run(`(() => {
        document.querySelectorAll('details').forEach((d) => { d.open = true; });
        const parts = (c) => c.match(/[\\d.]+/g).map(Number);
        const light = (c) => c.slice(0, 3).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
        const ratio = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
        const under = (e) => { for (let x = e; x; x = x.parentElement) { const c = parts(getComputedStyle(x).backgroundColor); if (c.length < 4 || c[3] > 0.8) return c; } return [255, 255, 255]; };
        return [...document.querySelectorAll('.notice, .notice a, .warning, .fold small, .fold li, .can .no, .can th, .lure, .tile b, .tag, .hint, .sources a, .places button, .lab-part > p, .gap, .less')].filter((e) => e.offsetHeight && ratio(parts(getComputedStyle(e).color), under(e)) < 4.5).map((e) => e.className + ' ' + e.innerText.slice(0, 30));
      })()`);
      assert.deepEqual(weak, [], `${address} ${dark}`);
    }
  }
  await s.browser.dark(false);
});

test('without the pictures My Lab and the 22 have drawings', async () => {
  await goTo('');
  await run('TAMA.drawn = true; location.hash = "#my-lab"; new Promise((r) => setTimeout(r, 80))');
  assert.equal(await run('document.querySelectorAll("#lab-new svg.face").length'), 22);
  assert.equal(await run('document.querySelector(".field svg.scene").dataset.place'), 'My Lab Tamagotchi');
  await calm();
  assert.deepEqual(faults(s.browser), []);
});

test('after several pages back at once, the way back is the one of the visit reached', async () => {
  await goTo('#neon-planets');
  // The browser keeps no more than 50 pages, and the tests before have filled them.
  await s.browser.send('Page.resetNavigationHistory');
  await run(`document.querySelector('.guests a[href="#neon-planets/zatchi"]').click()`);
  await calm();
  assert.deepEqual([await s.said('h1'), await s.said('.back')], ['The life of Zatchi', 'Back to Neon Planets']);
  await run('location.hash = "my-lab"');
  await calm();
  await run(`document.querySelector('#lab-new a[href="#neon-planets/zatchi"]').click()`);
  await calm();
  assert.deepEqual([await s.said('h1'), await s.said('.back')], ['The life of Zatchi', 'Back to My Lab']);
  await run('history.go(-2); new Promise((r) => setTimeout(r, 300))');
  assert.deepEqual([await s.said('h1'), await s.said('.back')], ['The life of Zatchi', 'Back to Neon Planets']);
});
