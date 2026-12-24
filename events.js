// The events of the toy, from the part "Monthly Events" of the article on the wiki, and the calendar that shows them.
// An event comes once a year (month and day), or every month (days). It lasts the whole day, unless it has hours or a last day.
const EVENTS = [
  { id: 'new-year', name: "New Year's Day", month: 1, day: 1, text: "You get a New Year's gift of 1000 Gotchi Points." },
  { id: 'tamagotchi-day', name: 'Tamagotchi Day', month: 11, day: 23, pictures: ['event-ufo.webp'], text: 'A UFO visits the planet to celebrate Tamagotchi Day.' },
  { id: 'present', name: 'A present from Santaclautchi', month: 12, day: 24, text: 'Santaclautchi and Rednosetchi drop a present on the planet.' },
  { id: 'cake', name: 'Special cake', month: 12, day: 25, text: 'Your Tamagotchi gets the present and opens it. Inside is a special cake, which it eats at once, and its Happiness goes up.' },
  { id: 'food-sale', name: 'Food sale', days: [5, 15, 25], text: 'Food and Snacks in the Shop are 50% off.' },
  { id: 'toy-sale', name: 'Toy sale', days: [10, 20, 30], text: 'Outdoor Toys and Deco Items in the Shop are 50% off.' },
  { id: 'shooting-stars', name: 'Shooting stars', days: [7, 14, 21, 28], text: 'Shooting stars appear in the sky and you are asked to make a wish. Choose yes to see a special animation. With no, nothing more happens.' },
  { id: 'meteor-shower', name: 'Meteor shower', days: [9, 19, 29], from: 10, to: 19, not: 'neon-planets', text: 'A meteorite heads for the planet, and you have to win a minigame to protect it. It can come when you turn the screen on between 10 AM and 7 PM.' },
  { id: 'blackholetchi', name: 'Blackholetchi', days: [9, 19, 29], from: 10, to: 19, only: 'neon-planets', pictures: ['event-blackholetchi.webp'], text: 'Blackholetchi breathes in while he sleeps and could suck up your planet by accident. Press the A button quickly to escape. He can come when you turn the screen on between 10 AM and 7 PM.' },
  { id: 'dododotchi', name: 'Dododotchi stampede', days: [13], from: 17, pictures: ['event-dododotchi.webp'], text: 'A herd of Dododotchi runs across the screen, and you are asked to hide your Tamagotchi. It only happens from planet level 6 on.' },
  { id: 'santaclautchi', name: 'Santaclautchi in space', month: 12, day: 1, until: 23, pictures: ['event-santaclautchi.webp', 'event-rednosetchi.webp'], text: 'You can see Santaclautchi and Rednosetchi travel through space.' },
];
const BIRTHDAY = { id: 'birthday', name: 'Your birthday', pictures: ['event-shirotama.webp'], text: 'Your Tamagotchi and a Shirotama sing to you.' };

// The events for somebody with these devices and this birthday ("02-29" is 29 February). Without a device all of them count.
function eventsFor(devices, birthday) {
  const fits = (e) => !devices.length || (e.only ? devices.includes(e.only) : devices.some((d) => d !== e.not));
  const [month, day] = birthday.split('-').map(Number);
  return [...(birthday ? [{ ...BIRTHDAY, month, day }] : []), ...EVENTS.filter(fits)];
}

// When an event runs on this day, from its start to its end, or nothing. The time is the clock of the device.
function runOn(event, date) {
  const [y, m, d] = [date.getFullYear(), date.getMonth(), date.getDate()];
  if (event.days ? !event.days.includes(d) : event.month !== m + 1) return null;
  if (event.until) return d >= event.day && d <= event.until ? { event, start: new Date(y, m, event.day), end: new Date(y, m, event.until + 1) } : null;
  // 29 February is the 28th in a year that does not have it.
  if (event.day && Math.min(event.day, new Date(y, m + 1, 0).getDate()) !== d) return null;
  return { event, start: new Date(y, m, d, event.from ?? 0), end: event.to ? new Date(y, m, d, event.to) : new Date(y, m, d + 1) };
}
const runsOn = (date, events) => events.map((e) => runOn(e, date)).filter(Boolean);
const onNow = (now, events) => runsOn(now, events).filter((r) => r.start <= now && now < r.end);

// The moment when something starts next, with everything that starts then.
function nextUp(now, events) {
  for (let i = 0; i < 400; i += 1) {
    const later = runsOn(new Date(now.getFullYear(), now.getMonth(), now.getDate() + i), events).filter((r) => r.start > now);
    if (!later.length) continue;
    const start = later.reduce((first, r) => (r.start < first ? r.start : first), later[0].start);
    return { start, events: later.filter((r) => r.start.getTime() === start.getTime()).map((r) => r.event) };
  }
  return null;
}

const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const weekday = (date) => (date.getDay() + 6) % 7;
const dayName = (date) => `${WEEK[weekday(date)]} ${date.getDate()} ${MONTHS[date.getMonth()]}`;
const hourName = (hour) => `${hour % 12 || 12} ${hour < 12 ? 'AM' : 'PM'}`;
const sameDay = (a, b) => a.toDateString() === b.toDateString();
const dayAfter = (date, many = 1) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + many);

// The picture of an event, or the drawing where it has none.
const drawnSign = (id) => `<svg class="event" viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">${SIGNS[id]}</svg>`;
const eventSign = ({ id, pictures }) => (pictures && !TAMA.drawn
  ? `<span class="event${pictures.length > 1 ? ' pair' : ''}" data-sign="${id}">${pictures.map((p) => `<img src="images/${p}" alt="">`).join('')}</span>`
  : drawnSign(id));
// The devices somebody can have: the seven versions, and My Lab.
const DEVICES = [...TAMA.versions, TAMA.myLab];
const nameOf = (id) => DEVICES.find((v) => v.id === id)?.name ?? '';
const eventTag = ({ only, not }) => (only || not ? ` <span class="tag later">${only ? 'only' : 'not'} on ${safe(nameOf(only ?? not))}</span>` : '');
const eventRow = (e, when = '') => `<li>${eventSign(e)}<div><b>${safe(e.name)}</b>${eventTag(e)}${when && `<small>${when}</small>`}<p>${safe(e.text)}</p></div></li>`;

// A countdown. runClocks() fills it.
const clock = (start, parts) => `<div class="clock" data-to="${start.getTime()}" data-parts="${parts}"></div>`;
function fillClock(box) {
  let left = Math.max(0, Math.floor((box.dataset.to - Date.now()) / 1000));
  const parts = [['day', 86400], ['h', 3600], ['min', 60], ['s', 1]].slice(0, box.dataset.parts);
  if (!box.children.length) box.innerHTML = parts.map(() => '<span><b></b> <i></i></span>').join(' ');
  // Only the words change. A number that goes away under a press of the mouse would take the click with it.
  parts.forEach(([word, seconds], i) => {
    const many = Math.floor(left / seconds);
    left -= many * seconds;
    const [number, unit] = box.children[i].children;
    number.textContent = many;
    unit.textContent = word === 'day' && many !== 1 ? 'days' : word;
  });
}

const myEvents = () => eventsFor(myDevices(), myBirthday());
const headOf = (next) => `Next event${next.events.length > 1 ? 's' : ''}`;
function startName({ start, events }, now) {
  const near = sameDay(start, now) ? 'Today, ' : sameDay(start, dayAfter(now)) ? 'Tomorrow, ' : '';
  return `${near}${dayName(start)}${events[0].from ? `, ${hourName(events[0].from)}` : ''}`;
}
// The button on the welcome page: what comes next and when, on the last day in hours and in the last hour in minutes.
function whenShort(start) {
  const left = start - Date.now();
  const days = Math.round((dayAfter(start, 0) - dayAfter(new Date(), 0)) / 86400000);
  if (left < 3600000) return `in ${Math.max(1, Math.ceil(left / 60000))} min`;
  if (!days) return `in ${Math.floor(left / 3600000)} h`;
  return days === 1 ? 'tomorrow' : `in ${days} days`;
}
function calendarButton() {
  const next = nextUp(new Date(), myEvents());
  return `<span class="pic">${eventSign(next.events[0])}</span><b>Calendar</b>${next.events.map((one) => `<small>${safe(one.name)}</small>`).join('')}<small>${whenShort(next.start)}</small>`;
}
// The next event, and what is on now.
function soon() {
  const now = new Date();
  const next = nextUp(now, myEvents());
  const until = ({ event }) => (event.until ? `until ${event.until} ${MONTHS[event.month - 1]}` : `today${event.to ? ` until ${hourName(event.to)}` : ''}`);
  const on = onNow(now, myEvents());
  const rows = next.events.map((e) => `<div class="one">${eventSign(e)}<div><h2>${safe(e.name)}</h2>${eventTag(e)}<p>${safe(e.text)}</p></div></div>`).join('');
  return `<section class="nextup"><small>${headOf(next)}</small><p class="when">${startName(next, now)}</p>${clock(next.start, 4)}${rows}</section>
    ${on.length ? `<section class="onnow"><h2>On now</h2><ul class="events">${on.map((r) => eventRow(r.event, until(r))).join('')}</ul></section>` : ''}`;
}

// The month that is open, and the day whose events stand below it.
let openMonth = null;
let openDay = null;
function month() {
  const now = new Date();
  const [y, m] = [openMonth.getFullYear(), openMonth.getMonth()];
  const days = Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => {
    const date = new Date(y, m, i + 1);
    const runs = runsOn(date, myEvents());
    const short = runs.filter((r) => !r.event.until);
    const look = `day${sameDay(date, now) ? ' today' : ''}${short.length < runs.length ? ' long-one' : ''}`;
    const words = [...short, ...runs.filter((r) => r.event.until)].map((r) => r.event.name).join(', ');
    return `<button class="${look}" type="button" data-day="${i + 1}" aria-pressed="${sameDay(date, openDay)}" aria-label="${safe(`${i + 1} ${MONTHS[m]}${sameDay(date, now) ? ', today' : ''}${runs.length ? `: ${words}` : ''}`)}"><span>${i + 1}</span><span class="marks">${short.map((r) => eventSign(r.event)).join('')}</span></button>`;
  }).join('');
  // Pale days of the months around fill six weeks, so that every month is equally high.
  const last = new Date(y, m + 1, 0).getDate();
  const around = (from, to) => Array.from({ length: to - from }, (_, i) => `<i class="beyond" aria-hidden="true">${new Date(y, m, from + i + 1).getDate()}</i>`).join('');
  const turn = (by, words) => `<button class="button" type="button" data-leaf="${by}" aria-label="${words} ${MONTHS[m]} ${y}">${by < 0 ? ARROW : ARROW.replace('class="sign"', 'class="sign turned"')}</button>`;
  return `<section class="sheet"><div class="leaf">${turn(-1, 'Month before')}<h2>${MONTHS[m]} ${y}</h2>${turn(1, 'Month after')}</div>
      <div class="days"><div class="week" aria-hidden="true">${WEEK.map((w) => `<span>${w.slice(0, 2)}</span>`).join('')}</div>${around(-weekday(openMonth), 0)}${days}${around(last, 42 - weekday(openMonth))}</div></section>`;
}
// The events of the day that was chosen.
function chosenDay() {
  const hours = ({ event }) => (event.from ? (event.to ? `${hourName(event.from)} to ${hourName(event.to)}` : `at ${hourName(event.from)}`) : '');
  const runs = runsOn(openDay, myEvents());
  return `<section class="picked"><h2>${dayName(openDay)}</h2>${runs.length ? `<ul class="events">${runs.map((r) => eventRow(r.event, hours(r))).join('')}</ul>` : '<p>No event on this day.</p>'}</section>`;
}
// Opens on this month, with the day of the next event, or today when that is in another month.
function openOnNext() {
  const now = new Date();
  const { start } = nextUp(now, myEvents());
  openMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  openDay = start.getMonth() === now.getMonth() ? dayAfter(start, 0) : dayAfter(now, 0);
  showEvents();
}
// showEvents() fills it.
function calendarPage() {
  openOnNext();
  return `${bar('Calendar')}<div id="soon"></div><div id="month"></div><div id="day" role="status"></div>${birthdayBox()}`;
}

// Draws what depends on the moment, the devices and the birthday, where it has changed. The button in use stays in use.
let turnsAt = 0;
function showEvents() {
  const now = new Date();
  const draw = (id, inside) => {
    const box = document.getElementById(id);
    if (!box) return;
    const html = inside();
    if (box.drawn === html) return;
    box.drawn = html;
    const { leaf: turned, day } = box.contains(document.activeElement) ? document.activeElement.dataset : {};
    box.innerHTML = html;
    if (turned || day) box.querySelector(turned ? `[data-leaf="${turned}"]` : `[data-day="${day}"]`)?.focus({ preventScroll: true });
  };
  draw('next', calendarButton);
  draw('soon', soon);
  draw('month', month);
  draw('day', chosenDay);
  runClocks();
  // Something starts or ends then, or today becomes yesterday.
  turnsAt = Math.min(nextUp(now, myEvents()).start, dayAfter(now), ...onNow(now, myEvents()).map((r) => r.end));
}
function runClocks() { document.querySelectorAll('.clock').forEach(fillClock); }
function tick() {
  // The button on the welcome page has no clock, and says something else every minute at most.
  const button = document.getElementById('next');
  if (!button && !document.querySelector('.clock')) return;
  if (button || Date.now() >= turnsAt) showEvents();
  else runClocks();
}
setInterval(tick, 1000);
// A page in the background may sleep for days.
document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });

document.addEventListener('click', ({ target }) => {
  const button = target.closest?.('[data-leaf], [data-day]');
  if (!button) return;
  if (button.dataset.leaf) openMonth = new Date(openMonth.getFullYear(), openMonth.getMonth() + Number(button.dataset.leaf), 1);
  else openDay = new Date(openMonth.getFullYear(), openMonth.getMonth(), Number(button.dataset.day));
  button.focus({ preventScroll: true });
  showEvents();
});
