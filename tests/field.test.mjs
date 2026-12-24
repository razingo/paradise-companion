// The second way in: the page of a field or planet, its filter, its lives and its chart, in a hidden browser.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { openBrowser } from './browser.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const page = pathToFileURL(join(root, 'index.html')).href;

let browser;
before(async () => { browser = await openBrowser(); });
after(async () => { await browser?.close(); });

// What each field has, read by hand from the wiki: all its characters, the prey, the neutral ones and the predators, and the versions that have it, the one that starts there first.
const FIELDS = {
  'Land Field': [17, 2, 13, 2, ['Pink Land', 'Blue Water', 'Purple Sky', 'Jade Forest'], 'Chodracotchi'],
  'Water Field': [17, 2, 13, 2, ['Blue Water', 'Pink Land', 'Purple Sky', 'Jade Forest'], 'Mermarintchi'],
  'Sky Field': [17, 2, 13, 2, ['Purple Sky', 'Pink Land', 'Blue Water'], 'Yayacorntchi'],
  'Forest Field': [17, 2, 13, 2, ['Jade Forest', 'Orange Tropics', 'White Glacier'], 'Tatsutchi'],
  'Tropical Field': [17, 3, 11, 3, ['Orange Tropics', 'White Glacier'], 'Manapatchi'],
  'Ice Field': [17, 3, 11, 3, ['White Glacier', 'Orange Tropics'], 'Hobohorntchi'],
  'Cosmic Planet': [17, 1, 15, 1, ['Neon Planets'], 'Mimimimitchi'],
  'New Tamagotchi Planet': [16, 1, 15, 0, ['Neon Planets'], null],
  'Tamagotchi Planet': [16, 0, 15, 1, ['Neon Planets'], null],
};
const idOf = (name) => name.toLowerCase().replaceAll(' ', '-');
const words = (selector) => browser.run(`[...document.querySelectorAll(${JSON.stringify(selector)})].filter((e) => e.offsetHeight).map((e) => e.innerText.replace(/\\s+/g, ' ').trim())`);
const here = () => browser.run('location.hash');
const cards = () => browser.run('[...document.querySelectorAll(".card")].filter((c) => c.offsetHeight).map((c) => c.querySelector("b").innerText)');
// The fourth button of the filter goes on with every tap.
const pick = (role) => browser.run(`(() => { const b = document.querySelector('[data-sift="kind"]'); for (let i = 0; i < 4 && b.querySelector('.label').innerText !== ${JSON.stringify(role)}; i += 1) b.click(); })()`);

test('each field and planet shows all its characters, the versions that have it and how many are prey, neutral or predator', async () => {
  await browser.size(1200);
  for (const [name, [all, prey, neutral, predator, versions, special]] of Object.entries(FIELDS)) {
    await browser.open(`${page}#field/${idOf(name)}`);
    assert.deepEqual(await words('h1'), [name]);
    const on = await words('.on');
    assert.deepEqual([...on].sort(), versions.map((v, i) => (i === 0 && special ? `${v}, start` : v)).sort(), name);
    assert.deepEqual(await words('.filter button'), ['All', 'Favourites', 'Raised or missing', 'Any kind'], name);
    assert.equal((await cards()).length, all, name);
    assert.deepEqual((await words('.part h2')).filter((h) => h.startsWith('Special')), special ? [`Special character, only on ${versions[0]}`] : [], name);
    if (special) assert.ok((await cards()).includes(special), name);
    // The kind on the card is the one in the saved copy of the wiki, and its sign has a shape and a word.
    for (const [role, many] of [['Prey', prey], ['Neutral', neutral], ['Predator', predator]]) {
      await pick(role);
      assert.equal((await cards()).length, many, `${name} ${role}`);
      assert.deepEqual(await words('.card .role'), role === 'Neutral' ? [] : Array(many).fill(role), `${name} ${role}`);
      assert.deepEqual(await words('.nobody'), many ? [] : ['No character fits these buttons.'], `${name} ${role}`);
      assert.deepEqual(await browser.run('[...document.querySelectorAll("[data-sift]")].filter((b) => b.getAttribute("aria-pressed") === "true").map((b) => b.innerText.trim())'), [role]);
      // No headline stands over nothing.
      assert.ok(await browser.run('[...document.querySelectorAll(".part")].every((p) => !p.offsetHeight || [...p.querySelectorAll(".card")].some((c) => c.offsetHeight))'), name);
    }
  }
  assert.deepEqual(browser.errors.filter((e) => !/ERR_FILE_NOT_FOUND/.test(e)), []);
});

test('the kinds on the field pages are those of the wiki, name by name', async () => {
  const wiki = readFileSync(join(root, 'source/character-list.txt'), 'utf8');
  // A second, simpler reading: the block of one character, and the last cell in it.
  const named = { Prey: new Set(), Predator: new Set(), No: new Set() };
  for (const block of wiki.split('\n|-')) {
    // [[Name]], [[Page|Name]] or [address Name] in the first cell.
    const name = block.match(/^\s*\|\[(?:https?:\S+ |\[(?:[^\]|]*\|)?)([^\]]+)\]/)?.[1];
    const role = block.match(/^\|(Prey|Predator|No)\s*$/m)?.[1];
    if (name && role) named[role].add(name);
  }
  assert.ok(named.Prey.size >= 10 && named.Predator.size >= 10 && named.No.size >= 80);
  for (const name of Object.keys(FIELDS)) {
    await browser.open(`${page}#field/${idOf(name)}`);
    for (const role of ['Prey', 'Predator']) {
      await pick(role);
      for (const c of await cards()) assert.ok(named[role].has(c), `${c} is no ${role} on the wiki`);
    }
  }
});

test('a field page speaks for every version that has it: the characters are the same everywhere', async () => {
  await browser.open(page);
  const odd = await browser.run(`(() => {
    const odd = [];
    const kinds = {};
    for (const v of TAMA.versions) for (const f of v.fields) {
      const text = JSON.stringify({ kid: f.kid, groups: f.groups }, (key, value) => (key === 'note' || key === 'sprite' ? undefined : value));
      if ((kinds[f.name] ??= text) !== text) odd.push(v.name + ', ' + f.name);
    }
    return odd;
  })()`);
  assert.deepEqual(odd, []);
});

test('a pick stays after a visit to a life, and a field opened from the welcome page shows all', async () => {
  await browser.size(1200, 700);
  await browser.open(page);
  await browser.click('Land Field');
  assert.equal((await cards()).length, 17);
  await pick('Predator');
  assert.deepEqual(await cards(), ['Gumax', 'Sebiretchi']);
  await browser.click('Sebiretchi');
  assert.deepEqual([await here(), await words('.back')], ['#field/land-field/sebiretchi', ['Back to Land Field']]);
  await browser.click('Back to Land Field');
  assert.deepEqual([await here(), await cards()], ['#field/land-field', ['Gumax', 'Sebiretchi']]);
  assert.equal(await browser.run('document.activeElement.getAttribute("href")'), '#field/land-field/sebiretchi');
  await browser.reload();
  assert.deepEqual(await cards(), ['Gumax', 'Sebiretchi']);
  await browser.click('Home');
  await browser.click('Land Field');
  assert.equal((await cards()).length, 17);
  await browser.size(1200);
});

test('the keyboard goes to the headline when the filter hides the character it came from', async () => {
  const go = (way) => browser.run(`new Promise((r) => { addEventListener('hashchange', () => setTimeout(r, 50), { once: true }); history.${way}(); })`);
  await browser.size(1200);
  await browser.open(`${page}#field/land-field`);
  await browser.click('Gumax');
  await go('back');
  await pick('Prey');
  await go('forward');
  await browser.click('Back to Land Field');
  assert.deepEqual([await cards(), await browser.run('document.activeElement.tagName')], [['Ratchi', 'Potsunentchi'], 'H1']);
});

test('a life opened from a field says on which versions it is the same', async () => {
  const line = async (address) => { await browser.open(`${page}#field/${address}`); return (await words('.same'))[0]; };
  assert.equal(await line('land-field/gumax'), 'The same on Pink Land, Blue Water, Purple Sky and Jade Forest.');
  assert.deepEqual(await words('.step .role'), ['Predator']);
  assert.equal(await line('land-field/chodracotchi'), 'Only on Pink Land.');
  // Only prey and predators are named on a life.
  assert.deepEqual(await words('.step .role'), []);
  assert.equal(await line('cosmic-planet/mimimimitchi'), 'Only on Neon Planets.');
  assert.equal(await line('cosmic-planet/cosmitchi'), 'Cosmic Planet is only on Neon Planets.');
  // One note of the wiki does not stand on every version.
  for (const [address, where, note] of [
    ['land-field/furawatchi', 'Pink Land, Blue Water, Purple Sky and Jade Forest', 'Cannot evolve into Chodracotchi (Pink Land, Blue Water and Purple Sky)'],
    ['water-field/kuraratchi', 'Pink Land, Blue Water, Purple Sky and Jade Forest', 'Cannot evolve into Mermarintchi (Pink Land, Blue Water and Purple Sky)'],
    ['forest-field/peatchi', 'Jade Forest, Orange Tropics and White Glacier', 'Cannot evolve into Tatsutchi (Jade Forest)']]) {
    const said = await line(address);
    assert.equal(said, `The same on ${where}, apart from the note on the young form.`);
    assert.ok((await words('.step'))[2].includes(note), (await words('.step'))[2]);
  }
  const apart = await browser.run(`(() => {
    const names = [];
    for (const { f } of lands) for (const a of f.groups.flatMap((g) => g.adults)) { show('field/' + placeId(f.name) + '/' + a.id); if (document.querySelector('.same').innerText.includes('apart from')) names.push(f.name); }
    return names;
  })()`);
  assert.deepEqual(apart, [...Array(4).fill('Land Field'), ...Array(4).fill('Water Field'), ...Array(4).fill('Forest Field')]);
  // From a version nothing of this is said.
  await browser.open(`${page}#pink-land/gumax`);
  assert.deepEqual(await words('.same'), []);
});

test('a character that does not grow up there leads back to the field', async () => {
  for (const [address, said] of [['land-field/eagletchi', 'This character is not in the Land Field.'], ['cosmic-planet/nobody', 'This character is not on Cosmic Planet.']]) {
    await browser.open(`${page}#field/${address}`);
    assert.deepEqual(await words('h1'), [said]);
  }
  await browser.click('Back to Cosmic Planet');
  assert.equal(await here(), '#field/cosmic-planet');
});

test('a field has its growth chart without a version around it, and lives lead back to it', async () => {
  await browser.open(`${page}#field/sky-field`);
  await browser.click('Growth chart');
  assert.equal(await here(), '#field/sky-field/chart');
  assert.deepEqual([await words('h1'), await words('h2'), await words('.top .tab, .views a')], [['Growth chart'], ['Sky Field'], []]);
  assert.equal((await words('.group .adult')).length, 16);
  await browser.run('scrollTo(0, 300)');
  await browser.click('Peacotchi');
  assert.deepEqual([await here(), await words('.back')], ['#field/sky-field/peacotchi', ['Back to the chart']]);
  await browser.click('Back to the chart');
  assert.deepEqual([await here(), await browser.run('scrollY')], ['#field/sky-field/chart', 300]);
  await browser.click('Back to Sky Field');
  assert.equal(await here(), '#field/sky-field');
  assert.equal(await browser.run('document.activeElement.innerText.trim()'), 'Growth chart');
});

test('every life of every field opens from there, without an error', async () => {
  await browser.open(page);
  browser.errors.length = 0;
  const bad = await browser.run(`(() => {
    const bad = [];
    for (const { v, f } of lands) for (const a of [...f.groups.flatMap((g) => g.adults), ...(f === v.fields[0] ? [v.special.adult] : [])]) {
      show('field/' + placeId(f.name) + '/' + a.id);
      const text = document.body.innerText;
      if (document.querySelectorAll('.step').length !== 4 || !text.includes('The life of ' + a.name) || /undefined|null|not on the wiki/.test(text)) bad.push(f.name + ' ' + a.name);
    }
    return bad;
  })()`);
  assert.deepEqual(bad, []);
  assert.deepEqual(browser.errors.filter((e) => !/ERR_FILE_NOT_FOUND/.test(e)), []);
});

test('each young form stands with its picture beside its name, in the list and on the page of a field', async () => {
  for (const address of ['#pink-land', '#field/land-field']) {
    await browser.open(page + address);
    const r = await browser.run(`[...document.querySelectorAll('.from-young')].slice(0, 4).map((h) => { const [p, w] = [h.querySelector('.face'), h.querySelector('span')].map((e) => e.getBoundingClientRect()); return [h.innerText.trim(), h.querySelector('.face').dataset.name, p.right <= w.left, parseFloat(getComputedStyle(h.querySelector('.face')).height)]; })`);
    assert.deepEqual(r, ['Roar Young', 'Toddle Young', 'Lick Young', 'Sprout Young'].map((name) => [`From ${name}`, name, true, 48]), address);
  }
});

test('on a phone two buttons switch between the ways in, and the one used last is shown again', async () => {
  const seen = () => browser.run('[...document.querySelectorAll(".door")].map((d) => d.offsetHeight > 0)');
  await browser.size(390, 844);
  const remembers = await browser.onEveryPage('if (!location.hash && !window.name) { sessionStorage.clear(); window.name = "x"; }');
  await browser.open(page);
  await remembers();
  assert.deepEqual([await seen(), await words('.switch button')], [[true, false], ['Your device', 'Fields and planets']]);
  await browser.run('document.querySelectorAll(".switch button")[1].click()');
  assert.deepEqual([await seen(), await browser.run('[...document.querySelectorAll(".switch button")].map((b) => b.getAttribute("aria-pressed"))')], [[false, true], ['false', 'true']]);
  await browser.click('Ice Field');
  await browser.click('Home');
  assert.deepEqual(await seen(), [false, true]);
  await browser.reload();
  assert.deepEqual(await seen(), [false, true]);
  await browser.run('document.querySelectorAll(".switch button")[0].click()');
  await browser.click('Pink Land');
  await browser.click('Home');
  assert.deepEqual(await seen(), [true, false]);
  // On a computer both are there, the device on the left, and nothing to switch.
  await browser.size(1200);
  assert.deepEqual([await seen(), await words('.switch button')], [[true, true], []]);
  assert.ok(await browser.run('(([a, b]) => a.right <= b.left && Math.abs(a.top - b.top) < 1)([...document.querySelectorAll(".door")].map((d) => d.getBoundingClientRect()))'));
});

test('no level of the headlines is left out, on any kind of page', async () => {
  for (const address of ['', '#field/land-field', '#field/land-field/gumax', '#field/land-field/chart', '#pink-land', '#pink-land/list/sky-field', '#pink-land/chart/all', '#pink-land/mametchi']) {
    await browser.open(page + address);
    const levels = await browser.run('[...document.querySelectorAll("h1, h2, h3, h4")].map((h) => Number(h.tagName[1]))');
    assert.ok(levels[0] === 1 && levels.every((l, i) => i === 0 || l <= levels[i - 1] + 1), `${address}: ${levels}`);
  }
});

test('a field has the colours of the version that starts there', async () => {
  for (const [field, version] of [['land-field', 'pink-land'], ['ice-field', 'white-glacier'], ['tamagotchi-planet', 'neon-planets']]) {
    await browser.open(`${page}#field/${field}`);
    assert.equal(await browser.run('document.body.dataset.version'), version);
  }
});

test('prey and predator have a frame on their card, a sign of their own shape, and words that can be read in both looks', async () => {
  for (const dark of [false, true]) {
    await browser.dark(dark);
    await browser.open(`${page}#pink-land`);
    const r = await browser.run(`(() => {
      const light = (c) => c.match(/[\\d.]+/g).slice(0, 3).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
      const one = (c) => { const card = document.querySelector('a.card.' + c); const role = card.querySelector('.role'); const s = getComputedStyle(role); const [a, b] = [light(s.color), light(s.backgroundColor)].sort((x, y) => y - x);
        return { word: role.innerText.trim(), frame: getComputedStyle(card).boxShadow.includes(s.backgroundColor), reads: (a + 0.05) / (b + 0.05) >= 4.5, shape: role.querySelector('svg').innerHTML }; };
      return [one('prey'), one('predator'), getComputedStyle([...document.querySelectorAll('a.card')].find((c) => !c.querySelector('.role'))).boxShadow.includes('inset')];
    })()`);
    assert.deepEqual(r.slice(0, 2).map(({ word, frame, reads }) => [word, frame, reads]), [['Prey', true, true], ['Predator', true, true]]);
    assert.notEqual(r[0].shape, r[1].shape);
    assert.equal(r[2], false);
  }
  await browser.dark(false);
});

test('an empty cell on the wiki is shown as a gap on the life, not as neutral', async () => {
  const copy = mkdtempSync(join(tmpdir(), 'tama-role-'));
  try {
    for (const f of ['index.html', 'style.css', 'app.js', 'chart.js', 'drawings.js', 'sky.js', 'events.js', 'save.js', 'lab.js', 'settings.js', 'steps.js', 'plan.js', 'grow.js', 'breed.js', 'sim.js', 'fonts']) cpSync(join(root, f), join(copy, f), { recursive: true });
    writeFileSync(join(copy, 'data.js'), `${readFileSync(join(root, 'data.js'), 'utf8')}\nTAMA.drawn = true; TAMA.versions[0].fields[0].groups[0].adults[0].role = null;`);
    const url = pathToFileURL(join(copy, 'index.html')).href;
    await browser.open(`${url}#pink-land/meowtchi`);
    assert.ok((await words('.step'))[3].includes('Prey or predator: not on the wiki'));
    await browser.open(`${url}#field/land-field`);
    await pick('Neutral');
    assert.equal((await cards()).length, 12);
    assert.ok(!(await cards()).includes('Meowtchi'));
  } finally { rmSync(copy, { recursive: true, force: true }); }
});
