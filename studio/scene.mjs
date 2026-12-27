/**
 * One line, and what stands on it: a plant, a home and two servers; at its end the line bends into a smile.
 * Everything is told from the line: y is 0 on it and negative above it.
 *
 * The show takes TURN seconds and starts with its last scene, so a picture that does not move is a finished
 * one. The smile rests and goes flat, a light runs along the line and wakes everything on its way, and the
 * smile is back.
 */
import { stops } from "./colours.mjs";
import { num } from "./type.mjs";

/** Seconds of one turn of the show, and the shares of it when the smile goes flat and when the light runs. */
export const TURN = 11;
export const FLAT = 0.31;
export const RUN = [0.36, 0.7];

/** The way of the line round each thing, and the same things closed: they get a light body. */
const PLANT =
  "H84V-44Q117-62 150-44V0H178V-90A12 12 0 0 1 202-90V0H218V-62A16 16 0 0 1 250-62V0H276V-98H292V0H316V-36L346-58V-36L376-58V-36L406-58V0";
const HOME = "H500V-48H485L546-94L607-48H592V0";
const RACKS = "H700V-98A9 9 0 0 1 709-107H749A9 9 0 0 1 758-98V0H772V-68A9 9 0 0 1 781-77H821A9 9 0 0 1 830-68V0";
const BODIES = `M0 0${PLANT}${HOME}${RACKS}`.replace(/V0H(\d+)/g, "V0zM$1 0").replace(/^M0 0H/, "M").replace("M84V", "M84 0V") + "z";

export const contour = (from, to) => `M${from} 0${PLANT}${HOME}${RACKS}H${to}`;

/** The line from `from` to `end` with a smile that starts at x: `deep` 0 is flat, more is a smile. */
const smile = (from, x, deep, end) =>
  `M${from} 0H${x}C${x + 66} 0 ${x + 78} ${num(deep)} ${x + 178} ${num(deep)}C${x + 278} ${num(deep)} ${x + 290} 0 ${x + 356} 0L${end} 0`;

/** How long a path of M, H, V, L, Q and A is; an arc is taken for half a circle over its chord. */
export function lengthOf(path) {
  let [x, y, sum] = [0, 0, 0];
  const to = (nx, ny, bend = 1) => {
    sum += Math.hypot(nx - x, ny - y) * bend;
    [x, y] = [nx, ny];
  };
  for (const [, command, args] of path.matchAll(/([MHVLQA])([^MHVLQA]*)/g)) {
    const p = (args.match(/-?[\d.]+/g) ?? []).map(Number);
    if (command === "M") [x, y] = p;
    else if (command === "H") to(p[0], y);
    else if (command === "V") to(x, p[0]);
    else if (command === "A") to(p[5], p[6], Math.PI / 2);
    // The only curve is the flat roof of the tank: hardly longer than its chord.
    else to(...p.slice(-2), command === "Q" ? 1.05 : 1);
  }
  return sum;
}

export const pc = (share) => `${num(share * 100, 2)}%`;
const forever = `animation-duration:${TURN}s;animation-iteration-count:infinite`;

/** Something that is lit, goes dark together with the smile and lights up when the light comes to it. */
const wakes = (name, at, lit, dark) =>
  `@keyframes ${name}{0%,${pc(FLAT)}{${lit}}${pc(FLAT + 0.03)},${pc(at)}{${dark}}${pc(at + 0.025)},100%{${lit}}}`;

/** The slots and lamps of a server: x of its left wall, y of its upper unit, how many units. */
const units = (x, y, count, first) =>
  Array.from({ length: count }, (_, i) => {
    const lamp = i % 3 === 1 ? "#ffc83d" : "#3ddc97";
    return `<path class="fine" d="M${x + 12} ${y + i * 22}h20"/><circle class="led l${first + i}" cx="${x + 45}" cy="${y + i * 22}" r="3.6" fill="${lamp}"/>`;
  }).join("");

/** The things on their line from x = `from` to x = `to`. `whole` is the length of all the way of the light. */
export function things(t, { from, to, whole }) {
  const home = RUN[0] + (lengthOf(`M${from} 0${PLANT}H500V-48H485L546-94`) / whole) * (RUN[1] - RUN[0]);
  const wave = (n, d) => `<path class="fine wave w${n}" d="${d}"/>`;
  return {
    css: [
      `.fine{fill:none;stroke:url(#line);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}`,
      `.lit{animation-name:lit;${forever}}.glow{animation-name:glow;${forever}}`,
      wakes("lit", home, "opacity:1", "opacity:.18"),
      wakes("glow", home, "opacity:.5", "opacity:0"),
      `.wave{animation-name:wave;${forever}}.w2{animation-delay:.14s}.w3{animation-delay:.28s}`,
      `@keyframes wave{0%,${pc(FLAT)}{opacity:1}${pc(FLAT + 0.03)},${pc(home + 0.02)}{opacity:.15}${pc(home + 0.05)}{opacity:1}${pc(home + 0.08)}{opacity:.3}${pc(home + 0.12)},100%{opacity:1}}`,
      `.flame{transform-origin:284px -98px;animation:flame 1.7s ease-in-out infinite alternate}`,
      `@keyframes flame{from{transform:scale(.86,.8) skewX(4deg)}to{transform:scale(1.06,1.1) skewX(-5deg)}}`,
      `.led{animation:led 2.6s steps(1) infinite}@keyframes led{0%,54%{opacity:1}55%,71%{opacity:.25}72%{opacity:1}}`,
      ...Array.from({ length: 7 }, (_, i) => `.l${i}{animation-delay:${num(-0.37 * i - (i % 2) * 0.9, 2)}s}`),
    ],
    svg:
      `<path fill="#fff" fill-opacity="${t.body}" d="${BODIES}"/>` +
      // The plant: bands, pipes and ladders, the windows of the hall, the flame.
      `<path class="fine" d="M98-24H136M150-16H178M202-34h9M202-62h9M250-30h9M330-18h12M356-18h12M382-18h12"/>` +
      `<path class="flame" fill="#ff6b5e" d="M284-100c-11-7-9-18-3-25c1 5 4 6 5 3c1-5 0-9-2-13c11 5 16 15 12 25c-2 6-6 9-12 10z"/>` +
      `<path class="flame" fill="#ffc83d" d="M284-101c-6-4-5-9-1-13c1 3 3 3 4 1c4 3 5 7 2 11c-1 1-3 1-5 1z"/>` +
      // The home: the glow and the light of the window, the door, the waves over the roof.
      `<rect class="glow" x="502" y="-50" width="46" height="46" rx="14" fill="#ffc83d" opacity=".5" filter="url(#soft)"/>` +
      `<rect class="lit" x="513" y="-39" width="24" height="24" rx="4" fill="#ffc83d"/><path class="fine" d="M556 0V-32H576V0"/>` +
      `<circle cx="546" cy="-107" r="4" fill="url(#line)"/>` +
      wave(1, "M537-117a13 13 0 0 1 18 0") +
      wave(2, "M529.5-125.5a23.5 23.5 0 0 1 33 0") +
      wave(3, "M522-134a34 34 0 0 1 48 0") +
      units(700, -88, 4, 0) +
      units(772, -58, 3, 4) +
      `<path class="line" stroke="url(#line)" d="${contour(from, to)}"/>`,
  };
}

/** The light that runs along a path between two shares of the show. `id` tells two lights apart. */
export function light(d, { id = "", between = RUN, dash = 26, width = 7 } = {}) {
  const [a, b] = between;
  const ray = (kind) => `<path class="run ${kind}${id}" pathLength="1000" d="${d}"/>`;
  return {
    svg: ray("halo") + ray("core"),
    css: [
      `.run{fill:none;stroke:#fff;stroke-linecap:round;stroke-linejoin:round;opacity:0;animation-timing-function:linear;${forever}}`,
      `.halo${id},.core${id}{stroke-width:${width};stroke-dasharray:${dash} 2000;animation-name:run${id}}.halo${id}{stroke-opacity:.35;stroke-width:${width * 2.4}}`,
      `@keyframes run${id}{0%,${pc(a)}{stroke-dashoffset:${dash};opacity:0}${pc(a + 0.004)},${pc(b - 0.004)}{opacity:1}${pc(b)},100%{stroke-dashoffset:-1000;opacity:0}}`,
    ],
  };
}

/** A path that changes its shape by itself, and its twin at rest. */
export const bends = (look, d, animate) =>
  `<g class="bends"><path ${look} d="${d}">${animate}</path></g><g class="still"><path ${look} d="${d}"/></g>`;

/** The line with a smile and the ground under it, bending together, the eyes and the dawn behind them. */
export function smiling(t, { from, x, end, deep, floor, paint = "line" }) {
  const line = (d) => smile(from, x, d, end);
  const ground = (d) => `${line(d)}V${floor}H${from}Z`;
  // Rest, flat, and back with a swing: too deep, too shallow, right.
  const depths = [deep, deep, 0, 0, deep * 1.17, deep * 0.95, deep, deep];
  const times = [0, FLAT, FLAT + 0.045, RUN[1] - 0.01, RUN[1] + 0.04, RUN[1] + 0.075, RUN[1] + 0.11, 1];
  const ease = ["0 0 1 1", ".5 0 .3 1", "0 0 1 1", ".2 .6 .3 1", ".4 0 .5 1", ".4 0 .5 1", "0 0 1 1"];
  const bending = (shape, look) =>
    bends(
      look,
      shape(deep),
      `<animate attributeName="d" dur="${TURN}s" repeatCount="indefinite" calcMode="spline" keyTimes="${times.map((v) => num(v, 3)).join(";")}" keySplines="${ease.join(";")}" values="${depths.map(shape).join(";")}"/>`,
    );
  const middle = x + 178;
  const eye = (cx) => `<circle class="eye" cx="${cx}" cy="-72" r="13.5" fill="${t.eyes ?? `url(#${paint})`}"/>`;
  return {
    back: `<circle class="dawn" cx="${middle}" cy="-8" r="250" fill="url(#dawn)"/>${bending(ground, `fill="${t.ground}"`)}`,
    svg: bending(line, `class="line" stroke="url(#${paint})"`) + eye(middle - 50) + eye(middle + 50),
    css: [
      `.eye{transform-box:fill-box;transform-origin:center;animation-name:eye;${forever}}.dawn{animation-name:dawn;${forever}}`,
      `@keyframes eye{0%,${pc(FLAT)}{transform:none}${pc(FLAT + 0.03)},${pc(RUN[1])}{transform:scale(1,.22)}${pc(RUN[1] + 0.04)}{transform:scale(1.12,1.2)}${pc(RUN[1] + 0.08)},100%{transform:none}}`,
      `@keyframes dawn{0%,${pc(FLAT)}{opacity:1}${pc(FLAT + 0.05)},${pc(RUN[1])}{opacity:.12}${pc(RUN[1] + 0.09)},100%{opacity:1}}`,
    ],
  };
}

/** The colours of a line that goes from x1 to x2. */
export const rainbow = (id, colours, x1, x2) =>
  `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" x2="${x2}" y1="0" y2="0">${stops(colours)}</linearGradient>`;

/** The dawn behind the smile and the blur of the lit window. */
export const lights = (t) =>
  `<radialGradient id="dawn">${t.dawn.map(([c, o], i) => `<stop offset="${num(i / (t.dawn.length - 1), 2)}" stop-color="${c}" stop-opacity="${o}"/>`).join("")}</radialGradient>` +
  `<filter id="soft" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7"/></filter>`;

export const lineCss = (width) => `.line{fill:none;stroke-width:${width};stroke-linecap:round;stroke-linejoin:round}`;

/** Who asked for less motion gets the finished picture. CSS cannot stop an <animate>: such a shape has a still twin. */
export const CALM =
  ".still{display:none}@media (prefers-reduced-motion:reduce){*{animation:none!important}.bends{display:none}.still{display:inline}}";
