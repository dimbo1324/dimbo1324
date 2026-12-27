/**
 * Draws every picture of the profile page into ../assets: `node studio/draw.mjs`. No packages needed.
 * The words of a picture are in the file that draws it: the top in hero.mjs, the project in project.mjs, the
 * three cards in cards.mjs, everything small in small.mjs.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { CARD_NAMES, card } from "./cards.mjs";
import { narrow, wide } from "./hero.mjs";
import { projectNarrow, projectWide } from "./project.mjs";
import { BUTTONS, button, chip, ending, pill, PILLS, slug, STACK } from "./small.mjs";

const OUT = new URL("../assets/", import.meta.url);

const pictures = {
  "hero-night.svg": wide("night"),
  "hero-day.svg": wide("day"),
  "hero-night-phone.svg": narrow("night"),
  "hero-day-phone.svg": narrow("day"),
  "celeste.svg": projectWide(),
  "celeste-phone.svg": projectNarrow(),
  "line.svg": ending(),
};
for (const name of CARD_NAMES)
  for (const theme of ["night", "day"]) pictures[`do/${name}-${theme}.svg`] = card(name, theme);
for (const [name, how] of Object.entries(PILLS)) pictures[`results/${name}.svg`] = pill(...how);
for (const [fill, tools] of Object.values(STACK))
  for (const tool of tools) pictures[`stack/${slug(tool)}.svg`] = chip(tool, fill);
for (const name of Object.keys(BUTTONS)) pictures[`contact/${name}.svg`] = button(name);

let size = 0;
for (const [name, svg] of Object.entries(pictures)) {
  const file = new URL(name, OUT);
  mkdirSync(new URL(".", file), { recursive: true });
  writeFileSync(file, `${svg}\n`);
  size += svg.length;
}
console.log(`${Object.keys(pictures).length} pictures, ${Math.round(size / 1024)} KB in all`);
