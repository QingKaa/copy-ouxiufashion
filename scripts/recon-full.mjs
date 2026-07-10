// Comprehensive recon: scroll to trigger lazy loads, capture all images & sections
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const OUT = join(ROOT, "docs", "research", "ouxiufashion");
const IMG_OUT = join(ROOT, "docs", "design-references", "ouxiufashion");
mkdirSync(OUT, { recursive: true });
mkdirSync(IMG_OUT, { recursive: true });

const TARGET = "https://ouxiufashion.com/";

const browser = await chromium.launch({
  headless: true,
  args: [
    "--disable-blink-features=AutomationControlled",
    "--no-sandbox",
  ],
});
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  locale: "en-US",
  timezoneId: "America/New_York",
  userAgent:
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  extraHTTPHeaders: {
    Accept:
      "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
    "Accept-Language": "en-US,en;q=0.9",
    "Accept-Encoding": "gzip, deflate, br, zstd",
    "Sec-Ch-Ua": '"Google Chrome";v="131", "Chromium";v="131", "Not_A Brand";v="24"',
    "Sec-Ch-Ua-Mobile": "?0",
    "Sec-Ch-Ua-Platform": '"Windows"',
    "Sec-Fetch-Dest": "document",
    "Sec-Fetch-Mode": "navigate",
    "Sec-Fetch-Site": "none",
    "Sec-Fetch-User": "?1",
    "Upgrade-Insecure-Requests": "1",
  },
});

// Patch navigator.webdriver to avoid detection
await ctx.addInitScript(() => {
  Object.defineProperty(navigator, "webdriver", { get: () => undefined });
  Object.defineProperty(navigator, "plugins", { get: () => [1, 2, 3, 4, 5] });
  Object.defineProperty(navigator, "languages", { get: () => ["en-US", "en"] });
  window.chrome = { runtime: {} };
});
const page = await ctx.newPage();

// Collect all network image requests
const networkImages = new Set();
page.on("response", (res) => {
  const ct = res.headers()["content-type"] || "";
  const url = res.url();
  if ((ct.includes("image") || /\.(png|jpe?g|gif|webp|svg|avif)$/i.test(url)) && !url.includes("data:")) {
    networkImages.add(url);
  }
});

console.log("Loading page...");
await page.goto(TARGET, { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(2000);

// Scroll through the entire page progressively to trigger lazy loading
console.log("Scrolling page to trigger lazy loads...");
const totalHeight = await page.evaluate(() => document.body.scrollHeight);
console.log(`Page height: ${totalHeight}px`);

const step = 600;
for (let y = 0; y <= totalHeight + step; y += step) {
  await page.evaluate((scrollY) => window.scrollTo(0, scrollY), y);
  await page.waitForTimeout(400);
}
// Scroll back to top then to bottom one more time
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(1000);
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(3000);

// Extract ALL image URLs from the DOM (including lazy-loaded data-src)
const domImages = await page.evaluate(() => {
  const imgs = [...document.querySelectorAll("img")];
  return imgs.map((img) => {
    const src = img.currentSrc || img.src;
    const lazySrc = img.getAttribute("data-src") || img.getAttribute("data-lazy-src") || "";
    const srcset = img.getAttribute("data-srcset") || img.getAttribute("srcset") || "";
    return {
      src: src.startsWith("http") ? src : window.location.origin + src,
      lazySrc: lazySrc.startsWith("http") ? lazySrc : lazySrc ? window.location.origin + lazySrc : "",
      srcset,
      alt: img.alt || "",
      width: img.naturalWidth || img.width,
      height: img.naturalHeight || img.height,
      classes: img.className || "",
    };
  });
});

// Grab background images from computed styles
const bgImages = await page.evaluate(() => {
  const results = [];
  document.querySelectorAll("*").forEach((el) => {
    const cs = window.getComputedStyle(el);
    const bg = cs.backgroundImage;
    if (bg && bg !== "none") {
      const matches = bg.matchAll(/url\(["']?(.*?)["']?\)/g);
      for (const m of matches) {
        let url = m[1];
        if (url.startsWith("http")) results.push({ url, selector: el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") });
      }
    }
  });
  return results;
});

// Extract sections using Elementor selectors
const sections = await page.evaluate(() => {
  const grab = (el) => {
    const text = (el.innerText || "").trim();
    return {
      tag: el.tagName.toLowerCase(),
      classes: el.className || "",
      id: el.id || "",
      text: text.slice(0, 800),
      textLen: text.length,
    };
  };
  const out = { topSections: [], widgets: [], containers: [] };
  document.querySelectorAll(".elementor-section, section[data-elementor-type], .e-con, .e-container, .elementor-top-section").forEach((el) => {
    out.topSections.push(grab(el));
  });
  document.querySelectorAll(".elementor-widget").forEach((el) => {
    const g = grab(el);
    g.widgetType = el.getAttribute("data-element_type") || el.getAttribute("data-widget_type") || "";
    out.widgets.push(g);
  });
  document.querySelectorAll(".e-con, .e-con-boxed, .e-con-full").forEach((el) => {
    out.containers.push(grab(el));
  });
  return out;
});

// Extract navigation
const nav = await page.evaluate(() => {
  const links = [...document.querySelectorAll("header a, .ast-main-header-menu a, nav a, .elementor-nav-menu a, .menu-item a")];
  return links.map((a) => ({ text: a.innerText.trim(), href: a.href, classes: a.className }));
});

// Extract headings
const headings = await page.evaluate(() => {
  return [...document.querySelectorAll("h1, h2, h3, h4, h5, h6, .elementor-heading-title")].map((h) => ({
    tag: h.tagName.toLowerCase(),
    text: (h.innerText || "").trim(),
    classes: h.className,
  }));
});

const meta = await page.evaluate(() => ({
  title: document.title,
  bodyClasses: document.body.className,
  htmlClasses: document.documentElement.className,
  scrollHeight: document.body.scrollHeight,
}));

// Viewport screenshots at scroll positions
const positions = [
  { name: "desktop-hero", y: 0 },
  { name: "desktop-1", y: 900 },
  { name: "desktop-2", y: 1800 },
  { name: "desktop-3", y: 2700 },
  { name: "desktop-4", y: 3600 },
];
for (const s of positions) {
  if (s.y <= totalHeight) {
    await page.evaluate((y) => window.scrollTo(0, y), s.y);
    await page.waitForTimeout(500);
    await page.screenshot({ path: join(IMG_OUT, `${s.name}.png`) });
    console.log(`Screenshot: ${s.name}`);
  }
}

// Full page desktop screenshot
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(500);
await page.screenshot({ path: join(IMG_OUT, "desktop-full.png"), fullPage: true });

// Mobile full page screenshot
const mPage = await ctx.newPage();
await mPage.setViewportSize({ width: 390, height: 844 });
await mPage.goto(TARGET, { waitUntil: "networkidle", timeout: 60000 });
await mPage.waitForTimeout(1500);
const mHeight = await mPage.evaluate(() => document.body.scrollHeight);
for (let y = 0; y <= mHeight; y += 500) {
  await mPage.evaluate((sy) => window.scrollTo(0, sy), y);
  await mPage.waitForTimeout(200);
}
await mPage.evaluate(() => window.scrollTo(0, 0));
await mPage.waitForTimeout(500);
await mPage.screenshot({ path: join(IMG_OUT, "mobile-full.png"), fullPage: true });

// Save full HTML after scroll
const html = await page.content();
writeFileSync(join(OUT, "page-full.html"), html);

// Compile unique image list
const allImages = new Set();
domImages.forEach((img) => {
  if (img.src && !img.src.includes("data:")) allImages.add(img.src);
  if (img.lazySrc) allImages.add(img.lazySrc);
});
bgImages.forEach((bg) => allImages.add(bg.url));
networkImages.forEach((url) => {
  if (url.includes("ouxiufashion.com")) allImages.add(url);
});
const imageList = [...allImages].filter((u) => /\.(png|jpe?g|gif|webp|svg|avif)$/i.test(u));

writeFileSync(join(OUT, "dom-images.json"), JSON.stringify(domImages, null, 2));
writeFileSync(join(OUT, "bg-images.json"), JSON.stringify(bgImages, null, 2));
writeFileSync(join(OUT, "sections-full.json"), JSON.stringify(sections, null, 2));
writeFileSync(join(OUT, "nav.json"), JSON.stringify(nav, null, 2));
writeFileSync(join(OUT, "headings.json"), JSON.stringify(headings, null, 2));
writeFileSync(join(OUT, "meta.json"), JSON.stringify(meta, null, 2));
writeFileSync(join(OUT, "all-images.json"), JSON.stringify(imageList, null, 2));

console.log(`\n=== RECON COMPLETE ===`);
console.log(`DOM images: ${domImages.length}`);
console.log(`Background images: ${bgImages.length}`);
console.log(`Network images: ${networkImages.size}`);
console.log(`Unique images: ${imageList.length}`);
console.log(`Top sections: ${sections.topSections.length}`);
console.log(`Widgets: ${sections.widgets.length}`);
console.log(`Containers: ${sections.containers.length}`);
console.log(`Nav links: ${nav.length}`);
console.log(`Headings: ${headings.length}`);
console.log(`Page scroll height: ${totalHeight}px`);

await browser.close();
