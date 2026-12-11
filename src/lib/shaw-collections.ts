/**
 * Shaw Floors collection pages (/products/brands/shaw-floors/<slug>).
 *
 * V & A Flooring Inc is an authorized Shaw Floors retailer (direct Shaw account, listed in Shaw's
 * "Where to Buy" locator). Each Shaw collection in the catalog import gets one page; width or
 * size variants of the same line ("Albright Oak 3.25", "Albright Oak 5") share a page, so pages
 * don't duplicate each other. All text is written here from the manufacturer's published specs;
 * nothing is copied from shawfloors.com. Collections with fewer than MIN_ITEMS colors stay on the
 * brand page only.
 *
 * Wording rules: no "waterproof", "scratchproof" or "lifetime warranty"; no performance promises.
 */

import type { CatalogCategory, CatalogItem } from "@/content/catalog";
import type { Faq } from "@/content/services";
import { business } from "@/content/site";
import { categoryItems, specSummary } from "@/lib/catalog-data";

export const SHAW = "shaw-floors";
export const SHAW_NAME = "Shaw Floors";
export const AUTHORIZED_LINE = "Authorized Shaw Floors retailer";
const MIN_ITEMS = 3;
const CATS: CatalogCategory[] = ["vinyl", "hardwood", "laminate", "carpet"];

export type ShawSeries = {
  slug: string;
  name: string;
  category: CatalogCategory;
  /** Collection names from the import that make up this page. */
  sources: string[];
  items: CatalogItem[];
};

const SIZE = /\s+(?:\d+(?:\.\d+)?(?:\s\d\/\d)?\s?(?:"|'|”|mil)?|\d\/\d"?|mixed width)$/i;

/** "Albright Oak 3.25" → "Albright Oak"; "Paragon Hd+Natural Bevel" → "Paragon HD+ Natural Bevel". */
export function seriesName(col: string) {
  let s = col.trim().replace(/\s*\+\s*Acc$/i, "");
  for (let i = 0; i < 3 && SIZE.test(s); i++) s = s.replace(SIZE, "");
  return s
    .replace(/\bHd\+\s*/g, "HD+ ")
    .replace(/\bHd\b/g, "HD")
    .replace(/\bSpc\b/g, "SPC")
    .replace(/\bNb\b/g, "NB")
    .replace(/\s+/g, " ")
    .trim();
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/\+/g, " plus ")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

let cache: ShawSeries[] | null = null;

export function shawSeries(): ShawSeries[] {
  if (cache) return cache;
  const out: ShawSeries[] = [];
  for (const category of CATS) {
    const groups = new Map<string, { sources: Set<string>; items: CatalogItem[] }>();
    for (const it of categoryItems(category)) {
      if (it.b !== SHAW || !it.col) continue;
      const name = seriesName(it.col);
      if (!name || /^(anderson tuftex builder|hospitality solutions)$/i.test(name)) continue;
      const g = groups.get(name) ?? { sources: new Set(), items: [] };
      g.sources.add(it.col);
      g.items.push(it);
      groups.set(name, g);
    }
    for (const [name, g] of groups) {
      if (g.items.length < MIN_ITEMS) continue;
      out.push({ slug: `${slugify(name)}-${category}`, name, category, sources: [...g.sources].sort(), items: g.items });
    }
  }
  cache = out.sort((a, b) => CATS.indexOf(a.category) - CATS.indexOf(b.category) || a.name.localeCompare(b.name));
  return cache;
}

export const getShawSeries = (slug: string) => shawSeries().find((s) => s.slug === slug);
export const shawSeriesHref = (s: Pick<ShawSeries, "slug">) => `/products/brands/${SHAW}/${s.slug}`;

/* ---------- facts from specs ---------- */

const values = (s: ShawSeries, key: string) => specSummary(s.items, [key], 8)[0]?.values ?? [];
const list = (v: string[]) => (v.length > 1 ? `${v.slice(0, -1).join(", ")} and ${v.at(-1)}` : v[0] ?? "");
const mm = (v: string[]) => list(v.map((x) => x.replace(/\s?mil$/i, " mil")));

type VinylKind = "sheet" | "tile" | "plank";
function vinylKind(s: ShawSeries): VinylKind {
  const cons = values(s, "Construction").join(" ").toLowerCase();
  if (cons.includes("sheet")) return "sheet";
  const w = parseFloat(values(s, "Width")[0] ?? "0");
  const l = parseFloat(values(s, "Length")[0] ?? "0");
  return w >= 11.5 && l <= 30 ? "tile" : "plank";
}

/** "Luxury Vinyl Plank", "Engineered Hickory Hardwood", "Laminate", "Carpet". */
export function productNoun(s: ShawSeries): string {
  if (s.category === "vinyl") return { sheet: "Sheet Vinyl", tile: "Luxury Vinyl Tile", plank: "Luxury Vinyl Plank" }[vinylKind(s)];
  if (s.category === "hardwood") {
    const sp = values(s, "Species");
    return sp.length === 1 ? `Engineered ${sp[0]} Hardwood` : "Engineered Hardwood";
  }
  if (s.category === "laminate") return "Laminate Flooring";
  return "Carpet";
}

const colorWord = (s: ShawSeries) => (s.category === "carpet" ? "styles" : "colors");

export function seriesTitle(s: ShawSeries) {
  return `Shaw ${s.name} ${productNoun(s)}`;
}

export function seriesIntro(s: ShawSeries): string {
  const n = s.items.length;
  const noun = productNoun(s).toLowerCase();
  const parts: string[] = [];
  if (s.category === "vinyl") {
    const wear = values(s, "Wear layer");
    const width = values(s, "Width").filter((w) => parseFloat(w) < 60);
    parts.push(`${s.name} is a Shaw Floors ${noun} collection in ${n} ${colorWord(s)}`);
    if (width.length) parts.push(`${width.length > 1 ? "widths of" : "a width of"} ${list(width)}`);
    if (wear.length) parts.push(`${wear.length > 1 ? "wear layers of" : "a"} ${mm(wear)}${wear.length > 1 ? "" : " wear layer"}`);
  } else if (s.category === "hardwood") {
    const sp = values(s, "Species");
    const width = values(s, "Width").filter((w) => !/multiple/i.test(w));
    parts.push(`${s.name} is a Shaw Floors engineered hardwood collection in ${n} ${colorWord(s)}`);
    if (sp.length > 1) parts.push(`in ${list(sp.map((x) => x.toLowerCase()))}`);
    if (width.length) parts.push(`${width.length > 1 ? "with widths of" : "with a width of"} ${list(width)}`);
  } else if (s.category === "laminate") {
    const width = values(s, "Width");
    parts.push(`${s.name} is a Shaw Floors laminate collection in ${n} ${colorWord(s)}${width.length ? ` with ${list(width)} wide planks` : ""}`);
  } else {
    const fiber = values(s, "Fiber");
    parts.push(`${s.name} is a Shaw Floors carpet collection with ${n} ${colorWord(s)}`);
    if (fiber.length) parts.push(`made with ${list(fiber.slice(0, 2).map((f) => f.replace(/^100%\s*/, "").toLowerCase().replace(/\banso\b/g, "Anso").replace(/\bbcf\b/g, "BCF").replace(/\bpet\b/g, "PET")))}`);
  }
  const first = parts[0] + (parts.length > 1 ? `, ${parts.slice(1).join(", ")}` : "") + ".";
  return `${first} ${business.name} is an authorized Shaw Floors retailer in Sun Valley, Los Angeles: we order ${s.name} directly from Shaw, show samples at our showroom and install it with our own crews across Los Angeles, Orange and Ventura counties.`;
}

/** Plain-language notes built from the specs. */
export function seriesNotes(s: ShawSeries): { title: string; body: string }[] {
  const out: { title: string; body: string }[] = [];
  if (s.category === "vinyl") {
    const cons = values(s, "Construction").map((c) => c.toLowerCase()).join(" ");
    if (/spc/.test(cons))
      out.push({ title: "Rigid SPC core", body: "SPC (stone-plastic composite) planks have a dense, rigid core. They feel firm underfoot and are a common choice for whole-home installs and rental units." });
    if (/wpc/.test(cons))
      out.push({ title: "WPC core", body: "WPC (wood-plastic composite) planks have a thicker, foamed core that feels softer and a little quieter underfoot than a rigid core." });
    if (/glue down/.test(cons))
      out.push({ title: "Glue-down construction", body: "Glue-down luxury vinyl is thinner and fully adhered to the subfloor, which is why it is widely used in multifamily and commercial work." });
    if (vinylKind(s) === "sheet")
      out.push({ title: "Sheet vinyl", body: "Sheet vinyl comes in wide rolls, so most rooms can be covered with few or no seams." });
    const wear = values(s, "Wear layer");
    if (wear.length)
      out.push({
        title: `Wear layer: ${mm(wear)}`,
        body: "The wear layer is the clear top layer that takes foot traffic. As a rule of thumb, 12 mil suits bedrooms and lighter-traffic rooms, and 20 mil or more is the usual choice for busy homes, rentals and light commercial spaces.",
      });
    const t = values(s, "Thickness");
    const w = values(s, "Width").filter((x) => parseFloat(x) < 60);
    const l = values(s, "Length").filter((x) => parseFloat(x) < 200);
    if (t.length || w.length)
      out.push({ title: "Size", body: [w.length && `Width ${list(w)}`, l.length && `length ${list(l)}`, t.length && `overall thickness ${list(t)}`].filter(Boolean).join(", ") + "." });
    const inst = values(s, "Installation");
    if (inst.length)
      out.push({ title: `Installation: ${list(inst)}`, body: "We recommend floating or glue-down installation after checking your subfloor and the space, and we prepare the subfloor to the manufacturer’s requirements before installing." });
    const fin = values(s, "Finish");
    if (fin.length) out.push({ title: `Surface: ${list(fin)}`, body: "Shaw’s surface treatment for this collection, as published by the manufacturer." });
  } else if (s.category === "hardwood") {
    const sp = values(s, "Species");
    out.push({
      title: `Engineered ${sp.length === 1 ? sp[0].toLowerCase() : "hardwood"}`,
      body: "Engineered hardwood has a real wood top layer over a multi-ply core. It looks like solid hardwood once installed, and it can be glued or floated over concrete slabs, which are common in Los Angeles homes and condos.",
    });
    const w = values(s, "Width");
    const t = values(s, "Thickness");
    const l = values(s, "Length");
    out.push({ title: "Size", body: [w.length && `Width ${list(w)}`, t.length && `thickness ${list(t)}`, l.length && `random lengths ${list(l.slice(0, 2))}`].filter(Boolean).join(", ") + "." });
    const inst = values(s, "Installation");
    if (inst.length) out.push({ title: `Installation: ${list(inst)}`, body: "We choose the method that fits your subfloor: nail or staple over wood subfloors, glue-down or floating over concrete." });
    const fin = values(s, "Finish");
    if (fin.length) out.push({ title: `Finish: ${list(fin)}`, body: "The factory finish Shaw lists for this collection." });
  } else if (s.category === "laminate") {
    out.push({ title: "Laminate construction", body: "Laminate has a photographic wood-look layer under a hard, clear surface, over a fiberboard core. It is a cost-effective wood look for living areas and bedrooms." });
    const w = values(s, "Width");
    if (w.length) out.push({ title: `Plank width: ${list(w)}`, body: "Wider planks make a room look more open and show more of the wood design." });
  } else {
    const fiber = values(s, "Fiber");
    const fw = values(s, "Face weight");
    const width = values(s, "Width");
    const colors = s.items.map((i) => Number(i.s?.Colors ?? 0)).filter(Boolean);
    if (fiber.length) out.push({ title: "Fiber", body: `${list(fiber)}.` });
    if (fw.length) out.push({ title: `Face weight: ${list(fw.slice(0, 4))}`, body: "Face weight is the amount of yarn per square yard. Higher numbers usually mean a denser, fuller carpet." });
    if (width.length) out.push({ title: `Roll width: ${list(width)}`, body: "Wider rolls mean fewer seams in large rooms." });
    if (colors.length) out.push({ title: `Up to ${Math.max(...colors)} colors per style`, body: `${s.items.length} styles in this collection, each offered in several colors. Ask us to bring samples to see them in your light.` });
  }
  return out;
}

export function seriesFaqs(s: ShawSeries): Faq[] {
  const a = business.address;
  const where = a ? `${a.streetAddress}, ${a.addressLocality}` : "Sun Valley";
  const noun = productNoun(s).toLowerCase();
  const faqs: Faq[] = [
    {
      q: `Where can I buy Shaw ${s.name} in Los Angeles?`,
      a: `${business.name} is an authorized Shaw Floors retailer with a showroom and warehouse at ${where}. We order Shaw ${s.name} directly from Shaw Floors and can show you samples before you choose.`,
    },
    {
      q: `Do you install Shaw ${s.name}?`,
      a: `Yes. Our own installation crews supply and install Shaw ${s.name} ${noun} across Los Angeles, Orange and Ventura counties. ${business.name} is a licensed California flooring contractor${business.license ? ` (CSLB #${business.license.number})` : ""}.`,
    },
  ];
  if (s.category === "vinyl") {
    const wear = values(s, "Wear layer");
    const t = values(s, "Thickness");
    if (wear.length || t.length)
      faqs.push({
        q: `What is the wear layer and thickness of Shaw ${s.name}?`,
        a: `According to Shaw’s specifications, ${s.name} has ${wear.length ? `${wear.length > 1 ? "wear layers of" : "a wear layer of"} ${mm(wear)}` : ""}${wear.length && t.length ? " and " : ""}${t.length ? `an overall thickness of ${list(t)}` : ""}.`,
      });
  } else if (s.category === "hardwood") {
    faqs.push({
      q: `What species and widths does Shaw ${s.name} come in?`,
      a: `${s.name} is engineered ${list(values(s, "Species").map((x) => x.toLowerCase()))}${values(s, "Width").filter((w) => !/multiple/i.test(w)).length ? `, in widths of ${list(values(s, "Width").filter((w) => !/multiple/i.test(w)))}` : ""}.`,
    });
  } else if (s.category === "carpet") {
    const fiber = values(s, "Fiber");
    if (fiber.length) faqs.push({ q: `What fiber is Shaw ${s.name} carpet made of?`, a: `Styles in ${s.name} use ${list(fiber)}, according to Shaw’s specifications.` });
  }
  const names = s.items.map((i) => i.t);
  faqs.push({
    q: `What ${colorWord(s)} does Shaw ${s.name} come in?`,
    a: `Our catalog lists ${names.length} ${colorWord(s)}: ${names.slice(0, 14).join(", ")}${names.length > 14 ? ` and ${names.length - 14} more` : ""}. Ask us to confirm current ${colorWord(s)} and bring samples.`,
  });
  return faqs;
}

export function seriesDescription(s: ShawSeries): string {
  const d = `Shaw ${s.name} ${productNoun(s).toLowerCase()} in ${s.items.length} ${colorWord(s)}, from an authorized Shaw Floors retailer in Sun Valley, LA. Samples, supply and installation.`;
  return d.length <= 160 ? d : `Shaw ${s.name} ${productNoun(s).toLowerCase()} from an authorized Shaw Floors retailer in Sun Valley, Los Angeles. Samples and installation.`;
}
