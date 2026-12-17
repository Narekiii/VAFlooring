/**
 * Installed "starting from" prices for Shaw Floors (material + installation labor), Los Angeles area.
 *
 * Prices come from V & A Flooring Inc (December 2026). They are starting prices, not quotes: the final
 * price depends on the product, the area and the subfloor. Keep the wording "starting from" everywhere,
 * and send people to the phone or the estimate form for anything more specific.
 *
 * Only these five types have published prices. Laminate, sheet vinyl and luxury vinyl tile have none:
 * pages for those show "call for pricing" instead of a number.
 */

import { business } from "@/content/site";
import type { CatalogCategory } from "@/content/catalog";
import { siteUrl } from "@/lib/seo";
import { productNoun, type ShawSeries } from "@/lib/shaw-collections";

export const PRICES_AS_OF = "2026-12-17";
export const PRICES_AS_OF_LABEL = "December 2026";
export const SHAW_PRICES_PATH = "/products/brands/shaw-floors/prices";

export type ShawPriceKey = "carpet" | "lvp" | "engineered-wood" | "tile" | "carpet-tile";

export type ShawPrice = {
  key: ShawPriceKey;
  /** Short label: "Shaw carpet". */
  label: string;
  /** Plural for sentences: "Shaw carpet", "Shaw luxury vinyl plank (LVP)". */
  long: string;
  /** Installed price per square foot, material + labor, in USD. */
  price: number;
  /** Catalog type this price covers, for links to collections. */
  category: CatalogCategory | null;
  blurb: string;
};

export const SHAW_PRICES: ShawPrice[] = [
  {
    key: "carpet",
    label: "Carpet",
    long: "Shaw carpet",
    price: 2.75,
    category: "carpet",
    blurb: "Broadloom carpet for bedrooms, family rooms, stairs and rental units.",
  },
  {
    key: "carpet-tile",
    label: "Carpet Tile",
    long: "Shaw carpet tile",
    price: 3.5,
    category: null,
    blurb: "Modular carpet squares for offices, common areas and spaces where single tiles may need replacing.",
  },
  {
    key: "lvp",
    label: "Luxury Vinyl Plank (LVP)",
    long: "Shaw luxury vinyl plank (LVP)",
    price: 3.65,
    category: "vinyl",
    blurb: "SPC, WPC and glue-down vinyl planks for whole homes, kitchens and rental turnovers.",
  },
  {
    key: "engineered-wood",
    label: "Engineered Hardwood",
    long: "Shaw engineered hardwood",
    price: 9,
    category: "hardwood",
    blurb: "Real wood top layer over a multi-ply core, in hickory, white oak, red oak, maple and more.",
  },
  {
    key: "tile",
    label: "Tile",
    long: "Shaw tile",
    price: 9.5,
    category: "tile",
    blurb: "Porcelain, ceramic and natural stone tile for floors, showers, backsplashes and walls.",
  },
];

export const money = (n: number) => `$${n.toFixed(2)}`;
export const perSqFt = (p: ShawPrice) => `${money(p.price)} per sq ft`;
export const priceLine = (p: ShawPrice) => `${p.long}: installed from ${money(p.price)} per sq ft (material + labor)`;
export const getShawPrice = (key: ShawPriceKey) => SHAW_PRICES.find((p) => p.key === key)!;

/** The starting price that applies to a collection, or null (laminate, sheet vinyl, vinyl tile). */
export function seriesPrice(s: ShawSeries): ShawPrice | null {
  if (s.category === "carpet") return getShawPrice("carpet");
  if (s.category === "hardwood") return getShawPrice("engineered-wood");
  if (s.category === "tile") return getShawPrice("tile");
  if (s.category === "vinyl") return productNoun(s) === "Luxury Vinyl Plank" ? getShawPrice("lvp") : null;
  return null;
}

/** "250 sq ft at $3.65 = $912.50": example totals at the starting price (arithmetic only, not a quote). */
export const EXAMPLE_AREAS = [250, 500, 1000];
export const exampleTotal = (p: ShawPrice, area: number) =>
  (Math.round(p.price * area * 100) / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

export const PRICE_NOTE =
  "Starting prices for Shaw material and installation labor in the Los Angeles area. Your price depends on the collection you choose, the size and layout of the area, stairs, trims and the condition of the subfloor.";

export const CALL_LINE = business.phone
  ? `For details or an exact price, call ${business.phone} or request an estimate.`
  : "For details or an exact price, request an estimate.";

/* ---------- structured data ---------- */

const orgRef = () => (siteUrl() ? { "@id": `${siteUrl()}/#organization` } : { "@type": "HomeAndConstructionBusiness", name: business.name });

const areaServed = [
  { "@type": "City", name: "Los Angeles", containedInPlace: { "@type": "State", name: "California" } },
  { "@type": "AdministrativeArea", name: "Los Angeles County" },
  { "@type": "AdministrativeArea", name: "Orange County" },
  { "@type": "AdministrativeArea", name: "Ventura County" },
];

function offer(p: ShawPrice, url?: string) {
  return {
    "@type": "Offer",
    name: `${p.long}, installed (material + labor)`,
    description: `${p.blurb} Starting price, installed, in the Los Angeles area.`,
    ...(url ? { url } : {}),
    priceCurrency: "USD",
    price: p.price.toFixed(2),
    areaServed,
    seller: orgRef(),
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      priceCurrency: "USD",
      price: p.price.toFixed(2),
      minPrice: p.price.toFixed(2),
      unitCode: "FTK",
      unitText: "sq ft",
      referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "FTK", unitText: "square foot" },
      valueAddedTaxIncluded: false,
      description: "Starting price per square foot, material and installation labor",
    },
    itemOffered: {
      "@type": "Service",
      name: `${p.long} supply and installation`,
      serviceType: "Flooring installation",
      brand: { "@type": "Brand", name: "Shaw Floors" },
      provider: orgRef(),
      areaServed,
    },
  };
}

/** Service node with every Shaw starting price, for the brand and price pages. */
export function shawPricesJsonLd(path: string) {
  const base = siteUrl();
  const url = base ? `${base}${path}` : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    ...(url ? { "@id": `${url}#shaw-installed-prices` } : {}),
    name: "Shaw Floors supply and installation in Los Angeles",
    serviceType: "Flooring installation",
    description: `${PRICE_NOTE} Prices as of ${PRICES_AS_OF_LABEL}.`,
    brand: { "@type": "Brand", name: "Shaw Floors" },
    provider: orgRef(),
    areaServed,
    ...(url ? { url } : {}),
    offers: SHAW_PRICES.map((p) => offer(p, base ? `${base}${SHAW_PRICES_PATH}#${p.key}` : undefined)),
  };
}

/** Service node for one collection with its starting installed price. */
export function seriesPriceJsonLd(s: ShawSeries, path: string) {
  const p = seriesPrice(s);
  if (!p) return null;
  const base = siteUrl();
  const url = base ? `${base}${path}` : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    ...(url ? { "@id": `${url}#installed-price`, url } : {}),
    name: `Shaw ${s.name} ${productNoun(s)}, supplied and installed in Los Angeles`,
    serviceType: "Flooring installation",
    brand: { "@type": "Brand", name: "Shaw Floors" },
    provider: orgRef(),
    areaServed,
    offers: { ...offer(p, url), name: `Shaw ${s.name} ${productNoun(s).toLowerCase()}, installed (material + labor)` },
  };
}

/* ---------- FAQs ---------- */

type Faq = { q: string; a: string };
const call = business.phone ? ` Call ${business.phone} or request an estimate for an exact price.` : " Request an estimate for an exact price.";

export function shawPriceFaqs(): Faq[] {
  const each = SHAW_PRICES.map((p) => ({
    q: `How much does ${p.long} cost installed in Los Angeles?`,
    a: `At ${business.name}, ${p.long} starts at ${money(p.price)} per square foot installed, including material and labor. At the starting price, 500 sq ft comes to ${exampleTotal(p, 500)} and 1,000 sq ft to ${exampleTotal(p, 1000)}. The final price depends on the collection, the area and the subfloor.${call}`,
  }));
  return [
    ...each,
    {
      q: "Do these Shaw prices include installation?",
      a: `Yes. Each price is a starting price per square foot for Shaw material plus installation labor by ${business.name}'s own crews in the Los Angeles area. They are starting prices as of ${PRICES_AS_OF_LABEL}, not a quote.`,
    },
    {
      q: "What can make my price higher than the starting price?",
      a: `The collection and color you choose, the size and layout of the area, stairs, trims and transitions, removing the existing floor, and the condition of the subfloor and any preparation it needs. We confirm these when we measure.${call}`,
    },
    {
      q: "Do you have prices for Shaw laminate, sheet vinyl or vinyl tile?",
      a: `We don't publish starting prices for those yet, but we supply and install them.${call}`,
    },
    {
      q: "How do I get an exact price for Shaw flooring?",
      a: `${business.phone ? `Call ${business.phone}, or ` : ""}request an estimate online with your city, the rooms or approximate square footage and the Shaw collection you're considering. You can also see Shaw samples at our Sun Valley showroom.`,
    },
  ];
}

export function seriesPriceFaq(s: ShawSeries): Faq {
  const p = seriesPrice(s);
  const noun = productNoun(s).toLowerCase();
  return p
    ? {
        q: `How much does Shaw ${s.name} cost installed in Los Angeles?`,
        a: `${p.long[0].toUpperCase()}${p.long.slice(1)}, including Shaw ${s.name}, starts at ${money(p.price)} per square foot installed (material and labor) at ${business.name}. At that starting price, 500 sq ft comes to ${exampleTotal(p, 500)}. Your price depends on the color, the area and the subfloor.${call}`,
      }
    : {
        q: `How much does Shaw ${s.name} cost installed?`,
        a: `We price Shaw ${s.name} ${noun} per project, including material and installation.${call}`,
      };
}

/** Meta description that leads with the installed starting price (falls back to the plain one). */
export function seriesPriceDescription(s: ShawSeries, fallback: string): string {
  const p = seriesPrice(s);
  if (!p) return fallback;
  const unit = s.category === "carpet" ? "styles" : s.category === "tile" ? "colors and formats" : "colors";
  const noun = productNoun(s).toLowerCase();
  const tries = [
    `Shaw ${s.name} ${noun} installed in Los Angeles from ${money(p.price)}/sq ft, material + labor. ${s.items.length} ${unit}, samples and an authorized Shaw retailer.`,
    `Shaw ${s.name} ${noun} installed in Los Angeles from ${money(p.price)}/sq ft, material + labor, from an authorized Shaw Floors retailer.`,
    `Shaw ${s.name} installed in Los Angeles from ${money(p.price)}/sq ft, material + labor, from an authorized Shaw Floors retailer.`,
  ];
  return tries.find((d) => d.length <= 160) ?? fallback;
}

/** One summary Q&A with every starting price, for the Shaw brand page. */
export function shawPricesSummaryFaq(): Faq {
  return {
    q: "How much does Shaw flooring cost installed in Los Angeles?",
    a: `Starting prices per square foot at ${business.name}, material + labor: ${SHAW_PRICES.map((p) => `${p.long.replace(/^Shaw /, "")} from ${money(p.price)}`).join(", ")}. Your price depends on the collection, the area and the subfloor.${call}`,
  };
}
