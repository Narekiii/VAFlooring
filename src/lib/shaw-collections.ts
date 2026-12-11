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
const CATS: CatalogCategory[] = ["vinyl", "hardwood", "laminate", "carpet", "tile"];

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

/* Tile names carry size, finish and shape ("Casino 12x24 Matte", "Grandeur Herringbone Gloss",
   "Format Pinwhl Mo"): the series is the name before the first size, without trailing shape or finish
   words, merged into a shorter series that starts the same way ("Tetra 3D Hex" → "Tetra"). */
const TILE_WORDS = new Set(
  "mosaic mos mo hex herringbone penny basketweave brick sq square gloss matte polish polished honed beveled bevel edge textured design flat deco solid wave fan elong 3d esagona pinwhl pnyrd stk elg lg sr picket chevron arabesque lantern rectified rect satin lappato bullnose trim".split(" "),
);
function tileBase(col: string) {
  const w = col.trim().split(/\s+\d+(?:\.\d+)?\s?[xX]\s?\d+/)[0].trim().split(/\s+/);
  while (w.length > 1 && (TILE_WORDS.has(w.at(-1)!.toLowerCase().replace(/"/g, "")) || /^\d/.test(w.at(-1)!))) w.pop();
  return w.join(" ");
}

let cache: ShawSeries[] | null = null;

export function shawSeries(): ShawSeries[] {
  if (cache) return cache;
  const out: ShawSeries[] = [];
  for (const category of CATS) {
    const groups = new Map<string, { sources: Set<string>; items: CatalogItem[] }>();
    for (const it of categoryItems(category)) {
      if (it.b !== SHAW || !it.col) continue;
      const name = category === "tile" ? tileBase(it.col) : seriesName(it.col);
      if (!name || /^(anderson tuftex builder|hospitality solutions)$/i.test(name)) continue;
      const g = groups.get(name) ?? { sources: new Set(), items: [] };
      g.sources.add(it.col);
      g.items.push(it);
      groups.set(name, g);
    }
    if (category === "tile") {
      // Merge "Casino Basketweave Mosaic" into "Casino" when both exist.
      const names = [...groups.keys()].sort((a, b) => a.length - b.length);
      for (const n of names) {
        const base = names.filter((m) => m !== n && n.startsWith(`${m} `) && groups.has(m)).sort((a, b) => b.length - a.length)[0];
        if (!base) continue;
        const from = groups.get(n)!;
        const to = groups.get(base)!;
        from.sources.forEach((x) => to.sources.add(x));
        to.items.push(...from.items);
        groups.delete(n);
      }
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
    // "Natural Classics White Oak" already names its species: don't repeat it.
    return sp.length === 1 && !s.name.toLowerCase().includes(sp[0].toLowerCase()) ? `Engineered ${sp[0]} Hardwood` : "Engineered Hardwood";
  }
  if (s.category === "laminate") return "Laminate Flooring";
  if (s.category === "tile") {
    const c = values(s, "Construction").join(" ").toLowerCase();
    const parts = [/porcelain/.test(c) && "Porcelain", /ceramic/.test(c) && "Ceramic", /stone/.test(c) && "Natural Stone"].filter(Boolean) as string[];
    return `${parts.length ? parts.join(" & ") : "Porcelain"} Tile`;
  }
  return "Carpet";
}

/** Tile sizes and finishes for a series ("12x24 Matte", "Herringbone"). */
export function tileFormats(s: ShawSeries): string[] {
  return s.sources.map((c) => c.replace(new RegExp(`^${s.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*`, "i"), "").trim() || "Standard");
}

const colorWord = (s: ShawSeries) => (s.category === "carpet" ? "styles" : s.category === "tile" ? "colors and formats" : "colors");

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
  } else if (s.category === "tile") {
    const fins = values(s, "Finish");
    const f = tileFormats(s);
    parts.push(`${s.name} is a Shaw Floors ${noun} collection with ${n} ${colorWord(s)}`);
    if (f.length > 1) parts.push(`in ${f.length} sizes and styles, including ${list(f.slice(0, 3))}`);
    if (fins.length) parts.push(`with ${list(fins.map((x) => x.toLowerCase()))} finishes`.replace(/ finishes$/, fins.length > 1 ? " finishes" : " finish"));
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
  } else if (s.category === "tile") {
    const c = values(s, "Construction");
    if (c.some((x) => /porcelain/i.test(x)))
      out.push({ title: "Porcelain", body: "Porcelain tile is fired at higher temperatures than standard ceramic, so it is denser and harder. It is a common choice for floors, bathrooms, kitchens and busy areas." });
    if (c.some((x) => /ceramic/i.test(x)))
      out.push({ title: "Glazed ceramic", body: "Glazed ceramic tile is lighter and easier to cut, and it is widely used on walls, backsplashes and lighter-traffic floors." });
    if (c.some((x) => /stone/i.test(x)))
      out.push({ title: "Natural stone", body: "Natural stone varies from piece to piece in color and veining. It is sealed after installation and needs periodic resealing." });
    const f = tileFormats(s);
    out.push({ title: `${f.length} ${f.length === 1 ? "format" : "sizes and styles"}`, body: `${list(f)}.` });
    const fins = values(s, "Finish");
    if (fins.length)
      out.push({ title: `Finish: ${list(fins)}`, body: "Matte and textured finishes give more grip underfoot; polished and gloss finishes reflect more light and are often used on walls or in dry areas." });
    const large = s.items.some((i) => Math.max(...(i.s?.Width ?? "").split("x").map((x) => parseFloat(x) || 0)) >= 23.5);
    if (large)
      out.push({ title: "Large-format tile", body: "Tiles 24 inches and longer need a very flat substrate. We check and level the floor first so the tiles sit even without lippage." });
    const t = values(s, "Thickness");
    if (t.length) out.push({ title: `Thickness: ${list(t.slice(0, 4))}`, body: "As published by Shaw. Thickness affects transitions to neighboring floors, which we plan before installation." });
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
  } else if (s.category === "tile") {
    const fins = values(s, "Finish");
    faqs.push({
      q: `What sizes does Shaw ${s.name} tile come in?`,
      a: `${s.name} comes in ${list(tileFormats(s))}${fins.length ? `, with ${list(fins.map((x) => x.toLowerCase()))} finishes` : ""}, according to Shaw’s specifications.`,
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

/* ---------- fit, comparison and link helpers ---------- */

const num = (v?: string) => parseFloat((v ?? "").replace(/[^\d.]/g, "")) || 0;
const maxOf = (s: ShawSeries, key: string) => Math.max(0, ...s.items.map((i) => num(i.s?.[key])));

/** Where a collection tends to fit, derived from its specs (general guidance, not a promise). */
export function seriesFit(s: ShawSeries): string[] {
  const out: string[] = [];
  if (s.category === "vinyl") {
    const cons = values(s, "Construction").join(" ").toLowerCase();
    const wear = maxOf(s, "Wear layer");
    if (wear >= 28) out.push("Light commercial spaces and multifamily common areas");
    if (wear >= 20) out.push("Busy households, kitchens and rental unit turnovers");
    else if (wear > 0) out.push("Bedrooms, offices and other lighter-traffic rooms");
    if (/spc/.test(cons)) out.push("Whole-home installs over concrete slabs and existing hard floors");
    if (/wpc/.test(cons)) out.push("Rooms where a softer, quieter feel underfoot matters");
    if (/glue down/.test(cons)) out.push("Apartments, offices and large open areas where a glued floor is preferred");
    if (vinylKind(s) === "sheet") out.push("Laundry rooms, bathrooms and other rooms where few seams are wanted");
  } else if (s.category === "hardwood") {
    const w = maxOf(s, "Width");
    const sp = values(s, "Species").join(" ").toLowerCase();
    out.push("Condos and slab-foundation homes, where engineered wood can be glued or floated");
    if (w >= 7) out.push("Open living areas, where wide planks show more of the grain");
    if (/hickory/.test(sp)) out.push("Homes that want strong grain and color variation");
    if (/white oak/.test(sp)) out.push("Light, natural looks with a fine, even grain");
    if (/red oak/.test(sp)) out.push("Warm, traditional looks with a pronounced grain");
    if (/maple/.test(sp)) out.push("Clean, subtle looks with a smooth, tight grain");
  } else if (s.category === "laminate") {
    out.push("Living rooms, bedrooms and hallways on a budget");
    out.push("Rental units that need an affordable wood look");
  } else if (s.category === "carpet") {
    const fw = maxOf(s, "Face weight");
    const fiber = values(s, "Fiber").join(" ").toLowerCase();
    if (fw >= 40) out.push("Bedrooms and family rooms where a dense, plush feel matters");
    if (/nylon/.test(fiber)) out.push("Stairs, hallways and busier rooms");
    if (/polyester|pet/.test(fiber)) out.push("Bedrooms, rental units and budget-conscious projects");
    out.push("Apartment turnovers that need a consistent carpet across units");
  } else if (s.category === "tile") {
    const c = values(s, "Construction").join(" ").toLowerCase();
    const f = tileFormats(s).join(" ").toLowerCase();
    if (/porcelain/.test(c)) out.push("Floors in kitchens, bathrooms, entries and busy areas");
    if (/mos|hex|penny|herringbone|basketweave/.test(f)) out.push("Shower floors, backsplashes and accent areas");
    if (/ceramic/.test(c) || /3x6|4x12|2x8|gloss/.test(f)) out.push("Backsplashes and shower walls");
    if (s.items.some((i) => Math.max(...(i.s?.Width ?? "").split("x").map((x) => parseFloat(x) || 0)) >= 23.5)) out.push("Open floor plans, where large tiles mean fewer grout lines");
    if (/stone/.test(c)) out.push("Feature walls and floors that call for natural variation");
  }
  return [...new Set(out)].slice(0, 5);
}

type CompareRow = { series: ShawSeries; cells: string[]; current: boolean };

/** Spec comparison with up to 5 similar Shaw collections of the same type. */
export function seriesCompare(s: ShawSeries): { columns: string[]; rows: CompareRow[] } {
  const short = (x: ShawSeries, key: string, max = 2) => {
    const v = values(x, key).filter((y) => !(key === "Width" && parseFloat(y) > 60));
    return v.length ? v.slice(0, max).join(", ") + (v.length > max ? "…" : "") : "–";
  };
  const conf: Record<CatalogCategory, { columns: string[]; cells: (x: ShawSeries) => string[]; score: (x: ShawSeries) => number }> = {
    vinyl: {
      columns: ["Construction", "Wear layer", "Thickness", "Width", "Colors"],
      cells: (x) => [short(x, "Construction", 1), short(x, "Wear layer"), short(x, "Thickness"), short(x, "Width"), String(x.items.length)],
      score: (x) => (values(x, "Construction")[0] === values(s, "Construction")[0] ? 0 : 100) + Math.abs(maxOf(x, "Wear layer") - maxOf(s, "Wear layer")) + Math.abs(maxOf(x, "Thickness") - maxOf(s, "Thickness")),
    },
    hardwood: {
      columns: ["Species", "Width", "Thickness", "Finish", "Colors"],
      cells: (x) => [short(x, "Species"), short(x, "Width"), short(x, "Thickness"), short(x, "Finish", 1), String(x.items.length)],
      score: (x) => (values(x, "Species")[0] === values(s, "Species")[0] ? 0 : 100) + Math.abs(maxOf(x, "Width") - maxOf(s, "Width")),
    },
    laminate: {
      columns: ["Plank width", "Colors"],
      cells: (x) => [short(x, "Width"), String(x.items.length)],
      score: (x) => Math.abs(maxOf(x, "Width") - maxOf(s, "Width")),
    },
    carpet: {
      columns: ["Fiber", "Face weight", "Styles"],
      cells: (x) => [short(x, "Fiber", 1), short(x, "Face weight"), String(x.items.length)],
      score: (x) => Math.abs(maxOf(x, "Face weight") - maxOf(s, "Face weight")),
    },
    tile: {
      columns: ["Material", "Sizes and styles", "Finish", "Colors and formats"],
      cells: (x) => [productNoun(x).replace(/ Tile$/, ""), String(tileFormats(x).length), short(x, "Finish"), String(x.items.length)],
      score: (x) => (productNoun(x) === productNoun(s) ? 0 : 100) + Math.abs(x.items.length - s.items.length) / 10,
    },
  };
  const c = conf[s.category];
  const others = shawSeries()
    .filter((x) => x.category === s.category && x.slug !== s.slug)
    .sort((a, b) => c.score(a) - c.score(b) || a.name.localeCompare(b.name))
    .slice(0, 5);
  return { columns: c.columns, rows: [s, ...others].map((x) => ({ series: x, cells: c.cells(x), current: x === s })) };
}

/** Largest collections of a type, for links from other pages. */
export const topShawSeries = (category: CatalogCategory, n = 12) =>
  shawSeries()
    .filter((x) => x.category === category)
    .sort((a, b) => b.items.length - a.items.length || a.name.localeCompare(b.name))
    .slice(0, n);

/** Shaw vinyl lines with a 20 mil or heavier wear layer, the usual pick for rental turnovers. */
export const shawTurnoverVinyl = (n = 10) =>
  shawSeries()
    .filter((x) => x.category === "vinyl" && maxOf(x, "Wear layer") >= 20 && vinylKind(x) !== "sheet")
    .sort((a, b) => b.items.length - a.items.length)
    .slice(0, n);
