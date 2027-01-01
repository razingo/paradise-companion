// The sky over the fields and planets, by the clock of the phone or computer, as on the toy: morning from 6, day from 10, evening from 16 and
// night from 19. From time to time there are clouds, for everybody at the same time. In the evening there are none, as the toy has
// no picture of that. At night the characters on these pictures sleep.
const SKY = {
  parts: [[6, 'morning'], [10, 'day'], [16, 'evening'], [19, 'night']],
  part(now = new Date()) {
    return SKY.parts.reduce((is, [from, name]) => (now.getHours() >= from ? name : is), 'night');
  },
  // About one in four of the mornings, days and nights.
  cloudy(now = new Date()) {
    const part = SKY.part(now);
    if (part === 'evening') return false;
    // The hours after midnight belong to the evening before, so that a night keeps its clouds.
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (now.getHours() < 6 ? 1 : 0));
    let sum = 7;
    for (const c of `${day.getFullYear()} ${day.getMonth()} ${day.getDate()} ${part}`) sum = (sum * 31 + c.charCodeAt(0)) % 1000003;
    return ((sum * 48271) % 2147483647) % 4 === 0;
  },
  // The look as it stands in the names of the pictures.
  look: (now = new Date()) => `${SKY.part(now)}${SKY.cloudy(now) ? '-clouds' : ''}`,
  isNight: (now = new Date()) => SKY.part(now) === 'night',
  // How long until the next part begins, in milliseconds.
  rest(now = new Date()) {
    const next = SKY.parts.find(([from]) => from > now.getHours())?.[0] ?? 24 + SKY.parts[0][0];
    return new Date(now.getFullYear(), now.getMonth(), now.getDate(), next) - now;
  },
};
