// QA the shop + product pages.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const BASE = process.env.QA_BASE || "http://localhost:3000";

const browser = await chromium.launch({ headless: true });

async function shoot(path, outName, vp) {
  const ctx = await browser.newContext({ viewport: vp });
  const page = await ctx.newPage();
  await page.goto(BASE + path, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(1500);
  const dir = join(ROOT, "docs", "design-references", "clone");
  mkdirSync(dir, { recursive: true });
  await page.screenshot({ path: join(dir, `${outName}-desktop.png`), fullPage: true });
  console.log(outName, "desktop done");
  await ctx.close();
}

await shoot("/shop", "shop", { width: 1440, height: 900 });
await shoot("/product/0263", "product-0263", { width: 1440, height: 900 });
await shoot("/shop?cat=lingerie", "shop-lingerie", { width: 1440, height: 900 });

// mobile shop
const m = await browser.newContext({ viewport: { width: 390, height: 844 } });
const mp = await m.newPage();
await mp.goto(BASE + "/shop", { waitUntil: "networkidle", timeout: 60000 });
await mp.waitForTimeout(1200);
await mp.screenshot({ path: join(ROOT, "docs", "design-references", "clone", "shop-mobile.png"), fullPage: true });
console.log("shop mobile done");

await browser.close();
