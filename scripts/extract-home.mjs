import fs from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const OUT = join(ROOT, "docs", "research", "ouxiufashion");

const html = fs.readFileSync(join(OUT, "home-page.html"), "utf-8");

// Extract all URLs from src, data-src, data-srcset, srcset
const urlRegex = /(?:src|data-src|data-bg|data-background)=["'](https?:\/\/[^"']+)["']/gi;
const allUrls = new Set();
let m;
while ((m = urlRegex.exec(html)) !== null) allUrls.add(m[1]);

const srcsetRegex = /(?:srcset|data-srcset)=["']([^"']+)["']/gi;
while ((m = srcsetRegex.exec(html)) !== null) {
  const parts = m[1].split(",");
  parts.forEach((p) => {
    const url = p.trim().split(" ")[0];
    if (url.startsWith("http")) allUrls.add(url);
  });
}

const bgRegex = /url\(["']?(https?:\/\/[^"')]+)["']?\)/gi;
while ((m = bgRegex.exec(html)) !== null) allUrls.add(m[1]);

// Headings
const headingRegex = /<(h[1-6])[^>]*>(.*?)<\/\1>/gis;
const headings = [];
while ((m = headingRegex.exec(html)) !== null) {
  const text = m[2].replace(/<[^>]*>/g, "").trim();
  if (text) headings.push({ tag: m[1], text });
}

// Links
const linkRegex = /<a[^>]*href=["']([^"']+)["'][^>]*>(.*?)<\/a>/gis;
const links = [];
while ((m = linkRegex.exec(html)) !== null) {
  const text = m[2].replace(/<[^>]*>/g, "").trim();
  if (text && text.length < 200) links.push({ href: m[1], text });
}

// Body text
const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
let bodyText = "";
if (bodyMatch) {
  bodyText = bodyMatch[1]
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#8217;/g, "'")
    .replace(/&rsquo;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

// Count Elementor structures
const sections = (html.match(/elementor-section/gi) || []).length;
const widgets = (html.match(/elementor-widget/gi) || []).length;
const containers = (html.match(/e-con[^-]/gi) || []).length;

// Image list
const imageList = [...allUrls].filter((u) => /\.(png|jpe?g|gif|webp|svg|avif)$/i.test(u));
// Unique ouxiufashion images only (deduplicate by removing size suffixes)
const ouxiuImages = imageList.filter((u) => u.includes("ouxiufashion.com"));

fs.writeFileSync(join(OUT, "home-images.json"), JSON.stringify(ouxiuImages, null, 2));
fs.writeFileSync(join(OUT, "home-headings.json"), JSON.stringify(headings, null, 2));
fs.writeFileSync(join(OUT, "home-links.json"), JSON.stringify(links, null, 2));
fs.writeFileSync(join(OUT, "home-body-text.txt"), bodyText);

console.log("=== HOME PAGE EXTRACTION ===");
console.log("Total unique image URLs:", imageList.length);
console.log("Ouxiufashion images:", ouxiuImages.length);
console.log("Headings:", headings.length);
console.log("Links:", links.length);
console.log("Elementor sections:", sections, "widgets:", widgets);
console.log("\n--- HEADINGS ---");
headings.forEach((h) => console.log(`${h.tag}: ${h.text}`));
console.log("\n--- ALL IMAGES ---");
ouxiuImages.forEach((u) => console.log(u));
console.log("\n--- BODY TEXT (first 3000) ---");
console.log(bodyText.slice(0, 3000));
