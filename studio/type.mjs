/**
 * Letters as outlines. A picture in a README cannot load a font, so every word is drawn as a path: it looks
 * the same in every browser. `letters.json` holds Geologica (SIL OFL 1.1, see OFL.txt) in three weights, in
 * thousandths of an em with y going down, and its kerning.
 */
import { readFileSync } from "node:fs";

const { weights, kern } = JSON.parse(readFileSync(new URL("letters.json", import.meta.url), "utf8"));

/** A number for a path: rounded, without a tail of zeros and without a zero before the point. */
export const num = (v, digits = 1) => {
  const s = String(Number(v.toFixed(digits)));
  return s.replace(/^(-?)0\./, "$1.");
};

/** Where each letter of a line starts, and how wide the line is. `tracking` is in ems. */
function set(line, size, weight, tracking) {
  const font = weights[weight];
  const k = size / 1000;
  const at = [];
  let pen = 0;
  let before = "";
  for (const letter of line) {
    if (!font[letter]) throw new Error(`letters.json has no "${letter}" (in "${line}")`);
    pen += (kern[before + letter] ?? 0) * k;
    at.push([letter, pen]);
    pen += font[letter][0] * k + tracking * size;
    before = letter;
  }
  return { at, width: pen - tracking * size };
}

export const widthOf = (line, { size, weight = 400, tracking = 0 }) => set(line, size, weight, tracking).width;

/** The outline of one line as path data; `y` is its baseline. */
export function outline(line, { x = 0, y = 0, size, weight = 400, tracking = 0, anchor = "start" }) {
  const { at, width } = set(line, size, weight, tracking);
  const left = x - { start: 0, middle: width / 2, end: width }[anchor];
  const k = size / 1000;
  const digits = size < 30 ? 2 : 1;
  const unit = 10 ** digits;
  let data = "";
  for (const [letter, pen] of at) {
    let [cx, cy] = [0, 0];
    for (const [, command, args] of weights[weight][letter][1].matchAll(/([MLQZ])([^MLQZ]*)/g)) {
      if (command === "Z") {
        data += "z";
        continue;
      }
      const p = args.split(" ").map(Number);
      const out = [];
      let [nx, ny] = [cx, cy];
      for (let i = 0; i < p.length; i += 2) {
        nx = Math.round((left + pen + p[i] * k) * unit) / unit;
        ny = Math.round((y + p[i + 1] * k) * unit) / unit;
        // The start of a letter is absolute, the rest is told from the point before: shorter numbers.
        out.push(command === "M" ? nx : nx - cx, command === "M" ? ny : ny - cy);
      }
      data += (command === "M" ? "M" : command.toLowerCase()) + out.map((v) => num(v, digits)).join(" ");
      [cx, cy] = [nx, ny];
    }
  }
  return data.replace(/ -/g, "-");
}

/** One line of text as an element. */
export const text = (line, { fill, extra = "", ...how }) =>
  `<path fill="${fill}"${extra && ` ${extra}`} d="${outline(line, how)}"/>`;
