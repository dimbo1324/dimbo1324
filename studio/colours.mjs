/** The colours of https://celeste-pos.pages.dev, by day and by night. */
export const INK = "#12123f";
export const WHITE = "#ffffff";
export const CELESTE = "#5fdcff";
export const BLUE = "#2e8bff";
export const VIOLET = "#7f52ff";
export const PINK = "#ff7fd0";
export const CORAL = "#ff6b5e";
export const SUN = "#ffc83d";
export const MINT = "#3ddc97";

/** `body` is how solid the things on the line are, `dawn` the light behind the smile, from its middle out. */
export const THEMES = {
  night: {
    sky: ["#070b2b", "#1a1f63", "#4347a6"],
    ground: "#070b2b",
    text: WHITE,
    soft: "#c3caf5",
    line: ["#5fdcff", "#5fa8ff", "#9a86ff", "#ff7fd0", "#ff7a66", "#ffc83d"],
    body: 0.09,
    eyes: "#fff4d6",
    dawn: [["#ffd3a1", 0.98], ["#f3a0ae", 0.74], ["#a98be0", 0.4], ["#6a6bd8", 0]],
  },
  day: {
    sky: ["#78c1ff", "#bde2ff", "#f3faff"],
    ground: WHITE,
    text: INK,
    soft: "#3b4072",
    line: ["#0b8fd0", "#2e6bff", "#7f52ff", "#d63aae", "#ff5a4c", "#ffb000"],
    body: 0.62,
    dawn: [["#fff4c6", 1], ["#ffeccb", 0.85], ["#fff3e0", 0.4], ["#ffffff", 0]],
  },
};

/** The stops of a line, from its left end to its right one. */
export const stops = (colours) =>
  colours
    .map((c, i) => `<stop offset="${Number((0.05 + (0.89 * i) / (colours.length - 1)).toFixed(3))}" stop-color="${c}"/>`)
    .join("");
