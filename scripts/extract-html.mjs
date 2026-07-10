import fs from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const OUT = join(ROOT, "docs", "research", "ouxiufashion");

const html = fs.readFileSync(join(OUT, "page.html"), "utf-8");

// Extract all img tags
const imgRegex = /<img[^>]+>/gi;
const imgs = html.match(imgRegex) || [];
console.log(`Total img tags: ${imgs.length}`);

const imgData = imgs.map((tag, i) => {
  const get = (attr) => {
    const re = new RegExp(attr + '=["\']([^"\']*)["\']', "i");
    const m = tag.match(re);
    return m ? m[1] : "";
  };
  return {
    idx: i,
    src: get("src"),
    dataSrc: get("data-src"),
    dataSrcset: get("data-srcset"),
    srcset: get("srcset"),
    alt: get("alt"),
    class: get("class"),
    width: get("width"),
    height: get("height"),
  };
});
imgData.forEach((img) => {
  const src = (img.src || "").slice(0, 80);
  const dsrc = (img.dataSrc || "").slice(0, 80);
  const ss = (img.srcset || img.dataSrcset || "").slice(0, 100);
  console.log(`IMG ${img.idx}: alt="${img.alt}" src=${src} data-src=${dsrc} srcset=${ss}`);
});

// Extract all URLs from various attributes
const urlRegex = /(?:src|data-src|data-bg|data-background|data-background-image)=["'](https?:\/\/[^"']+)["']/gi;
const allUrls = new Set();
let m;
while ((m = urlRegex.exec(html)) !== null) {
  allUrls.add(m[1]);
}

// Extract from srcset/data-srcset
const srcsetRegex = /(?:srcset|data-srcset)=["']([^"']+)["']/gi;
while ((m = srcsetRegex.exec(html)) !== null) {
  const parts = m[1].split(",");
  parts.forEach((part) => {
    const url = part.trim().split(" ")[0];
    if (url.startsWith("http")) allUrls.add(url);
  });
}

// Extract background URLs from inline styles
const bgRegex = /url\(["']?(https?:\/\/[^"')]+)["']?\)/gi;
while ((m = bgRegex.exec(html)) !== null) {
  allUrls.add(m[1]);
}

// Extract all links from <a> tags
const linkRegex = /<a[^>]*href=["']([^"']+)["'][^>]*>(.*?)<\/a>/gis;
const links = [];
while ((m = linkRegex.exec(html)) !== null) {
  const text = m[2].replace(/<[^>]*>/g, "").trim();
  if (text && text.length < 100) links.push({ href: m[1], text });
}

// Extract headings
const headingRegex = /<(h[1-6])[^>]*>(.*?)<\/\1>/gis;
const headings = [];
while ((m = headingRegex.exec(html)) !== null) {
  const text = m[2].replace(/<[^>]*>/g, "").trim();
  if (text) headings.push({ tag: m[1], text });
}

// Extract Elementor sections
const sectionRegex = /<section[^>]*(?:elementor-section|e-con)[^>]*>/gi;
const sections = (html.match(sectionRegex) || []).length;
const widgetRegex = /<div[^>]*elementor-widget[^>]*>/gi;
const widgets = (html.match(widgetRegex) || []).length;

// Extract all text content from the body (strip tags)
const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
let bodyText = "";
if (bodyMatch) {
  // Remove script and style
  bodyText = bodyMatch[1]
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

const imageList = [...allUrls].filter((u) => /\.(png|jpe?g|gif|webp|svg|avif)$/i.test(u));

fs.writeFileSync(join(OUT, "extracted-images.json"), JSON.stringify(imgData, null, 2));
fs.writeFileSync(join(OUT, "extracted-urls.json"), JSON.stringify(imageList, null, 2));
fs.writeFileSync(join(OUT, "extracted-links.json"), JSON.stringify(links, null, 2));
fs.writeFileSync(join(OUT, "extracted-headings.json"), JSON.stringify(headings, null, 2));
fs.writeFileSync(join(OUT, "body-text.txt"), bodyText);

console.log(`\n=== EXTRACTION COMPLETE ===`);
console.log(`Unique image URLs: ${imageList.length}`);
console.log(`Links: ${links.length}`);
console.log(`Headings: ${headings.length}`);
console.log(`Elementor sections: ${sections}`);
console.log(`Elementor widgets: ${widgets}`);
console.log(`Body text length: ${bodyText.length}`);
console.log(`\n--- IMAGE URLS ---`);
imageList.forEach((u) => console.log(u));
console.log(`\n--- HEADINGS ---`);
headings.forEach((h) => console.log(`${h.tag}: ${h.text}`));
console.log(`\n--- LINKS ---`);
links.forEach((l) => console.log(`${l.text} -> ${l.href}`));
console.log(`\n--- BODY TEXT (first 2000 chars) ---`);
console.log(bodyText.slice(0, 2000));
