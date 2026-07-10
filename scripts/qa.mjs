// QA: screenshot the running clone for visual diff against the original.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "docs", "design-references", "clone");
mkdirSync(OUT, { recursive: true });

const URL_ = process.env.QA_URL || "http://localhost:3000/";

const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto(URL_, { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(2500);
const totalH = await page.evaluate(() => document.body.scrollHeight);
console.log("clone height:", totalH);

for (let y = 0; y <= totalH; y += 700) {
  await page.evaluate((s) => window.scrollTo(0, s), y);
  await page.waitForTimeout(120);
}
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(400);

await page.screenshot({ path: join(OUT, "desktop-full.png"), fullPage: true });
console.log("desktop-full.png");

for (let y = 0, i = 0; y <= totalH; y += 900, i++) {
  await page.evaluate((s) => window.scrollTo(0, s), y);
  await page.waitForTimeout(250);
  await page.screenshot({ path: join(OUT, `desktop-section-${i}.png`) });
}

const m = await browser.newContext({ viewport: { width: 390, height: 844 } });
const mp = await m.newPage();
await mp.goto(URL_, { waitUntil: "networkidle", timeout: 60000 });
await mp.waitForTimeout(1500);
await mp.screenshot({ path: join(OUT, "mobile-full.png"), fullPage: true });
console.log("mobile-full.png");

await browser.close();
console.log("done");
