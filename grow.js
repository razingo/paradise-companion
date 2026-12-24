// The rules of growing for the page Simulation: who comes out of the cells on the screen. Every field has one kid and four young
// forms, and every young form has four adults, in the order of data.js. Nothing here touches the page.
const GROW = (() => {
  const MOST = { field: 4, food: 4, hunger: 6, happiness: 6, mistake: 6 };
  const FULL = 5;
  // Cells is a list of { kind, what }. Kind is one of the names above, what is the field or the food.
  const count = (cells, kind, what) => cells.filter((c) => c.kind === kind && (!what || c.what === what)).length;
  const fieldOf = (v, cells) => v.fields.find((f) => count(cells, 'field', f.name) >= MOST.field);
  const foodsOf = (f) => f.groups.filter((g) => g.young.foods).map((g) => g.young.foods.type);
  function groupOf(f, cells) {
    const many = f.groups.map((g) => (g.young.foods ? count(cells, 'food', g.young.foods.type) : 0));
    const most = Math.max(...many);
    const first = many.filter((n) => n === most);
    return most && first.length === 1 ? f.groups[many.indexOf(most)] : f.groups.find((g) => !g.young.foods);
  }
  function placeOf(cells) {
    const misses = count(cells, 'mistake');
    if (misses >= 6) return 3;
    if (misses >= 2) return 2;
    return !misses && count(cells, 'hunger') >= FULL && count(cells, 'happiness') >= FULL ? 0 : 1;
  }
  const never = TAMA.versions.find((v) => v.cannotBreed).cannotBreed;
  // Late: four hours are over. Met: two other versions were met as a young. Guest: the character of the Special Food.
  function of(v, cells, { late = false, met = false, guest = null } = {}) {
    const f = fieldOf(v, cells);
    if (!f) return late ? { end: v.cannotBreed ?? never, unsure: !v.cannotBreed } : {};
    const sent = guest && guest.on === v.id && guest.planet === f.name ? guest : null;
    if (sent) return { field: f, kid: f.kid, young: f.groups.map((g) => g.young).find((y) => y.id === sent.young), adult: sent, can: false, unsure: true };
    const group = groupOf(f, cells);
    const can = f === v.fields[0] && Boolean(group.young.foods);
    const special = met && can;
    const place = placeOf(cells);
    return { field: f, kid: f.kid, young: group.young, adult: special ? v.special.adult : group.adults[place], place, special, can, unsure: special && count(cells, 'mistake') > 0 };
  }
  // One more cell. Of the fields and foods the oldest one goes when there is no room, of the others no more fit.
  function add(cells, kind, what) {
    const next = [...cells];
    if (count(next, kind) >= MOST[kind]) {
      if (kind !== 'field' && kind !== 'food') return cells;
      next.splice(next.findIndex((c) => c.kind === kind), 1);
    }
    return [...next, { kind, what }];
  }
  return { MOST, of, add, count, fieldOf, foodsOf };
})();
