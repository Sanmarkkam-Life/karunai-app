const sharp = require("sharp");
const svg = require("fs").readFileSync("public/karunai-mark.svg");
(async () => {
  const mark = (s) => sharp(svg, { density: 600 }).resize(s, s, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 0 } }).png().toBuffer();
  const white = (w, h) => sharp({ create: { width: w, height: h, channels: 4, background: "#ffffff" } });
  await white(1024, 1024).composite([{ input: await mark(760), gravity: "center" }]).flatten({ background: "#ffffff" }).png().toFile("assets/icon-only.png");
  await sharp({ create: { width: 1024, height: 1024, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite([{ input: await mark(560), gravity: "center" }]).png().toFile("assets/icon-foreground.png");
  await white(1024, 1024).png().toFile("assets/icon-background.png");
  await white(2732, 2732).composite([{ input: await mark(700), gravity: "center" }]).png().toFile("assets/splash.png");
  await white(2732, 2732).composite([{ input: await mark(700), gravity: "center" }]).png().toFile("assets/splash-dark.png");
})();
