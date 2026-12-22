#!/usr/bin/env node
/**
 * Makes the share images for every invite from the built site:
 *   public/og/<slug>.jpg       1200x630 link preview (WhatsApp, Instagram, Facebook)
 *   public/og/<slug>-card.jpg  540x840 card for the home page gallery: the closed gate with its seal, no words
 *                              (the card prints the names itself, so they are never shown twice)
 * Usage: npm run build && npm run capture [-- <slug>] [-- --cards]   (then build again so the pages pick the images up)
 *        --cards makes only the gallery cards.
 * Needs Chrome or Edge. Set CHROME_PATH if it is not found.
 */
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import puppeteer from "puppeteer-core";

const root = process.cwd();
const outDir = path.join(root, "out");
if (!fs.existsSync(outDir)) throw new Error("Run `npm run build` first: out/ is missing.");

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const executablePath = candidates.find((p) => fs.existsSync(p));
if (!executablePath) throw new Error("Chrome not found. Set CHROME_PATH to chrome.exe or msedge.exe.");

const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".mp3": "audio/mpeg", ".jpg": "image/jpeg", ".json": "application/json" };
const server = http.createServer((req, res) => {
  let p = path.join(outDir, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, "index.html");
  if (!fs.existsSync(p)) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": types[path.extname(p)] ?? "application/octet-stream" });
  fs.createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, r));
const base = `http://localhost:${server.address().port}`;

const slugs = fs.readdirSync(path.join(root, "content", "invites")).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5));
const argv = process.argv.slice(2);
const only = argv.find((a) => !a.startsWith("--"));
const cardsOnly = argv.includes("--cards");
fs.mkdirSync(path.join(root, "public", "og"), { recursive: true });
const args = (process.env.CHROME_ARGS || "").split(" ").filter(Boolean);
const browser = await puppeteer.launch({ executablePath, headless: true, args });
const page = await browser.newPage();
for (const slug of slugs.filter((s) => !only || s === only)) {
  const inv = JSON.parse(fs.readFileSync(path.join(root, "content", "invites", `${slug}.json`), "utf8"));
  const n = Math.max(1, inv.scenes.findIndex((s) => s.type === "names"));
  /* link preview: the names scene, once the slow entrances (Reel v2 pacing) have finished */
  if (!cardsOnly) {
    await page.setViewport({ width: 600, height: 315, deviceScaleFactor: 2 });
    await page.goto(`${base}/${slug}/?preview=${n}`, { waitUntil: "networkidle0" });
    await page.addStyleTag({ content: "#bars,#mute,#hint,#fx{display:none!important}" });
    await new Promise((r) => setTimeout(r, 8000));
    await page.screenshot({ path: path.join(root, "public", "og", `${slug}.jpg`), type: "jpeg", quality: 84 });
  }
  /* gallery card: the closed gate, seal and artwork only; the seal sits high, clear of the card's own label */
  await page.setViewport({ width: 360, height: 560, deviceScaleFactor: 1.5 });
  await page.goto(`${base}/${slug}/`, { waitUntil: "networkidle0" });
  await page.waitForSelector(".invite[data-ready]", { timeout: 20000 });
  await page.addStyleTag({ content: "#bars,#mute,#hint,#fx,.gatetop,.gatecap,.gatenames{display:none!important}.invite .seal{animation:none!important;top:33%!important}" });
  await new Promise((r) => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(root, "public", "og", `${slug}-card.jpg`), type: "jpeg", quality: 84 });
  console.log("captured", slug);
}
await browser.close();
server.close();
