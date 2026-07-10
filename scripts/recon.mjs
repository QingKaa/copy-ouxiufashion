import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'fs';
import path from 'path';

const URL = 'https://ouxiufashion.com/';
const REF = 'docs/design-references/ouxiufashion';
const RES = 'docs/research/ouxiufashion';
mkdirSync(REF, { recursive: true });
mkdirSync(RES, { recursive: true });

const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true });
const page = await ctx.newPage();

const assetUrls = [];
page.on('response', resp => {
  const url = resp.url();
  const ct = resp.headers()['content-type'] || '';
  if (/image|video|font|svg/.test(ct) || /\.(png|jpg|jpeg|webp|gif|svg|mp4|webm|woff2?|ttf|eot)(\\?|$)/i.test(url)) {
    assetUrls.push({ url, ct, status: resp.status() });
  }
});

console.log('Navigating...');
await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(3000);

const title = await page.title();

await page.setViewportSize({ width: 1440, height: 900 });
await page.waitForTimeout(2000);
await page.screenshot({ path: path.join(REF, 'desktop-full.png'), fullPage: true });

await page.setViewportSize({ width: 390, height: 844 });
await page.waitForTimeout(2000);
await page.screenshot({ path: path.join(REF, 'mobile-full.png'), fullPage: true });

await page.setViewportSize({ width: 768, height: 1024 });
await page.waitForTimeout(1500);
await page.screenshot({ path: path.join(REF, 'tablet-full.png'), fullPage: true });

await page.setViewportSize({ width: 1440, height: 900 });
await page.waitForTimeout(1000);

const globalData = await page.evaluate(() => {
  const fonts = [];
  document.querySelectorAll('link[href*="fonts.googleapis"], link[href*="font"], style').forEach(l => {
    fonts.push(l.outerHTML.slice(0, 500));
  });
  const colors = new Set();
  const fontFamilies = new Set();
  [...document.querySelectorAll('*')].slice(0, 400).forEach(el => {
    const s = getComputedStyle(el);
    if (s.color && s.color !== 'rgba(0, 0, 0, 0)') colors.add(s.color);
    if (s.backgroundColor && s.backgroundColor !== 'rgba(0, 0, 0, 0)') colors.add(s.backgroundColor);
    if (s.fontFamily) fontFamilies.add(s.fontFamily);
  });
  const favicons = [...document.querySelectorAll('link[rel*="icon"], link[rel="manifest"], link[rel="apple-touch-icon"], meta[property*="og"], meta[name*="description"]')].map(l => ({ rel: l.rel || l.getAttribute('property') || l.getAttribute('name'), href: l.href || l.content }));
  return { title: document.title, lang: document.documentElement.lang, bodyBg: getComputedStyle(document.body).backgroundColor, bodyFont: getComputedStyle(document.body).fontFamily, fonts, colors: [...colors].slice(0, 60), fontFamilies: [...fontFamilies], favicons, htmlClasses: document.documentElement.className, bodyClasses: document.body.className, url: location.href };
});
writeFileSync(path.join(RES, 'global.json'), JSON.stringify(globalData, null, 2));

const html = await page.content();
writeFileSync(path.join(RES, 'page.html'), html);

const sectionInfo = await page.evaluate(() => {
  const candidates = document.querySelectorAll('header, section, footer, [class*="section"], [class*="hero"], [class*="banner"], main > div, main > section');
  const out = [];
  candidates.forEach((el, i) => {
    const r = el.getBoundingClientRect();
    if (r.height > 50 && r.width > 100) {
      out.push({ i, tag: el.tagName.toLowerCase(), classes: (el.className||'').toString().slice(0,120), top: Math.round(r.top + window.scrollY), height: Math.round(r.height), width: Math.round(r.width), childCount: el.children.length });
    }
  });
  return out;
});
writeFileSync(path.join(RES, 'sections.json'), JSON.stringify(sectionInfo, null, 2));
writeFileSync(path.join(RES, 'assets.json'), JSON.stringify(assetUrls, null, 2));

console.log('Title:', title);
console.log('Sections found:', sectionInfo.length);
console.log('Assets captured:', assetUrls.length);
console.log('HTML length:', html.length);
console.log('Colors:', globalData.colors.length);
console.log('FontFamilies:', globalData.fontFamilies.length);

await browser.close();
console.log('RECON_DONE');
