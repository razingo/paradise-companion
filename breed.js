// Draws a character with the eyes of another one and in one of the 16 colours of the toy. The drawings come from one file that is
// loaded only where they are needed. A picture is a line of numbers: 0 is nothing, 2 to 7 are the places that take the colour.
const BREED = (() => {
  const SIZE = 64;
  let pack = null;
  // The numbers go up to f. A capital letter behind one says how many of it stand in a row, see scripts/make-pictures.mjs.
  const cellsOf = (runs) => {
    const all = [];
    for (let i = 0; i < runs.length; i += 1) {
      const n = parseInt(runs[i], 16);
      const many = runs.charCodeAt(i + 1) - 64;
      if (many > 0 && many < 27) {
        for (let k = 0; k < many; k += 1) all.push(n);
        i += 1;
      } else all.push(n);
    }
    return all;
  };
  function lay(image, [runs, own], left, top, colours) {
    cellsOf(runs).forEach((n, i) => {
      if (!n) return;
      const [x, y] = [left + (i % SIZE), top + Math.floor(i / SIZE)];
      if (x < 0 || y < 0 || x >= SIZE || y >= SIZE) return;
      const rgb = parseInt(own[n] ?? colours[n - 2], 16);
      image.data.set([rgb >> 16, (rgb >> 8) & 255, rgb & 255, 255], (y * SIZE + x) * 4);
    });
  }
  const keyOf = (c) => c.picture?.replace(/-front\.webp$/, '');
  // Somebody new on the wiki has no sprites yet.
  const knows = (c) => Boolean(pack?.all[keyOf(c)]);
  // Every dot becomes three by three, so that the picture stays sharp when it moves.
  function big(canvas, image, wide, high) {
    const small = Object.assign(document.createElement('canvas'), { width: SIZE, height: SIZE });
    small.getContext('2d').putImageData(image, 0, 0);
    Object.assign(canvas, { width: wide * 3, height: high * 3 });
    const pen = canvas.getContext('2d');
    pen.imageSmoothingEnabled = false;
    return [pen, small];
  }
  function draw(canvas, body, eyes, colour) {
    const b = pack.all[keyOf(body)];
    const [at, mouth] = b.p;
    const image = new ImageData(SIZE, SIZE);
    lay(image, b.b, 0, 0, pack.pal[colour]);
    if (at) lay(image, (pack.all[keyOf(eyes)] ?? b).e[at[0]], at[1], at[2], pack.pal[colour]);
    if (mouth) lay(image, b.m, mouth[0], mouth[1], pack.pal[colour]);
    const [pen, small] = big(canvas, image, SIZE, SIZE);
    pen.drawImage(small, 0, 0, SIZE * 3, SIZE * 3);
  }
  // Only the eyes, for the middle of the Tama Cell screen.
  function drawEyes(canvas, eyes) {
    const image = new ImageData(SIZE, SIZE);
    if (knows(eyes)) lay(image, pack.all[keyOf(eyes)].e[0], 0, 0, []);
    const [pen, small] = big(canvas, image, 48, 48);
    pen.drawImage(small, 8, 0, 48, 48, 0, 0, 48 * 3, 48 * 3);
  }
  let coming = null;
  let broken = false;
  function load() {
    coming ??= new Promise((yes) => {
      broken = false;
      // Without the pictures of the toy there is nothing to put together.
      if (TAMA.drawn) {
        yes(false);
        return;
      }
      const s = document.createElement('script');
      s.onload = () => { pack = window.BRED; yes(true); };
      s.onerror = () => { coming = null; broken = true; yes(false); };
      // The website names the file and its hash, see scripts/build-site.mjs.
      const [name, hash] = document.querySelector('meta[name="breeding"]')?.content.split(' ') ?? ['breeding.js'];
      if (hash) s.integrity = hash;
      s.src = `images/${name}`;
      document.head.append(s);
    });
    return coming;
  }
  const colourOf = (c) => c.colour;
  const sameEyes = (a, b) => (a.eyesOf ?? a.id) === (b.eyesOf ?? b.id);
  // The kinds of children: eyes and colour each come whole from one parent.
  function kinds([a, b]) {
    const eyes = sameEyes(a.eyes, b.eyes) ? [a.eyes] : [a.eyes, b.eyes];
    const colours = [...new Set([a.colour, b.colour])];
    return eyes.flatMap((e) => colours.map((c) => ({ eyes: e, colour: c })));
  }
  const colours = () => [...new Set([...TAMA.versions.flatMap(adultsOf), ...LAB.newcomers].map(colourOf).filter(Boolean))].sort();
  const shade = (name) => `#${pack.pal[name][2]}`;
  return { load, knows, draw, drawEyes, kinds, colourOf, colours, shade, ready: () => Boolean(pack), failed: () => broken && !pack };
})();
