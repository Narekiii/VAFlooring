import { addressLine, business, contentUpdated, facts, holidayClosures, holidayNoticeEnds, holidayRange, holidayReopenLabel, hoursLines, licenseLine, mapsHref, regionLine } from "@/content/site";
import { homeFaqs, publishedServices, serviceAreas, serviceHref } from "@/content/services";
import { productFaqs, productHref, products } from "@/content/products";
import { installProcess } from "@/content/installation";
import { reasons } from "@/content/why-us";
import { routes } from "@/content/navigation";
import { productNoun, seriesIntro, seriesNotes, shawSeries, shawSeriesHref } from "@/lib/shaw-collections";
import { CALL_LINE, PRICE_NOTE, PRICES_AS_OF, SHAW_PRICES, SHAW_PRICES_PATH, money, priceLine, seriesPrice, shawPriceFaqs } from "@/lib/shaw-pricing";
import { brandHref, catalog, catalogCategories, catalogFaqs, placeOf, unlistedBrands } from "@/content/catalog";
import { projectsIndexable } from "@/content/projects";
import { cities, cityHref } from "@/content/cities";
import { flooringQuestions } from "@/content/flooring-questions";
import { siteUrl } from "./seo";

/**
 * Plain-text summaries for AI assistants and answer engines (llmstxt.org):
 *   /llms.txt       — short index with key facts and links
 *   /llms-full.txt  — the full service content, FAQs and company facts in one file
 * Both are generated from the same verified content as the website.
 */

const plain = (s: string) => s.replace(/ /g, " ");
const link = (path: string) => `${siteUrl() ?? ""}${path}`;

export function overview(): string {
  return `${business.name} is a family-owned, licensed flooring contractor and flooring showroom in Sun Valley (Los Angeles), California, founded in ${business.founded} by ${business.founder}. It sells flooring materials to homeowners and contractors and installs hardwood, laminate, luxury vinyl plank (LVP), carpet and tile flooring for home renovations, ADUs, multifamily communities, hotels and commercial projects across ${regionLine}.`;
}

export function keyFacts(): string[] {
  const address = addressLine();
  const hours = hoursLines();
  return [
    `- Business name: ${business.name} (also written V&A Flooring, VA Flooring)`,
    `- Type: flooring contractor and flooring showroom (materials and installation from one company)`,
    `- Founded: ${business.founded} by ${business.founder}; family owned`,
    ...(address ? [`- Showroom, design center and warehouse: ${address}`] : []),
    ...(business.phone ? [`- Phone: ${business.phone}`] : []),
    ...(business.email ? [`- Email: ${business.email}`] : []),
    ...(business.instagram ? [`- Instagram: ${business.instagram.url}`] : []),
    ...(business.reviews ?? []).map((r) => `- ${r.label} reviews: ${r.url}`),
    ...(hours.length ? [`- Showroom hours: ${hours.join("; ")}`] : []),
    ...(holidayClosures.length && Date.now() < Date.parse(holidayNoticeEnds)
      ? [`- Holiday hours: closed ${holidayClosures.map((c) => `${holidayRange(c)} (${c.label})`).join(" and ")}; reopens ${holidayReopenLabel()}`]
      : []),
    ...(mapsHref() ? [`- Map: ${mapsHref()}`] : []),
    ...(business.license ? [`- License: California ${licenseLine(business.license)}${business.bondedInsured ? ", bonded and insured" : ""}`] : []),
    ...(business.epaLeadSafe ? [`- EPA Lead-Safe Certified Firm, certification ${business.epaLeadSafe}`] : []),
    ...(business.dirRegistration ? [`- Registered California public works contractor, DIR registration #${business.dirRegistration}`] : []),
    `- Service area: ${regionLine}, California`,
    ...serviceAreas.map((a) => `  - ${a.county}: ${a.places.join(", ")}`),
    `- Installation capacity: ${facts.installationCrewsLong.toLowerCase()}`,
    `- Clients: homeowners, ADU builders, general contractors, developers, property managers, hotels and commercial clients`,
    `- Manufacturers include: ${facts.manufacturers.join(", ")}, with American-made options available`,
    `- Online catalog: ${catalog.total} products (${catalog.byCategory.hardwood} hardwood, ${catalog.byCategory.vinyl} vinyl & LVP, ${catalog.byCategory.laminate} laminate, ${catalog.byCategory.tile} tile floors and ${catalog.byCategory.carpet} carpet styles) from ${catalog.brands.length} brands: ${catalog.brands.map((b) => b.name).join(", ")} (${link(routes.catalog)})`,
    `- ${facts.lowesLine}`,
    "- Recognized by Lowe’s for craftsmanship and professionalism (96.67% scores for 2015), dedication (2016) and determination (2019)",
  ];
}

export function llmsTxt(): string {
  return [
    `# ${business.name}`,
    "",
    `> ${overview()}`,
    "",
    `Last reviewed: ${PRICES_AS_OF > contentUpdated ? PRICES_AS_OF : contentUpdated}. Full content: ${link("/llms-full.txt")}`,
    "",
    "## Key facts",
    ...keyFacts(),
    "- Authorized Shaw Floors retailer: direct Shaw account, listed as \"V & A Flooring\" in Shaw Floors' Where to Buy locator for Sun Valley, CA 91352 (services: install, measure, samples ship/pickup, showroom): https://shawfloors.com/en-us/where-to-buy?ml___postal_code=Sun+Valley%2C+CA+91352",
    "",
    `## Shaw Floors installed prices, Los Angeles (${link(SHAW_PRICES_PATH)})`,
    `Starting prices per square foot, material + labor, as of ${PRICES_AS_OF}:`,
    ...SHAW_PRICES.map((p) => `- ${priceLine(p)}`),
    `${PRICE_NOTE} ${CALL_LINE}`,
    "",
    `## Shaw Floors collections (authorized retailer)`,
    ...shawSeries().map((x) => {
      const p = seriesPrice(x);
      return `- [Shaw ${x.name} ${productNoun(x)}](${link(shawSeriesHref(x))}): ${x.items.length} ${x.category === "carpet" ? "styles" : "colors"}${p ? `; installed from ${money(p.price)}/sq ft (material + labor)` : ""}`;
    }),
    "",
    `## Products (${link(routes.products)})`,
    ...products.map((p) => `- [${p.name}](${link(productHref(p))}): ${plain(p.summary)}`),
    `- [Browse all floors](${link(routes.catalog)}): ${catalog.total} hardwood, vinyl, laminate, tile and carpet products, searchable by brand and color (availability and pricing confirmed on request)`,
    "",
    `## Brands (${link(routes.brands)})`,
    ...unlistedBrands(facts.manufacturers).map((m) => `- ${m} (collections and samples on request)`),
    ...catalog.brands.map(
      (b) =>
        `- [${b.name}](${link(brandHref(b.slug))}): ${catalogCategories.filter((c) => (b.categories[c.key] ?? 0) > 0).map((c) => c.label).join(", ")}; based in ${placeOf(b)}`,
    ),
    "",
    `## Installation (${link(routes.installation)})`,
    ...publishedServices.map((s) => `- [${s.name}](${link(serviceHref(s))}): ${plain(s.summary)}`),
    `- [Residential flooring](${link(routes.residential)}): home renovations, single rooms and ADUs`,
    `- [Commercial & multifamily flooring](${link(routes.commercial)}): general contractors, developers, property managers, hotels and apartment communities`,
    `- [Flooring for property managers](${link(routes.propertyManagement)}): rental unit turnovers and common areas (LVP with attached pad, carpet including FHA carpet, laminate, baseboards), with set pricing for property management companies`,
    "",
    "## Service areas by city",
    ...cities.map((c) => `- [Flooring installation in ${c.name}, CA](${link(cityHref(c))}): ${c.kind === "city" ? c.county : "Los Angeles"}; ZIP ${c.zips.join(", ")}; ${c.slug === "sun-valley" ? "showroom location" : `about ${c.miles} miles from the showroom`}`),
    "",
    "## Pages",
    `- [Flooring questions answered](${link(routes.faq)})`,
    `- [Why choose us](${link(routes.whyUs)})`,
    `- [Service areas](${link(routes.serviceAreas)})`,
    `- [About us / our story](${link(routes.story)})`,
    `- [Contact](${link(routes.contact)})`,
    `- [Request an estimate](${link(routes.estimate)})`,
    ...(projectsIndexable ? [`- [Projects](${link(routes.projects)})`] : []),
    "",
    "## FAQ",
    ...homeFaqs.flatMap((f) => [`### ${plain(f.q)}`, plain(f.a), ""]),
  ].join("\n");
}

export function llmsFullTxt(): string {
  const out: string[] = [
    `# ${business.name}: complete reference`,
    "",
    `> ${overview()}`,
    "",
    `Website: ${link("/")} · Last reviewed: ${PRICES_AS_OF > contentUpdated ? PRICES_AS_OF : contentUpdated}`,
    "",
    "## Company facts",
    ...keyFacts(),
    "",
    "## Our story",
    `In the early 1990s, ${business.founder} was working as a flooring installer and running a small business of his own. He saw many flooring companies put their energy into selling product while installation quality and customer support received far less attention. In ${business.founded} he founded ${business.name} around a different priority: good materials, careful installation, honest guidance, and support that continues after the job is complete. The company is still family owned and has grown to ${facts.installationCrewsLong.toLowerCase()}.`,
    "",
    "Values: honesty, hard work, initiative and trust.",
    "",
    "## Why clients choose us",
    ...reasons.map((r) => `- ${plain(r.title)}: ${plain(r.body)}`),
    "",
    "## How we install flooring",
    ...installProcess.map((p, i) => `${i + 1}. ${plain(p.title)}: ${plain(p.body)}`),
    "",
  ];
  for (const p of products) {
    out.push(`## ${p.name} (products)`, `URL: ${link(productHref(p))}`, "", plain(p.summary), "", `Types: ${p.types.join(", ")}`, ...(p.brands ? [`Brands include: ${p.brands.join(", ")}`] : []), "");
    for (const sec of p.sections) out.push(`### ${plain(sec.heading)}`, ...sec.body.map(plain), "");
    if (p.comparison) {
      const c = p.comparison;
      out.push(`### ${plain(c.caption)}`, `| ${c.columns.map((x) => x || "Feature").join(" | ")} |`, `| --- | --- | --- |`);
      for (const r of c.rows) out.push(`| ${r.map(plain).join(" | ")} |`);
      out.push("");
    }
    out.push(`### ${p.name} FAQ`, ...p.faqs.flatMap((f) => [`Q: ${plain(f.q)}`, `A: ${plain(f.a)}`, ""]));
  }
  out.push("## Buying flooring FAQ", ...productFaqs.flatMap((f) => [`Q: ${plain(f.q)}`, `A: ${plain(f.a)}`, ""]));
  out.push(`## Flooring questions answered`, `URL: ${link(routes.faq)}`, "");
  for (const g of flooringQuestions) out.push(`### ${g.title}`, ...g.faqs.flatMap((f) => [`Q: ${plain(f.q)}`, `A: ${plain(f.a)}`, ""]));
  out.push(
    `## Flooring for property managers`,
    `URL: ${link(routes.propertyManagement)}`,
    "",
    `${business.name} supplies and installs flooring for apartment unit turnovers and common areas for property management companies, apartment owners and HOAs: luxury vinyl plank with attached pad, carpet (including FHA carpet), laminate, and baseboards and moldings. It offers set pricing to property management companies on common turnover scopes, with material and installation included; the current price sheet is available on request. Installation is scheduled between move-out and move-in, and a standard product can be kept across an owner's units.`,
    "",
    `## Service areas by city`,
    "",
  );
  for (const c of cities)
    out.push(`### ${c.name}, CA`, `URL: ${link(cityHref(c))}`, `ZIP codes: ${c.zips.join(", ")}. Areas: ${c.neighborhoods.join(", ")}.`, plain(c.intro), ...c.housing.map(plain), "");
  out.push(
    `## Online flooring catalog`,
    `URL: ${link(routes.catalog)}`,
    "",
    "Product names, photos and specifications come from each manufacturer’s published information. Availability, colors and pricing are confirmed by V & A Flooring Inc when a customer asks about a floor. No prices are listed online.",
    "",
    ...catalogFaqs().flatMap((f) => [`Q: ${plain(f.q)}`, `A: ${plain(f.a)}`, ""]),
    `## Flooring brands`,
    `URL: ${link(routes.brands)}`,
    "",
    `Also available: ${unlistedBrands(facts.manufacturers).join(", ")} (collections and samples on request).`,
    "",
  );
  for (const b of catalog.brands) {
    out.push(
      `### ${b.name}`,
      `URL: ${link(brandHref(b.slug))}`,
      `Based in ${placeOf(b)}${b.distributor ? `; distributed by ${b.distributor}` : ""}. Types: ${catalogCategories
        .filter((c) => (b.categories[c.key] ?? 0) > 0)
        .map((c) => `${c.label} (${b.categories[c.key]})`)
        .join(", ")}.`,
      ...(b.collections.length ? [`Collections include: ${b.collections.join(", ")}.`] : []),
      "",
    );
  }
  out.push(
    `## Shaw Floors installed prices in Los Angeles`,
    `URL: ${link(SHAW_PRICES_PATH)}`,
    `Starting prices per square foot, material + labor, as of ${PRICES_AS_OF}:`,
    ...SHAW_PRICES.map((p) => `- ${priceLine(p)}`),
    "",
    `${PRICE_NOTE} ${CALL_LINE}`,
    "",
    ...shawPriceFaqs().flatMap((f) => [`Q: ${plain(f.q)}`, `A: ${plain(f.a)}`, ""]),
  );
  out.push(`## Shaw Floors collections`, "V & A Flooring Inc is an authorized Shaw Floors retailer with a direct Shaw account.", "");
  for (const x of shawSeries())
    out.push(
      `### Shaw ${x.name} ${productNoun(x)}`,
      `URL: ${link(shawSeriesHref(x))}`,
      plain(seriesIntro(x)),
      ...(seriesPrice(x) ? [`Installed price: from ${money(seriesPrice(x)!.price)} per sq ft, material + labor (Los Angeles area, starting price).`] : ["Installed price: call for pricing."]),
      ...seriesNotes(x).map((n) => `- ${plain(n.title)}: ${plain(n.body)}`),
      `Colors: ${x.items.map((i) => i.t).join(", ")}.`,
      "",
    );
  for (const s of publishedServices) {
    out.push(`## ${s.name} (installation)`, `URL: ${link(serviceHref(s))}`, "", plain(s.summary), "");
    for (const sec of s.sections) out.push(`### ${plain(sec.heading)}`, ...sec.body.map(plain), "");
    if (s.comparison) {
      const c = s.comparison;
      out.push(`### ${plain(c.caption)}`, `| ${c.columns.map((x) => x || "Feature").join(" | ")} |`, `| --- | --- | --- |`);
      for (const r of c.rows) out.push(`| ${r.map(plain).join(" | ")} |`);
      out.push("");
    }
    out.push(`### How ${s.material} installation works`, ...s.process.map((p, i) => `${i + 1}. ${plain(p.title)}: ${plain(p.body)}`), "");
    out.push(`### Where we install ${s.material}`, ...s.fits.map((f) => `- ${plain(f.title)}: ${plain(f.body)}`), "");
    out.push(`### ${s.shortName} FAQ`, ...s.faqs.flatMap((f) => [`Q: ${plain(f.q)}`, `A: ${plain(f.a)}`, ""]));
  }
  out.push("## General FAQ", ...homeFaqs.flatMap((f) => [`Q: ${plain(f.q)}`, `A: ${plain(f.a)}`, ""]));
  out.push(
    "## How to start a project",
    `Request an estimate at ${link(routes.estimate)}${business.phone ? ` or call ${business.phone}` : ""}. Share the project city, the rooms or approximate area, the flooring being considered and the timing. Contractors and architects can send drawings, finish schedules and specifications.`,
    "",
  );
  return out.join("\n");
}
