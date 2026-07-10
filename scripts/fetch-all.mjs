// Single-pass fetcher: one WAF-trusted browser session that (1) dumps computed
// styles/tokens, (2) downloads every displayed image via the page context, and
// (3) refreshes screenshots. Run ONCE — don't hammer the WAF.
import { chromium } from "playwright";
import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const OUT = join(ROOT, "docs", "research", "ouxiufashion");
const IMG = join(ROOT, "public", "images");
const SEO = join(ROOT, "public", "seo");
const VID = join(ROOT, "public", "videos");
[OUT, IMG, join(IMG, "products"), join(IMG, "steps"), join(IMG, "brands"), SEO, VID].forEach((d) => mkdirSync(d, { recursive: true }));

const TARGET = "https://ouxiufashion.com/";

const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ userAgent: "curl/8.0", viewport: { width: 1440, height: 900 }, acceptDownloads: false });
const page = await ctx.newPage();

console.log("loading...");
await page.goto(TARGET, { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(3000);

// Scroll fully to trigger lazy loads.
const totalH = await page.evaluate(() => document.body.scrollHeight);
console.log("page height:", totalH);
for (let y = 0; y <= totalH; y += 700) {
  await page.evaluate((s) => window.scrollTo(0, s), y);
  await page.waitForTimeout(120);
}
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(800);

const bodyLen = await page.evaluate(() => document.body.innerText.length);
console.log("body text length:", bodyLen);
if (bodyLen < 3000) {
  // WAF is serving the SiteGround captcha challenge — abort cleanly so we
  // never write captcha-page garbage or clobber reference screenshots.
  console.log("!! WAF captcha detected — aborting (no files written). Retry later from a non-blocked IP.");
  await browser.close();
  process.exit(0);
}

// ---- collect displayed image urls (currentSrc + background + <video> poster/src) ----
const imgs = await page.evaluate(() => {
  const fix = (u) => (u && u.startsWith("http") ? u : u ? window.location.origin + u : u);
  const out = [];
  document.querySelectorAll("img").forEach((i) => {
    const s = i.currentSrc || i.src;
    if (s && !s.startsWith("data:")) out.push({ url: fix(s), w: i.naturalWidth, h: i.naturalHeight, alt: i.alt, cls: (i.className||"").split(" ").slice(0,2).join(" ") });
  });
  document.querySelectorAll("*").forEach((el) => {
    const bg = getComputedStyle(el).backgroundImage;
    if (bg && bg !== "none") {
      const m = bg.match(/url\(["']?(.*?)["']?\)/);
      if (m && m[1] && !m[1].startsWith("data:")) out.push({ url: fix(m[1]), w: 0, h: 0, alt: "bg", cls: (el.className||"").toString().split(" ").slice(0,2).join(" ") });
    }
  });
  document.querySelectorAll("video").forEach((v) => {
    out.push({ url: fix(v.poster), w: 0, h: 0, alt: "poster" });
    v.querySelectorAll("source").forEach((s) => out.push({ url: fix(s.src), w: 0, h: 0, alt: "video-src" }));
  });
  return out.filter((o) => o.url && /\.(png|jpe?g|gif|webp|svg|avif|mp4|webm)$/i.test(o.url));
});
console.log("displayed media found:", imgs.length);

// ---- dedupe by exact url ----
const byUrl = new Map();
imgs.forEach((o) => { if (!byUrl.has(o.url)) byUrl.set(o.url, o); });
let manifest = [...byUrl.values()];

// ---- classify into folders + pick a clean local name ----
function classify(u) {
  const name = u.split("/").pop().split("?")[0];
  let dir = "";
  if (/step\d/i.test(name)) dir = "steps";
  else if (/^(Untitled|G-0|Acolade|Candies|Anne-Klein|cropped)/i.test(name)) dir = "brands";
  else if (/logo|cropped/i.test(name)) dir = "";
  else dir = "products";
  return { dir, name };
}

// ---- download via WAF-trusted page request (shares cookies) ----
let ok = 0, fail = 0;
const downloaded = {};
for (const item of manifest) {
  const { dir, name } = classify(item.url);
  const outDir = dir ? join(IMG, dir) : IMG;
  const outPath = join(outDir, name);
  if (existsSync(outPath)) { downloaded[item.url] = `/images/${dir ? dir + "/" : ""}${name}`; continue; }
  try {
    const resp = await page.request.get(item.url, { timeout: 20000 });
    if (resp.ok()) {
      writeFileSync(outPath, await resp.body());
      downloaded[item.url] = `/images/${dir ? dir + "/" : ""}${name}`;
      ok++;
    } else { fail++; }
  } catch { fail++; }
}
console.log(`downloaded ok=${ok} fail=${fail}`);

// favicons
for (const f of ["cropped-2022040209440165250d.jpg", "cropped-2022040209440165250d-100x100.jpg"]) {
  try {
    const r = await page.request.get(`https://ouxiufashion.com/wp-content/uploads/2025/07/${f}`, { timeout: 15000 });
    if (r.ok()) writeFileSync(join(SEO, f.includes("100") ? "favicon-100.jpg" : "favicon.jpg"), await r.body());
  } catch {}
}

// ---- computed styles + tokens dump ----
const PROPS = ["fontSize","fontWeight","fontFamily","lineHeight","letterSpacing","color","textAlign","textTransform","backgroundColor","backgroundImage","backgroundSize","padding","paddingTop","paddingBottom","paddingLeft","paddingRight","margin","marginTop","marginBottom","width","height","maxWidth","minHeight","display","flexDirection","justifyContent","alignItems","gap","flexWrap","gridTemplateColumns","borderRadius","borderTopWidth","borderBottomWidth","borderColor","boxShadow","overflow","position","top","bottom","left","right","zIndex","opacity","transform","transition","objectFit"];
const sections = await page.evaluate((props) => {
  const KEEP = (v) => v && v !== "none" && v !== "normal" && v !== "auto" && v !== "0px" && v !== "rgba(0, 0, 0, 0)";
  function grab(el, depth) {
    const cs = getComputedStyle(el);
    const styles = {};
    props.forEach((p) => { const v = cs[p]; if (KEEP(v)) styles[p] = v; });
    const text = el.childNodes.length === 1 && el.childNodes[0].nodeType === 3 ? el.textContent.trim().slice(0,160) : null;
    let children = [];
    if (depth < 4) children = [...el.children].slice(0, 30).map((c) => grab(c, depth+1)).filter(Boolean);
    return { tag: el.tagName.toLowerCase(), cls: (el.className?.toString().split(" ")||[]).slice(0,4).join(" "), text, styles, kids: children.length, children };
  }
  const roots = [...document.querySelectorAll(".elementor-top-section, [data-elementor-type='wp-page'] > .e-con, .elementor > .e-con, .site-main")];
  const list = roots.length ? roots : [...document.querySelectorAll(".elementor")];
  return list.map((r,i)=>({ index:i, top: Math.round(r.getBoundingClientRect().top + scrollY), h: Math.round(r.getBoundingClientRect().height), ...grab(r,0) }));
}, PROPS);

const tokens = await page.evaluate(() => {
  const colors = new Set(), fonts = new Set(), sizes = new Set();
  document.querySelectorAll("h1,h2,h3,h4,p,span,a,div.elementor-heading-title").forEach((el) => {
    const cs = getComputedStyle(el);
    colors.add(cs.color); fonts.add(cs.fontFamily); sizes.add(cs.fontSize);
  });
  return { colors:[...colors], fonts:[...fonts], sizes:[...sizes] };
});

writeFileSync(join(OUT, "styles.json"), JSON.stringify(sections, null, 2));
writeFileSync(join(OUT, "tokens.json"), JSON.stringify(tokens, null, 2));
writeFileSync(join(OUT, "manifest.json"), JSON.stringify(downloaded, null, 2));

// ---- screenshots: full desktop + per-section ----
const REF = join(ROOT, "docs", "design-references", "ouxiufashion");
mkdirSync(REF, { recursive: true });
await page.screenshot({ path: join(REF, "home-desktop-full.png"), fullPage: true });
console.log("screenshot: home-desktop-full.png");

await browser.close();
console.log("=== DONE. sections:", sections.length, "media:", manifest.length, "===");
