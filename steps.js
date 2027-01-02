// What to do for one character on one device, stage by stage, with tips. From data.js come the field, the
// food of the young form, the place in its group, and whether it is the special one of the device or comes from My Lab. The rest stands
// here: how to reach a level, the sitter, the Golden Peach and how much care it takes.
const STEPS = (() => {
  const ICONS = { leaf: 'leaves', bubble: 'bubbles', cloud: 'clouds', bamboo: 'bamboo icons', hibiscus: 'hibiscus flowers', snowflake: 'snowflakes' };
  const TIMES = { 1: 'once', 2: 'twice' };
  const isPlanet = (place) => place.endsWith('Planet');
  const at = (place) => (isPlanet(place) ? `on ${place}` : `in the ${place}`);
  const the = (place) => (isPlanet(place) ? place : `the ${place}`);
  const list = (names) => names.join(', ').replace(/, ([^,]*)$/, ' and $1');
  // For what only one source says.
  const RUMOUR = 'Rumour has it that';
  const everyDay = (place) => (TAMA.always.find((m) => m.on === place) ?? TAMA.always.find((m) => !m.on)).name;
  const PEACH = ['orange-tropics', 'white-glacier', 'neon-planets'];
  const ILL = 'Treat an illness at once: open the Tama Cell and press a button.';
  // The wiki tells of a sitter that left too early, only on these three.
  const LEAVES = ['pink-land', 'blue-water', 'purple-sky'];
  const sitter = (v) => `Away for the day? In the Lab of your Paradise, under HELP, you can hire a sitter for 300 Gotchi Points until 19:00.${LEAVES.includes(v.id) ? ` ${RUMOUR} on ${v.name} it can leave early, so look in now and then.` : ''}`;
  const levelOf = (v) => (/Galaxy/.test(v.unlocks) ? 'Galaxy Level' : 'Planet Level');
  const a = (name) => `${/^[AEIOU]/.test(name) ? 'an' : 'a'} ${name}`;

  function found(v, id) {
    for (const field of v.fields) {
      for (const group of field.groups) {
        const place = group.adults.findIndex((a) => a.id === id);
        if (place >= 0) return { field, group, place, name: group.adults[place].name };
      }
    }
    if (v.special?.adult.id === id) return { field: v.fields[0], rare: true, name: v.special.adult.name };
    const guest = TAMA.myLab.newcomers.find((n) => n.on === v.id && n.id === id);
    return { field: v.fields.find((f) => f.name === guest.planet), guest, name: guest.name };
  }

  function before(v, { field, rare, guest, name }) {
    const steps = [];
    const tips = [];
    if (field.level > 1) {
      const place = isPlanet(field.name) ? field.name : `The ${field.name}`;
      const kind = isPlanet(field.name) ? 'planet' : 'field';
      const say = PEACH.includes(v.id) ? `${RUMOUR} you` : 'You';
      steps.push(`${place} opens at ${levelOf(v)} ${field.level}. ${field.level === 4 ? 'You reach it when you start your second Tama, from a new egg or by breeding.'
        : `${say} reach level 5 when you change the ${kind} for the first time, and level 6 when your second Tama is an adult. That is for your third Tama at the earliest.`}`);
    }
    if (guest) {
      steps.push(`Meet ${name} on My Lab. In Tama Search it can come to ${guest.food} ${at(guest.place)}.`);
      steps.push(`On My Lab choose ${name} three times in the Docking Simulator and save the result.`);
      steps.push(`Send the result as Special Food to ${v.name} while your Tama there is an adult. That Tama leaves then, and a new egg comes.${field.level > 1 ? ` Do this only when ${field.name} is open.` : ''}`);
      tips.push(`Does your device show another planet than ${guest.planet}? Then follow your device.`);
    }
    if (rare) {
      const others = TAMA.versions.filter((x) => x.id !== v.id).slice(0, 2).map((x) => x.name);
      steps.push(`You need two devices of two other versions, for example ${list(others)}. A second ${v.name} does not count.`);
      tips.push('A Lab Tama in a store counts as one of the two.');
    }
    steps.push('Before the egg hatches, check that the clock of your device is right, also a.m. and p.m.');
    return { name: 'Before you start', steps, tips };
  }
  function baby(v, { field }) {
    const icons = ICONS[field.icon] ?? `icons of ${field.name}`;
    const way = isPlanet(field.name) ? 'choose SWITCH PLANETS in the galaxy view' : 'press A in the field view and choose FIELDS';
    return {
      name: 'Baby',
      steps: [
        `Be ${at(field.name)}. If the egg hatched somewhere else, ${way}.`,
        'About 10 minutes after hatching it gets ill. Open the Tama Cell and press a button.',
        `Stay ${at(field.name)} until four ${icons} are in the Tama Cell. That takes about an hour.`,
        `It calls. Open the Tama Cell and answer. Now it is ${a(field.kid.name)}.`,
      ],
      tips: ['A baby makes no care mistakes yet.', `${RUMOUR} a baby that is ill cannot change the field. Treat it first.`],
    };
  }
  // How many care mistakes it takes depends on the place in the group: none, at most one, two to five, or six and more.
  const wanted = (place) => (place === 3 ? 'six' : 'three');
  const collect = (place) => [
    `Now collect ${wanted(place)} care mistakes. Let happiness run down to 0, but keep hunger above 0. When it calls, wait 15 minutes. A swirl in the Tama Cell is one care mistake.`,
    `Then fill happiness by one point and let it run down again, until ${wanted(place)} swirls are there.`,
    place === 3 ? 'Six swirls are there? Then fill happiness again and look after it as usual.' : 'Three swirls are there? Then fill happiness again and answer every call within 15 minutes. With six swirls it becomes another adult.',
  ];
  function kid(v, it) {
    const { field, group, place, rare, guest } = it;
    const steps = [];
    const tips = [];
    const daily = everyDay(field.name);
    const icon = (young) => young.foods.type;
    if (guest) {
      steps.push('Give it the Special Food. A mark should come into the Tama Cell.');
      steps.push('Look after it as usual. About a day later it becomes a young.');
      tips.push(`Stay ${at(field.name)}. After more than an hour somewhere else it turns into the kid of that place.`, `${RUMOUR} other food and care mistakes do not matter here.`, ILL);
      return { name: 'Kid', steps, tips };
    }
    const young = rare ? v.special.youngs[0] : group.young;
    if (young.foods) {
      const foods = TAMA.foods[icon(young)];
      const small = foods.find((f) => f.points === 1);
      const big = foods.find((f) => f.points === 2);
      const dish = foods.find((f) => f.points === 4 && f.way.cook);
      steps.push(`Go on an Egg Hunt before 19:00, to the ${big.way.at.join(' or the ')} ${isPlanet(field.name) ? 'on' : 'of the'} ${field.name}. Bring ${big.name} and ${small.name}.`);
      // The sources do not agree on which food of the Forest gives two points, so there both are given twice.
      const even = field.name === 'Forest Field';
      steps.push(`Feed ${big.name} ${TIMES[2]} and ${small.name} ${TIMES[even ? 2 : 1]}. That makes one ${icon(young)} icon in the Tama Cell, and one is enough.`);
      steps.push(`From then on give only ${daily} and snacks. They change nothing.`);
      tips.push(`Only one of the two foods? ${even ? 'Feed it until the icon comes, five times at most.' : `${big.name} three times or ${small.name} five times also makes an icon.`} Or ${dish.name} twice, once you can cook (${levelOf(v)} ${dish.way.level}).`);
    } else {
      steps.push(`Feed only ${daily} and snacks. No food icon may come into the Tama Cell.`);
      tips.push(`Is a food icon there already? Feed another kind until both have the same number. A tie gives ${young.name} too.`);
    }
    if (rare) steps.push('Look after it as usual.');
    else if (place === 0) steps.push('Answer every call within 15 minutes. From now on every care mistake counts.');
    else if (place === 1) steps.push('Answer every call within 15 minutes. One care mistake does no harm.', 'From now on never fill hunger to the top. Leave it one point short.');
    else steps.push(...collect(place));
    const wrong = young.note.find((n) => n.includes('misnamed'))?.match(/as "([^"]+)"/)?.[1];
    const also = rare ? ` ${list(v.special.youngs.slice(1).map((y) => y.name))} work too, from the other foods of this ${isPlanet(field.name) ? 'planet' : 'field'}. Only ${field.groups.at(-1).young.name} does not.` : '';
    steps.push(`About a day later it becomes ${a(young.name)}.${wrong ? ` Your device calls it ${wrong} by mistake.` : ''}${also}`);
    tips.push(`Stay ${at(field.name)}. After more than an hour somewhere else it turns into the kid of that place and loses its food icons.`);
    if (rare) tips.push(`${RUMOUR} care mistakes do not matter for this one.`);
    else if (place > 1) tips.push('Do not leave hunger at 0 for long, and treat every illness at once. Hunger and illness can cost its life.');
    else tips.push(place === 1 ? 'Hunger may be full four times at most, kid and young counted together. Leaving it short every time is easier than counting.' : sitter(v));
    return { name: 'Kid', steps, tips };
  }
  function young(v, { place, rare, guest, name }) {
    const last = `About a day after it became a young it grows into ${name}.`;
    if (guest) return { name: 'Young', steps: ['Give it the Special Food again. A second mark should come into the Tama Cell.', `About a day after it became a young it may grow into ${name}. That is not certain.`], tips: [ILL] };
    if (rare) {
      return { name: 'Young',
        steps: [`Connect your ${v.name} with the first of the two other devices: on both choose CONNECTION, then PLAYDATE.`, 'Do the same with the second one, before the young grows up. You have about a day.', last],
        tips: ['Two devices of the same version count only once.', 'The Tama Cell shows no icon for a connection. Count them yourself.', ILL] };
    }
    const peach = PEACH.includes(v.id);
    if (place === 0) {
      return { name: 'Young',
        steps: ['Go on answering every call within 15 minutes.', 'Fill hunger and happiness to the top at least five times each. What you filled as a kid most likely counts too, but five times as a young is safe.', 'Look into the Tama Cell: at least five rice balls, at least five suns and no swirl. If you filled some as a kid, still fill five times as a young.', last],
        tips: [`${RUMOUR} a meter counts as filled again when just one point was gone.`, peach ? 'A swirl after all? A Golden Peach takes one care mistake away. It can come from an Egg Hunt with nine eggs.' : null, ILL].filter(Boolean) };
    }
    if (place === 1) {
      return { name: 'Young',
        steps: ['Go on answering every call, and go on leaving hunger one point short.', 'Look into the Tama Cell: at most one swirl and at most four rice balls.', last],
        tips: ['Five rice balls already? Then keep the suns at four or fewer.', 'With exactly one swirl it does not matter how often you fill the meters.', ILL] };
    }
    const enough = place === 2 ? 'two to five swirls' : 'six swirls';
    return { name: 'Young',
      steps: [`Look into the Tama Cell. You need ${enough}. If some are missing, collect them now in the same way.`, place === 2 ? 'Are there enough? Then answer every call within 15 minutes, so that it does not become six.' : 'More care mistakes change nothing. Now you can look after it as usual.', last],
      tips: [ILL, ...(peach ? ['Do not give it a Golden Peach. That takes one care mistake away.'] : []), 'Do not hire the sitter while you collect care mistakes.'] };
  }
  function of(version, id) {
    const v = TAMA.versions.find((x) => x.id === version);
    const it = found(v, id);
    return { name: it.name, on: v.name, stages: [before(v, it), baby(v, it), kid(v, it), young(v, it)].filter((s) => s.steps.length) };
  }
  return { of };
})();
