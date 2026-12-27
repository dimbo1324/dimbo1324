/** The top of the page: the name, the trade and the line, by night and by day, for a computer and for a phone. */
import { INK, SUN, THEMES } from "./colours.mjs";
import { CALM, contour, lengthOf, light, lights, lineCss, rainbow, RUN, smiling, things } from "./scene.mjs";
import { num, text, widthOf } from "./type.mjs";

const ALT =
  "Dmitrii Prikhodko. Automation and IoT programmer, backend developer. Open to work, Montevideo, Uruguay. One line runs through a plant, a home and two servers and ends in a smile: industrial IoT, everyday IoT, backend, now building Celeste POS.";
const NAME = { size: 104, weight: 640, tracking: -0.042 };
const TRADE = { size: 34, weight: 520, tracking: -0.012 };
const SMALL = 23;

/** The same dots every time: a small generator of numbers that starts from a seed. */
function dice(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

/** Stars, every fifth of them twinkling, and a young moon. `free` says where a star may stand. */
function night([w, h], count, free, [mx, my, mr]) {
  const roll = dice(41);
  const stars = [];
  for (let tries = 0; stars.length < count && tries < 4000; tries++) {
    const [x, y, r] = [roll() * w, roll() * h, 0.8 + roll() ** 3 * 1.9];
    if (!free(x, y)) continue;
    const look = stars.length % 5 ? `opacity="${num(0.35 + roll() * 0.5, 2)}"` : `class="star" style="animation-delay:${num(-roll() * 5, 2)}s"`;
    stars.push(`<path ${look} stroke-width="${num(r * 2)}" d="M${num(x)} ${num(y)}h0"/>`);
  }
  const at = (dx, dy) => `${num(mx + mr * dx)} ${num(my + mr * dy)}`;
  return {
    defs: `<radialGradient id="moon"><stop offset="0" stop-color="#aebcff" stop-opacity=".38"/><stop offset="1" stop-color="#aebcff" stop-opacity="0"/></radialGradient>`,
    css: [`.star{animation:star 5s ease-in-out infinite}@keyframes star{0%,100%{opacity:.95}50%{opacity:.2}}`],
    svg:
      `<g stroke="#fff" stroke-linecap="round">${stars.join("")}</g><circle cx="${mx}" cy="${my}" r="${num(mr * 2.6)}" fill="url(#moon)"/>` +
      `<path fill="#f1f4ff" d="M${at(0.34, -0.94)}A${mr} ${mr} 0 1 0 ${at(0.94, 0.34)}A${num(mr * 0.78)} ${num(mr * 0.78)} 0 0 1 ${at(0.34, -0.94)}z"/>`,
  };
}

/** The sun, a coin as on the website, and clouds that drift a little. */
function day(clouds, [sx, sy, sr]) {
  return {
    defs: `<radialGradient id="sun"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>`,
    css: [
      `.cloud{animation:cloud 26s ease-in-out infinite alternate}.c1{animation-duration:34s}.c2{animation-duration:41s}`,
      `@keyframes cloud{from{transform:translate(-14px)}to{transform:translate(22px)}}`,
    ],
    svg:
      `<circle cx="${sx}" cy="${sy}" r="${sr * 3}" fill="url(#sun)"/><circle cx="${sx}" cy="${sy}" r="${sr}" fill="${SUN}"/>` +
      `<circle cx="${sx}" cy="${sy}" r="${num(sr * 0.84)}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>` +
      clouds
        .map(
          ([x, y, k], i) =>
            `<g transform="translate(${x} ${y}) scale(${k})"><path class="cloud c${i}" fill="#fff" fill-opacity=".8" d="M0 0a22 22 0 0 1 4-43a34 34 0 0 1 64-10a28 28 0 0 1 42 20a17 17 0 0 1 2 33z"/></g>`,
        )
        .join(""),
  };
}

/** "Open to work" on a pill of the colour of the sun, and where. */
function place(t, x, y) {
  const label = { size: SMALL, weight: 640, tracking: -0.01 };
  const [pad, h] = [SMALL * 0.85, SMALL * 1.9];
  const w = widthOf("Open to work", label) + pad * 2;
  return (
    `<rect x="${x}" y="${num(y - h / 2)}" width="${num(w)}" height="${num(h)}" rx="${num(h / 2)}" fill="${SUN}"/>` +
    text("Open to work", { ...label, x: x + pad, y: y + 8, fill: INK }) +
    text("Montevideo, Uruguay", { size: SMALL, x: x + w + 17, y: y + 8, fill: t.soft })
  );
}

/** What stands on the line, in words under it. */
const captions = (t, size, list) =>
  list.map(([x, y, words]) => text(words, { size, x, y, weight: 520, anchor: "middle", fill: t.soft })).join("");

const page = (t, [w, h], { defs, css, body }) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${ALT}">` +
  `<style>${css.join("")}${CALM}</style><defs>` +
  `<linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">${t.sky.map((c, i) => `<stop offset="${[0, 0.62, 1][i]}" stop-color="${c}"/>`).join("")}</linearGradient>` +
  `<clipPath id="card"><rect width="${w}" height="${h}" rx="28"/></clipPath>${lights(t)}${defs}</defs>` +
  `<g clip-path="url(#card)"><path fill="url(#sky)" d="M0 0H${w}V${h}H0z"/>${body}</g></svg>`;

/** For a computer: everything on one line. */
export function wide(theme) {
  const t = THEMES[theme];
  const size = [1280, 556];
  const base = 424;
  const [from, bend, end] = [-40, 900, 1330];
  const way = `${contour(from, bend)}H${end}`;
  const set = things(t, { from, to: bend, whole: lengthOf(way) });
  const mouth = smiling(t, { from: bend, x: bend, end, deep: 66, floor: size[1] - base + 10 });
  const ray = light(way);
  const sky =
    theme === "night"
      ? night([size[0], 400], 64, (x, y) => (x > 950 && y < 225 && Math.hypot(x - 1196, y - 104) > 62) || y < 44, [1196, 104, 34])
      : day([[985, 150, 0.8], [1090, 250, 0.46], [640, 322, 0.5]], [1186, 108, 42]);
  return page(t, size, {
    defs: rainbow("line", t.line, 0, size[0]) + sky.defs,
    css: [lineCss(7), ...sky.css, ...set.css, ...mouth.css, ...ray.css],
    body:
      sky.svg +
      `<g transform="translate(0 ${base})">${mouth.back}<path fill="${t.ground}" d="M0 0H${bend + 1}V${size[1] - base}H0z"/>${set.svg}${mouth.svg}${ray.svg}</g>` +
      text("Dmitrii Prikhodko", { ...NAME, x: 66, y: 138, fill: t.text }) +
      text("Automation and IoT programmer, backend developer", { ...TRADE, x: 72, y: 196, fill: t.text }) +
      place(t, 72, 246) +
      captions(t, 21, [
        [245, base + 44, "industrial IoT"],
        [546, base + 44, "everyday IoT"],
        [765, base + 44, "backend"],
        [bend + 178, base + 106, "now building Celeste POS"],
      ]),
  });
}

/** For a phone: the name stands in two lines, and so does the line itself. */
export function narrow(theme) {
  const t = THEMES[theme];
  const size = [640, 842];
  const scale = 0.74;
  const [first, second] = [532, 712];
  const [from, bend, end] = [-40, 142, 690];
  const upper = contour(from, 960);
  const share = (lengthOf(upper) * scale) / (lengthOf(upper) * scale + end - from);
  const turn = RUN[0] + (RUN[1] - RUN[0]) * share;
  const set = things(t, { from, to: 960, whole: lengthOf(upper) / share });
  const mouth = smiling(t, { from, x: bend, end, deep: 62, floor: size[1] - second + 10, paint: "line2" });
  const rays = [
    light(upper, { id: "a", between: [RUN[0], turn], width: 8 }),
    light(`M${from} 0H${end}`, { id: "b", between: [turn, RUN[1]], dash: 80 }),
  ];
  const sky =
    theme === "night"
      ? night(
          [size[0], 690],
          60,
          (x, y) => (y < 34 && x < 490) || (y > 590 && (x < 130 || x > 510)) || (x > 560 && y > 130 && y < 420),
          [566, 74, 27],
        )
      : day([[470, 70, 0.42], [34, 660, 0.5], [552, 668, 0.4]], [562, 80, 32]);
  return page(t, size, {
    defs: rainbow("line", t.line.slice(0, 4), 0, 860) + rainbow("line2", t.line.slice(3), 0, size[0]) + sky.defs,
    css: [lineCss(8), ...sky.css, ...set.css, ...mouth.css, ...rays[0].css, ...rays[1].css.slice(1)],
    body:
      sky.svg +
      `<g transform="translate(0 ${second})">${mouth.back}${mouth.svg}${rays[1].svg}</g>` +
      `<g transform="translate(-26 ${first}) scale(${scale})">${set.svg}${rays[0].svg}</g>` +
      text("Dmitrii", { ...NAME, x: 36, y: 122, fill: t.text }) +
      text("Prikhodko", { ...NAME, x: 36, y: 222, fill: t.text }) +
      text("Automation and IoT", { ...TRADE, x: 40, y: 284, fill: t.text }) +
      text("programmer, backend developer", { ...TRADE, x: 40, y: 326, fill: t.text }) +
      place(t, 40, 374) +
      captions(t, 23, [
        [156, first + 40, "industrial IoT"],
        [378, first + 40, "everyday IoT"],
        [541, first + 40, "backend"],
        [bend + 178, second + 104, "now building Celeste POS"],
      ]),
  });
}
