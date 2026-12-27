/** Three cards that stand side by side: what I do. The line goes through all of them at the same height. */
import { INK, WHITE } from "./colours.mjs";
import { num, text } from "./type.mjs";

const [W, H, LINE] = [272, 322, 138];

/** Each one: its sky, its line, the thing on the line (from the ground up, closed), what is inside it, the words. */
const CARDS = {
  automation: {
    sky: ["#1766e0", "#39a8ff", "#8ee9ff"],
    accent: "#5fdcff",
    title: "Industrial automation",
    lines: ["PLC, DCS and safety systems", "IEC 61131-3 in ST and FBD", "SCADA and operator screens", "SAT, FAT, loop and I/O checks"],
    way: "H30V-36Q55-51 80-36V0H98V-76A10 10 0 0 1 118-76V0H130V-52A13 13 0 0 1 156-52V0H174V-84H187V0H200V-30L222-47V-30L244-47V0",
    inside: "M42-20H68M118-50h8M118-28h8M80-13H98M156-26h8M212-14h20",
    extra: `<path class="flame" fill="#ff6b5e" d="M180.5-86c-9-6-7-15-2-21c1 4 3 5 4 2c1-4 0-7-2-11c9 5 13 13 10 21c-2 5-5 8-10 9z"/><path class="flame" fill="#ffc83d" d="M180.5-87c-5-3-4-8-1-11c1 3 2 3 3 1c3 3 4 6 2 9c-1 1-2 1-4 1z"/>`,
  },
  things: {
    sky: ["#5b2fe0", "#a259f0", "#ffa6e2"],
    accent: "#ff9fdc",
    title: "Internet of things",
    lines: ["At a plant and at home", "Sensors and microcontrollers", "MQTT, OPC UA, Modbus", "Digital twins, dashboards"],
    way: "H88V-39H74L136-84L198-39H184V0",
    inside: "M147 0V-28H166V0M127.5-105a12 12 0 0 1 17 0M121-112.5a21.5 21.5 0 0 1 30 0M114.5-120a31 31 0 0 1 43 0",
    extra: `<circle cx="136" cy="-97" r="3.6" fill="#fff"/><rect class="lit" x="105" y="-32" width="23" height="23" rx="4" fill="#ffc83d"/>`,
  },
  backend: {
    sky: ["#f0443f", "#ff8a4c", "#ffd66b"],
    accent: "#ffc83d",
    title: "Backend",
    lines: ["Go, Python and C++", "gRPC, WebSocket, NATS", "PostgreSQL, MongoDB, Docker", "Unit and automated tests, CI"],
    way: "H66V-91A9 9 0 0 1 75-100H119A9 9 0 0 1 128-91V0H144V-63A9 9 0 0 1 153-72H197A9 9 0 0 1 206-63V0",
    inside: "M79-81h22M79-59h22M79-37h22M79-15h22M157-54h22M157-33h22M157-13h22",
    extra: [[114, -81], [114, -59], [114, -37], [114, -15], [192, -54], [192, -33], [192, -13]]
      .map(([x, y], i) => `<circle class="led" style="animation-delay:${num(-0.41 * i - (i % 2) * 0.8, 2)}s" cx="${x}" cy="${y}" r="3.8" fill="${i % 3 === 1 ? "#fff" : "#7dffc0"}"/>`)
      .join(""),
  },
};
export const CARD_NAMES = Object.keys(CARDS);

const SKINS = {
  night: { ground: "#10164a", title: WHITE, words: "#c3caf5" },
  day: { ground: null, title: INK, words: "#3b4072" },
};
/** By day the ground takes a breath of the colour of its card. */
const PALE = { automation: "#e4f6ff", things: "#f6eaff", backend: "#fff2d6" };

export function card(name, theme) {
  const c = CARDS[name];
  const skin = SKINS[theme];
  const closed = c.way.replace(/^H(\d+)/, "M$1 0");
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${c.title}: ${c.lines.join("; ")}">` +
    `<style>.flame{transform-origin:180px -84px;animation:flame 1.7s ease-in-out infinite alternate}.led{animation:led 2.6s steps(1) infinite}.lit{animation:lit 7s ease-in-out infinite}.run{stroke-dasharray:14 400;animation:run 5.5s linear infinite}` +
    `@keyframes flame{from{transform:scale(.86,.8) skewX(4deg)}to{transform:scale(1.06,1.1) skewX(-5deg)}}@keyframes led{0%,54%{opacity:1}55%,71%{opacity:.3}72%{opacity:1}}@keyframes lit{0%,42%,60%,100%{opacity:1}46%,56%{opacity:.35}}` +
    `@keyframes run{0%{stroke-dashoffset:14}55%,100%{stroke-dashoffset:-100}}@media (prefers-reduced-motion:reduce){*{animation:none!important}.run{opacity:0}}</style>` +
    `<defs><linearGradient id="sky" x1="0" x2=".25" y1="0" y2="1">${c.sky.map((v, i) => `<stop offset="${i / 2}" stop-color="${v}"/>`).join("")}</linearGradient><clipPath id="card"><rect width="${W}" height="${H}" rx="20"/></clipPath></defs>` +
    `<g clip-path="url(#card)"><path fill="url(#sky)" d="M0 0H${W}V${LINE}H0z"/><path fill="${skin.ground ?? PALE[name]}" d="M0 ${LINE}H${W}V${H}H0z"/>` +
    `<g transform="translate(0 ${LINE})" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"><path fill="#fff" fill-opacity=".2" stroke="none" d="${closed}z"/>` +
    `<path stroke-width="3.5" d="${c.inside}"/><g stroke="none">${c.extra}</g><path stroke-width="6" d="M-10 0${c.way}H${W + 10}"/><path class="run" pathLength="100" stroke="${c.accent}" stroke-width="6" d="M-10 0${c.way}H${W + 10}"/></g>` +
    text(c.title, { size: 23, weight: 640, tracking: -0.025, x: 22, y: LINE + 42, fill: skin.title }) +
    c.lines.map((line, i) => text(line, { size: 15.5, x: 22, y: LINE + 77 + i * 27, fill: skin.words })).join("") +
    `</g></svg>`
  );
}
