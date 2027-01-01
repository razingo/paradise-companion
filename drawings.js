// Drawn where the picture of an icon, a food or an event is missing. The ways to get a food are always drawn. Each is made of a few shapes in a square of 32.
const at = (x, y, size, shape) => `<g transform="translate(${x} ${y}) scale(${size})">${shape}</g>`;
const spots = (colour, r, ...places) => places.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}"/>`).join('');
const line = (d, colour, width = 2) => `<path d="${d}" stroke="${colour}" stroke-width="${width}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const area = (d, colour) => `<path d="${d}" fill="${colour}"/>`;
const oval = (x, y, rx, ry, colour) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${colour}"/>`;

const bowl = (colour, inside) => inside + area('M3 16h26c0 8-5 12-13 12S3 24 3 16z', colour) + line('M5 18h22', '#ffffff80', 1.5);
const plate = (food, colour = '#dfe6f5') => oval(16, 23, 15, 6.5, colour) + food;
const drumstick = (colour, light) => line('m5 27 8-8', '#e8d5bf', 5) + oval(19, 13, 9.5, 8.5, colour) + line('M14 10q3-4 8-2', light);
const wing = (colour, edge) => `<path d="M4 8c8-5 22-3 24 7 1 8-8 13-15 10-4-2-3-5-1-6-5 0-9-5-8-11z" fill="${colour}" stroke="${edge}" stroke-width="1.5"/>` + line('M12 19q5 1 8-3', edge, 1.5);
const roast = (colour, light) => oval(17, 18, 12, 9, colour) + line('M6 20 2 25M22 12l5-5', colour, 4) + line('M12 14q5-4 10-1', light);
const root = (colour, leaf) => area('M4 28 14 9c7-2 11 3 9 9z', colour) + line('M18 12q0-8 4-9M20 13q4-8 9-8M21 15q7-3 9 0', leaf, 3) + line('m12 16 4 3M9 21l4 2', '#00000030', 1.6);
const round = (colour, leaf) => `<circle cx="16" cy="18" r="11" fill="${colour}"/>` + line('M10 14q2-4 6-4', '#ffffff90') + leaf;
const leafTop = (colour) => line('M16 8V3', '#8a5a3b') + oval(21, 5, 4.5, 2.4, colour);
const crown = (colour) => area('m16 11-8-3 5-1-2-4 5 3 5-3-2 4 5 1z', colour);
const cob = (colour, dark) => `<g transform="rotate(40 16 16)">${oval(16, 16, 6.5, 13, colour)}${line('M13 6v20M16 4v24M19 6v20', dark, 1)}</g>`;
const worm = (d, colour, stripe) => line(d, colour, 6) + `<path d="${d}" stroke="${stripe}" stroke-width="6" fill="none" stroke-dasharray="2 4"/>`;
const bug = (colour) => oval(16, 18, 8, 9, colour) + line('M16 10v17M11 9 8 4M21 9l3-5M8 16H4M24 16h4M9 22l-4 3M23 22l4 3', '#33222c', 1.6);
const butterfly = (colour, dark) => area('M16 16C12 4 2 6 4 13c1 4 7 5 12 3 5 2 11 1 12-3 2-7-8-9-12 3z', colour) + area('M16 16c-7 0-10 5-7 9 3 3 7-2 7-9 0 7 4 12 7 9 3-4 0-9-7-9z', dark) + line('M16 11v12M16 11l-3-5M16 11l3-5', '#33222c', 1.5);
const fish = (colour, dark) => area('M3 16C9 6 20 7 24 16 20 25 9 26 3 16zM22 16l8-6v12z', colour) + line('M13 10q4 6 0 12', dark, 1.6) + spots('#33222c', 1.4, [8, 14]);
const shell = (colour, dark) => area('M16 27C4 25 1 14 6 8q10-6 20 0c5 6 2 17-10 19z', colour) + line('M16 26V7M16 26 9 9M16 26l7-17', dark, 1.5);
const shrimp = (colour, dark) => line('M24 8C12 4 5 12 8 19s11 7 14 3', colour, 7) + line('m10 11 5 4M9 18l6-1M14 23l3-5', dark, 1.5) + line('M24 8l5-4M24 8l6 1', dark, 1.5);
const weed = (colour, dark) => line('M16 29V5M16 24q-9-2-10-9M16 20q9-2 10-9M16 14q-6-1-7-7M16 11q5-1 6-6', colour, 4) + line('M16 28V7', dark, 1.2);
const leaf = (colour, dark) => area('M5 27C3 12 14 4 28 4c1 14-7 24-20 21z', colour) + line('M5 28 22 10', dark, 2);
const twig = (colour) => line('M6 29Q14 18 24 3', colour, 1.8) + [[10, 22, -60], [15, 15, -65], [20, 8, -70], [13, 20, 20], [18, 13, 15], [22, 8, 20]].map(([x, y, turn]) => `<g transform="translate(${x} ${y}) rotate(${turn})">${oval(5, 0, 6, 1.9, colour)}</g>`).join('');
const star = (colour, dark) => `<path d="m16 3 4 8 9 1-7 6 2 10-8-5-8 5 2-10-7-6 9-1z" fill="${colour}" stroke="${dark}" stroke-width="1.5" stroke-linejoin="round"/>`;
const bunch = (colour, light, leaves) => line('M22 5Q16 8 13 13', '#4f8f4a') + spots(colour, 4.4, [11, 14], [19, 14], [8, 21], [15.5, 21], [23, 20], [13, 27]) + spots(light, 1.2, [10, 13], [18, 13], [7, 20], [14.5, 20], [22, 19], [12, 26]) + oval(24, 7, 5, 3, leaves);
const bananas = (colour, dark) => line('M7 6Q6 22 24 26', colour, 6) + line('M10 5q2 13 17 15', colour, 5) + line('M8 10q2 11 14 14', dark, 1.2) + line('M8 5V3', '#8a5a3b', 3);
const pomegranate = (colour, light) => area('m11 8-2-6 4 3 3-3 3 3 4-3-2 6z', colour) + `<circle cx="16" cy="18" r="10.5" fill="${colour}"/>` + line('M10 15q2-4 6-4', light);
const ring = (colour, light) => `<circle cx="16" cy="16" r="9" fill="none" stroke="${colour}" stroke-width="8"/>` + line('M8 12q3-6 9-6', light);
const globe = (colour, land) => `<circle cx="16" cy="16" r="12.5" fill="${colour}"/>` + area('M6 10q6-6 12-5 2 4-3 6t-9-1zM18 17q7-2 9 2-3 7-8 7-4-4-1-9z', land) + spots('#33222c', 1.5, [11, 17], [20, 14]);
const pie = (colour, crust) => plate(oval(16, 18, 13.5, 8.5, crust) + oval(16, 16, 10.5, 6, colour));
const roll = (bread, inside) => `<g transform="rotate(-25 16 16)"><rect x="3" y="9" width="26" height="14" rx="7" fill="${bread}"/>${inside}</g>`;
const patty = (colour) => oval(16, 16, 10, 7, colour) + line('m11 13 4 6M16 12l4 6', '#00000045', 1.8);
const burgerLeaf = (colour) => area('M2 20 16 4l14 16-14 9z', colour);
const syrup = (colour, light) => area('M16 3c6 5 11 10 11 16 0 6-5 9-11 9S5 25 5 19C5 13 10 8 16 3z', colour) + line('M10 19q1-5 5-8', light, 2.5);
const flower = (colour, middle) => [0, 72, 144, 216, 288].map((turn) => `<g transform="rotate(${turn} 16 16)">${oval(16, 8, 5, 7, colour)}</g>`).join('') + spots(middle, 3.5, [16, 16]);
const cloud = (colour, edge) => `<path d="M8 25C1 25 2 16 8 16 8 7 20 5 22 13c8-1 9 12 1 12z" fill="${colour}" stroke="${edge}" stroke-width="1.5"/>`;
const sausage = (d, colour) => line(d, colour, 6) + line(d, '#ffffff50', 1.5);

const ICONS = {
  hunger: area('M16 4C22 4 29 20 28 25s-23 5-24 0S10 4 16 4z', '#fff') + line('M16 4C22 4 29 20 28 25s-23 5-24 0S10 4 16 4z', '#33222c', 1.5) + area('M11 18h10v10H11z', '#4c5b78'),
  happiness: line('M16 2v4M16 26v4M2 16h4M26 16h4M6 6l3 3M23 23l3 3M26 6l-3 3M9 23l-3 3', '#f5a623', 3) + spots('#ffd34d', 8, [16, 16]),
  mistake: line('M5 8c6-6 22-4 21 1S8 15 9 11s17-1 14 4-12 5-11 2 10 0 7 4-6 3-5 7', '#5566c9', 2.6),
  leaf: leaf('#7bcf6b', '#3d8f4a'),
  bubble: spots('#8fd8fa', 12.5, [16, 16]) + line('M8 14q2-6 8-7', '#fff', 3) + spots('#fff', 1.8, [21, 22]),
  cloud: cloud('#fff', '#8fa6d8'),
  bamboo: area('M12 3h9v26h-9z', '#58b98a') + line('M11 11h11M11 20h11', '#2f8067', 2.5) + line('M12 15Q6 14 4 9', '#2f8067', 2.5),
  hibiscus: flower('#f0609a', '#ffd34d') + line('m16 16 8-9', '#ffd34d', 2),
  snowflake: line('M16 3v26M5 9l22 14M27 9 5 23M12 5l4 4 4-4M12 27l4-4 4 4', '#6fb6ee', 2.4),
  'Cosmic Planet': spots('#c79bf2', 10, [16, 16]) + oval(16, 13, 6, 3, '#f29ad0') + line('M3 20q13 8 26-6', '#49c9c4', 3),
  'New Tamagotchi Planet': globe('#5aa9f0', '#6fd08a'),
  'Tamagotchi Planet': globe('#b7d95a', '#7fae3a'),
  Land: at(3.2, 3.2, 0.8, leaf('#a5d65a', '#5c8f2e')),
  Water: at(1.6, 1.6, 0.9, spots('#6dbdf9', 12.5, [16, 16]) + line('M8 14q2-6 8-7', '#fff', 3)),
  Sky: at(1.6, 1.6, 0.9, cloud('#e4ecff', '#7d8fd0')),
  Meat: drumstick('#b5654a', '#e7a58c'),
  Carrot: root('#ff9a3d', '#4fa85c'),
  Worm: worm('M4 20q5-10 10-2t13-6', '#f1c75b', '#6cc9e0'),
  Seafood: at(0, -3, 0.75, fish('#5f9fe8', '#2f65b0')) + at(10, 12, 0.65, shrimp('#f59a86', '#c95f4d')),
  Seaweed: weed('#3fae7d', '#23785a'),
  Plankton: star('#eadcb4', '#b09a62'),
  Chicken: wing('#f8e3c0', '#c99a5c'),
  Corn: cob('#ffd34d', '#e0a322'),
  Syrup: syrup('#f5a93d', '#ffe0a0'),
  'Peking Meat': roast('#e8833a', '#ffc48a'),
  'Bamboo Grass': twig('#57b36a'),
  Pomegranate: pomegranate('#e0527e', '#ffb3c9'),
  'Tropical Meat': burgerLeaf('#4fa85c') + patty('#c97a4a'),
  Banana: bananas('#ffd84d', '#d9a520'),
  Butterflies: butterfly('#f5a93d', '#5f86e8'),
  'Frozen Meat': area('m6 9 12-6 10 8-3 14-13 4L3 20z', '#b9dcf8') + at(7, 8, 0.6, drumstick('#9a7f95', '#c9b4cc')) + line('m8 12 8-5', '#fff'),
  'Northern Seafood': at(0, 0, 0.8, shrimp('#e8734a', '#a8452a')) + at(14, 15, 0.55, shell('#fff0d2', '#c9a26b')),
  'Red Berries': bunch('#e0425f', '#ffc2cd', '#5cb85c'),
  'Sparkle Fruit': star('#ffd84d', '#e0a322') + spots('#fff', 1.6, [13, 13], [19, 18]),
  'Squiggle Ham': `<rect x="5" y="8" width="22" height="15" rx="7.5" fill="#f5a09a"/>` + line('M8 23v4M13 23v4M19 23v4M24 23v4', '#f5a09a', 2.5) + line('M9 13q7 4 14 0', '#fff', 1.8),
  'Mobius Donut': ring('#e0a55a', '#fbe0b0'),
  Curl: area('M13 3q1 9 10 11-9 2-10 11-1-9-10-11 9-2 10-11z', '#ffc83d') + area('M25 18q.5 5 5 6-4.5 1-5 6-.5-5-5-6 4.5-1 5-6z', '#ffe08a'),
  Sparkl: area('M16 28C2 19 3 6 10 6c4 0 6 4 6 6 0-2 2-6 6-6 7 0 8 13-6 22z', '#f56fae') + line('M8 13q0-3 3-4', '#ffd0e4', 2.5),
  Fluffy: spots('#a55bf0', 8, [11, 13], [21, 12]) + spots('#c98bff', 6, [10, 21]) + spots('#f05fc0', 6, [21, 22]),
};

const FOODS = {
  Pellets: bowl('#6cc9e0', spots('#c58bd6', 4, [9, 14], [23, 14], [16, 11]) + spots('#ffe08a', 2.5, [13, 14], [20, 13])),
  Cereal: bowl('#a6d95a', oval(16, 15, 12, 4, '#fff6dc') + spots('#f5a93d', 2.4, [9, 14], [15, 12], [21, 14]) + spots('#ee6a5a', 2, [12, 16], [18, 16], [24, 13])),
  'Small Meat': at(4, 4, 0.8, drumstick('#c97a58', '#f0b79c')),
  'Big Meat': line('M4 28 28 4', '#e8d5bf', 5) + `<g transform="rotate(-45 16 16)">${oval(16, 16, 12, 9, '#a8553c')}</g>` + line('M11 15q3-5 8-6', '#e7a58c', 2.5),
  Steak: plate(at(0, 1, 1, patty('#8c4636')) + spots('#6cc06a', 2, [24, 12], [26, 15])),
  Carrots: root('#ff8a2a', '#3f9f50'),
  'Shredded Carrots': bowl('#f2a7c8', line('m6 14 8-5M11 14l9-7M16 14l9-4M9 10l9 4', '#ff9a3d', 3)),
  Apples: round('#ee5a5a', leafTop('#6cc06a')),
  'Apple Pie': pie('#f6cf86', '#d99a4e') + line('m8 14 12 7M14 11l10 6M24 13l-12 8M18 11 8 17', '#d99a4e', 1.6),
  'Meal Worms': worm('M4 10q5-7 10 0t12-2', '#f1c75b', '#e0a322') + worm('M6 23q5-7 10 0t11-3', '#f1c75b', '#6cc9e0'),
  'Meal Bugs': at(0, 0, 0.62, bug('#c58bd6')) + at(12, 10, 0.62, bug('#58b9d8')),
  'Bug Cookies': spots('#e9b96a', 12.5, [16, 16]) + at(6.5, 6, 0.6, bug('#a86f3a')),
  Seafood: at(-1, -3, 0.8, fish('#4f8fe0', '#23589f')) + at(9, 11, 0.7, shrimp('#f5806a', '#b84a38')),
  Shellfish: shell('#f7e6c4', '#c9a26b'),
  'Fried Fish': plate(at(2, 4, 0.85, fish('#e0a545', '#a8701f'))),
  'Grilled Shellfish': `<rect x="3" y="17" width="26" height="10" rx="3" fill="#8d5f78"/>` + line('M7 22h18', '#ff9a6b', 2.5) + at(2, 3, 0.45, shell('#f1dfc4', '#8a6a4a')) + at(16, 3, 0.45, shell('#f1dfc4', '#8a6a4a')),
  'Green Seaweed': weed('#4fc08f', '#2c8a68'),
  'Red Seaweed': weed('#e8607f', '#a83253'),
  'Seaweed Salad': plate(spots('#3f9f5f', 5, [9, 17], [16, 13], [23, 17], [16, 20]) + spots('#ee5a5a', 2.5, [12, 14], [20, 19])),
  'Meal Plankton': at(0, 0, 0.5, star('#fff3cf', '#b09a62')) + at(15, 3, 0.5, star('#fff3cf', '#b09a62')) + at(7, 15, 0.5, star('#fff3cf', '#b09a62')),
  'Meal Shrimp': at(0, 0, 0.55, shrimp('#f7aebb', '#c96f83')) + at(14, 5, 0.55, shrimp('#f7aebb', '#c96f83')) + at(4, 15, 0.55, shrimp('#f7aebb', '#c96f83')),
  'Plankton Dumplings': spots('#f5b39a', 7, [10, 21]) + spots('#f9e08a', 7, [22, 11]) + line('M6 19q1-3 4-3M18 9q1-3 4-3', '#fff'),
  'Whole Chicken': wing('#fbeed8', '#c9a26b'),
  'Piece of Chicken': at(4, 4, 0.75, wing('#fbeed8', '#c9a26b')),
  'Chicken Steak': `<rect x="2" y="9" width="28" height="18" rx="4" fill="#4c5568"/>` + oval(14, 19, 9, 5.5, '#eac59a') + line('m10 17 3 5M15 16l3 5', '#a8703f', 1.6) + spots('#6cc06a', 2.5, [24, 14], [26, 18]),
  Corn: cob('#ffdf6b', '#d99a22'),
  'Corn Flakes': bowl('#a9b8ee', oval(16, 15, 12, 4, '#fff') + spots('#f0b23d', 2.6, [9, 14], [14, 12], [19, 14], [23, 13], [16, 16])),
  Cherries: line('M10 21Q12 9 22 4M22 21Q22 10 22 4', '#4f8f4a') + spots('#e0425f', 6.5, [9, 22], [22, 23]) + spots('#ffc2cd', 1.5, [7, 20], [20, 21]),
  'Cherry Pie': pie('#b3304f', '#e0a55a') + spots('#e87a92', 1.8, [11, 15], [16, 13], [21, 15], [16, 18]),
  'Honey Syrup': plate(spots('#f5a93d', 6, [11, 18], [21, 18], [16, 11]) + line('M8 17h6M18 17h6M13 10h6', '#c97a1a', 1.5)),
  'Flower Syrup': flower('#fff0c9', '#f5a93d') + at(10, 10, 0.4, syrup('#f5a93d', '#ffe0a0')),
  'Flower Drops': at(0, 10, 0.55, flower('#f9b5d8', '#fff')) + at(14, 12, 0.55, flower('#9fd8f7', '#fff')) + at(7, -1, 0.55, flower('#ffe89a', '#fff')),
  'Peking Meat': roast('#d96a26', '#ffb673'),
  'Chashu Pork': `<g transform="rotate(-35 16 16)"><rect x="3" y="9" width="26" height="14" rx="6" fill="#c9404a"/>${line('M9 9v14M15 9v14M21 9v14', '#f0858c', 1.6)}</g>`,
  'Warm Buns': area('M3 15h26v9q-13 8-26 0z', '#d9a55a') + line('M3 20h26', '#a8763a', 1.5) + spots('#fff6e6', 5.5, [10, 13], [21, 13], [16, 10]),
  'Sesame Leaves': area('M16 30Q2 22 4 11q8 0 12-8 4 8 12 8 2 11-12 19z', '#4fa85c') + line('M16 28V8M16 22l-7-5M16 22l7-5', '#2c7a44', 1.6),
  'Bamboo Grass': twig('#3d9a52'),
  'Bamboo Leaf Rice Cake': `<g transform="rotate(-45 16 16)">${oval(16, 16, 13, 6, '#4c8f4a')}${line('M9 11l3 10M15 10l2 12M21 11l2 10', '#d8e8b0', 1.6)}</g>`,
  'Sesame Pancake': plate(oval(16, 17, 12, 7.5, '#f0cf7a') + line('m9 15 6 6M15 12l7 7', '#b98a3a', 1.5) + spots('#fff', 1, [12, 14], [19, 15], [16, 20], [22, 17])),
  Persimmon: oval(16, 18, 13, 10, '#f58a2e') + line('M8 15q2-4 6-4', '#ffd0a0') + area('M16 12 9 9l5-1 2-5 2 5 5 1z', '#5a9a3a'),
  Pomegranate: pomegranate('#d63a6a', '#ff9dba'),
  'Che Thai': bowl('#cfd6f2', oval(16, 15, 12, 4, '#fff') + spots('#f58ab5', 2.2, [9, 14], [19, 13]) + spots('#8fd08a', 2.2, [14, 13], [23, 14]) + spots('#ffd34d', 2.2, [16, 16])),
  'Tropical Patty': `<g transform="rotate(-40 16 16)">${oval(16, 16, 14, 8, '#3fa35f')}</g>` + at(4, 4, 0.75, patty('#c9583a')),
  'Tropical Steak': burgerLeaf('#3f8f4c') + patty('#a8603a'),
  'Hawaiian Burger': area('M4 13C4 1 28 1 28 13z', '#e8a24a') + line('M4 16h24', '#6cc06a', 3) + line('M5 20h22', '#8c4636', 4) + area('M4 23h24q0 6-5 6H9q-5 0-5-6z', '#e8a24a') + line('M6 14h20', '#ffd84d', 2.5),
  Bananas: bananas('#ffe04d', '#c9951a'),
  'Tropical Fruits': oval(11, 18, 7, 9, '#f0b23d') + line('M11 9 8 3M11 9V2M11 9l4-6', '#4fa85c', 2.5) + spots('#ee5a5a', 6, [22, 22]) + spots('#8f5bc9', 4, [23, 11]),
  'Fruit Jelly': area('M6 9h20l-3 19H9z', '#c9f0e4') + spots('#f58ab5', 2.6, [12, 16], [19, 23]) + spots('#8fd08a', 2.6, [19, 15], [13, 23]) + area('M4 9a7 7 0 0 1 14 0z', '#ffd84d'),
  'Banana on a Stick': line('m4 28 7-7', '#d9b98a', 2.5) + line('M12 20Q22 18 25 6', '#b5703a', 8) + line('M13 17q7-2 9-10', '#e0a56a'),
  'Meal Critters': at(0, 0, 0.55, bug('#e07ad0')) + at(14, 0, 0.55, bug('#58c9b8')) + at(7, 14, 0.55, bug('#f0a53d')),
  'Butterfly Snacks': plate(at(0, 3, 0.6, butterfly('#f5b94d', '#d98a2a')) + at(12, 5, 0.6, butterfly('#7fa5f0', '#4f72c9'))),
  'Butterfly Salad': bowl('#6cc08a', spots('#8fd08a', 4.5, [8, 14], [24, 14], [16, 12]) + at(8, 2, 0.5, butterfly('#f5a93d', '#e86a5a'))),
  'Canned Meat': area('M4 8h24v17q-12 6-24 0z', '#d9404a') + oval(16, 8, 12, 4, '#e8ecf5') + oval(16, 8, 8.5, 2.5, '#b9c2d4') + line('M5 17q11 5 22 0', '#fff', 3),
  'Frozen Meat': area('m6 9 12-6 10 8-3 14-13 4L3 20z', '#8fc4f0') + at(7, 8, 0.6, drumstick('#8a5a5a', '#c99a9a')) + line('m8 12 8-5M22 24l3-9', '#fff'),
  'Beef Stroganoff': bowl('#e6dccb', oval(16, 15, 12, 4, '#a8673a') + spots('#6d3a22', 2.2, [10, 14], [17, 13], [22, 15]) + spots('#f5e0b0', 1.6, [13, 16], [20, 12])),
  'Salmon Roe': oval(16, 18, 14, 9, '#4c4238') + oval(16, 16, 10.5, 7, '#f0523d') + line('M10 14q2-3 6-3', '#ffb3a0'),
  'Northern Seafood': at(-1, -1, 0.85, shrimp('#f0623a', '#9a3a20')) + at(13, 14, 0.6, fish('#f7b98a', '#c9784a')),
  Blinis: plate(area('M5 20 16 8l12 10-11 8z', '#f7dfa0') + spots('#f0623d', 1.8, [13, 17], [18, 14], [20, 19], [15, 21]) + spots('#fff', 1.8, [16, 17])),
  Beets: oval(16, 18, 8.5, 8, '#b3366f') + line('M16 25v5', '#b3366f', 2.5) + line('M16 11V4M14 11 8 5M18 11l6-6', '#d9578f', 2) + spots('#57b35a', 3.5, [16, 4], [8, 5], [24, 5]),
  'Red Berries': bunch('#c92a4a', '#ff9db0', '#3f9f50'),
  Borscht: bowl('#f0b23d', oval(16, 15, 12, 4, '#c9304f') + oval(17, 14.5, 3.5, 1.6, '#fff') + spots('#57b35a', 1.2, [10, 14], [23, 15])),
  'Hot Tea with Jam': area('M4 12h19v7q0 8-9.5 8T4 19z', '#8fb5ee') + oval(13.5, 12, 9.5, 3, '#c9703a') + line('M23 14q6 0 5 5t-6 4', '#8fb5ee', 2.5) + line('M14 5h12', '#b9c2d4') + oval(12, 5, 4, 2.4, '#d9304f'),
  'Sparkle Fruit': line('M12 8 8 2M20 8l4-6', '#7fb5f0', 2.5) + at(1.5, 3, 0.9, star('#ffe04d', '#d99a22')),
  'Sparkle Berry': line('M14 9Q10 8 9 3', '#b5c94a', 2.5) + spots('#f0609a', 4.5, [12, 14], [20, 13], [9, 20], [16.5, 20], [24, 19], [13, 26], [20, 26]) + spots('#ffd0e4', 1.3, [11, 13], [19, 12], [15.5, 19], [23, 18]),
  'Stargaze Pie': pie('#ffe08a', '#b5703a') + at(6, 3, 0.35, star('#fff', '#e0a322')) + at(15, 9, 0.35, star('#f58ab5', '#c9407a')),
  'Zero-Gravity Juice': `<g transform="rotate(25 16 16)"><rect x="10" y="5" width="11" height="20" rx="4" fill="#a9d8f5"/>${line('M13 10v10', '#fff', 2.5)}</g>` + spots('#f58ab5', 3.5, [5, 12], [8, 25]) + spots('#f5b3d0', 2.5, [27, 22], [24, 28]),
  'Squiggle Ham': `<rect x="4" y="9" width="24" height="15" rx="7.5" fill="#f7bcae"/>` + line('M8 24v4M13 24v4M19 24v4M24 24v4', '#f7bcae', 2.5) + line('M10 10v13M16 9v15M22 10v13M5 16h22', '#d9806f', 1.2),
  'Squiggle Sausages': sausage('M4 10q4-7 8 0t8 0', '#e0794a') + sausage('M11 23q4-7 8 0t8 0', '#e0794a'),
  'Invader Sandwich': plate(area('M4 9h24l-2 5H6z', '#f7e3b5') + line('M5 16h22', '#f2a0b5', 3) + line('M5 19h22', '#6cc06a', 2.5) + area('M6 21h20l2 5H4z', '#f7e3b5')),
  'Mobius Donut': ring('#8a4f2a', '#e8b98a') + `<path d="M8 22a10 10 0 0 0 15 1" stroke="#f0c98a" stroke-width="5" fill="none"/>`,
  'Whirly Baumkuchen': oval(16, 18, 13, 9, '#d99a4e') + oval(16, 15, 13, 8, '#f6cf86') + `<g fill="none" stroke="#c98a3d" stroke-width="1.5"><ellipse cx="16" cy="15" rx="9" ry="5.5"/><ellipse cx="16" cy="15" rx="5" ry="3"/></g>`,
  'Moonsault Donut': ring('#8fd8ee', '#fff') + spots('#ffd34d', 1.3, [9, 10], [22, 9], [24, 19], [10, 22]),
  Strawberry: area('M16 30C5 24 3 10 10 9q6-2 12 0c7 1 5 15-6 21z', '#ee4a5f') + crown('#57b35a') + spots('#ffe08a', 1, [11, 15], [16, 17], [21, 15], [13, 21], [19, 22]),
  Matsutake: area('M3 13Q8 1 20 6t7 13q-14-1-24-6z', '#a8703f') + area('M11 15 8 27q5 4 10 0l3-9z', '#f5e3c0') + line('M9 10q4-3 8-2', '#d9a56f'),
  'Strawberry Tart': area('M5 17h22l-3 10H8z', '#e0a55a') + oval(16, 17, 12, 4, '#fff6e6') + at(8, 1, 0.5, area('M16 30C5 24 3 10 10 9q6-2 12 0c7 1 5 15-6 21z', '#ee4a5f')),
  Tomato: round('#f0523d', crown('#4fa85c')),
  TamaDonuts: at(0, 1, 0.5, ring('#e0a055', '#fbe0b0')) + at(15, 3, 0.5, ring('#e0a055', '#fbe0b0')) + at(7, 14, 0.5, ring('#e0a055', '#fbe0b0')),
  Spaghetti: plate(oval(16, 17, 12, 7, '#f5cf6b') + line('M6 17q5-6 10 0t10-1M8 20q5-5 9 0t7-1', '#d99a2e', 1.5) + spots('#e0523d', 3, [16, 12]) + spots('#57b35a', 1.5, [21, 14], [11, 14])),
  'Long Roll': roll('#e8a855', line('M9 12h14', '#fbe0b0', 2)),
  'Rice Ball': area('M16 3c6 0 13 16 12 21s-23 5-24 0S10 3 16 3z', '#fbfbff') + line('M16 3c6 0 13 16 12 21s-23 5-24 0S10 3 16 3z', '#5a5f78', 1.5) + area('M10 17h12v11H10z', '#33453a'),
  'Rice Ball Lunch': `<rect x="3" y="8" width="26" height="19" rx="5" fill="#f0a545"/><rect x="6" y="11" width="20" height="13" rx="3" fill="#fff3df"/>` + spots('#33453a', 2.5, [11, 20], [18, 20]) + spots('#ee5a5a', 2.5, [10, 14]) + spots('#6cc06a', 2.5, [16, 14], [22, 15]),
  'Sandwich Roll': plate(roll('#eeb765', line('M6 14h20', '#6cc06a', 3) + line('M7 17h18', '#f58ab5', 2)), '#cfe8f2'),
  'Lion Platter': plate(spots('#e8833a', 2.6, [8, 12], [10, 7], [16, 5], [22, 7], [24, 12], [23, 18], [9, 18], [16, 21]) + spots('#f9cf6b', 7, [16, 13]) + spots('#33222c', 1.1, [13.5, 12], [18.5, 12]) + line('M14 16q2 2 4 0', '#33222c', 1.2)),
  'Meerkat Hot Dog': area('M9 30V14q0-11 7-11t7 11v16z', '#d99a55') + oval(16, 22, 4, 7, '#f5dcb0') + spots('#33222c', 1.5, [13, 10], [19, 10]) + oval(16, 13.5, 1.6, 1.1, '#33222c') + line('M9 20q7 4 14 0', '#e0523d', 2.5),
  'Poop Toast Set': plate(`<rect x="3" y="10" width="13" height="13" rx="3" fill="#e8b56a"/>` + area('M17 23q-1-5 3-5 0-4 3-4 0-3 2-4 2 3 1 5 3 1 2 4 3 1 1 4z', '#f58ab5') + spots('#ffd34d', 2.5, [9.5, 16.5])),
  'Protein Salad': bowl('#5f9fe8', spots('#6cc06a', 4.5, [8, 14], [24, 14], [16, 11]) + oval(12, 12, 3.5, 2.5, '#fff') + spots('#ffd34d', 1.4, [12, 12]) + oval(20, 12, 4, 2.2, '#eac59a')),
  "Hors D'oeuvre": plate(area('M4 20h10l-1-6H5zM18 20h10l-1-6h-8z', '#e8b56a') + spots('#f0623a', 3, [9, 12]) + oval(23, 12.5, 4, 2.5, '#f7b98a') + line('M9 9V4M23 10V4', '#6cc06a', 1.8)),
};
// One carrot or several, the wiki uses both names.
FOODS.Carrot = FOODS.Carrots;

// How a food is obtained.
const WAYS = {
  egg: area('M16 3c7 0 11 9 11 15 0 7-5 11-11 11S5 25 5 18C5 12 9 3 16 3z', '#fff3d6') + line('M16 3c7 0 11 9 11 15 0 7-5 11-11 11S5 25 5 18C5 12 9 3 16 3z', '#33222c') + line('m6 18 5-4 5 4 5-4 5 4', '#f5a93d', 2.8),
  cook: area('M4 13h19v6q0 7-9.5 7T4 19z', '#6b7390') + line('M4 13h19v6q0 7-9.5 7T4 19z', '#33222c') + line('M23 16h7', '#33222c', 4) + line('M10 9q-3-3 0-6M17 9q-3-3 0-6', '#9aa3c0'),
  shop: spots('#ffd34d', 12.5, [16, 16]) + line('M28.5 16a12.5 12.5 0 1 1-25 0 12.5 12.5 0 1 1 25 0', '#33222c') + line('M21 12q-5-4-8.5 0t0 8 8.5 0v-4h-4', '#a8701f', 2.6),
  lab: `<rect x="6" y="3" width="20" height="26" rx="6" fill="#f5a3d3" stroke="#33222c" stroke-width="2"/><rect x="10" y="8" width="12" height="9" rx="2" fill="#fff" stroke="#33222c" stroke-width="1.5"/>` + spots('#33222c', 1.6, [12, 22], [16, 23.5], [20, 22]),
};

// The signs of the events, dot by dot like the icons of the toy.
const SIGNS = {
  birthday: '<path fill="#323" d="M10 5h1v1h-1zM15 5h2v1h-2zM21 5h1v1h-1zM9 6h3v1h-3zM15 6h2v1h-2zM20 6h3v1h-3zM9 7h4v1h-4zM14 7h4v1h-4zM19 7h4v1h-4zM8 8h2v1h-2zM11 8h2v1h-2zM14 8h4v1h-4zM19 8h2v1h-2zM22 8h2v1h-2zM8 9h2v1h-2zM11 9h2v1h-2zM14 9h4v1h-4zM19 9h2v1h-2zM22 9h2v1h-2zM9 10h4v1h-4zM14 10h4v1h-4zM19 10h4v1h-4zM9 11h3v1h-3zM15 11h2v1h-2zM20 11h3v1h-3zM10 12h2v1h-2zM15 12h2v1h-2zM20 12h2v1h-2zM10 13h2v1h-2zM15 13h2v1h-2zM20 13h2v1h-2zM10 14h2v1h-2zM15 14h2v1h-2zM20 14h2v1h-2zM10 15h2v1h-2zM15 15h2v1h-2zM20 15h2v1h-2zM5 16h22v1h-22zM4 17h24v1h-24zM4 18h2v1h-2zM11 18h5v1h-5zM21 18h7v1h-7zM4 19h2v1h-2zM10 19h3v1h-3zM14 19h3v1h-3zM21 19h2v1h-2zM25 19h3v1h-3zM4 20h3v1h-3zM9 20h2v1h-2zM15 20h3v1h-3zM19 20h3v1h-3zM26 20h2v1h-2zM4 21h7v1h-7zM16 21h5v1h-5zM26 21h2v1h-2zM4 22h2v1h-2zM7 22h2v1h-2zM18 22h1v1h-1zM26 22h2v1h-2zM4 23h2v1h-2zM26 23h2v1h-2zM4 24h2v1h-2zM26 24h2v1h-2zM4 25h2v1h-2zM26 25h2v1h-2zM4 26h24v1h-24zM5 27h22v1h-22z"/><path fill="#fc5" d="M10 8h1v1h-1zM21 8h1v1h-1zM10 9h1v1h-1zM21 9h1v1h-1z"/><path fill="#fbc" d="M6 18h5v1h-5zM16 18h5v1h-5zM6 19h4v1h-4zM13 19h1v1h-1zM17 19h4v1h-4zM23 19h2v1h-2zM7 20h2v1h-2zM11 20h4v1h-4zM18 20h1v1h-1zM22 20h4v1h-4zM11 21h5v1h-5zM21 21h5v1h-5zM6 22h1v1h-1zM9 22h9v1h-9zM19 22h7v1h-7zM6 23h20v1h-20zM6 24h20v1h-20zM6 25h20v1h-20z"/>',
  'new-year': '<path fill="#323" d="M13 5h6v1h-6zM10 6h12v1h-12zM9 7h4v1h-4zM19 7h4v1h-4zM8 8h3v1h-3zM21 8h3v1h-3zM7 9h2v1h-2zM23 9h2v1h-2zM6 10h3v1h-3zM23 10h3v1h-3zM6 11h2v1h-2zM14 11h4v1h-4zM24 11h2v1h-2zM5 12h2v1h-2zM12 12h8v1h-8zM25 12h2v1h-2zM5 13h2v1h-2zM11 13h3v1h-3zM18 13h2v1h-2zM25 13h2v1h-2zM5 14h2v1h-2zM11 14h2v1h-2zM25 14h2v1h-2zM4 15h2v1h-2zM11 15h2v1h-2zM26 15h2v1h-2zM4 16h2v1h-2zM10 16h2v1h-2zM16 16h4v1h-4zM26 16h2v1h-2zM4 17h2v1h-2zM11 17h1v1h-1zM15 17h5v1h-5zM26 17h2v1h-2zM5 18h1v1h-1zM11 18h2v1h-2zM18 18h2v1h-2zM26 18h1v1h-1zM5 19h2v1h-2zM11 19h3v1h-3zM18 19h2v1h-2zM25 19h2v1h-2zM5 20h2v1h-2zM12 20h8v1h-8zM25 20h2v1h-2zM6 21h2v1h-2zM13 21h6v1h-6zM24 21h2v1h-2zM6 22h2v1h-2zM24 22h2v1h-2zM7 23h2v1h-2zM23 23h2v1h-2zM8 24h2v1h-2zM22 24h2v1h-2zM9 25h3v1h-3zM20 25h3v1h-3zM10 26h12v1h-12zM12 27h8v1h-8z"/><path fill="#fc5" d="M13 7h6v1h-6zM11 8h10v1h-10zM9 9h5v1h-5zM18 9h5v1h-5zM9 10h3v1h-3zM20 10h3v1h-3zM8 11h3v1h-3zM21 11h3v1h-3zM7 12h3v1h-3zM22 12h3v1h-3zM7 13h2v1h-2zM23 13h2v1h-2zM7 14h2v1h-2zM23 14h2v1h-2zM6 15h3v1h-3zM23 15h3v1h-3zM6 16h3v1h-3zM23 16h3v1h-3zM6 17h3v1h-3zM23 17h3v1h-3zM6 18h3v1h-3zM23 18h3v1h-3zM7 19h2v1h-2zM23 19h2v1h-2zM7 20h3v1h-3zM22 20h3v1h-3zM8 21h3v1h-3zM21 21h3v1h-3zM8 22h4v1h-4zM20 22h4v1h-4zM9 23h4v1h-4zM19 23h4v1h-4zM10 24h12v1h-12zM12 25h8v1h-8z"/><path fill="#fe9" d="M14 9h4v1h-4zM12 10h8v1h-8zM11 11h3v1h-3zM18 11h3v1h-3zM10 12h2v1h-2zM20 12h2v1h-2zM9 13h2v1h-2zM14 13h4v1h-4zM20 13h3v1h-3zM9 14h2v1h-2zM13 14h10v1h-10zM9 15h2v1h-2zM13 15h10v1h-10zM9 16h1v1h-1zM12 16h4v1h-4zM20 16h3v1h-3zM9 17h2v1h-2zM12 17h3v1h-3zM20 17h3v1h-3zM9 18h2v1h-2zM13 18h5v1h-5zM20 18h3v1h-3zM9 19h2v1h-2zM14 19h4v1h-4zM20 19h3v1h-3zM10 20h2v1h-2zM20 20h2v1h-2zM11 21h2v1h-2zM19 21h2v1h-2zM12 22h8v1h-8zM13 23h6v1h-6z"/>',
  'tamagotchi-day': '<path fill="#323" d="M13 8h6v1h-6zM12 9h8v1h-8zM11 10h2v1h-2zM19 10h2v1h-2zM10 11h2v1h-2zM20 11h2v1h-2zM10 12h2v1h-2zM13 12h6v1h-6zM20 12h2v1h-2zM8 13h16v1h-16zM5 14h7v1h-7zM20 14h7v1h-7zM4 15h4v1h-4zM24 15h4v1h-4zM3 16h2v1h-2zM26 16h3v1h-3zM2 17h2v1h-2zM28 17h2v1h-2zM2 18h2v1h-2zM28 18h2v1h-2zM3 19h2v1h-2zM27 19h2v1h-2zM4 20h4v1h-4zM24 20h4v1h-4zM5 21h7v1h-7zM20 21h7v1h-7zM8 22h16v1h-16zM11 23h1v1h-1zM13 23h6v1h-6zM20 23h1v1h-1zM10 24h2v1h-2zM15 24h2v1h-2zM20 24h2v1h-2zM10 25h2v1h-2zM15 25h2v1h-2zM20 25h2v1h-2zM9 26h2v1h-2zM15 26h2v1h-2zM21 26h2v1h-2zM9 27h2v1h-2zM15 27h2v1h-2zM21 27h2v1h-2zM9 28h1v1h-1zM15 28h2v1h-2zM22 28h1v1h-1z"/><path fill="#bef" d="M13 10h6v1h-6zM12 11h8v1h-8zM12 12h1v1h-1zM19 12h1v1h-1z"/><path fill="#b9e" d="M12 14h8v1h-8zM8 15h16v1h-16zM5 16h21v1h-21zM4 17h3v1h-3zM10 17h12v1h-12zM25 17h3v1h-3zM4 18h3v1h-3zM10 18h12v1h-12zM25 18h3v1h-3zM5 19h10v1h-10zM17 19h10v1h-10zM8 20h7v1h-7zM17 20h7v1h-7zM12 21h8v1h-8z"/><path fill="#fc5" d="M7 17h3v1h-3zM22 17h3v1h-3zM7 18h3v1h-3zM22 18h3v1h-3zM15 19h2v1h-2zM15 20h2v1h-2z"/>',
  present: '<path fill="#323" d="M10 4h4v1h-4zM18 4h4v1h-4zM9 5h6v1h-6zM17 5h6v1h-6zM9 6h2v1h-2zM13 6h2v1h-2zM17 6h2v1h-2zM21 6h2v1h-2zM9 7h2v1h-2zM14 7h4v1h-4zM21 7h2v1h-2zM9 8h4v1h-4zM14 8h4v1h-4zM19 8h4v1h-4zM3 9h26v1h-26zM3 10h26v1h-26zM3 11h2v1h-2zM27 11h2v1h-2zM3 12h2v1h-2zM27 12h2v1h-2zM3 13h2v1h-2zM27 13h2v1h-2zM3 14h11v1h-11zM18 14h11v1h-11zM4 15h10v1h-10zM18 15h10v1h-10zM5 16h2v1h-2zM25 16h2v1h-2zM5 17h2v1h-2zM25 17h2v1h-2zM5 18h2v1h-2zM25 18h2v1h-2zM5 19h2v1h-2zM25 19h2v1h-2zM5 20h2v1h-2zM25 20h2v1h-2zM5 21h2v1h-2zM25 21h2v1h-2zM5 22h2v1h-2zM25 22h2v1h-2zM5 23h2v1h-2zM25 23h2v1h-2zM5 24h2v1h-2zM25 24h2v1h-2zM5 25h2v1h-2zM25 25h2v1h-2zM5 26h10v1h-10zM17 26h10v1h-10zM6 27h20v1h-20z"/><path fill="#e45" d="M11 6h2v1h-2zM19 6h2v1h-2zM11 7h3v1h-3zM18 7h3v1h-3zM13 8h1v1h-1zM18 8h1v1h-1zM14 11h4v1h-4zM14 12h4v1h-4zM14 13h4v1h-4zM14 14h4v1h-4zM14 15h4v1h-4zM14 16h4v1h-4zM14 17h4v1h-4zM14 18h4v1h-4zM14 19h4v1h-4zM14 20h4v1h-4zM14 21h4v1h-4zM14 22h4v1h-4zM14 23h4v1h-4zM14 24h4v1h-4zM14 25h4v1h-4zM15 26h2v1h-2z"/><path fill="#5b6" d="M5 11h9v1h-9zM18 11h9v1h-9zM5 12h9v1h-9zM18 12h9v1h-9zM5 13h9v1h-9zM18 13h9v1h-9z"/><path fill="#7d8" d="M7 16h7v1h-7zM18 16h7v1h-7zM7 17h7v1h-7zM18 17h7v1h-7zM7 18h7v1h-7zM18 18h7v1h-7zM7 19h7v1h-7zM18 19h7v1h-7zM7 20h7v1h-7zM18 20h7v1h-7zM7 21h7v1h-7zM18 21h7v1h-7zM7 22h7v1h-7zM18 22h7v1h-7zM7 23h7v1h-7zM18 23h7v1h-7zM7 24h7v1h-7zM18 24h7v1h-7zM7 25h7v1h-7zM18 25h7v1h-7z"/>',
  cake: '<path fill="#323" d="M14 4h5v1h-5zM13 5h7v1h-7zM13 6h2v1h-2zM18 6h3v1h-3zM12 7h2v1h-2zM19 7h2v1h-2zM12 8h2v1h-2zM19 8h2v1h-2zM13 9h2v1h-2zM19 9h2v1h-2zM13 10h8v1h-8zM12 11h11v1h-11zM11 12h2v1h-2zM21 12h4v1h-4zM10 13h2v1h-2zM23 13h4v1h-4zM9 14h2v1h-2zM24 14h4v1h-4zM8 15h2v1h-2zM20 15h8v1h-8zM7 16h2v1h-2zM15 16h9v1h-9zM26 16h2v1h-2zM6 17h2v1h-2zM11 17h8v1h-8zM26 17h2v1h-2zM5 18h10v1h-10zM23 18h5v1h-5zM4 19h7v1h-7zM19 19h9v1h-9zM4 20h3v1h-3zM14 20h9v1h-9zM26 20h2v1h-2zM4 21h2v1h-2zM9 21h9v1h-9zM26 21h2v1h-2zM4 22h9v1h-9zM26 22h2v1h-2zM4 23h5v1h-5zM26 23h2v1h-2zM4 24h2v1h-2zM26 24h2v1h-2zM4 25h24v1h-24zM4 26h24v1h-24z"/><path fill="#e45" d="M15 6h3v1h-3zM14 7h5v1h-5zM14 8h5v1h-5zM15 9h4v1h-4z"/><path fill="#fed" d="M13 12h8v1h-8zM12 13h11v1h-11zM11 14h13v1h-13zM10 15h10v1h-10zM9 16h6v1h-6zM8 17h3v1h-3zM23 20h3v1h-3zM18 21h8v1h-8zM13 22h13v1h-13zM9 23h17v1h-17zM6 24h20v1h-20z"/><path fill="#f9c" d="M24 16h2v1h-2zM19 17h7v1h-7zM15 18h8v1h-8zM11 19h8v1h-8zM7 20h7v1h-7zM6 21h3v1h-3z"/>',
  'food-sale': '<path fill="#323" d="M14 4h13v1h-13zM13 5h15v1h-15zM12 6h3v1h-3zM22 6h1v1h-1zM26 6h2v1h-2zM11 7h3v1h-3zM21 7h4v1h-4zM26 7h2v1h-2zM10 8h3v1h-3zM20 8h5v1h-5zM26 8h2v1h-2zM9 9h3v1h-3zM20 9h2v1h-2zM23 9h5v1h-5zM8 10h3v1h-3zM20 10h5v1h-5zM26 10h2v1h-2zM7 11h3v1h-3zM21 11h3v1h-3zM26 11h2v1h-2zM6 12h3v1h-3zM26 12h2v1h-2zM5 13h3v1h-3zM26 13h2v1h-2zM4 14h3v1h-3zM16 14h1v1h-1zM26 14h2v1h-2zM3 15h3v1h-3zM15 15h3v1h-3zM26 15h2v1h-2zM3 16h3v1h-3zM10 16h3v1h-3zM15 16h2v1h-2zM26 16h2v1h-2zM4 17h3v1h-3zM11 17h5v1h-5zM25 17h3v1h-3zM5 18h3v1h-3zM13 18h3v1h-3zM24 18h3v1h-3zM6 19h3v1h-3zM13 19h5v1h-5zM23 19h3v1h-3zM7 20h3v1h-3zM12 20h2v1h-2zM16 20h3v1h-3zM22 20h3v1h-3zM8 21h3v1h-3zM12 21h2v1h-2zM21 21h3v1h-3zM9 22h3v1h-3zM20 22h3v1h-3zM10 23h3v1h-3zM19 23h3v1h-3zM11 24h3v1h-3zM18 24h3v1h-3zM12 25h3v1h-3zM17 25h3v1h-3zM13 26h6v1h-6zM14 27h4v1h-4zM15 28h2v1h-2z"/><path fill="#fb6" d="M15 6h7v1h-7zM23 6h3v1h-3zM14 7h7v1h-7zM25 7h1v1h-1zM13 8h7v1h-7zM25 8h1v1h-1zM12 9h8v1h-8zM11 10h9v1h-9zM25 10h1v1h-1zM10 11h11v1h-11zM24 11h2v1h-2zM9 12h17v1h-17zM8 13h18v1h-18zM7 14h9v1h-9zM17 14h9v1h-9zM6 15h9v1h-9zM18 15h8v1h-8zM6 16h4v1h-4zM13 16h2v1h-2zM17 16h9v1h-9zM7 17h4v1h-4zM16 17h9v1h-9zM8 18h5v1h-5zM16 18h8v1h-8zM9 19h4v1h-4zM18 19h5v1h-5zM10 20h2v1h-2zM14 20h2v1h-2zM19 20h3v1h-3zM11 21h1v1h-1zM14 21h7v1h-7zM12 22h8v1h-8zM13 23h6v1h-6zM14 24h4v1h-4zM15 25h2v1h-2z"/><path fill="#fff" d="M22 9h1v1h-1z"/>',
  'toy-sale': '<path fill="#323" d="M14 4h13v1h-13zM13 5h15v1h-15zM12 6h3v1h-3zM22 6h1v1h-1zM26 6h2v1h-2zM11 7h3v1h-3zM21 7h4v1h-4zM26 7h2v1h-2zM10 8h3v1h-3zM20 8h5v1h-5zM26 8h2v1h-2zM9 9h3v1h-3zM20 9h2v1h-2zM23 9h5v1h-5zM8 10h3v1h-3zM20 10h5v1h-5zM26 10h2v1h-2zM7 11h3v1h-3zM21 11h3v1h-3zM26 11h2v1h-2zM6 12h3v1h-3zM26 12h2v1h-2zM5 13h3v1h-3zM13 13h4v1h-4zM26 13h2v1h-2zM4 14h3v1h-3zM11 14h7v1h-7zM26 14h2v1h-2zM3 15h3v1h-3zM10 15h3v1h-3zM16 15h3v1h-3zM26 15h2v1h-2zM3 16h3v1h-3zM10 16h2v1h-2zM17 16h2v1h-2zM26 16h2v1h-2zM4 17h3v1h-3zM10 17h2v1h-2zM18 17h2v1h-2zM25 17h3v1h-3zM5 18h3v1h-3zM10 18h2v1h-2zM18 18h2v1h-2zM24 18h3v1h-3zM6 19h3v1h-3zM10 19h2v1h-2zM17 19h2v1h-2zM23 19h3v1h-3zM7 20h6v1h-6zM16 20h3v1h-3zM22 20h3v1h-3zM8 21h10v1h-10zM21 21h3v1h-3zM9 22h3v1h-3zM13 22h4v1h-4zM20 22h3v1h-3zM10 23h3v1h-3zM19 23h3v1h-3zM11 24h3v1h-3zM18 24h3v1h-3zM12 25h3v1h-3zM17 25h3v1h-3zM13 26h6v1h-6zM14 27h4v1h-4zM15 28h2v1h-2z"/><path fill="#8cf" d="M15 6h7v1h-7zM23 6h3v1h-3zM14 7h7v1h-7zM25 7h1v1h-1zM13 8h7v1h-7zM25 8h1v1h-1zM12 9h8v1h-8zM11 10h9v1h-9zM25 10h1v1h-1zM10 11h11v1h-11zM24 11h2v1h-2zM9 12h17v1h-17zM8 13h5v1h-5zM17 13h9v1h-9zM7 14h4v1h-4zM18 14h8v1h-8zM6 15h4v1h-4zM19 15h7v1h-7zM6 16h4v1h-4zM19 16h7v1h-7zM7 17h3v1h-3zM20 17h5v1h-5zM8 18h2v1h-2zM20 18h4v1h-4zM9 19h1v1h-1zM19 19h4v1h-4zM19 20h3v1h-3zM18 21h3v1h-3zM12 22h1v1h-1zM17 22h3v1h-3zM13 23h6v1h-6zM14 24h4v1h-4zM15 25h2v1h-2z"/><path fill="#fff" d="M22 9h1v1h-1z"/><path fill="#f8b" d="M13 15h3v1h-3zM12 16h5v1h-5zM12 17h6v1h-6zM12 18h6v1h-6zM12 19h5v1h-5zM13 20h3v1h-3z"/>',
  'shooting-stars': '<path fill="#323" d="M21 2h1v1h-1zM20 3h2v1h-2zM20 4h3v1h-3zM20 5h3v1h-3zM19 6h4v1h-4zM19 7h2v1h-2zM22 7h2v1h-2zM14 8h6v1h-6zM22 8h7v1h-7zM13 9h7v1h-7zM23 9h7v1h-7zM14 10h3v1h-3zM26 10h3v1h-3zM15 11h3v1h-3zM25 11h3v1h-3zM16 12h3v1h-3zM24 12h3v1h-3zM17 13h2v1h-2zM24 13h2v1h-2zM17 14h2v1h-2zM24 14h2v1h-2zM16 15h2v1h-2zM20 15h2v1h-2zM24 15h2v1h-2zM16 16h10v1h-10zM16 17h5v1h-5zM22 17h5v1h-5zM16 18h3v1h-3zM24 18h3v1h-3zM16 19h1v1h-1z"/><path fill="#fc5" d="M21 7h1v1h-1zM20 8h2v1h-2zM20 9h3v1h-3zM17 10h9v1h-9zM10 11h2v1h-2zM18 11h7v1h-7zM9 12h3v1h-3zM19 12h5v1h-5zM8 13h3v1h-3zM19 13h5v1h-5zM7 14h3v1h-3zM15 14h2v1h-2zM19 14h5v1h-5zM6 15h3v1h-3zM14 15h2v1h-2zM18 15h2v1h-2zM22 15h2v1h-2zM5 16h3v1h-3zM13 16h3v1h-3zM4 17h3v1h-3zM12 17h3v1h-3zM3 18h3v1h-3zM11 18h3v1h-3zM3 19h2v1h-2zM10 19h3v1h-3zM18 19h2v1h-2zM9 20h3v1h-3zM17 20h3v1h-3zM8 21h3v1h-3zM16 21h3v1h-3zM7 22h3v1h-3zM15 22h3v1h-3zM6 23h3v1h-3zM14 23h3v1h-3zM5 24h3v1h-3zM13 24h3v1h-3zM4 25h3v1h-3zM12 25h3v1h-3zM3 26h3v1h-3zM11 26h3v1h-3zM4 27h1v1h-1zM10 27h3v1h-3zM11 28h1v1h-1z"/>',
  'meteor-shower': '<path fill="#f84" d="M18 2h2v1h-2zM27 2h2v1h-2zM17 3h4v1h-4zM26 3h3v1h-3zM17 4h3v1h-3zM25 4h4v1h-4zM16 5h3v1h-3zM24 5h4v1h-4zM15 6h3v1h-3zM23 6h4v1h-4zM14 7h4v1h-4zM22 7h4v1h-4zM13 8h4v1h-4zM21 8h3v1h-3zM12 9h4v1h-4zM19 9h4v1h-4zM13 10h2v1h-2zM18 10h4v1h-4zM28 10h2v1h-2zM17 11h4v1h-4zM27 11h4v1h-4zM18 12h2v1h-2zM25 12h5v1h-5zM24 13h5v1h-5zM22 14h5v1h-5zM21 15h5v1h-5zM21 16h3v1h-3zM21 17h2v1h-2z"/><path fill="#323" d="M11 10h2v1h-2zM8 11h8v1h-8zM6 12h4v1h-4zM14 12h4v1h-4zM5 13h3v1h-3zM16 13h3v1h-3zM4 14h3v1h-3zM17 14h3v1h-3zM4 15h2v1h-2zM18 15h3v1h-3zM3 16h2v1h-2zM19 16h2v1h-2zM3 17h2v1h-2zM19 17h2v1h-2zM3 18h1v1h-1zM20 18h2v1h-2zM2 19h2v1h-2zM20 19h2v1h-2zM2 20h2v1h-2zM20 20h2v1h-2zM3 21h1v1h-1zM20 21h1v1h-1zM3 22h2v1h-2zM19 22h2v1h-2zM3 23h2v1h-2zM19 23h2v1h-2zM4 24h2v1h-2zM18 24h2v1h-2zM4 25h3v1h-3zM17 25h3v1h-3zM5 26h3v1h-3zM16 26h3v1h-3zM6 27h4v1h-4zM14 27h4v1h-4zM8 28h8v1h-8zM11 29h2v1h-2z"/><path fill="#a87" d="M10 12h4v1h-4zM8 13h8v1h-8zM7 14h10v1h-10zM6 15h12v1h-12zM5 16h3v1h-3zM11 16h8v1h-8zM5 17h2v1h-2zM11 17h8v1h-8zM4 18h3v1h-3zM11 18h9v1h-9zM4 19h4v1h-4zM11 19h9v1h-9zM4 20h9v1h-9zM16 20h4v1h-4zM4 21h8v1h-8zM17 21h3v1h-3zM5 22h7v1h-7zM17 22h2v1h-2zM5 23h7v1h-7zM17 23h2v1h-2zM6 24h7v1h-7zM17 24h1v1h-1zM7 25h10v1h-10zM8 26h8v1h-8zM10 27h4v1h-4z"/><path fill="#755" d="M8 16h3v1h-3zM7 17h4v1h-4zM7 18h4v1h-4zM8 19h3v1h-3zM13 20h3v1h-3zM12 21h5v1h-5zM12 22h5v1h-5zM12 23h5v1h-5zM13 24h4v1h-4z"/>',
  blackholetchi: '<path fill="#323" d="M13 3h6v1h-6zM10 4h12v1h-12zM9 5h4v1h-4zM19 5h4v1h-4zM7 6h3v1h-3zM22 6h3v1h-3zM6 7h3v1h-3zM23 7h3v1h-3zM6 8h2v1h-2zM24 8h2v1h-2zM5 9h2v1h-2zM25 9h2v1h-2zM4 10h2v1h-2zM26 10h2v1h-2zM4 11h2v1h-2zM26 11h2v1h-2zM4 12h2v1h-2zM26 12h2v1h-2zM3 13h2v1h-2zM27 13h2v1h-2zM3 14h2v1h-2zM27 14h2v1h-2zM3 15h2v1h-2zM27 15h2v1h-2zM3 16h2v1h-2zM27 16h2v1h-2zM3 17h2v1h-2zM27 17h2v1h-2zM3 18h2v1h-2zM27 18h2v1h-2zM4 19h2v1h-2zM26 19h2v1h-2zM4 20h2v1h-2zM26 20h2v1h-2zM4 21h2v1h-2zM26 21h2v1h-2zM5 22h2v1h-2zM25 22h2v1h-2zM5 23h3v1h-3zM24 23h2v1h-2zM6 24h3v1h-3zM23 24h3v1h-3zM7 25h3v1h-3zM22 25h3v1h-3zM9 26h4v1h-4zM19 26h4v1h-4zM10 27h12v1h-12zM13 28h6v1h-6z"/><path fill="#326" d="M13 5h6v1h-6zM10 6h12v1h-12zM9 7h6v1h-6zM19 7h4v1h-4zM8 8h7v1h-7zM21 8h3v1h-3zM7 9h12v1h-12zM22 9h3v1h-3zM6 10h10v1h-10zM18 10h3v1h-3zM23 10h3v1h-3zM6 11h9v1h-9zM20 11h2v1h-2zM24 11h2v1h-2zM6 12h2v1h-2zM9 12h9v1h-9zM21 12h1v1h-1zM25 12h1v1h-1zM5 13h3v1h-3zM10 13h9v1h-9zM22 13h1v1h-1zM25 13h2v1h-2zM5 14h2v1h-2zM9 14h2v1h-2zM13 14h2v1h-2zM17 14h3v1h-3zM22 14h1v1h-1zM25 14h2v1h-2zM5 15h2v1h-2zM9 15h2v1h-2zM13 15h1v1h-1zM18 15h2v1h-2zM22 15h1v1h-1zM25 15h2v1h-2zM5 16h2v1h-2zM9 16h2v1h-2zM13 16h1v1h-1zM18 16h2v1h-2zM22 16h1v1h-1zM25 16h2v1h-2zM5 17h2v1h-2zM9 17h2v1h-2zM13 17h2v1h-2zM17 17h3v1h-3zM22 17h1v1h-1zM25 17h2v1h-2zM5 18h3v1h-3zM10 18h1v1h-1zM14 18h5v1h-5zM22 18h1v1h-1zM25 18h2v1h-2zM6 19h2v1h-2zM10 19h2v1h-2zM16 19h1v1h-1zM21 19h1v1h-1zM24 19h2v1h-2zM6 20h2v1h-2zM11 20h2v1h-2zM20 20h2v1h-2zM24 20h2v1h-2zM6 21h3v1h-3zM12 21h3v1h-3zM18 21h3v1h-3zM23 21h3v1h-3zM7 22h3v1h-3zM14 22h5v1h-5zM22 22h3v1h-3zM8 23h3v1h-3zM21 23h3v1h-3zM9 24h4v1h-4zM19 24h4v1h-4zM10 25h12v1h-12zM13 26h6v1h-6z"/><path fill="#b9e" d="M15 7h4v1h-4zM15 8h6v1h-6zM19 9h3v1h-3zM16 10h2v1h-2zM21 10h2v1h-2zM15 11h5v1h-5zM22 11h2v1h-2zM8 12h1v1h-1zM18 12h3v1h-3zM22 12h3v1h-3zM8 13h2v1h-2zM19 13h3v1h-3zM23 13h2v1h-2zM7 14h2v1h-2zM11 14h2v1h-2zM20 14h2v1h-2zM23 14h2v1h-2zM7 15h2v1h-2zM11 15h2v1h-2zM20 15h2v1h-2zM23 15h2v1h-2zM7 16h2v1h-2zM11 16h2v1h-2zM20 16h2v1h-2zM23 16h2v1h-2zM7 17h2v1h-2zM11 17h2v1h-2zM20 17h2v1h-2zM23 17h2v1h-2zM8 18h2v1h-2zM11 18h3v1h-3zM19 18h3v1h-3zM23 18h2v1h-2zM8 19h2v1h-2zM12 19h4v1h-4zM17 19h4v1h-4zM22 19h2v1h-2zM8 20h3v1h-3zM13 20h7v1h-7zM22 20h2v1h-2zM9 21h3v1h-3zM15 21h3v1h-3zM21 21h2v1h-2zM10 22h4v1h-4zM19 22h3v1h-3zM11 23h10v1h-10zM13 24h6v1h-6z"/><path fill="#fff" d="M15 14h2v1h-2zM14 15h4v1h-4zM14 16h4v1h-4zM15 17h2v1h-2z"/>',
  dododotchi: '<path fill="#323" d="M19 4h3v1h-3zM17 5h7v1h-7zM16 6h3v1h-3zM22 6h3v1h-3zM15 7h2v1h-2zM23 7h2v1h-2zM14 8h2v1h-2zM20 8h2v1h-2zM24 8h2v1h-2zM14 9h2v1h-2zM20 9h3v1h-3zM24 9h2v1h-2zM11 10h5v1h-5zM21 10h1v1h-1zM24 10h3v1h-3zM9 11h6v1h-6zM25 11h4v1h-4zM8 12h3v1h-3zM24 12h5v1h-5zM7 13h3v1h-3zM23 13h3v1h-3zM7 14h2v1h-2zM23 14h2v1h-2zM6 15h2v1h-2zM23 15h2v1h-2zM6 16h2v1h-2zM10 16h1v1h-1zM23 16h2v1h-2zM6 17h2v1h-2zM10 17h2v1h-2zM17 17h2v1h-2zM23 17h2v1h-2zM6 18h2v1h-2zM11 18h7v1h-7zM23 18h2v1h-2zM6 19h2v1h-2zM12 19h5v1h-5zM22 19h2v1h-2zM6 20h2v1h-2zM22 20h2v1h-2zM6 21h2v1h-2zM21 21h2v1h-2zM6 22h3v1h-3zM20 22h3v1h-3zM7 23h6v1h-6zM17 23h5v1h-5zM9 24h11v1h-11zM11 25h7v1h-7zM11 26h2v1h-2zM16 26h2v1h-2zM11 27h2v1h-2zM16 27h2v1h-2zM11 28h2v1h-2zM17 28h1v1h-1z"/><path fill="#8ca" d="M19 6h3v1h-3zM17 7h6v1h-6zM16 8h4v1h-4zM22 8h2v1h-2zM16 9h4v1h-4zM23 9h1v1h-1zM16 10h5v1h-5zM22 10h2v1h-2zM15 11h10v1h-10zM11 12h13v1h-13zM10 13h13v1h-13zM9 14h14v1h-14zM8 15h15v1h-15zM8 16h2v1h-2zM11 16h12v1h-12zM8 17h2v1h-2zM12 17h5v1h-5zM19 17h4v1h-4zM8 18h3v1h-3zM18 18h5v1h-5zM8 19h4v1h-4zM17 19h5v1h-5zM8 20h14v1h-14zM8 21h13v1h-13zM9 22h11v1h-11zM13 23h4v1h-4z"/>',
  santaclautchi: '<path fill="#323" d="M16 5h5v1h-5zM13 6h10v1h-10zM11 7h5v1h-5zM21 7h3v1h-3zM10 8h3v1h-3zM22 8h3v1h-3zM9 9h3v1h-3zM23 9h3v1h-3zM8 10h2v1h-2zM24 10h2v1h-2zM7 11h3v1h-3zM23 11h4v1h-4zM7 12h2v1h-2zM22 12h5v1h-5zM6 13h2v1h-2zM23 13h5v1h-5zM6 14h2v1h-2zM23 14h6v1h-6zM6 15h2v1h-2zM23 15h2v1h-2zM28 15h2v1h-2zM5 16h2v1h-2zM23 16h2v1h-2zM28 16h2v1h-2zM5 17h2v1h-2zM23 17h2v1h-2zM28 17h2v1h-2zM5 18h2v1h-2zM23 18h7v1h-7zM5 19h2v1h-2zM23 19h6v1h-6zM4 20h22v1h-22zM3 21h24v1h-24zM3 22h2v1h-2zM25 22h2v1h-2zM2 23h2v1h-2zM26 23h2v1h-2zM3 24h2v1h-2zM25 24h2v1h-2zM3 25h24v1h-24zM4 26h22v1h-22z"/><path fill="#e45" d="M16 7h5v1h-5zM13 8h9v1h-9zM12 9h11v1h-11zM10 10h14v1h-14zM10 11h13v1h-13zM9 12h13v1h-13zM8 13h15v1h-15zM8 14h15v1h-15zM8 15h15v1h-15zM7 16h16v1h-16zM7 17h16v1h-16zM7 18h16v1h-16zM7 19h16v1h-16z"/><path fill="#fff" d="M25 15h3v1h-3zM25 16h3v1h-3zM25 17h3v1h-3zM5 22h20v1h-20zM4 23h22v1h-22zM5 24h20v1h-20z"/>',
};
