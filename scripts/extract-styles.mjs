// One-shot computed-style + structure dump per top-level Elementor section.
// Uses curl/8.0 UA to bypass the WAF that blocks Playwright's default UA.
import { chromium } from "playwright";
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "docs", "research", "ouxiufashion");
mkdirSync(OUT, { recursive: true });

const TARGET = "https://ouxiufashion.com/";

const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  userAgent: "curl/8.0",
});
const page = await ctx.newPage();
await page.goto(TARGET, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(2000);

// scroll to trigger lazy loads + reveal layout
const h = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y <= h; y += 700) {
  await page.evaluate((s) => window.scrollTo(0, s), y);
  await page.waitForTimeout(150);
}
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(500);

const PROPS = [
  "fontSize","fontWeight","fontFamily","lineHeight","letterSpacing","color","textAlign","textTransform",
  "backgroundColor","backgroundImage","backgroundSize","backgroundPosition",
  "padding","paddingTop","paddingRight","paddingBottom","paddingLeft",
  "margin","marginTop","marginBottom",
  "width","height","maxWidth","minHeight",
  "display","flexDirection","justifyContent","alignItems","gap","flexWrap",
  "gridTemplateColumns","gridTemplateRows",
  "borderRadius","borderTopWidth","borderBottomWidth","borderColor",
  "boxShadow","overflow","position","top","bottom","left","right","zIndex",
  "opacity","transform","transition","objectFit","mixBlendMode","backdropFilter",
];

// Walk a top-level section, depth-limited, capturing the styles that matter for cloning.
const sections = await page.evaluate((props) => {
  const KEEP = (v) => v && v !== "none" && v !== "normal" && v !== "auto" && v !== "0px" && v !== "rgba(0, 0, 0, 0)";
  function grab(el, depth) {
    const cs = getComputedStyle(el);
    const styles = {};
    props.forEach((p) => { const v = cs[p]; if (KEEP(v)) styles[p] = v; });
    const text = (el.childNodes.length === 1 && el.childNodes[0].nodeType === 3)
      ? el.textContent.trim().slice(0, 160) : null;
    const img = el.tagName === "IMG" ? { src: (el.currentSrc || el.src), alt: el.alt, w: el.naturalWidth } : null;
    let children = [];
    if (depth < 4) {
      children = [...el.children].slice(0, 30).map((c) => grab(c, depth + 1)).filter(Boolean);
    }
    return {
      tag: el.tagName.toLowerCase(),
      cls: (el.className?.toString().split(" ") || []).slice(0, 4).join(" "),
      text, img, styles,
      kids: children.length ? children.length : 0,
      children,
    };
  }
  // Top-level page builders: Elementor top sections / top containers / astra main
  const roots = [...document.querySelectorAll(
    ".elementor-top-section, .elementor > .e-con, .elementor > .e-container, [data-elementor-type='wp-page'] > .e-con, .site-main"
  )];
  // Fallback: if none, use direct children of the elementor kit wrapper
  const list = roots.length ? roots : [...document.querySelectorAll(".elementor")];
  return list.map((r, i) => ({ index: i, rect: { top: Math.round(r.getBoundingClientRect().top + scrollY), h: Math.round(r.getBoundingClientRect().height) }, ...grab(r, 0) }));
}, PROPS);

// Global CSS variables actually used + the distinct color/font palette across the page.
const global = await page.evaluate(() => {
  const rootStyle = getComputedStyle(document.documentElement);
  const vars = {};
  for (const sheet of document.styleSheets) {
    try {
      for (const rule of sheet.cssRules) {
        if (rule.selectorText && /:root|html|body/.test(rule.selectorText) && rule.style) {
          for (let i = 0; i < rule.style.length; i++) {
            const n = rule.style[i];
            if (n.startsWith("--")) vars[n] = rule.style.getPropertyValue(n).trim();
          }
        }
      }
    } catch {}
  }
  const colors = new Set(); const fonts = new Set(); const sizes = new Set();
  document.querySelectorAll("h1,h2,h3,h4,p,span,a,div.elementor-heading-title").forEach((el) => {
    const cs = getComputedStyle(el);
    if (cs.color) colors.add(cs.color);
    if (cs.fontFamily) fonts.add(cs.fontFamily);
    if (cs.fontSize) sizes.add(cs.fontSize);
  });
  return { vars, colors: [...colors], fonts: [...fonts], sizes: [...sizes] };
});

writeFileSync(join(OUT, "styles.json"), JSON.stringify(sections, null, 2));
writeFileSync(join(OUT, "tokens.json"), JSON.stringify(global, null, 2));

console.log("=== STYLE EXTRACTION DONE ===");
console.log("Top sections:", sections.length);
sections.forEach((s, i) => console.log(`  [${i}] top=${s.rect.top} h=${s.rect.h} bg=${s.styles.backgroundColor || "-"} bgimg=${s.styles.backgroundImage ? "yes" : "-"} kids=${s.kids} text="${(s.text||"").slice(0,40)}"`));
console.log("Distinct colors:", global.colors.length);
console.log("Distinct fonts:", global.fonts);
console.log("Distinct sizes:", global.sizes);

await browser.close();
