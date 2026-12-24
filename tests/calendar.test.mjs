// The events of the toy: which day has which, what comes next, and the page of the calendar.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { openBrowser } from './browser.mjs';
import { faults } from './saves.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const page = pathToFileURL(join(root, 'index.html')).href;

let browser;
before(async () => { browser = await openBrowser(); });
after(async () => { await browser?.close(); });

const plain = (text) => text.replace(/\s+/g, ' ').trim();
const said = async (selector) => plain(await browser.run(`document.querySelector(${JSON.stringify(selector)})?.innerText ?? ''`));
// Opens a page at a made-up moment.
async function openAt(moment, address = '#calendar', zone = 'Europe/Warsaw') {
  const end = await browser.clock(moment, zone);
  await browser.open(page + address);
  await end();
}
// What the functions say about a moment, with their days and hours as numbers of the local clock.
const ask = (expression) => browser.run(`(() => {
  const when = (d) => [d.getFullYear(), d.getMonth() + 1, d.getDate(), d.getHours(), d.getMinutes()].join(' ');
  return ${expression};
})()`);
const next = (moment, devices = [], birthday = '') => ask(`(() => { const n = nextUp(new Date('${moment}'), eventsFor(${JSON.stringify(devices)}, '${birthday}')); return [when(n.start), ...n.events.map((e) => e.name)]; })()`);
const now = (moment, devices = [], birthday = '') => ask(`onNow(new Date('${moment}'), eventsFor(${JSON.stringify(devices)}, '${birthday}')).map((r) => [r.event.name, when(r.end)])`);

test('the next event is the right one at any time of the year', async () => {
  await openAt('2026-12-20T10:30');
  const cases = [
    ['2026-12-20T10:30', '2026 12 21 0 0', 'Shooting stars'],
    ['2026-12-21T00:00', '2026 12 24 0 0', 'A present from Santaclautchi'],
    ['2026-12-24T12:00', '2026 12 25 0 0', 'Special cake', 'Food sale'],
    ['2026-12-30T08:00', '2027 1 1 0 0', "New Year's Day"],
    ['2026-12-31T23:59', '2027 1 1 0 0', "New Year's Day"],
    ['2027-01-01T00:00', '2027 1 5 0 0', 'Food sale'],
    ['2026-11-30T09:00', '2026 12 1 0 0', 'Santaclautchi in space'],
    ['2026-11-21T09:00', '2026 11 23 0 0', 'Tamagotchi Day'],
    // February has no 29th and no 30th, but a leap year has the first of them.
    ['2027-02-28T09:00', '2027 3 5 0 0', 'Food sale'],
    ['2028-02-28T09:00', '2028 2 29 10 0', 'Meteor shower', 'Blackholetchi'],
    // The herd comes at 5 PM, the meteorite between 10 AM and 7 PM.
    ['2026-06-13T16:59', '2026 6 13 17 0', 'Dododotchi stampede'],
    ['2026-06-13T17:00', '2026 6 14 0 0', 'Shooting stars'],
    ['2026-06-19T09:59', '2026 6 19 10 0', 'Meteor shower', 'Blackholetchi'],
    ['2026-06-19T10:00', '2026 6 20 0 0', 'Toy sale'],
  ];
  for (const [moment, ...wanted] of cases) assert.deepEqual(await next(moment), wanted, moment);
});

test('what is on now ends when it should', async () => {
  await openAt('2026-12-20T10:30');
  const cases = [
    ['2026-12-20T10:30', ['Toy sale', '2026 12 21 0 0'], ['Santaclautchi in space', '2026 12 24 0 0']],
    ['2026-12-22T10:30', ['Santaclautchi in space', '2026 12 24 0 0']],
    ['2026-06-19T09:59'],
    ['2026-06-19T10:00', ['Meteor shower', '2026 6 19 19 0'], ['Blackholetchi', '2026 6 19 19 0']],
    ['2026-06-19T19:00'],
    ['2026-06-13T16:59'],
    ['2026-06-13T23:59', ['Dododotchi stampede', '2026 6 14 0 0']],
    ['2026-06-12T12:00'],
  ];
  for (const [moment, ...wanted] of cases) assert.deepEqual(await now(moment), wanted, moment);
});

test('the events fit the devices one has', async () => {
  await openAt('2026-12-20T10:30');
  const names = async (devices) => (await next('2026-06-19T08:00', devices)).slice(1);
  assert.deepEqual(await names([]), ['Meteor shower', 'Blackholetchi']);
  assert.deepEqual(await names(['pink-land']), ['Meteor shower']);
  assert.deepEqual(await names(['neon-planets']), ['Blackholetchi']);
  assert.deepEqual(await names(['neon-planets', 'jade-forest']), ['Meteor shower', 'Blackholetchi']);
});

test('the birthday is an event, and one on 29 February stands on the 28th in other years', async () => {
  await openAt('2026-12-20T10:30');
  assert.deepEqual(await next('2026-03-01T12:00', [], '03-02'), ['2026 3 2 0 0', 'Your birthday']);
  assert.deepEqual(await next('2027-02-27T12:00', [], '02-29'), ['2027 2 28 0 0', 'Your birthday', 'Shooting stars']);
  assert.deepEqual(await next('2028-02-28T12:00', [], '02-29'), ['2028 2 29 0 0', 'Your birthday']);
  assert.deepEqual(await now('2028-02-28T12:00', [], '02-29'), [['Shooting stars', '2028 2 29 0 0']]);
});

test('the countdown is right when the clocks change', async () => {
  // In Warsaw the night before 28 March 2027 has an hour less, and the one before 25 October 2026 an hour more.
  await openAt('2027-03-27T12:00');
  assert.equal(await browser.run('(nextUp(new Date(), eventsFor([], "")).start - new Date("2027-03-27T12:00")) / 36e5'), 12);
  assert.equal(await browser.run('(nextUp(new Date("2027-03-28T01:00"), eventsFor(["pink-land"], "")).start - new Date("2027-03-28T01:00")) / 36e5'), 32);
  assert.equal(await browser.run('(nextUp(new Date("2026-10-24T12:00"), eventsFor([], "")).start - new Date("2026-10-24T12:00")) / 36e5'), 12);
});

test('the days and the facts of the events are those of the wiki', async () => {
  await openAt('2026-12-20T10:30');
  const article = readFileSync(join(root, 'source/article.txt'), 'utf8');
  const part = article.slice(article.indexOf('=== Monthly Events ==='), article.indexOf('=== Emergencies ==='));
  const rows = part.replaceAll('\r', '').split('\n|-\n').map((row) => row.match(/^\|(?: rowspan="2" \|)?(.+)\n\|([^}].+)/)).filter(Boolean).map(([, when, what]) => [when, what]);
  const wiki = {
    "User's Birthday": 'Shirotama', 'January 1st': '1000', 'November 23rd': 'UFO', 'December 1st to 23rd': 'Rednosetchi', 'December 24th': 'present', 'December 25th': 'cake',
    '5th, 15th and 25th of every month': '50% off Food and Snacks', '10th, 20th and 30th of every month': '50% off Outdoor Toys and Deco Items',
    '7th, 14th, 21st, and 28th of every month': 'Shooting stars', '9th, 19th, and 29th of every month': 'meteorite', '13th of every month at 5 PM': 'Dododotchi',
  };
  // A new or changed row on the wiki has to be worked into events.js by hand, and then here.
  assert.deepEqual(rows.map(([when]) => when), Object.keys(wiki));
  for (const [when, what] of rows) if (wiki[when]) assert.ok(what.includes(wiki[when]), when);
  assert.match(part, /All versions except Neon Planets[\s\S]+\[\[Blackholetchi\]\].+Neon Planets version only/);
  // The same days, counted over a whole leap year in the app.
  const days = await browser.run(`(() => {
    const seen = {};
    for (let d = new Date(2028, 0, 1); d.getFullYear() === 2028; d = new Date(2028, d.getMonth(), d.getDate() + 1)) {
      for (const { event } of runsOn(d, eventsFor([], '05-06'))) (seen[event.name] ??= []).push((d.getMonth() + 1) + '/' + d.getDate());
    }
    return seen;
  })()`);
  const monthly = (...list) => Array.from({ length: 12 }, (_, m) => list.filter((d) => d <= new Date(2028, m + 1, 0).getDate()).map((d) => `${m + 1}/${d}`)).flat();
  assert.deepEqual(days, {
    'Your birthday': ['5/6'], "New Year's Day": ['1/1'], 'Tamagotchi Day': ['11/23'], 'Santaclautchi in space': Array.from({ length: 23 }, (_, i) => `12/${i + 1}`),
    'A present from Santaclautchi': ['12/24'], 'Special cake': ['12/25'], 'Food sale': monthly(5, 15, 25), 'Toy sale': monthly(10, 20, 30), 'Shooting stars': monthly(7, 14, 21, 28),
    'Meteor shower': monthly(9, 19, 29), Blackholetchi: monthly(9, 19, 29), 'Dododotchi stampede': monthly(13),
  });
});

test('the calendar shows the next event with its countdown, what is on now, and the month', async () => {
  browser.errors.length = 0;
  await openAt('2026-12-20T10:30:00');
  assert.equal(await browser.run('document.querySelector("h1").innerText'), 'Calendar');
  assert.match(await said('.nextup'), /^Next event Tomorrow, Monday 21 December 0 days 13 h 29 min [45]\d s Shooting stars Shooting stars appear in the sky and you are asked to make a wish\. Choose yes to see a special animation\. With no, nothing more happens\.$/);
  assert.equal(await said('.onnow'), 'On now Toy sale today Outdoor Toys and Deco Items in the Shop are 50% off. Santaclautchi in space until 23 December You can see Santaclautchi and Rednosetchi travel through space.');
  assert.equal(await said('.leaf'), 'December 2026');
  const sheet = await browser.run(`(() => {
    const days = [...document.querySelectorAll('.day')];
    const column = (d) => Math.round((d.getBoundingClientRect().left - days[6].getBoundingClientRect().left) / days[0].getBoundingClientRect().width);
    return { many: days.length, first: column(days[0]), today: days.filter((d) => d.matches('.today')).map((d) => d.innerText.trim()), picked: days.filter((d) => d.getAttribute('aria-pressed') === 'true').map((d) => d.innerText.trim()), christmas: days[24].querySelectorAll('.event').length, empty: days[25].querySelectorAll('.event').length, name: days[24].getAttribute('aria-label') };
  })()`);
  // 1 December 2026 is a Tuesday, and weeks begin on Monday, which the 7th is.
  assert.deepEqual(sheet, { many: 31, first: 1, today: ['20'], picked: ['21'], christmas: 2, empty: 0, name: '25 December: Special cake, Food sale' });
  assert.match(await said('.picked'), /^Monday 21 December Shooting stars /);
  assert.deepEqual(faults(browser), []);
});

test('two events at the same moment stand below one countdown', async () => {
  await openAt('2026-06-19T08:00');
  assert.match(await said('.nextup'), /^Next events Today, Friday 19 June, 10 AM 0 days 1 h 59 min \d+ s Meteor shower not on Neon Planets A meteorite .+ 7 PM\. Blackholetchi only on Neon Planets Blackholetchi breathes .+ 7 PM\.$/);
  assert.equal(await browser.run('document.querySelector(".onnow")'), null);
  await openAt('2026-06-19T12:00');
  assert.match(await said('.onnow'), /^On now Meteor shower not on Neon Planets today until 7 PM /);
  await openAt('2026-06-13T18:00');
  assert.match(await said('.onnow'), /^On now Dododotchi stampede today A herd /);
});

test('one can leaf through the months and look at a day', async () => {
  await openAt('2026-12-20T10:30');
  const press = (selector) => browser.run(`document.querySelector(${JSON.stringify(selector)}).click()`);
  await press('[data-leaf="1"]');
  assert.equal(await said('.leaf'), 'January 2027');
  assert.equal(await browser.run('document.activeElement.dataset.leaf'), '1');
  await press('[data-day="13"]');
  assert.match(await said('.picked'), /^Wednesday 13 January Dododotchi stampede at 5 PM A herd/);
  assert.equal(await browser.run('document.activeElement.dataset.day'), '13');
  await press('[data-day="9"]');
  assert.match(await said('.picked'), /^Saturday 9 January Meteor shower not on Neon Planets 10 AM to 7 PM A meteorite/);
  await press('[data-day="12"]');
  assert.equal(await said('.picked'), 'Tuesday 12 January No event on this day.');
  await press('[data-leaf="1"]');
  assert.equal(await browser.run('document.querySelectorAll(".day").length'), 28);
  for (let i = 0; i < 3; i += 1) await press('[data-leaf="-1"]');
  assert.equal(await said('.leaf'), 'November 2026');
});

test('when the countdown ends, the next event takes its place by itself', async () => {
  await openAt('2026-12-20T23:59:58');
  assert.match(await said('.nextup'), /Shooting stars/);
  await browser.run(`new Promise((r) => { const t = setInterval(() => { if (document.querySelector('.nextup').innerText.includes('present')) { clearInterval(t); r(); } }, 50); setTimeout(r, 6000); })`);
  assert.match(await said('.nextup'), /^Next event Thursday 24 December 2 days 23 h 59 min \d+ s A present from Santaclautchi/);
  assert.match(await said('.onnow'), /^On now Shooting stars today .+ Santaclautchi in space until 23 December/);
  assert.equal(await said('.day.today'), '21');
});

test('the welcome page names the next event and leads to the calendar', async () => {
  await openAt('2026-12-20T10:30', '');
  assert.equal(await said('#next'), 'Calendar Shooting stars tomorrow');
  await browser.run('document.querySelector("#next").click()');
  await browser.run('new Promise((r) => setTimeout(r, 50))');
  assert.equal(await browser.run('location.hash'), '#calendar');
  assert.equal(await browser.run('document.querySelector("h1").innerText'), 'Calendar');
  await openAt('2026-06-19T08:00', '');
  assert.equal(await said('#next'), 'Calendar Meteor shower Blackholetchi in 1 h');
  // On the days before it counts days, in the last hour minutes.
  for (const [moment, when] of [['2026-12-25T10:30', 'in 3 days'], ['2026-06-18T23:59', 'tomorrow'], ['2026-06-19T00:01', 'in 9 h'], ['2026-06-19T09:20', 'in 40 min'], ['2026-06-19T09:59', 'in 1 min']]) {
    await openAt(moment, '');
    assert.ok((await said('#next')).endsWith(` ${when}`), `${moment}: ${await said('#next')}`);
  }
});

test('the button of the calendar goes on by itself, without a new page', async () => {
  await openAt('2026-06-19T09:58:58', '');
  assert.match(await said('#next'), /in 2 min$/);
  await browser.run(`new Promise((r) => { const t = setInterval(() => { if (document.querySelector('#next').innerText.includes('in 1 min')) { clearInterval(t); r(); } }, 50); setTimeout(r, 6000); })`);
  assert.match(await said('#next'), /in 1 min$/);
});

test('the calendar and the three buttons of the welcome page fit at every size, in a wide font too, and their buttons are big enough', async () => {
  for (const [width, height] of [[320, 568], [390, 844], [844, 390], [820, 1180], [1200, 900]]) {
    await browser.size(width, height);
    for (const [moment, address] of [['2026-06-19T08:00', '#calendar'], ['2026-12-24T08:00', '#calendar'], ['2026-06-19T08:00', '']]) {
      await openAt(moment, address);
      for (const font of ['', 'Verdana, "DejaVu Sans"']) {
        await browser.run(`(() => { const s = new CSSStyleSheet(); s.replaceSync(${JSON.stringify(font ? `* { font-family: ${font} !important; }` : '')}); document.adoptedStyleSheets = [s]; })()`);
        const r = await browser.run(`({
          wide: document.documentElement.scrollWidth > innerWidth,
          small: [...document.querySelectorAll('#page button, #page .button, .trio')].filter((e) => e.offsetHeight && !e.closest('.top') && (e.offsetHeight < 44 || (e.offsetWidth < 44 && !e.matches('.day')))).map((e) => e.className),
          cut: [...document.querySelectorAll('.clock span, .trio b, .trio small, .nextup h2, .day, .leaf h2')].filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.className + e.innerText),
        })`);
        assert.ok(await browser.run('Boolean(document.querySelector(".nextup, .trio"))'));
        assert.deepEqual(r, { wide: false, small: [], cut: [] }, `${width} ${address} ${moment} ${font}`);
      }
    }
  }
  await browser.size(1200);
});

test('every event has its picture, and a drawing where that is missing', async () => {
  await openAt('2026-12-20T10:30');
  const r = await browser.run(`(async () => {
    const out = {};
    for (const e of eventsFor([], '01-14')) {
      const box = document.body.appendChild(document.createElement('div'));
      box.innerHTML = eventSign(e);
      for (const i of box.querySelectorAll('img')) i.src = 'images/not-there.webp';
      await new Promise((r) => setTimeout(r, 60));
      out[e.name] = [box.querySelectorAll('img').length, box.querySelectorAll('svg path').length > 1];
      box.remove();
    }
    return out;
  })()`);
  assert.equal(Object.keys(r).length, 12);
  for (const [name, found] of Object.entries(r)) assert.deepEqual(found, [0, true], name);
});

test('a second that passes leaves the numbers of the countdown where they are', async () => {
  // A press of the mouse that begins on a number and ends on another element is no click.
  await openAt('2026-12-20T10:30');
  const r = await browser.run('(async () => { const parts = [...document.querySelectorAll(".clock b")]; await new Promise((r) => setTimeout(r, 1300)); return [parts.length, parts.filter((p) => p.isConnected).length]; })()');
  assert.deepEqual(r, [4, 4]);
});

test('nothing is drawn anew, and so read out again, when nothing has changed', async () => {
  await openAt('2026-12-20T10:30');
  const r = await browser.run(`(() => {
    const before = ['.nextup', '.sheet', '.picked'].map((s) => document.querySelector(s));
    showEvents();
    const same = before.map((e) => e.isConnected);
    document.querySelector('[data-leaf="1"]').click();
    return { same, month: before[1].isConnected, day: before[2].isConnected, button: document.activeElement.getAttribute('aria-label'), live: document.querySelector('.picked').closest('[role=status]').id };
  })()`);
  assert.deepEqual(r, { same: [true, true, true], month: false, day: true, button: 'Month after January 2027', live: 'day' });
});

test('a day within something that lasts for weeks says so', async () => {
  await openAt('2026-12-20T10:30');
  assert.equal(await browser.run('document.querySelector(\'[data-day="2"]\').getAttribute("aria-label")'), '2 December: Santaclautchi in space');
  assert.equal(await browser.run('document.querySelector(\'[data-day="26"]\').getAttribute("aria-label")'), '26 December');
});

test('an event of a whole day has no hour, also where the clocks change at midnight', async () => {
  await openAt('2027-09-04T12:00', '#calendar', 'America/Santiago');
  assert.match(await said('.nextup'), /^Next event Tomorrow, Sunday 5 September 0 days/);
});

test('every month is equally high, so that nothing below it moves', async () => {
  for (const width of [320, 390, 820, 1200]) {
    await browser.size(width);
    await openAt('2026-12-20T10:30');
    // Christmas Day has three events then, the most a day can have.
    await browser.run('change((s) => setEntry(s.entries, "birthday", "12-25"))');
    const r = await browser.run(`(() => {
      const out = { sheet: [], below: [], days: [], cut: 0, first: [] };
      for (let i = 0; i < 16; i += 1) {
        const box = document.querySelector('.sheet').getBoundingClientRect();
        out.sheet.push(Math.round(box.height));
        out.below.push(Math.round(document.getElementById('day').getBoundingClientRect().top + scrollY));
        out.days.push(...[...document.querySelectorAll('.day, .beyond')].map((d) => Math.round(d.getBoundingClientRect().height)));
        out.cut += [...document.querySelectorAll('.day')].filter((d) => d.scrollHeight > d.clientHeight + 1 || d.scrollWidth > d.clientWidth + 1).length;
        if (i < 3) out.first.push(document.querySelectorAll('.day').length + document.querySelectorAll('.beyond').length);
        document.querySelector('[data-leaf="1"]').click();
      }
      return { sheet: new Set(out.sheet).size, below: new Set(out.below).size, days: new Set(out.days).size, cut: out.cut, first: out.first };
    })()`);
    assert.deepEqual(r, { sheet: 1, below: 1, days: 1, cut: 0, first: [42, 42, 42] }, String(width));
    await browser.run('change((s) => setEntry(s.entries, "birthday", ""))');
  }
  await browser.size(1200);
});

test('the days of the months around are only there to be seen', async () => {
  await openAt('2027-02-10T10:30');
  const r = await browser.run(`(() => {
    const beyond = [...document.querySelectorAll('.beyond')];
    return { text: beyond.map((b) => b.textContent).join(' '), hidden: beyond.every((b) => b.closest('[aria-hidden="true"]') && !b.matches('button')), events: document.querySelectorAll('.beyond .event').length };
  })()`);
  // 1 February 2027 is a Monday, and the month has 28 days.
  assert.deepEqual(r, { text: '1 2 3 4 5 6 7 8 9 10 11 12 13 14', hidden: true, events: 0 });
  await openAt('2026-12-20T10:30');
  assert.equal(await browser.run('[...document.querySelectorAll(".beyond")].map((b) => b.textContent).join(" ")'), '30 1 2 3 4 5 6 7 8 9 10');
});
