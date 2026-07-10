// All site content for ouxiufashion.com clone, centralized & typed.
// Source: captured page text + headings (docs/research/ouxiufashion/).

export type NavChild = { label: string; href: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

const SITE = "https://ouxiufashion.com";
export { SITE as SITE_URL };

export const NAV: NavItem[] = [
  {
    label: "Products",
    href: "/shop",
    children: [
      { label: "Lingerie", href: "/shop?cat=lingerie" },
      { label: "Fashion Wear", href: "/shop?cat=fashion-wear" },
      { label: "Athleisure", href: "/shop?cat=athleisure" },
      { label: "Accessories", href: "/shop?cat=accessories" },
    ],
  },
  { label: "Services", href: "/#services" },
  { label: "About Us", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export const PRODUCT_CATEGORIES = [
  { name: "Lingerie", href: "/shop?cat=lingerie", img: "/images/products/4240003_90634-f-01-1024x1024.png" },
  { name: "Athleisure", href: "/shop?cat=athleisure", img: "/images/categories/athleisure.jpg" },
  { name: "Fashion Wear", href: "/shop?cat=fashion-wear", img: "/images/categories/fashion-wear.jpg" },
  { name: "Accessories", href: "/shop?cat=accessories", img: "/images/categories/accessories.jpg" },
];

export const END_TO_END = [
  { n: 1, title: "Trend and Market Analysis" },
  { n: 2, title: "Product Planning and Concept Design" },
  { n: 3, title: "Material Sourcing (China/Bangladesh)" },
  { n: 4, title: "Sampling and Prototyping" },
  { n: 5, title: "Bulk Production with Cost-efficiency" },
  { n: 6, title: "Quality Assurance (Final Inspection)" },
  { n: 7, title: "Logistics Coordination" },
  { n: 8, title: "Post-shipment Follow-up" },
];

export const PARTNERS = [
  "Charlotte Russe", "Anne Klein", "Acolade", "Candies", "G-01", "G-02",
  "Lula Lua", "Undone", "Mica", "Bella", "Violeta", "Nuit",
];

export const PROCESS = [
  { step: 1, title: "Design Brief and Tech Pack Finalization", desc: "Confirm specifications, artwork, materials, and trims.", img: "/images/steps/step1.jpg" },
  { step: 2, title: "Material Sourcing and Lab Dips", desc: "Fabric and accessory selection, lab dips, and strike-offs.", img: "/images/steps/step2.jpg" },
  { step: 3, title: "Sampling and Prototype Approval", desc: "CAD pattern making, proto sample, fit sample, and size set.", img: "/images/steps/step3.jpg" },
  { step: 4, title: "Pre-production QC and Fitting", desc: "Final confirmation of sample, labeling, and packaging.", img: "/images/steps/step4.jpg" },
  { step: 5, title: "Bulk Fabric Cutting (Auto-Cutter/Manual)", desc: "Material inspection → Spreading → CAD-based cutting.", img: "/images/steps/step5.jpg" },
  { step: 6, title: "Stitching", desc: "Depending on item: Traditional cut-and-sew and Seamless knitting (Santoni system).", img: "/images/steps/step6.jpg" },
  { step: 7, title: "In-line QC & Final Inspection (AQL Standards)", desc: "Continuous inspection during production + final QC.", img: "/images/steps/step7.jpg" },
  { step: 8, title: "Packing & Metal Detection", desc: "Ironing, trimming, folding, labeling, polybag and carton packing.", img: "/images/steps/step8.jpg" },
  { step: 9, title: "Logistics Dispatch", desc: "Booking, documentation, and shipment to destination.", img: "/images/steps/step9.jpg" },
];

export type Office = {
  region: string;
  title: string;
  lines: string[];
  contact?: string;
  phone?: string;
  email?: string;
};

export const KEY_OFFICES: Office[] = [
  {
    region: "China",
    title: "Global Business Office (China)",
    lines: ["310, 3rd Fl., Block A, Qunxing Bldg.", "488, Xingye-lu, Nancun, Panyu", "Guangzhou 511458, China"],
    contact: "Mr. Bruno Park",
    phone: "+82 10 2729 0001",
    email: "brunopark7@163.com",
  },
  {
    region: "Bangladesh",
    title: "South Asia Office (Bangladesh)",
    lines: ["Flat # A-3, House # 68, Road # 03", "Sector # 14, Uttara, Dhaka -1230", "Bangladesh"],
    contact: "Mr. Syed Kamruzzaman (Mithu)",
    phone: "+88 01819 247446",
    email: "mithu.zaman68@gmail.com",
  },
];

export const OTHER_OFFICES: Office[] = [
  {
    region: "China",
    title: "Head Office (Guangzhou, China)",
    lines: ["509, 2dong, 35hao, Jinlong-lu", "Nansha-qu, Guangzhou 511458, China"],
  },
  {
    region: "China",
    title: "Yiwu Office (China)",
    lines: ["3rd fl., 1danyuan, 28dong", "Gongdatang 2qu, Yiwu, Zhejiang 322000, China"],
  },
  {
    region: "China",
    title: "Shantou Office (China)",
    lines: ["1~2, Qunloupujian, Shangbagongyu1-qi", "Gurao, Ghaoyang, Shantou", "Guangdong 515159, China"],
  },
];

export const CHINA_BLURB =
  "Headquartered in Guangzhou, China, OUXIU operates dedicated partner factories in Yiwu and Shantou, focusing on high-performance and premium quality apparel. We specialize in seamless garments using Italian Santoni machines and have developed advanced capabilities in producing free-cut fused women’s innerwear (bras and panties), which is seeing rapidly growing global demand.";

export const BANGLADESH_BLURB =
  "Since 2025, OUXIU has established an overseas office in Dhaka, Bangladesh. There, we collaborate with BSCI and OEKO-TEX certified partner factories to support high-volume, sewing-based manufacturing. With a skilled workforce and strong cost competitiveness, we excel in casualwear and sportswear production—offering flexibility in MOQ, fast turnaround times, and high-quality mass production.";
