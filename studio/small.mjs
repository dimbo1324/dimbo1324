/** The small things of the page: pills with results, chips of the stack, buttons and the line at the end. */
import { BLUE, CELESTE, CORAL, INK, MINT, PINK, SUN, VIOLET, WHITE } from "./colours.mjs";
import { rainbow } from "./scene.mjs";
import { num, text, widthOf } from "./type.mjs";

const svg = (w, h, label, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${num(w)} ${h}" width="${num(w)}" height="${h}" role="img" aria-label="${label.replaceAll("&", "&amp;")}">${body}</svg>`;

/** Words on a pill as wide as they are. */
function pilled(words, fill, { size, weight, tracking, pad, height }) {
  const w = Math.ceil(widthOf(words, { size, weight, tracking }) + pad * 2);
  return svg(
    w,
    height,
    words,
    `<rect width="${w}" height="${height}" rx="${height / 2}" fill="${fill}"/>` +
      text(words, { size, weight, tracking, x: pad, y: height / 2 + size * 0.35, fill: INK }),
  );
}

/** The first words of a sentence about a result. */
export const pill = (words, fill) => pilled(words, fill, { size: 17, weight: 640, tracking: -0.015, pad: 13, height: 32 });
export const PILLS = {
  signals: ["2,500+ signals", CELESTE],
  faster: ["25% faster", SUN],
  twin: ["Digital twin", PINK],
  language: ["No-code logic", MINT],
  tests: ["C++ tests", "#7fb4ff"],
  cfd: ["CFD", "#c3a6ff"],
  yield: ["+12% yield", "#ff9a8a"],
};

/** One tool. The colour says which group it belongs to. */
export const chip = (words, fill) => pilled(words, fill, { size: 15, weight: 520, tracking: -0.005, pad: 14, height: 32 });
export const STACK = {
  automation: ["#7fe3ff", ["PLC / DCS / SIS", "IEC 61131-3", "SCADA", "SAT / FAT", "Siemens", "Schneider Electric", "B&R"]],
  iot: ["#cbb3ff", ["MQTT", "OPC UA", "Modbus", "IEC 61850", "InfluxDB", "Grafana", "Microcontrollers"]],
  backend: [SUN, ["Go", "Python", "C++", "gRPC", "WebSocket", "NATS", "PostgreSQL", "MongoDB", "Docker", "Linux", "Jenkins", "Git"]],
  screens: ["#ffb0e2", ["Kotlin", "TypeScript", "React", "Next.js"]],
  engineering: ["#8df0c0", ["MATLAB", "ANSYS CFX", "OpenCV"]],
  assistants: ["#ffb3a6", ["Claude Code", "OpenAI Codex"]],
};
export const slug = (words) =>
  words
    .toLowerCase()
    .replaceAll("++", "pp")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const ICONS = {
  email: `<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M3.5 7.5L12 13.5L20.5 7.5"/>`,
  linkedin: `<path d="M4.5 10V19M4.5 5.5v.01M10 19V10M10 14a4.2 4.2 0 0 1 8.5 0V19"/>`,
  telegram: `<path d="M21 4L2.8 11.2L8.8 13.5M21 4L17.6 20L8.8 13.5M21 4L8.8 13.5V19.5L12 16"/>`,
  youtube: `<rect x="2.5" y="5" width="19" height="14" rx="4.5"/><path fill="currentColor" d="M10.3 9.3L15 12L10.3 14.7z"/>`,
  website: `<circle cx="12" cy="12" r="9.5"/><path d="M8 13.5Q12 18 16 13.5M9 9v.01M15 9v.01"/>`,
  leetcode: `<path d="M8 7L3 12L8 17M16 7L21 12L16 17M13.5 5L10.5 19"/>`,
};
export const BUTTONS = {
  email: ["Email", SUN, INK],
  linkedin: ["LinkedIn", BLUE, WHITE],
  telegram: ["Telegram", CELESTE, INK],
  youtube: ["YouTube", CORAL, INK],
  website: ["Website", PINK, INK],
  leetcode: ["LeetCode", VIOLET, WHITE],
};
export function button(name) {
  const [words, fill, ink] = BUTTONS[name];
  const label = { size: 18, weight: 640, tracking: -0.015 };
  const w = Math.ceil(widthOf(words, label) + 70);
  return svg(
    w,
    46,
    words,
    `<rect width="${w}" height="46" rx="23" fill="${fill}"/>` +
      `<g transform="translate(18 12) scale(.92)" fill="none" stroke="${ink}" color="${ink}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</g>` +
      text(words, { ...label, x: 49, y: 29.5, fill: ink }),
  );
}

/** The end of the page: the line of the top once more, for any background. */
export function ending() {
  const smile = (deep) => `M4 26H350C388 26 392 ${26 + deep} 423 ${26 + deep}C454 ${26 + deep} 458 26 496 26H842`;
  const times = "0;.4;.46;.6;.66;.7;1";
  const shapes = [34, 34, 0, 0, 40, 34, 34].map(smile).join(";");
  return svg(
    846,
    78,
    "The line bends into a smile",
    `<style>.e{transform-box:fill-box;transform-origin:center;animation:e 9s infinite}@keyframes e{0%,40%{transform:none}46%,60%{transform:scale(1,.25)}66%{transform:scale(1.15)}70%,100%{transform:none}}@media (prefers-reduced-motion:reduce){.e{animation:none}}</style>` +
      `<defs>${rainbow("line", ["#38b6f5", "#2e8bff", "#8a63ff", "#ec5fc0", "#ff6b5e", "#ffb52e"], 0, 846)}</defs>` +
      `<path fill="none" stroke="url(#line)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="${smile(34)}"><animate attributeName="d" dur="9s" repeatCount="indefinite" calcMode="spline" keyTimes="${times}" keySplines="0 0 1 1;.5 0 .3 1;0 0 1 1;.2 .6 .3 1;.4 0 .5 1;0 0 1 1" values="${shapes}"/></path>` +
      `<circle class="e" cx="409" cy="14" r="6" fill="#ec5fc0"/><circle class="e" cx="437" cy="14" r="6" fill="#ff6b5e"/>`,
  );
}
