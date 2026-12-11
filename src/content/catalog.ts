import data from "./catalog.generated.json";
import type { Faq } from "./services";

/**
 * Product catalog generated from V & A Flooring's supplied product data (November 2026) by
 * scripts/catalog/transform.py. Only records from each brand's own catalog are included (no
 * third-party resale listings), without prices or stock. Product images are the manufacturers'
 * own images, loaded from their servers.
 *
 * The full lists live in public/catalog/<category>.json and are loaded by the catalog browser;
 * this file holds brand summaries and a few featured items per brand for server-rendered pages.
 */

export type CatalogCategory = "hardwood" | "laminate" | "vinyl" | "tile" | "carpet";

export type CatalogItem = {
  id: string;
  /** Brand slug. */
  b: string;
  c: CatalogCategory;
  /** Product / color name. */
  t: string;
  /** Manufacturer image; missing when the supplied photo was not specific to this floor. */
  img?: string;
  /** Collection. */
  col?: string;
  sku?: string;
  /** Specifications as published by the manufacturer. */
  s?: Record<string, string>;
};

export type CatalogBrand = {
  slug: string;
  name: string;
  city: string;
  distributor: string | null;
  /** Mohawk Flooring and Shaw Floors (national manufacturers, from their own catalog import). */
  national?: boolean;
  count: number;
  categories: Partial<Record<CatalogCategory, number>>;
  collections: string[];
  featured: CatalogItem[];
};

export const catalog = data as unknown as {
  asOf: string;
  total: number;
  byCategory: Record<CatalogCategory, number>;
  brands: CatalogBrand[];
};

export const catalogCategories: { key: CatalogCategory; label: string; productSlug: string }[] = [
  { key: "hardwood", label: "Hardwood", productSlug: "hardwood-flooring" },
  { key: "vinyl", label: "Vinyl & LVP", productSlug: "vinyl-lvp-flooring" },
  { key: "laminate", label: "Laminate", productSlug: "laminate-flooring" },
  { key: "tile", label: "Tile", productSlug: "tile" },
  { key: "carpet", label: "Carpet", productSlug: "carpet" },
];
export const categoryLabel = (c: CatalogCategory) => catalogCategories.find((x) => x.key === c)?.label ?? c;

export const catalogHref = (opts: { category?: CatalogCategory; brand?: string } = {}) => {
  const q = new URLSearchParams();
  if (opts.category) q.set("category", opts.category);
  if (opts.brand) q.set("brand", opts.brand);
  const s = q.toString();
  return `/products/catalog${s ? `?${s}` : ""}`;
};
export const brandHref = (slug: string) => `/products/brands/${slug}`;
export const getBrand = (slug: string) => catalog.brands.find((b) => b.slug === slug);
export const brandsFor = (c: CatalogCategory) =>
  catalog.brands.filter((b) => (b.categories[c] ?? 0) > 0).sort((a, b) => (b.categories[c] ?? 0) - (a.categories[c] ?? 0));

/** Text for the estimate form when a customer asks about a specific floor. */
export const inquiryText = (item: CatalogItem, brandName: string) =>
  [brandName, item.col, item.t, item.sku ? `(${item.sku})` : ""].filter(Boolean).join(" – ");

/** Short spec line for cards: width · thickness · wear layer. */
export const specLine = (s?: Record<string, string>) =>
  s
    ? [s.Colors ? `${s.Colors} ${s.Colors === "1" ? "color" : "colors"}` : "", ...["Width", "Thickness", "Wear layer", "Species", "Fiber"].map((k) => s[k])]
        .filter(Boolean)
        .slice(0, 3)
        .join(" · ")
    : "";

/** "Pacoima, CA"; regions are shown as given. */
export const placeOf = (b: CatalogBrand) => (/california|, [A-Z]{2}$/i.test(b.city) ? b.city : `${b.city}, CA`);

/** Mix brands (one from each in turn) so a combined list doesn't open on a single manufacturer; floors with photos first. */
export function interleave(list: CatalogItem[]) {
  const groups = new Map<string, CatalogItem[]>();
  for (const it of list) groups.set(it.b, [...(groups.get(it.b) ?? []), it]);
  const queues = [...groups.values()];
  const out: CatalogItem[] = [];
  for (let i = 0; out.length < list.length; i++) for (const q of queues) if (q[i]) out.push(q[i]);
  return [...out.filter((x) => x.img), ...out.filter((x) => !x.img)];
}

/** "hardwood, vinyl & LVP and tile" */
export const typeList = (b: CatalogBrand) => {
  const t = catalogCategories.filter((c) => (b.categories[c.key] ?? 0) > 0).map((c) => (c.key === "vinyl" ? "vinyl & LVP" : c.label.toLowerCase()));
  return t.length > 1 ? `${t.slice(0, -1).join(", ")} and ${t.at(-1)}` : t[0] ?? "";
};

/** "floors", or "products" when a brand's listings include carpet styles. */
export const unitOf = (b: CatalogBrand, n = b.count) =>
  (b.categories.carpet ? (n === 1 ? "product" : "products") : n === 1 ? "floor" : "floors");

/** Short manufacturer names used in site copy ("Mohawk", "Shaw") mapped to their catalog brand pages. */
const nationalSlugs: Record<string, string> = { Mohawk: "mohawk-flooring", Shaw: "shaw-floors" };
export const nationalBrand = (name: string) => (nationalSlugs[name] ? getBrand(nationalSlugs[name]) : undefined);
/** Brands from the regional/independent catalog (everything except Mohawk and Shaw). */
export const regionalBrands = catalog.brands.filter((b) => !b.national);
/** Total distinct brands: every catalog brand plus named manufacturers without catalog listings. */
export const brandTotal = (named: readonly string[]) => catalog.brands.length + named.filter((n) => !nationalBrand(n)).length;
/** Named manufacturers that have no catalog listing (shown as text only). */
export const unlistedBrands = (named: readonly string[]) => named.filter((n) => !nationalBrand(n));

const fmt = (n: number) => n.toLocaleString("en-US");

/** Q&A for the catalog page (also published as FAQPage data and in llms-full.txt). */
export const catalogFaqs = (): Faq[] => [
  {
    q: "How many flooring products can I browse on your website?",
    a: `Our online catalog lists ${fmt(catalog.total)} products from ${catalog.brands.length} manufacturers, including Mohawk Flooring and Shaw Floors: ${fmt(catalog.byCategory.hardwood)} hardwood, ${fmt(catalog.byCategory.vinyl)} vinyl and LVP, ${fmt(catalog.byCategory.laminate)} laminate and ${fmt(catalog.byCategory.tile)} tile floors, plus ${fmt(catalog.byCategory.carpet)} carpet styles, each offered in several colors. Engineered Floors products are available through our showroom.`,
  },
  {
    q: "Are the floors in the catalog in stock?",
    a: "The catalog shows floors we can supply, using each manufacturer’s published names, photos and specifications. We confirm current availability, colors and pricing when you ask about a floor, before you order.",
  },
  {
    q: "Can you install the floors in the catalog?",
    a: "Yes. V & A Flooring Inc is a licensed California flooring contractor (CSLB #866991) with its own installation crews, and we install the floors we sell across Los Angeles, Orange and Ventura counties.",
  },
  {
    q: "How do I get samples or a price for a floor I found online?",
    a: "Select “Ask about this floor” on any product. The estimate form opens with the floor already filled in. Tell us the rooms and approximate size, and we’ll follow up about samples, pricing and installation. You can also visit our Sun Valley showroom.",
  },
];

/** Q&A for a brand page. */
export const brandFaqs = (b: CatalogBrand): Faq[] => [
  ...(b.slug === "shaw-floors"
    ? [
        {
          q: "Is V & A Flooring an authorized Shaw Floors retailer?",
          a: "Yes. V & A Flooring Inc has a direct account with Shaw Floors and is listed in Shaw’s Where to Buy store locator on shawfloors.com for Sun Valley, CA 91352, with installation, measuring, sample ship/pickup and showroom services. We order Shaw hardwood, luxury vinyl, laminate, carpet and tile directly from Shaw and install it with our own crews.",
        },
        {
          q: "Where can I see Shaw Floors samples in Los Angeles?",
          a: "At our showroom and warehouse at 10945 Pendleton St, Sun Valley, CA 91352, in the San Fernando Valley. We can also bring Shaw samples to your home or project. Tell us the collections you’re considering when you book.",
        },
      ]
    : []),
  {
    q: `Does V & A Flooring sell ${b.name} flooring?`,
    a: `Yes. ${b.slug === "shaw-floors" ? "V & A Flooring Inc is an authorized Shaw Floors retailer with a direct Shaw account. " : ""}We supply ${b.name} ${typeList(b)} flooring from our showroom and warehouse in Sun Valley, Los Angeles. Our online catalog lists ${fmt(b.count)} ${b.name} ${unitOf(b)}${b.collections.length ? `, including the ${b.collections.slice(0, 3).join(", ")} collections` : ""}.`,
  },
  {
    q: `Can you install ${b.name} floors?`,
    a: `Yes. Our own crews install ${b.name} floors for homes, ADUs, multifamily, hotel and commercial projects across Los Angeles, Orange and Ventura counties, following the manufacturer’s installation requirements.`,
  },
  {
    q: `Where is ${b.name} based?`,
    a: `${b.name} is based in ${placeOf(b)}${b.distributor ? ` and is distributed by ${b.distributor}` : ""}. Ask us to confirm current colors, availability and pricing for any ${b.name} product.`,
  },
];
