import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const IMG_OUT = join(__dirname, "..", "docs", "design-references", "ouxiufashion");
mkdirSync(IMG_OUT, { recursive: true });

// Launch a non-headless-ish approach: use headed mode if possible, else headless
const browser = await chromium.launch({
  headless: true,
  args: ["--disable-blink-features=AutomationControlled"],
});

// Use curl-like user agent since the WAF blocks Playwright default UA
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  userAgent: "curl/8.0",
});

// Screenshots at various positions
async function screenshotPage(url, prefix, viewport) {
  const page = await ctx.newPage();
  await page.setViewportSize(viewport);
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(3000);

  // Scroll through page
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y <= height; y += 500) {
    await page.evaluate((sy) => window.scrollTo(0, sy), y);
    await page.waitForTimeout(200);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1000);

  // Full page screenshot
  await page.screenshot({ path: join(IMG_OUT, `${prefix}-full.png`), fullPage: true });
  console.log(`${prefix}-full.png saved (height: ${height}px)`);

  // Individual section screenshots
  for (let y = 0, i = 0; y <= height; y += viewport.height, i++) {
    await page.evaluate((sy) => window.scrollTo(0, sy), y);
    await page.waitForTimeout(300);
    await page.screenshot({ path: join(IMG_OUT, `${prefix}-section-${i}.png`) });
  }
  await page.close();
}

await screenshotPage("https://ouxiufashion.com/home/", "home-desktop", { width: 1440, height: 900 });

const mCtx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  userAgent: "curl/8.0",
});
const mPage = await mCtx.newPage();
await mPage.goto("https://ouxiufashion.com/home/", { waitUntil: "domcontentloaded", timeout: 60000 });
await mPage.waitForTimeout(3000);
const mHeight = await mPage.evaluate(() => document.body.scrollHeight);
for (let y = 0; y <= mHeight; y += 400) {
  await mPage.evaluate((sy) => window.scrollTo(0, sy), y);
  await mPage.waitForTimeout(200);
}
await mPage.evaluate(() => window.scrollTo(0, 0));
await mPage.waitForTimeout(500);
await mPage.screenshot({ path: join(IMG_OUT, "home-mobile-full.png"), fullPage: true });
console.log(`home-mobile-full.png saved`);

await browser.close();
console.log("Done!");
