/**
 * The card of Celeste POS: what it is, and a terminal that takes one payment after another. The show starts
 * with the smile, so a picture that does not move shows the whole idea.
 */
import { BLUE, CELESTE, INK, MINT, SUN, WHITE } from "./colours.mjs";
import { EMBLEM } from "./emblem.mjs";
import { bends, CALM } from "./scene.mjs";
import { num, text, widthOf } from "./type.mjs";

const TURN = 10;
/** When the terminal says "Paid", when it is free again, and when the next customer begins to smile. */
const [PAID, FREE, SMILE] = [0.17, 0.6, 0.85];
const pc = (v) => `${num(v * 100, 2)}%`;
const loop = (name) => `animation:${name} ${TURN}s infinite`;

const ALT =
  "Celeste POS, the project I am building now: pay with a smile. No card, no phone, no PIN: look at the terminal, smile, and the payment goes through.";

/** The mouth of the sign on the screen, `deep` pixels down in the middle. */
const mouth = (deep) => `M91 ${num(286 - deep * 0.35)}Q125 ${num(286 + deep * 1.65)} 159 ${num(286 - deep * 0.35)}`;

function terminal() {
  const say = (words, cls, fill = WHITE) =>
    `<g class="${cls}">${text(words, { size: 19, weight: 520, x: 125, y: 392, anchor: "middle", fill })}</g>`;
  const corner = (x, y, dx, dy) => `M${x} ${y + dy * 26}V${y + dy * 12}Q${x} ${y} ${x + dx * 12} ${y}H${x + dx * 26}`;
  const times = [0, PAID, FREE, FREE + 0.02, SMILE, SMILE + 0.05, SMILE + 0.08, 1].map((v) => num(v, 3)).join(";");
  const shapes = [24, 24, 24, 0, 0, 29, 24, 24].map(mouth).join(";");

  return (
    // The slip comes out of the printer when the payment is through.
    `<g clip-path="url(#slot)"><g class="slip"><path fill="#fff" d="M58 0H192V96H58z"/>` +
    text("Paid", { size: 22, weight: 640, x: 125, y: 32, anchor: "middle", fill: INK }) +
    `<path fill="none" stroke="${BLUE}" stroke-width="4" stroke-linecap="round" d="M92 52Q125 84 158 52"/></g></g>` +
    `<rect x="24" y="0" width="202" height="80" rx="24" fill="#2a3060"/><rect x="50" y="8" width="150" height="7" rx="3.5" fill="#0a0e26"/>` +
    `<rect x="-5" y="150" width="8" height="46" rx="4" fill="#3a417a"/><rect x="247" y="150" width="9" height="58" rx="4" fill="${SUN}"/>` +
    `<rect y="38" width="250" height="470" rx="40" fill="url(#shell)"/><rect x="1.5" y="39.5" width="247" height="467" rx="38.5" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="3"/>` +
    `<rect x="11" y="50" width="228" height="446" rx="30" fill="#0a0e26"/>` +
    `<circle cx="88" cy="73" r="4" fill="${MINT}"/><path stroke="#3a417a" stroke-width="5" stroke-linecap="round" d="M104 73h34"/><circle cx="160" cy="73" r="8" fill="#1d2550"/><circle cx="160" cy="73" r="4" fill="${BLUE}"/>` +
    `<rect x="20" y="94" width="210" height="392" rx="22" fill="url(#screen)"/>` +
    text("$5.00", { size: 44, weight: 640, tracking: -0.03, x: 125, y: 150, anchor: "middle", fill: WHITE }) +
    `<path class="frame" fill="none" stroke="${SUN}" stroke-width="5" stroke-linecap="round" d="${corner(58, 182, 1, 1)}${corner(192, 182, -1, 1)}${corner(58, 350, 1, -1)}${corner(192, 350, -1, -1)}"/>` +
    `<ellipse class="oval" cx="125" cy="266" rx="54" ry="70" fill="#fff" fill-opacity=".07" stroke="${CELESTE}" stroke-opacity=".55" stroke-width="3"/>` +
    `<g class="sign"><circle cx="105" cy="248" r="7.5" fill="${SUN}"/><circle cx="145" cy="248" r="7.5" fill="${SUN}"/>` +
    bends(
      `fill="none" stroke="${SUN}" stroke-width="8" stroke-linecap="round"`,
      mouth(24),
      `<animate attributeName="d" dur="${TURN}s" repeatCount="indefinite" calcMode="spline" keyTimes="${times}" keySplines="0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;.2 .7 .3 1;.4 0 .6 1;0 0 1 1" values="${shapes}"/>`,
    ) +
    `</g>` +
    `<g class="done"><circle cx="125" cy="266" r="56" fill="${MINT}"/><path class="tick" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" pathLength="100" d="M101 268L119 286L151 249"/></g>` +
    say("Look at the camera", "look") +
    say("Smile to pay", "smile") +
    say("Paid", "done", MINT)
  );
}

const coin = (x, y, r, lies = true) =>
  `<g transform="translate(${x} ${y})">${lies ? `<ellipse class="shade" cy="${num(r * 1.12)}" rx="${num(r * 0.8)}" ry="7" fill="#1b1464" opacity=".32"/>` : ""}<g class="coin"><circle r="${r}" fill="url(#gold)"/><circle r="${num(r * 0.86)}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3"/>` +
  text("$5", { size: r * 0.86, weight: 640, tracking: -0.03, y: r * 0.3, anchor: "middle", fill: INK }) +
  `</g></g>`;

const css = [
  `.look{opacity:0;${loop("look")}}.smile{${loop("smile")}}.done{opacity:0;${loop("done")}}.sign{${loop("sign")}}.slip{transform:translateY(14px);${loop("slip")}}`,
  `.coin{${loop("toss")}}.shade{transform-box:fill-box;transform-origin:center;${loop("shade")}}.frame{transform-box:fill-box;transform-origin:center;animation:frame 2.5s ease-in-out infinite}`,
  `.tick{stroke-dasharray:100 200;${loop("tick")}}`,
  `@keyframes look{0%,${pc(FREE)}{opacity:0}${pc(FREE + 0.03)},${pc(SMILE)}{opacity:1}${pc(SMILE + 0.03)},100%{opacity:0}}`,
  `@keyframes smile{0%,${pc(PAID)}{opacity:1}${pc(PAID + 0.02)},${pc(SMILE)}{opacity:0}${pc(SMILE + 0.04)},100%{opacity:1}}`,
  `@keyframes sign{0%,${pc(PAID)}{opacity:1}${pc(PAID + 0.02)},${pc(FREE)}{opacity:0}${pc(FREE + 0.03)},100%{opacity:1}}`,
  `@keyframes done{0%,${pc(PAID)}{opacity:0}${pc(PAID + 0.02)},${pc(FREE)}{opacity:1}${pc(FREE + 0.02)},100%{opacity:0}}`,
  `@keyframes tick{0%,${pc(PAID + 0.01)}{stroke-dashoffset:100}${pc(PAID + 0.06)},100%{stroke-dashoffset:0}}`,
  `@keyframes slip{0%,${pc(PAID + 0.05)}{transform:translateY(14px)}${pc(PAID + 0.15)},${pc(FREE - 0.02)}{transform:translateY(-84px);opacity:1}${pc(FREE + 0.03)}{transform:translateY(-104px);opacity:0}${pc(FREE + 0.031)}{transform:translateY(14px);opacity:0}${pc(FREE + 0.05)},100%{transform:translateY(14px);opacity:1}}`,
  `@keyframes toss{0%,${pc(PAID)}{transform:none;animation-timing-function:cubic-bezier(.2,.6,.4,1)}${pc(PAID + 0.04)}{transform:translateY(-68px) scaleX(-1);animation-timing-function:cubic-bezier(.6,0,.8,.4)}${pc(PAID + 0.08)}{transform:none;animation-timing-function:cubic-bezier(.2,.6,.4,1)}${pc(PAID + 0.1)}{transform:translateY(-13px)}${pc(PAID + 0.12)},100%{transform:none}}`,
  `@keyframes shade{0%,${pc(PAID)}{transform:none}${pc(PAID + 0.04)}{transform:scale(.6);opacity:.14}${pc(PAID + 0.08)},100%{transform:none}}`,
  `@keyframes frame{0%,100%{transform:none}50%{transform:scale(1.035)}}`,
  // Without motion: the smile and the slip, and nothing blinks.
  CALM,
].join("");

const page = (w, h, body, across = 'x1="0" y1="0" x2="1" y2=".55"') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${ALT}"><style>${css}</style><defs>` +
  `<linearGradient id="dusk" ${across}><stop offset="0" stop-color="#26308f"/><stop offset=".36" stop-color="#5a4fc9"/><stop offset=".62" stop-color="#b169cf"/><stop offset=".84" stop-color="#ff8f8a"/><stop offset="1" stop-color="#ffc48f"/></linearGradient>` +
  `<radialGradient id="halo"><stop offset="0" stop-color="#ffe6c0" stop-opacity=".85"/><stop offset="1" stop-color="#ffc48f" stop-opacity="0"/></radialGradient>` +
  `<linearGradient id="shell" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#3a4180"/><stop offset="1" stop-color="#171c44"/></linearGradient>` +
  `<linearGradient id="screen" x1="0" x2=".6" y1="0" y2="1"><stop offset="0" stop-color="#28489c"/><stop offset=".55" stop-color="#1a1f63"/><stop offset="1" stop-color="#190f45"/></linearGradient>` +
  `<radialGradient id="gold" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#ffe08a"/><stop offset=".55" stop-color="${SUN}"/><stop offset="1" stop-color="#f7a823"/></radialGradient>` +
  `<clipPath id="slot"><path d="M0-140H250V11H0z"/></clipPath><clipPath id="card"><rect width="${w}" height="${h}" rx="28"/></clipPath></defs><g clip-path="url(#card)">${body}</g></svg>`;

const badge = (x, y, size) =>
  `<path fill="#fff" transform="translate(${x} ${num(y - size * 0.86)}) scale(${num((size * 1.28) / 1024, 4)})" d="${EMBLEM}"/>` +
  text("Celeste POS", { size, weight: 640, tracking: -0.025, x: x + size * 1.62, y: y + size * 0.14, fill: WHITE });

function button(x, y, words, size) {
  const label = { size, weight: 640, tracking: -0.015 };
  const [h, pad] = [size * 2.3, size * 1.1];
  const w = widthOf(words, label);
  const tail = x + pad + w + size * 0.6;
  return (
    `<rect x="${x}" y="${y}" width="${num(w + pad * 2 + size * 1.5)}" height="${num(h)}" rx="${num(h / 2)}" fill="#fff"/>` +
    text(words, { ...label, x: x + pad, y: y + h / 2 + size * 0.35, fill: INK }) +
    `<path fill="none" stroke="${INK}" stroke-width="${num(size * 0.13)}" stroke-linecap="round" stroke-linejoin="round" d="M${num(tail)} ${num(y + h / 2)}h${num(size * 0.86)}m${num(-size * 0.36)}${num(-size * 0.36)}l${num(size * 0.36)} ${num(size * 0.36)}l${num(-size * 0.36)} ${num(size * 0.36)}"/>`
  );
}

export const projectWide = () =>
  page(
    1280,
    470,
    `<path fill="url(#dusk)" d="M0 0H1280V470H0z"/><circle cx="1010" cy="250" r="330" fill="url(#halo)" opacity=".75"/>` +
      `<g transform="translate(896 62) rotate(5 125 250)">${terminal()}</g>${coin(842, 344, 58)}` +
      badge(72, 92, 34) +
      text("Pay with a smile.", { size: 92, weight: 640, tracking: -0.042, x: 67, y: 212, fill: WHITE }) +
      text("No card, no phone, no PIN: look at the terminal,", { size: 27, x: 72, y: 268, fill: "#eceaff" }) +
      text("smile, and the payment goes through.", { size: 27, x: 72, y: 305, fill: "#eceaff" }) +
      button(72, 345, "See the project", 26),
  );

/** For a phone: the words stand on the left, the terminal beside them, the coin in the free corner. */
export const projectNarrow = () =>
  page(
    640,
    770,
    `<path fill="url(#dusk)" d="M0 0H640V770H0z"/><circle cx="470" cy="600" r="330" fill="url(#halo)" opacity=".75"/>` +
      `<g transform="translate(344 352) rotate(5 125 250)">${terminal()}</g>${coin(562, 118, 48, false)}` +
      badge(40, 82, 36) +
      text("Pay with", { size: 112, weight: 640, tracking: -0.042, x: 34, y: 212, fill: WHITE }) +
      text("a smile.", { size: 112, weight: 640, tracking: -0.042, x: 34, y: 316, fill: WHITE }) +
      ["No card, no phone,", "no PIN: look at", "the terminal, smile,", "and the payment", "goes through."]
        .map((line, i) => text(line, { size: 29, x: 40, y: 382 + i * 40, fill: "#f3f0ff" }))
        .join("") +
      button(40, 612, "See the project", 25),
    'x1="0" y1="0" x2=".62" y2="1"',
  );
