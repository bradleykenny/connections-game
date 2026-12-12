// Regenerates the favicon, app icons and share image from the theme colours
// in app/globals.css, so they stay in step with the in-app wordmark.
//
//   npm run icons
//
// Renders with headless Chrome (for the Open Runde font). Set CHROME_PATH if
// Chrome isn't at its default macOS location.

import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CHROME =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

if (!existsSync(CHROME)) {
  console.error(`Chrome not found at ${CHROME}. Set CHROME_PATH.`);
  process.exit(1);
}

// Light-theme tokens from the :root block of app/globals.css.
const css = readFileSync(join(ROOT, "app/globals.css"), "utf8");
const rootBlock = css.slice(
  css.indexOf(":root {"),
  css.indexOf("\n}", css.indexOf(":root {")),
);
function token(name) {
  const match = rootBlock.match(
    new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})\\s*;`),
  );
  if (!match)
    throw new Error(
      `--${name} is not a hex colour in :root of app/globals.css`,
    );
  return match[1];
}
const GROUPS = [1, 2, 3, 4].map((n) => token(`group-${n}`));
const ON_GROUP = [1, 2, 3, 4].map((n) => token(`on-group-${n}`));
const BACKGROUND = token("neutral-1");
const TAGLINE = token("neutral-7");
const URL_TEXT = token("neutral-6");

const fontUrl = (file) =>
  pathToFileURL(join(ROOT, "app/fonts/open-runde", file)).href;
const FONT_FACE = `
  @font-face { font-family: R; src: url(${fontUrl("OpenRunde-Regular.woff2")}) format("woff2"); font-weight: 400; }
  @font-face { font-family: R; src: url(${fontUrl("OpenRunde-Bold.woff2")}) format("woff2"); font-weight: 700; }`;

const work = mkdtempSync(join(tmpdir(), "kennections-icons-"));

function screenshot(
  name,
  html,
  width,
  height,
  out,
  { transparent = false } = {},
) {
  const page = join(work, `${name}.html`);
  writeFileSync(page, html);
  execFileSync(
    CHROME,
    [
      "--headless",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      `--window-size=${width},${height}`,
      "--virtual-time-budget=2000",
      `--screenshot=${out}`,
      ...(transparent ? ["--default-background-color=00000000"] : []),
      pathToFileURL(page).href,
    ],
    { stdio: "ignore" },
  );
}

// Four tiles in a 2×2 grid, easiest group top left. Corner radius is the
// favicon's 3.5/14.5 of the tile.
function tiles({ offset, step, tile }) {
  const radius = Math.round((tile * 3.5) / 14.5);
  return GROUPS.map((color, i) => {
    const x = offset + (i % 2) * step;
    const y = offset + Math.floor(i / 2) * step;
    return `<div style="position:absolute;left:${x}px;top:${y}px;width:${tile}px;height:${tile}px;border-radius:${radius}px;background:${color}"></div>`;
  }).join("");
}

// app/icon.svg (the SVG favicon), on a 32-unit grid.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${GROUPS.map(
  (color, i) =>
    `<rect x="${i % 2 ? 16.5 : 1}" y="${i < 2 ? 1 : 16.5}" width="14.5" height="14.5" rx="3.5" fill="${color}"/>`,
).join("")}</svg>\n`;
writeFileSync(join(ROOT, "app/icon.svg"), svg);

// Opaque square icons for iOS and the web app manifest.
const squares = [
  { size: 180, offset: 30, step: 62, tile: 58, out: "app/apple-icon.png" },
  { size: 192, offset: 31, step: 67, tile: 63, out: "public/icon-192.png" },
  { size: 512, offset: 83, step: 179, tile: 167, out: "public/icon-512.png" },
];
for (const { size, out, ...grid } of squares) {
  screenshot(
    `icon-${size}`,
    `<body style="margin:0;width:${size}px;height:${size}px;background:${BACKGROUND};position:relative">${tiles(grid)}</body>`,
    size,
    size,
    join(ROOT, out),
  );
}

// favicon.ico: 16, 32 and 48px renders of icon.svg as PNG entries.
const svgUrl = pathToFileURL(join(ROOT, "app/icon.svg")).href;
const entries = [16, 32, 48].map((size) => {
  const out = join(work, `favicon-${size}.png`);
  screenshot(
    `favicon-${size}`,
    `<body style="margin:0;background:transparent"><img src="${svgUrl}" width="${size}" height="${size}" style="display:block"></body>`,
    size,
    size,
    out,
    { transparent: true },
  );
  return { size, data: readFileSync(out) };
});
const header = Buffer.alloc(6 + 16 * entries.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(entries.length, 4);
let offset = header.length;
entries.forEach(({ size, data }, i) => {
  const at = 6 + 16 * i;
  header.writeUInt8(size, at);
  header.writeUInt8(size, at + 1);
  header.writeUInt16LE(1, at + 4); // colour planes
  header.writeUInt16LE(32, at + 6); // bits per pixel
  header.writeUInt32LE(data.length, at + 8);
  header.writeUInt32LE(offset, at + 12);
  offset += data.length;
});
writeFileSync(
  join(ROOT, "app/favicon.ico"),
  Buffer.concat([header, ...entries.map((e) => e.data)]),
);

// 1200×630 share image: the wordmark tiles over the tagline and address.
const wordmark = ["KENN", "ECT", "IO", "NS"]
  .map(
    (letters, i) =>
      `<span class="group">${[...letters]
        .map(
          (l) =>
            `<span class="tile" style="background:${GROUPS[i]};color:${ON_GROUP[i]}">${l}</span>`,
        )
        .join("")}</span>`,
  )
  .join("");
const share = `<html><head><style>${FONT_FACE}
  body { margin: 0; width: 1200px; height: 630px; background: ${BACKGROUND}; font-family: R; position: relative; }
  .wordmark { position: absolute; top: 208px; left: 0; right: 0; display: flex; justify-content: center; gap: 24px; }
  .group { display: flex; gap: 8px; }
  .tile { width: 80px; height: 96px; border-radius: 16px; display: flex; align-items: center; justify-content: center; font-size: 56px; font-weight: 700; }
  .line { position: absolute; left: 0; right: 0; text-align: center; }
</style></head><body>
  <div class="wordmark">${wordmark}</div>
  <div class="line" style="top:350px;font-size:36px;color:${TAGLINE}">Create four groups of four.</div>
  <div class="line" style="top:557px;font-size:26px;color:${URL_TEXT}">kennections.bradkenny.me</div>
</body></html>`;
screenshot("share", share, 1200, 630, join(ROOT, "app/opengraph-image.png"));
writeFileSync(
  join(ROOT, "app/twitter-image.png"),
  readFileSync(join(ROOT, "app/opengraph-image.png")),
);

rmSync(work, { recursive: true, force: true });
console.log("Icons and share image written.");
