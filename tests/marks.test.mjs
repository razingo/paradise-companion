// Favourites and raised characters: the menu under a finger, the signs, the numbers, the filter and the page All fields.
import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { entry, faults, openSaves, page, root, saveOf, VERSIONS } from './saves.mjs';

let s;
before(async () => { s = await openSaves(); });
after(async () => { await s?.close(); });
beforeEach(async () => { await s.fresh(); });

const run = (what) => s.browser.run(what);
const touch = (type, x, y) => s.browser.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : [{ x, y }] });
const mouse = (type, x, y, button = 'left') => s.browser.send('Input.dispatchMouseEvent', { type, x, y, button, buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1 });
const middle = (selector) => run(`(() => { const e = document.querySelector(${JSON.stringify(selector)}); e.scrollIntoView({ block: 'center' }); const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; })()`);
const menuThere = () => run('new Promise((r) => { let n = 0; const look = () => (document.querySelector("#menu:not(.bye)") ? r(true) : (n += 1) > 80 ? r(false) : setTimeout(look, 25)); look(); })');
// Waits until what a finger has set off is saved.
const settled = () => run('(async () => { await new Promise((r) => setTimeout(r, 30)); await queue; await new Promise((r) => setTimeout(r, 30)); })()');
const PARTS = { fav: [-60, 40], had: [60, 40], both: [0, -70], queue: [0, 70], none: [0, 170] };
// Holds a character with a finger, drags to a part and lets go.
async function hold(selector, part) {
  const [x, y] = await middle(selector);
  await touch('touchStart', x, y);
  assert.ok(await menuThere(), `no menu at ${selector}`);
  const [cx, cy] = await run('[menu.x, menu.y]');
  await touch('touchMove', cx + PARTS[part][0] / 2, cy + PARTS[part][1] / 2);
  await touch('touchMove', cx + PARTS[part][0], cy + PARTS[part][1]);
  await touch('touchEnd');
  await settled();
}
const on = (names) => saveOf(Object.fromEntries(names.map((n) => [n, entry(true, 5)])));
async function openWith(names, address = '') {
  await s.put('save-1', on(names));
  await s.browser.open(page + address);
}
const signs = (selector) => run(`(() => { const p = document.querySelector(${JSON.stringify(selector)}).querySelector('.pic'); return [...p.querySelectorAll('i')].filter((i) => !i.hidden).map((i) => i.getAttribute('aria-label')); })()`);
const shownCards = () => run('[...document.querySelectorAll(".card, .tile")].filter((c) => c.offsetHeight).map((c) => c.querySelector("b").innerText)');
const sift = (what) => run(`document.querySelector('[data-sift="${what}"]').click()`);
const MEOW = 'a[href="#pink-land/meowtchi"]';

test('a held character opens a menu: the heart at the left, the tick at the right, both on top', async () => {
  for (const width of [390, 1200]) {
    await s.empty();
    await s.browser.size(width, 800);
    await s.browser.open(`${page}#pink-land`);
    await hold(MEOW, 'fav');
    assert.deepEqual(await s.values(), { 'favourite/meowtchi': true });
    assert.deepEqual(await signs(MEOW), ['favourite']);
    await hold(MEOW, 'had');
    assert.deepEqual(await s.values(), { 'favourite/meowtchi': true, 'raised/pink-land/meowtchi': true });
    await hold('a[href="#pink-land/gumax"]', 'both');
    assert.deepEqual(await signs('a[href="#pink-land/gumax"]'), ['favourite', 'raised']);
    // Let go outside of the parts, nothing happens.
    await hold('a[href="#pink-land/ratchi"]', 'none');
    assert.equal(Object.keys(await s.values()).length, 4);
    // The same part once more takes the mark away, and on top both go when both are there.
    await hold(MEOW, 'fav');
    await hold('a[href="#pink-land/gumax"]', 'both');
    assert.deepEqual(await s.values(), { 'favourite/meowtchi': false, 'raised/pink-land/meowtchi': true, 'favourite/gumax': false, 'raised/pink-land/gumax': false });
    assert.equal(await run('location.hash'), '#pink-land', 'holding opens no life');
  }
  await s.browser.reload();
  assert.deepEqual(await signs(MEOW), ['raised']);
  assert.deepEqual(faults(s.browser), []);
});

test('the parts of the menu say what they do, and what is on says Remove', async () => {
  await openWith(['favourite/meowtchi'], '#pink-land');
  const words = async (selector) => {
    const [x, y] = await middle(selector);
    await touch('touchStart', x, y);
    await menuThere();
    const r = await run('[...document.querySelectorAll("#menu [data-part]")].map((p) => p.textContent)');
    // Let go without dragging: the menu stays. Escape closes it.
    await touch('touchEnd');
    assert.equal(await run('Boolean(menu)'), true);
    for (const type of ['rawKeyDown', 'keyUp']) await s.browser.send('Input.dispatchKeyEvent', { type, key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    assert.equal(await run('Boolean(menu)'), false);
    return r;
  };
  assert.deepEqual(await words(MEOW), ['Both', 'Remove', 'Raised', 'Queue']);
  assert.deepEqual(await words('a[href="#pink-land/gumax"]'), ['Both', 'Favourite', 'Raised', 'Queue']);
  await s.put('save-1', on(['favourite/meowtchi', 'raised/pink-land/meowtchi']));
  await s.browser.reload();
  assert.deepEqual(await words(MEOW), ['Remove both', 'Remove', 'Remove', 'Queue']);
});

test('without dragging the menu stays, and a tap picks a part or closes it', async () => {
  await s.browser.open(`${page}#pink-land`);
  const [x, y] = await middle(MEOW);
  const tap = async (dx, dy) => { const [cx, cy] = await run('[menu.x, menu.y]'); await touch('touchStart', cx + dx, cy + dy); await touch('touchEnd'); await settled(); };
  await touch('touchStart', x, y);
  await menuThere();
  await touch('touchEnd');
  await tap(60, 40);
  assert.deepEqual(await s.values(), { 'raised/pink-land/meowtchi': true });
  await touch('touchStart', x, y);
  await menuThere();
  await touch('touchEnd');
  await tap(0, 160);
  assert.deepEqual([await run('Boolean(menu)'), await run('location.hash'), Object.keys(await s.values()).length], [false, '#pink-land', 1]);
});

test('when the phone takes the finger over, the menu stays, and a tap picks a part or closes it', async () => {
  await s.browser.size(390, 800);
  await s.browser.open(`${page}#pink-land`);
  const [x, y] = await middle(MEOW);
  // Android ends a long press for the page with this. So it is taken over right after the menu has opened.
  const taken = async () => { await touch('touchStart', x, y); assert.ok(await menuThere()); await touch('touchCancel'); await run('new Promise((r) => setTimeout(r, 300))'); };
  const tap = async (dx, dy) => { const [cx, cy] = await run('[menu.x, menu.y]'); await touch('touchStart', cx + dx, cy + dy); await touch('touchEnd'); await settled(); };
  await taken();
  assert.ok(await run('Boolean(menu)'), 'the menu is gone');
  await tap(60, 40);
  assert.deepEqual([await s.values(), await run('Boolean(menu)'), await run('location.hash')], [{ 'raised/pink-land/meowtchi': true }, false, '#pink-land']);
  await taken();
  await tap(0, 160);
  assert.deepEqual([await run('Boolean(menu)'), Object.keys(await s.values()).length, await run('location.hash')], [false, 1, '#pink-land']);
  // A finger that is taken over for scrolling, before the menu is there, opens none.
  await touch('touchStart', x, y);
  await touch('touchCancel');
  await run('new Promise((r) => setTimeout(r, 600))');
  assert.equal(await run('Boolean(menu)'), false);
});

test("the menu comes with the phone's own long press, also when that is earlier, and the phone opens none of its own", async () => {
  await s.browser.size(390, 800);
  await s.browser.open(`${page}#pink-land`);
  const [x, y] = await middle(MEOW);
  await touch('touchStart', x, y);
  // What Android sends at that moment, to the element under the finger.
  const r = await run(`(() => { const e = new PointerEvent('contextmenu', { bubbles: true, cancelable: true, pointerType: 'touch', clientX: ${x}, clientY: ${y} }); const under = document.elementFromPoint(${x}, ${y}); under.dispatchEvent(e); return [e.defaultPrevented, Boolean(menu), Boolean(under.closest('a[data-who]'))]; })()`);
  assert.deepEqual(r, [true, true, true]);
  await touch('touchCancel');
  await run('new Promise((r) => setTimeout(r, 600))');
  assert.deepEqual(await run('[Boolean(menu), document.querySelectorAll("#menu").length]'), [true, 1]);
  // A long press on the picture is one on the character, not on an image the phone has a menu for.
  assert.equal(await run(`(() => { const f = document.querySelector('${MEOW.replaceAll("'", '"')} .face').getBoundingClientRect(); closeMenu(); document.querySelector('#menu').remove(); return document.elementFromPoint(f.left + f.width / 2, f.top + f.height / 2).matches('img, svg, svg *'); })()`), false);
});

test('a finger that holds selects no words, neither on the card nor in the menu that comes under it', async () => {
  await s.browser.size(390, 800);
  await s.browser.open(`${page}#pink-land`);
  const [x, y] = await middle(MEOW);
  // Whether the browser may begin to select at an element.
  const begins = (q) => run(`(() => { const e = new Event('selectstart', { bubbles: true, cancelable: true }); document.querySelector(${JSON.stringify(q)}).dispatchEvent(e); return !e.defaultPrevented; })()`);
  assert.equal(await begins('.count'), true, 'elsewhere one can select');
  // Words that were selected before do not stay so under the menu, with the phone's offer to copy them.
  await run('getSelection().selectAllChildren(document.querySelector(".count")); 0');
  assert.ok((await run('getSelection().toString()')).length > 10);
  await touch('touchStart', x, y);
  assert.deepEqual([await begins('.count'), await begins('.card b')], [false, false], 'while a finger holds a character');
  assert.ok(await menuThere());
  assert.equal(await run('getSelection().toString()'), '');
  assert.deepEqual([await begins('#menu text'), await begins('.count')], [false, false]);
  await touch('touchCancel');
  assert.equal(await begins('#menu text'), false, 'the menu stays after the phone took the finger over');
  // Even with everything selected the words of the menu and of the cards are not among it.
  const all = await run('(() => { getSelection().selectAllChildren(document.body); const t = getSelection().toString(); getSelection().removeAllRanges(); return [t.includes("Both"), t.includes("Meowtchi"), t.includes("characters you can breed")]; })()');
  assert.deepEqual(all, [false, false, true]);
  await run('closeMenu(); new Promise((r) => setTimeout(r, 200))');
  assert.equal(await begins('.count'), true, 'and after it again');
});

test('a short tap opens the life, a finger that moves scrolls, and the mouse can hold too', async () => {
  await s.browser.size(390, 800);
  await s.browser.open(`${page}#pink-land`);
  let [x, y] = await middle(MEOW);
  await touch('touchStart', x, y);
  await touch('touchMove', x, y - 30);
  await touch('touchMove', x, y - 60);
  await run('new Promise((r) => setTimeout(r, 600))');
  assert.equal(await run('Boolean(menu) || Boolean(hold)'), false);
  await touch('touchEnd');
  [x, y] = await middle(MEOW);
  await touch('touchStart', x, y);
  await touch('touchEnd');
  await run('new Promise((r) => setTimeout(r, 100))');
  assert.equal(await run('location.hash'), '#pink-land/meowtchi');
  await s.browser.size(1200, 800);
  await s.browser.open(`${page}#pink-land`);
  [x, y] = await middle(MEOW);
  // The right button keeps the menu of the browser.
  await mouse('mousePressed', x, y, 'right');
  assert.equal(await run('Boolean(hold)'), false);
  await mouse('mouseReleased', x, y, 'right');
  // So does the control key on a Mac, where a browser may not say that it was the mouse.
  await mouse('mousePressed', x, y);
  assert.deepEqual(await run(`(() => { const e = new MouseEvent('contextmenu', { bubbles: true, cancelable: true }); document.querySelector('${MEOW.replaceAll("'", '"')}').dispatchEvent(e); return [e.defaultPrevented, Boolean(menu)]; })()`), [false, false]);
  // And the menu of the app does not come on top of it, while the button counts as pressed.
  await run('new Promise((r) => setTimeout(r, 600))');
  assert.equal(await run('Boolean(menu)'), false);
  await mouse('mouseReleased', x, y + 300);
  await mouse('mouseMoved', x, y);
  await mouse('mousePressed', x, y);
  assert.ok(await menuThere());
  const [cx, cy] = await run('[menu.x, menu.y]');
  await mouse('mouseMoved', cx - 60, cy + 40);
  await mouse('mouseReleased', cx - 60, cy + 40);
  await settled();
  assert.deepEqual([await s.values(), await run('location.hash')], [{ 'favourite/meowtchi': true }, '#pink-land']);
  // The next click opens the life as ever.
  await mouse('mousePressed', x, y);
  await mouse('mouseReleased', x, y);
  await run('new Promise((r) => setTimeout(r, 100))');
  assert.equal(await run('location.hash'), '#pink-land/meowtchi');
});

test('the menu stays inside the window, also for a character at its edge', async () => {
  await s.browser.size(320, 568);
  await s.browser.open(`${page}#all-fields`);
  const [x, y] = await middle('.tile');
  await touch('touchStart', x - 20, y);
  await menuThere();
  await run('new Promise((r) => setTimeout(r, 300))');
  const box = await run('(() => { const b = [...document.querySelectorAll("#menu .area")].map((e) => e.getBoundingClientRect()); return [Math.min(...b.map((r) => r.left)) >= 0, Math.max(...b.map((r) => r.right)) <= innerWidth, Math.min(...b.map((r) => r.top)) >= 0, Math.max(...b.map((r) => r.bottom)) <= innerHeight]; })()');
  assert.deepEqual(box, [true, true, true, true]);
  await touch('touchEnd');
});

test('the heart stands left of every character, the tick right, prey and predator lower left, all of one size', async () => {
  const names = [...VERSIONS.map((v) => `raised/${v}/mametchi`), 'favourite/gumax', 'raised/pink-land/gumax', 'favourite/meowtchi', 'raised/pink-land/meowtchi'].filter((n) => !/orange|white/.test(n));
  for (const [address, gumax, own] of [['#pink-land', 'a[href="#pink-land/gumax"]', false], ['#all-fields', 'a[href="#field/land-field/gumax"]', true], ['#pink-land/chart/land-field', 'a[href="#pink-land/gumax"]', true], ['#field/land-field/chart', 'a[href="#field/land-field/gumax"]', true]]) {
    for (const width of [320, 1200]) {
      await s.browser.size(width, 800);
      await openWith(names, address);
      const r = await run(`(() => {
        const e = document.querySelector(${JSON.stringify(gumax)});
        e.querySelector('.face').style.animation = 'none';
        const b = (q) => { const x = e.querySelector(q)?.getBoundingClientRect(); return x && { x: x.left + x.width / 2, y: x.top + x.height / 2, size: Math.round(x.width) }; };
        const [face, fav, had, kind] = ['.face', '.fav', '.had', '.pic .mark'].map(b);
        const quarter = face.size / 4;
        return { left: fav.x < face.x - quarter && fav.y < face.y, right: had.x > face.x + quarter && had.y < face.y, kind: kind ? kind.x < face.x - quarter && kind.y > face.y : null, sizes: [...new Set([fav, had, kind].filter(Boolean).map((x) => x.size))], grey: Number(getComputedStyle(e.querySelector('.face')).opacity) < 0.6 };
      })()`);
      assert.deepEqual(r, { left: true, right: true, kind: own ? true : null, sizes: [24], grey: true }, `${address} ${width}`);
    }
  }
});

test('a card names the other versions one has raised a character on, and a life has three buttons', async () => {
  await openWith(['raised/blue-water/meowtchi', 'raised/purple-sky/meowtchi'], '#pink-land');
  assert.match(await s.said(MEOW), /Raised on Blue Water and Purple Sky$/);
  assert.deepEqual(await signs(MEOW), []);
  await s.browser.open(`${page}#pink-land/meowtchi`);
  assert.equal(await s.said('.mine'), 'Favourite Raised on Pink Land Queue');
  assert.equal(await s.said('.mine + .elsewhere'), 'Raised on Blue Water and Purple Sky');
  await s.press('[data-mark="had"]');
  await s.press('[data-mark="fav"]');
  assert.equal(await s.said('.mine + .elsewhere'), 'Also raised on Blue Water and Purple Sky');
  assert.deepEqual(await run('[...document.querySelectorAll("[data-mark]")].map((b) => b.getAttribute("aria-pressed"))'), ['true', 'true', null]);
  const v = await s.values();
  assert.deepEqual([v['favourite/meowtchi'], v['raised/pink-land/meowtchi']], [true, true]);
  await s.press('[data-mark="had"]');
  assert.equal((await s.values())['raised/pink-land/meowtchi'], false);
});

test('where several versions have a field, a window asks on which of them, and a special character is ticked at once', async () => {
  await s.browser.size(390, 800);
  await s.browser.open(`${page}#field/land-field`);
  const mame = 'a[href="#field/land-field/mametchi"]';
  await hold(mame, 'had');
  assert.equal(await s.said('dialog'), 'On which versions have you raised Mametchi? Pink Land Blue Water Purple Sky Jade Forest Done');
  await s.press('[data-raised="raised/blue-water/mametchi"]');
  await s.press('[data-raised="raised/jade-forest/mametchi"]');
  assert.deepEqual(await run('[...document.querySelectorAll(".toy")].map((b) => b.getAttribute("aria-pressed"))'), ['false', 'true', 'false', 'true']);
  await s.press('dialog [data-keep="close"]');
  assert.deepEqual(await s.values(), { 'raised/blue-water/mametchi': true, 'raised/jade-forest/mametchi': true });
  assert.deepEqual(await signs(mame), ['raised']);
  assert.match(await s.said(mame), /Raised on Blue Water and Jade Forest$/);
  // Both makes it a favourite and asks as well. It takes nothing away.
  await hold(mame, 'both');
  assert.equal((await s.values())['favourite/mametchi'], true);
  assert.match(await s.said('dialog'), /^On which versions/);
  await s.press('dialog [data-keep="close"]');
  await hold(mame, 'both');
  await s.press('dialog [data-keep="close"]');
  assert.equal((await s.values())['favourite/mametchi'], true);
  await hold('a[href="#field/land-field/chodracotchi"]', 'had');
  assert.deepEqual([await run('Boolean(document.querySelector("dialog[open]"))'), (await s.values())['raised/pink-land/chodracotchi']], [false, true]);
  // The page of the life does the same.
  await s.browser.open(`${page}#field/land-field/mametchi`);
  assert.equal(await s.said('.mine'), 'Favourite Raised Queue');
  await s.press('[data-mark="had"]');
  assert.match(await s.said('dialog'), /Pink Land Blue Water Purple Sky Jade Forest Done$/);
  await s.browser.open(`${page}#field/cosmic-planet/mimimimitchi`);
  assert.equal(await s.said('.mine'), 'Favourite Raised on Neon Planets Queue');
});

test('All fields shows everybody in small, counts each once, and its window has every version', async () => {
  await s.browser.size(390, 800);
  await openWith(['raised/neon-planets/mametchi', 'favourite/mametchi', 'raised/pink-land/gumax'], '#all-fields');
  assert.deepEqual(await run('[document.querySelectorAll(".tile").length, document.querySelectorAll(".band").length, new Set([...document.querySelectorAll(".tile")].map((t) => t.dataset.who)).size]'), [151 + 22, 9, 129 + 22]);
  assert.equal(await s.said('.far'), 'You raised 2 of 129');
  // Mametchi lives in the Land Field and on the Tamagotchi Planet, and has its signs under both.
  for (const at of ['land-field', 'tamagotchi-planet']) assert.deepEqual(await signs(`a[href="#field/${at}/mametchi"]`), ['favourite', 'raised'], at);
  await hold('a[href="#field/land-field/mametchi"]', 'had');
  assert.equal(await s.said('dialog'), 'On which versions have you raised Mametchi? Pink Land Blue Water Purple Sky Jade Forest Neon Planets Done');
  await s.press('dialog [data-keep="close"]');
  await sift('favourite');
  assert.deepEqual(await shownCards(), ['Mametchi', 'Mametchi']);
  assert.equal(await run('[...document.querySelectorAll(".band")].filter((b) => b.offsetHeight).length'), 2);
  // A life opened from there leads back, to the same picks and the same place.
  await run('document.querySelector(\'a[href="#field/tamagotchi-planet/mametchi"]\').click(); new Promise((r) => setTimeout(r, 80))');
  assert.equal(await s.said('.back'), 'Back to All fields');
  assert.equal(await s.said('.mine'), 'Favourite Raised Queue');
  await s.press('[data-mark="had"]');
  assert.match(await s.said('dialog'), /Pink Land Blue Water Purple Sky Jade Forest Neon Planets Done$/);
  await s.press('dialog [data-keep="close"]');
  await run('document.querySelector(".back").click(); new Promise((r) => setTimeout(r, 80))');
  assert.deepEqual([await run('location.hash'), await shownCards(), await run('document.activeElement.getAttribute("href")')], ['#all-fields', ['Mametchi', 'Mametchi'], '#field/tamagotchi-planet/mametchi']);
  // Opened from the welcome page it starts with everybody.
  await run('location.hash = ""; new Promise((r) => setTimeout(r, 80))');
  await run('document.querySelector(".everyone").click(); new Promise((r) => setTimeout(r, 80))');
  assert.equal((await shownCards()).length, 151 + 22);
  assert.deepEqual(faults(s.browser), []);
});

test('the numbers and the four buttons of the filter work together', async () => {
  await openWith(['raised/pink-land/meowtchi', 'raised/pink-land/gumax', 'raised/pink-land/eagletchi', 'raised/blue-water/ratchi', 'favourite/gumax', 'favourite/ratchi'], '#pink-land');
  assert.equal(await s.said('.far'), 'You raised 3 of 49');
  assert.deepEqual(await run('[...document.querySelectorAll(".some")].map((e) => e.innerText)'), ['2 of 17 raised', '0 of 16 raised', '1 of 16 raised']);
  const words = () => run('[...document.querySelectorAll(".filter .label")].map((e) => e.innerText.replace(/\\s+/g, " "))');
  const pressed = () => run('[...document.querySelectorAll(".filter button")].map((b) => b.getAttribute("aria-pressed") === "true")');
  assert.deepEqual([await words(), await pressed()], [['All', 'Favourites', 'Raised or missing', 'Any kind'], [true, false, false, false]]);
  await sift('raised');
  assert.deepEqual([await words(), await pressed(), await shownCards()], [['All', 'Favourites', 'Raised', 'Any kind'], [false, false, true, false], ['Meowtchi', 'Gumax', 'Eagletchi']]);
  // Who cannot be marked is only there with everybody, and a field without anybody left goes.
  assert.deepEqual(await run('[...document.querySelectorAll(".field h2")].filter((h) => h.offsetHeight).map((h) => h.innerText.split("\\n")[0].replace(/ (start|unlocks).*$/i, ""))'), ['Land Field', 'Sky Field']);
  await sift('kind');
  assert.deepEqual([(await words())[3], await shownCards()], ['Predator', ['Gumax', 'Eagletchi']]);
  await sift('favourite');
  assert.deepEqual(await shownCards(), ['Gumax']);
  await sift('raised');
  assert.deepEqual([(await words())[2], await shownCards(), await s.said('.nobody')], ['Missing', [], 'No character fits these buttons.']);
  await sift('kind');
  await sift('kind');
  assert.deepEqual([(await words())[3], await shownCards()], ['Prey', ['Ratchi']]);
  await sift('kind');
  await sift('raised');
  assert.deepEqual([await words(), await shownCards()], [['All', 'Favourites', 'Raised or missing', 'Any kind'], ['Gumax', 'Ratchi']]);
  await sift('all');
  assert.equal((await shownCards()).length, 50);
  // One that is marked while only the missing ones show goes at once.
  await sift('raised');
  await sift('raised');
  assert.equal((await shownCards()).length, 46);
  await run('setMarks([["raised/pink-land/ratchi", true]])');
  assert.ok(!(await shownCards()).includes('Ratchi'));
  assert.equal(await s.said('.far'), 'You raised 4 of 49');
  // The picks stay for all fields of the version, and go when one comes from the welcome page.
  await run('location.hash = "#pink-land/list/sky-field"; new Promise((r) => setTimeout(r, 80))');
  assert.deepEqual([(await words())[2], (await shownCards()).length], ['Missing', 15]);
  await run('location.hash = ""; new Promise((r) => setTimeout(r, 80))');
  await run('document.querySelector(".version[data-version=pink-land]").click(); new Promise((r) => setTimeout(r, 80))');
  assert.equal((await shownCards()).length, 50);
});

test('the filter says why nobody is left', async () => {
  await s.browser.open(`${page}#pink-land`);
  await sift('favourite');
  assert.deepEqual([await s.said('.nobody'), await shownCards()], ['No favourites here yet.', []]);
  await sift('all');
  await sift('raised');
  assert.equal(await s.said('.nobody'), 'Nobody raised here yet.');
  const all = await run('adultsOf(TAMA.versions[0]).map((a) => "raised/pink-land/" + a.id)');
  await openWith(all, '#pink-land');
  assert.deepEqual([await s.said('.far'), await run('document.querySelector(".far i i").style.width')], ['You raised 49 of 49', '100%']);
  await run('places["pink-land sift"] = { raised: 2 }; showSift("pink-land")');
  assert.equal(await s.said('.nobody'), 'You have raised everybody here.');
});

test('the buttons of the filter keep one size, whatever they show, on every page and screen', async () => {
  const pages = [...VERSIONS.map((v) => `#${v}`), '#field/new-tamagotchi-planet', '#all-fields'];
  for (const width of [320, 360, 390, 699, 700, 900, 1200]) {
    await s.browser.size(width, 800);
    for (const address of width === 320 || width === 1200 ? pages : ['#neon-planets', '#all-fields']) {
      await s.browser.open(page + address);
      // From the top, as an earlier visit may have left the page further down. A page with nobody left is short and would pull it up.
      await run('scrollTo(0, 0)');
      const r = await run(`(() => {
        const look = () => [...document.querySelectorAll('.filter button')].map((b) => { const q = b.getBoundingClientRect(); const cut = [...b.querySelectorAll('.label, .signs, .steps-of')].some((x) => { const y = x.getBoundingClientRect(); return x.scrollWidth > x.clientWidth + 1 || y.right > q.right + 1 || y.bottom > q.bottom || y.top < q.top; }); return [q.left, q.top, q.width, q.height].map(Math.round).join() + (cut ? ' cut' : ''); }).join(' | ');
        const filter = document.querySelector('.filter');
        // On the page of a version the filter is the last of the parts that stay during a swipe.
        const below = () => Math.round((filter.nextElementSibling ?? filter.parentNode.nextElementSibling).getBoundingClientRect().top);
        const seen = new Set([look() + below()]);
        for (const what of ['favourite', 'raised', 'raised', 'raised', 'kind', 'kind', 'kind', 'kind', 'all']) { document.querySelector('[data-sift="' + what + '"]').click(); seen.add(look() + below()); }
        return [...seen];
      })()`);
      assert.equal(r.length, 1, `${address} ${width}: ${r.join('\n')}`);
      assert.doesNotMatch(r[0], /cut/, `${address} ${width}`);
    }
  }
});

test('the growth chart marks the raised ones of its version, says so, and has the menu too', async () => {
  await openWith(['raised/pink-land/mametchi', 'raised/blue-water/gumax'], '#pink-land/chart/land-field');
  const had = () => run('[...document.querySelectorAll(".adult")].filter((a) => !a.querySelector(".had").hidden).map((a) => a.dataset.who)');
  assert.deepEqual(await had(), ['mametchi']);
  assert.match(await s.said('.key'), /You have raised it/);
  await hold('a[href="#pink-land/ratchi"]', 'had');
  assert.deepEqual(await had(), ['ratchi', 'mametchi']);
  // On the chart of a field by itself one of its versions is enough.
  await s.browser.open(`${page}#field/land-field/chart`);
  assert.deepEqual((await had()).sort(), ['gumax', 'mametchi', 'ratchi']);
  assert.deepEqual(faults(s.browser), []);
});

test('a save of 1.4.0 opens with everything in it, and what it has marked counts', async () => {
  // The save as 1.4.0 has it, with a favourite it did not know yet and kept.
  const old = JSON.parse(readFileSync(new URL('saves/1.4.0.json', `file:///${root.replaceAll('\\', '/')}tests/`), 'utf8'));
  await s.put('save-1', old);
  await s.browser.open(`${page}#pink-land`);
  assert.deepEqual(await signs(MEOW), ['favourite']);
  await hold(MEOW, 'had');
  const now = await s.kept('save-1');
  assert.deepEqual(now, { ...old, entries: { ...old.entries, 'raised/pink-land/meowtchi': now.entries['raised/pink-land/meowtchi'] } });
  assert.deepEqual([await s.ticked(), now.later], [[], { kept: true }]);
  await s.browser.open(page);
  assert.deepEqual(await s.ticked(), ['jade-forest']);
});

test('a hint tells about holding, and only of the queue once somebody has marked one, until the first is queued', async () => {
  for (const address of ['#pink-land', '#field/land-field', '#all-fields', '#pink-land/chart/land-field']) {
    await s.empty();
    await s.browser.open(page + address);
    assert.equal(await s.said('.hold-hint:not([hidden])'), 'Press and hold a character to mark it or to put it into your queue.', address);
    await run('setMarks([["favourite/mametchi", true]])');
    assert.equal(await s.said('.hold-hint:not([hidden])'), 'Press and hold a character to put it into your queue.', address);
    await run('editQueue(() => ["pink-land/mametchi"])');
    assert.equal(await s.said('.hold-hint:not([hidden])'), '', address);
    // It does not come back when the queue is empty again, and is not there for a moment either when a page opens.
    await run('editQueue(() => [])');
    assert.deepEqual([await s.said('.hold-hint:not([hidden])'), await run('hint().includes("hidden")')], ['', true], address);
  }
});

test('when nothing can be saved, a window says so at the first mark and only then', async () => {
  await s.browser.open(`${page}#pink-land/meowtchi`);
  await run('IDBFactory.prototype.open = () => { throw new DOMException("no", "SecurityError"); }; 0');
  await s.press('[data-mark="fav"]');
  assert.equal(await s.said('dialog'), 'This browser does not let the app save. What you tick, enter or queue is gone when you close the page. Close');
  await s.press('dialog [data-keep="close"]');
  assert.equal(await run('document.querySelector("[data-mark=fav]").getAttribute("aria-pressed")'), 'true');
  await s.press('[data-mark="had"]');
  assert.equal(await run('Boolean(document.querySelector("dialog[open]"))'), false);
  // A save of a newer version is never written to.
  await s.browser.open(page);
  await s.put('save-2', { anything: 1 });
  await s.browser.open(`${page}#pink-land/meowtchi`);
  await s.press('[data-mark="fav"]');
  assert.match(await s.said('dialog'), /^This save comes from a newer version of the app\./);
});

test('when nothing can be saved, the window with the versions still comes and says so itself', async () => {
  await s.browser.open(`${page}#field/land-field`);
  await run('IDBFactory.prototype.open = () => { throw new DOMException("no", "SecurityError"); }; 0');
  await hold('a[href="#field/land-field/mametchi"]', 'both');
  assert.match(await s.said('dialog'), /^On which versions have you raised Mametchi\? .* This browser does not let the app save\. What you tick, enter or queue is gone when you close the page\. Done$/);
  await s.press('[data-raised="raised/pink-land/mametchi"]');
  assert.match(await s.said('dialog'), /^On which versions/);
  await s.press('dialog [data-keep="close"]');
  assert.deepEqual(await signs('a[href="#field/land-field/mametchi"]'), ['favourite', 'raised']);
  await s.press('#look');
  assert.equal(await run('Boolean(document.querySelector("dialog[open]"))'), false);
});

test('on an iPhone the warning comes before the first mark too', async () => {
  const { userAgent } = await s.browser.send('Browser.getVersion');
  await s.browser.send('Emulation.setUserAgentOverride', { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Mobile/15E148 Safari/604.1' });
  try {
    await s.browser.open(`${page}#field/land-field/mametchi`);
    await s.press('[data-mark="had"]');
    assert.match(await s.said('dialog'), /^Before you save here/);
    assert.deepEqual(await s.values(), {});
    // After it comes the window with the versions.
    await s.press('[data-keep="anyway"]');
    assert.match(await s.said('dialog'), /^On which versions have you raised Mametchi\?/);
  } finally { await s.browser.send('Emulation.setUserAgentOverride', { userAgent }); }
});

test('what another tab marks shows here too', async () => {
  await s.browser.open(page);
  const tab = await s.otherTab(page);
  try {
    await s.go('#pink-land');
    await tab.run('(async () => { await setMarks([["raised/pink-land/meowtchi", true]]); return true; })()');
    await run('new Promise((r) => { let n = 0; const look = () => (raisedOn("meowtchi").length || (n += 1) > 100 ? r() : setTimeout(look, 20)); look(); })');
    assert.deepEqual([await signs(MEOW), await s.said('.far')], [['raised'], 'You raised 1 of 49']);
  } finally { await tab.close(); }
});

test('the button All fields shows one field after the other, and its kid stays whole from the jump to the way out', async () => {
  for (const width of [390, 1200]) {
    await s.browser.size(width, 900);
    await s.browser.open(page);
    if (width === 390) await run('document.querySelector("[data-way=place]").click()');
    const r = await run(`new Promise((yes) => {
      const tile = document.querySelector('.everyone'); const walker = tile.querySelector('.walker');
      const fields = []; let high = 1e9; let last = ''; let early = false; let kids = new Set();
      const look = () => {
        const box = tile.getBoundingClientRect(); const w = walker.getBoundingClientRect();
        const name = [...tile.querySelectorAll('.ground.in [data-place]')].at(-1)?.dataset.place;
        const there = walker.matches('.there');
        // The next field may not come while the kid is still to be seen.
        if (name !== last) { if (last && there && w.left < box.right) early = true; fields.push(name); last = name; }
        if (there) { high = Math.min(high, w.top - box.top); kids.add(name + ': ' + walker.querySelector('.face').dataset.name); }
        if (fields.length > 1) yes({ fields, high, early, kids: [...kids], own: [...kids].every((k) => { const [f, n] = k.split(': '); return lands.find((l) => l.f.name === f).f.kid.name === n; }) }); else requestAnimationFrame(look);
      };
      look();
    })`);
    assert.equal(new Set(r.fields).size, 2, `${width}: ${r.fields}`);
    assert.ok(r.high >= 0, `the kid jumps ${-r.high} over the edge`);
    assert.deepEqual([r.early, r.own, r.kids.length], [false, true, 1], `${width}: ${r.kids}`);
  }
});

test('with less motion All fields stands still with its kid', async () => {
  await s.browser.stillness(true);
  try {
    await s.browser.open(page);
    const look = () => run('[document.querySelectorAll(".everyone .ground.in .scene").length, document.querySelector(".everyone .walker").matches(".there"), document.querySelector(".everyone .ground.in .scene").dataset.place, document.getAnimations().length]');
    const first = await look();
    assert.deepEqual([first[0], first[1], first[3]], [1, true, 0]);
    await run('new Promise((r) => setTimeout(r, 2600))');
    assert.deepEqual(await look(), first);
  } finally { await s.browser.stillness(false); }
});

test('what is new fits from 320 wide up, can be read in both looks, and its buttons are big enough', async () => {
  await s.put('save-1', on(['favourite/mametchi', 'raised/pink-land/mametchi', 'raised/blue-water/mametchi', 'raised/purple-sky/mametchi', 'raised/jade-forest/mametchi', 'raised/neon-planets/mametchi']));
  for (const [width, height] of [[320, 568], [390, 844], [844, 390], [1200, 900]]) {
    await s.browser.size(width, height);
    for (const dark of [false, true]) {
      await s.browser.dark(dark);
      for (const address of ['', '#all-fields', '#pink-land', '#field/land-field', '#pink-land/mametchi', '#field/land-field/mametchi']) {
        await s.browser.open(page + address);
        if (address.endsWith('field/mametchi')) await s.press('[data-mark="had"]');
        const r = await run(`(() => {
          const light = (c) => c.match(/[\\d.]+/g).map(Number).slice(0, 3).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
          const ratio = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
          const style = (e) => getComputedStyle(document.querySelector(e));
          const pairs = [['.tile b', '.tile'], ['.card .elsewhere', '.card'], ['.mine .fav', '.mine .fav'], ['.some', '.some']].filter(([a]) => document.querySelector(a));
          return {
            wide: document.documentElement.scrollWidth > innerWidth,
            small: [...document.querySelectorAll('.mine button, .filter button, dialog[open] button, .everyone, .tile')].filter((b) => b.offsetHeight && b.offsetHeight < 44).map((b) => b.className),
            weak: pairs.filter(([a, b]) => ratio(style(a).color, style(b).backgroundColor) < 4.5).map(([a]) => a),
            out: [...document.querySelectorAll('dialog[open]')].some((d) => { const q = d.getBoundingClientRect(); return q.left < 0 || q.right > innerWidth || q.top < 0 || q.bottom > innerHeight; }),
          };
        })()`);
        assert.deepEqual(r, { wide: false, small: [], weak: [], out: false }, `${address} ${width} ${dark}`);
      }
    }
  }
  await s.browser.dark(false);
});
