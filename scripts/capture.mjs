#!/usr/bin/env node
/**
 * Makes the share images for every invite from the built site:
 *   public/og/<slug>.jpg       1200x630 link preview (WhatsApp, Instagram, Facebook)
 *   public/og/<slug>-card.jpg  540x840 card for the home page gallery
 * Usage: npm run build && npm run capture   (then build again so the pages pick the images up)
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
const only = process.argv[2];
fs.mkdirSync(path.join(root, "public", "og"), { recursive: true });
const args = (process.env.CHROME_ARGS || "").split(" ").filter(Boolean);
const browser = await puppeteer.launch({ executablePath, headless: true, args });
const page = await browser.newPage();
for (const slug of slugs.filter((s) => !only || s === only)) {
  const inv = JSON.parse(fs.readFileSync(path.join(root, "content", "invites", `${slug}.json`), "utf8"));
  const n = Math.max(1, inv.scenes.findIndex((s) => s.type === "names"));
  for (const [w, h, scale, file] of [[600, 315, 2, `${slug}.jpg`], [360, 560, 1.5, `${slug}-card.jpg`]]) {
    await page.setViewport({ width: w, height: h, deviceScaleFactor: scale });
    await page.goto(`${base}/${slug}/?preview=${n}`, { waitUntil: "networkidle0" });
    await page.addStyleTag({ content: "#bars,#mute,#hint,#fx{display:none!important}" });
    await new Promise((r) => setTimeout(r, 8000)); // entrances are slow (Reel v2 pacing): wait until the names line is in
    await page.screenshot({ path: path.join(root, "public", "og", file), type: "jpeg", quality: 84 });
  }
  console.log("captured", slug);
}
await browser.close();
server.close();
