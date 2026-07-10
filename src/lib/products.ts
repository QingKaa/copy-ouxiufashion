// Mock product catalog for the OuXiu shop + product-detail pages.
// The live site is a B2B catalog: captured CSS hides prices & add-to-cart
// (.single_add_to_cart_button, .ast-on-card-button { display:none }), so
// products carry image + name + category + inquiry CTA — no price.
//
// SKUs mirror the captured image filenames (home-images.json). Product photos
// are pending the SiteGround WAF; cards fall back to the brand gradient.
export type ProductSpec = { label: string; value: string };

export type Product = {
  slug: string;
  name: string;
  sku: string;
  category: CategorySlug;
  img: string;
  gallery: string[];
  shortDescription: string;
  description: string;
  specs: ProductSpec[];
  featured?: boolean;
};

export type CategorySlug = "lingerie" | "athleisure" | "fashion-wear" | "accessories";

export const CATEGORIES: { slug: CategorySlug | "all"; label: string }[] = [
  { slug: "all", label: "All Products" },
  { slug: "lingerie", label: "Lingerie" },
  { slug: "athleisure", label: "Athleisure" },
  { slug: "fashion-wear", label: "Fashion Wear" },
  { slug: "accessories", label: "Accessories" },
];

export const CATEGORY_LABEL: Record<CategorySlug, string> = {
  lingerie: "Lingerie",
  athleisure: "Athleisure",
  "fashion-wear": "Fashion Wear",
  accessories: "Accessories",
};

const REAL = "/images/products/4240003_90634-f-01-1024x1024.png";

export const PRODUCTS: Product[] = [
  {
    slug: "0263",
    name: "Seamless Molded Bralette",
    sku: "0263 · 4240003",
    category: "lingerie",
    img: REAL,
    gallery: [REAL, "/images/products/0263-2.png", "/images/products/0263-3.png"],
    shortDescription:
      "Free-cut fused seamless bralette knit on Italian Santoni machines — wire-free support with a second-skin feel.",
    description:
      "Engineered on our Santoni seamless knitting line in Shantou, this molded bralette uses a free-cut fused construction that eliminates bulky seams and elastics. The result is a featherlight, wire-free silhouette with targeted zoned support. Available in cup sizes B–D with custom colorways, GSM, and private-label packaging.",
    specs: [
      { label: "Category", value: "Lingerie / Seamless" },
      { label: "Knit", value: "Santoni seamless (Italy)" },
      { label: "Construction", value: "Free-cut fused, wire-free" },
      { label: "Sizes", value: "B / C / D" },
      { label: "MOQ", value: "Flexible — inquire" },
      { label: "Origin", value: "Shantou, China" },
    ],
    featured: true,
  },
  {
    slug: "sm2231",
    name: "Seamless Sports Set",
    sku: "SM2231",
    category: "athleisure",
    img: "/images/products/sm2231.png",
    gallery: ["/images/products/sm2231.png"],
    shortDescription: "Four-way stretch seamless top + legging set with moisture-wicking yarns.",
    description:
      "A matching athleisure set knit seamlessly for zero-chafe comfort during training. Moisture-management yarns and a compressive fit make it ideal for activewear brands seeking performance and clean aesthetics.",
    specs: [
      { label: "Category", value: "Athleisure" },
      { label: "Fabric", value: "Seamless nylon/spandex" },
      { label: "Set", value: "Top + legging" },
      { label: "MOQ", value: "Flexible — inquire" },
    ],
  },
  {
    slug: "al2902",
    name: "Ribbed Knit Dress",
    sku: "AL2902",
    category: "fashion-wear",
    img: "/images/products/al2902.png",
    gallery: ["/images/products/al2902.png"],
    shortDescription: "Body-contouring ribbed knit dress with a refined drape.",
    description:
      "Cut-and-sew from our Bangladesh partner facility, this ribbed knit dress combines cost-efficient mass production with a flattering body-contouring fit. OEKO-TEX certified materials.",
    specs: [
      { label: "Category", value: "Fashion Wear" },
      { label: "Construction", value: "Cut-and-sew" },
      { label: "Certification", value: "OEKO-TEX" },
      { label: "Origin", value: "Dhaka, Bangladesh" },
    ],
  },
  {
    slug: "lx-107",
    name: "Everyday Brief Pack",
    sku: "Untitled-1-07",
    category: "lingerie",
    img: "/images/products/untitled-1-07.png",
    gallery: ["/images/products/untitled-1-07.png"],
    shortDescription: "Free-cut fused everyday briefs — no dig, no visible panty line.",
    description:
      "Part of our free-cut fused innerwear line, these everyday briefs deliver a seam-free, no-VPL finish with soft stretch recovery. Pairs with the 0263 bralette.",
    specs: [
      { label: "Category", value: "Lingerie" },
      { label: "Construction", value: "Free-cut fused" },
      { label: "Sizes", value: "S–XL" },
    ],
  },
  {
    slug: "ath-310",
    name: "High-Rise Compression Legging",
    sku: "Untitled-1-31",
    category: "athleisure",
    img: "/images/products/untitled-1-31.png",
    gallery: ["/images/products/untitled-1-31.png"],
    shortDescription: "Squat-proof high-rise legging with a wide bonded waistband.",
    description:
      "Designed for high-intensity training, this compression legging features a bonded waistband that stays put and a squat-proof opacity test at every size.",
    specs: [
      { label: "Category", value: "Athleisure" },
      { label: "Waist", value: "Bonded high-rise" },
      { label: "Sizes", value: "XS–XL" },
    ],
  },
  {
    slug: "fw-12",
    name: "Relaxed Knit Top",
    sku: "Untitled-1-12",
    category: "fashion-wear",
    img: "/images/products/untitled-1-12.png",
    gallery: ["/images/products/untitled-1-12.png"],
    shortDescription: "Soft-hand relaxed-fit knit top for everyday wardrobing.",
    description:
      "A versatile relaxed-fit top suitable for capsule collections. Available in multiple gauges and seasonal colorways.",
    specs: [{ label: "Category", value: "Fashion Wear" }],
  },
  {
    slug: "acc-20",
    name: "Scrunch Hair Set",
    sku: "Untitled-1-20",
    category: "accessories",
    img: "/images/products/untitled-1-20.png",
    gallery: ["/images/products/untitled-1-20.png"],
    shortDescription: "Silk-feel scrunchies — gentle hold, no creasing.",
    description:
      "Coordinating accessories to round out a collection. Silk-feel satin with elastic core, available in matched brand colorways.",
    specs: [{ label: "Category", value: "Accessories" }],
  },
  {
    slug: "acc-33",
    name: "Bonded Headband",
    sku: "Untitled-1-33",
    category: "accessories",
    img: "/images/products/untitled-1-33.png",
    gallery: ["/images/products/untitled-1-33.png"],
    shortDescription: "Non-slip bonded headband with seamless edges.",
    description: "A non-slip, seamless-edge headband — a natural upsell to any activewear or lingerie line.",
    specs: [{ label: "Category", value: "Accessories" }],
  },
  {
    slug: "lx-22",
    name: "Lace-Edge Bralette",
    sku: "Untitled-1-22",
    category: "lingerie",
    img: "/images/products/untitled-1-22.png",
    gallery: ["/images/products/untitled-1-22.png"],
    shortDescription: "Delicate lace-edge bralette with soft molded cups.",
    description: "A romantic lace-edge bralette combining our seamless body with a lace trim finish.",
    specs: [{ label: "Category", value: "Lingerie" }],
  },
  {
    slug: "ath-16",
    name: "Cropped Training Top",
    sku: "Untitled-1-16",
    category: "athleisure",
    img: "/images/products/untitled-1-16.png",
    gallery: ["/images/products/untitled-1-16.png"],
    shortDescription: "Cropped seamless top with racerback ventilation zones.",
    description: "Zoned ventilation and a cropped length built for studio and gym.",
    specs: [{ label: "Category", value: "Athleisure" }],
  },
  {
    slug: "fw-05",
    name: "Drape-Front Cardigan",
    sku: "Untitled-1-05",
    category: "fashion-wear",
    img: "/images/products/untitled-1-05.png",
    gallery: ["/images/products/untitled-1-05.png"],
    shortDescription: "Lightweight drape-front cardigan for layering.",
    description: "A trans-seasonal layering piece with an open drape front and soft hand.",
    specs: [{ label: "Category", value: "Fashion Wear" }],
  },
  {
    slug: "ath-30",
    name: "Bike-Short",
    sku: "Untitled-1-30",
    category: "athleisure",
    img: "/images/products/untitled-1-30.png",
    gallery: ["/images/products/untitled-1-30.png"],
    shortDescription: "8\" seamless bike-short with a smoothing waistband.",
    description: "A wardrobe-staple bike-short length with a smoothing, stay-put waistband.",
    specs: [{ label: "Category", value: "Athleisure" }],
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(cat: string): Product[] {
  if (!cat || cat === "all") return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === cat);
}

export function getRelated(product: Product, count = 4): Product[] {
  return PRODUCTS.filter((p) => p.slug !== product.slug && p.category === product.category)
    .concat(PRODUCTS.filter((p) => p.slug !== product.slug))
    .slice(0, count);
}
