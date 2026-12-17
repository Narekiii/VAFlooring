import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { TextLink } from "@/components/ui/TextLink";
import { InquiryCta } from "@/components/home/InquiryCta";
import { ProductCard } from "@/components/catalog/ProductCard";
import {
  brandHref,
  catalog,
  catalogCategories,
  catalogHref,
  getBrand,
  placeOf,
  brandFaqs,
  typeList,
  unitOf,
  type CatalogBrand,
  type CatalogItem,
} from "@/content/catalog";
import { brandItems, specSummary } from "@/lib/catalog-data";
import { FaqSection } from "@/components/home/FaqSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteUrl } from "@/lib/seo";
import { images } from "@/content/images";
import { routes } from "@/content/navigation";
import { pageMetadata } from "@/lib/seo";
import { AUTHORIZED_LINE, SHAW, productNoun, shawSeries, shawSeriesHref } from "@/lib/shaw-collections";
import { PriceCall, ShawPriceCards } from "@/components/catalog/ShawPrices";
import { PRICES_AS_OF, SHAW_PRICES, SHAW_PRICES_PATH, money, shawPricesJsonLd, shawPricesSummaryFaq } from "@/lib/shaw-pricing";
import styles from "@/components/catalog/Catalog.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => catalog.brands.map((b) => ({ brand: b.slug }));

type Params = { params: Promise<{ brand: string }> };

const catList = (b: CatalogBrand) =>
  catalogCategories.filter((c) => (b.categories[c.key] ?? 0) > 0);
const describe = (b: CatalogBrand) => {
  const kind = /flooring$/i.test(b.name) ? typeList(b) : `${typeList(b)} flooring`;
  const long = `${b.name} ${kind} at V & A Flooring in Sun Valley, Los Angeles: ${b.count.toLocaleString("en-US")} ${unitOf(b)} to browse, with samples and installation.`;
  return long.length <= 160 ? long : `${b.name} flooring at V & A Flooring in Sun Valley, Los Angeles: ${b.count.toLocaleString("en-US")} ${unitOf(b)} to browse, with samples and installation.`;
};

/** Group a brand's floors by collection, collections A–Z with uncategorized last. */
const byCollection = (items: CatalogItem[]) => {
  const m = new Map<string, CatalogItem[]>();
  for (const it of items) m.set(it.col ?? "", [...(m.get(it.col ?? "") ?? []), it]);
  return [...m.entries()].sort(([a], [b]) => (a ? (b ? a.localeCompare(b) : -1) : 1));
};

const titleOf = (b: CatalogBrand) => (/floor(s|ing)?$/i.test(b.name) ? b.name : `${b.name} Flooring`);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const b = getBrand((await params).brand);
  if (!b) return {};
  return pageMetadata({ title: `${titleOf(b)} in ${titleOf(b).length > 24 ? "LA" : "Los Angeles"}`, description: describe(b), path: brandHref(b.slug), image: images.showroomSelection });
}

export default async function BrandPage({ params }: Params) {
  const b = getBrand((await params).brand);
  if (!b) notFound();
  const cats = catList(b);
  const all = cats.map((c) => ({ cat: c, items: brandItems(b.slug, c.key) }));
  const SPEC_KEYS: Record<string, string[]> = {
    carpet: ["Fiber", "Face weight", "Construction", "Width"],
    default: ["Construction", "Species", "Width", "Thickness", "Wear layer", "Finish", "Installation"],
  };
  const summaries = all.map(({ cat, items }) => ({
    cat,
    count: items.length,
    collections: new Set(items.map((i) => i.col).filter(Boolean)).size,
    rows: specSummary(items, SPEC_KEYS[cat.key] ?? SPEC_KEYS.default),
  }));
  const isShaw = b.slug === SHAW;
  const series = isShaw ? shawSeries() : [];
  const inSeries = series.reduce((n, x) => n + x.items.length, 0);
  const base = siteUrl();
  const itemList = base && isShaw ? {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Shaw Floors collections at V & A Flooring Inc",
    numberOfItems: series.length,
    itemListElement: series.map((x, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `Shaw ${x.name} ${productNoun(x)}`,
      url: `${base}${shawSeriesHref(x)}`,
    })),
  } : base && {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${b.name} floors available from V & A Flooring Inc`,
    numberOfItems: b.count,
    itemListElement: all
      .flatMap(({ cat, items }) => items.map((it) => `${b.name} ${it.col ? `${it.col} ` : ""}${it.t} (${cat.label})`))
      .slice(0, 100)
      .map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
  };
  const others = catalog.brands.filter((x) => x.slug !== b.slug && cats.some((c) => (x.categories[c.key] ?? 0) > 0));
  return (
    <>
      <JsonLd data={itemList} />
      {isShaw && <JsonLd data={shawPricesJsonLd(brandHref(SHAW))} />}
      <PageHero
        mentions={[{ "@type": "Brand", name: b.name }]}
        description={describe(b)}
        pageType="CollectionPage"
        updated={isShaw ? PRICES_AS_OF : undefined}
        kicker={isShaw ? `${AUTHORIZED_LINE} · Sun Valley, Los Angeles` : `Brand · ${placeOf(b)}`}
        title={titleOf(b)}
        subtitle={`${cats.map((c) => c.label).join(" · ")}, available through V & A Flooring Inc.`}
        crumbs={[
          { name: "Products", href: routes.products },
          { name: "Brands", href: routes.brands },
          { name: b.name, href: brandHref(b.slug) },
        ]}
        actions={
          <>
            <ButtonLink href={catalogHref({ brand: b.slug })} variant="light">
              Browse all {b.count.toLocaleString("en-US")} {unitOf(b)}
            </ButtonLink>
            {isShaw ? (
              <ButtonLink href={SHAW_PRICES_PATH} variant="outline-light">
                See Shaw installed prices
              </ButtonLink>
            ) : (
              <ButtonLink href={`${routes.estimate}?product=${encodeURIComponent(b.name)}`} variant="outline-light">
                Ask about {b.name}
              </ButtonLink>
            )}
          </>
        }
      >
        <p>
          {isShaw ? (
            <>
              V &amp; A Flooring Inc is an authorized Shaw Floors retailer with a direct Shaw account, listed in{" "}
              <a href="https://shawfloors.com/en-us/where-to-buy?ml___postal_code=Sun+Valley%2C+CA+91352" target="_blank" rel="noopener noreferrer">
                Shaw’s Where to Buy locator<span className="visually-hidden"> (opens shawfloors.com in a new tab)</span>
              </a>{" "}
              for Sun Valley with installation, measuring, sample pickup and showroom services. We order Shaw {typeList(b)}{" "}
              directly from Shaw and install them with our own crews across Los Angeles, Orange and Ventura counties.
              Installed prices, material + labor, start at {money(SHAW_PRICES[0].price)} per sq ft for Shaw carpet and{" "}
              {money(SHAW_PRICES.find((p) => p.key === "lvp")!.price)} per sq ft for Shaw luxury vinyl plank.
            </>
          ) : (
            <>
              {b.name} is a flooring manufacturer based in {placeOf(b)}
              {b.distributor ? `, distributed by ${b.distributor}` : ""}. We can supply its {typeList(b)} and install it
              with our own crews across Los Angeles, Orange and Ventura counties. Ask us to confirm current colors and
              availability, or to bring samples to compare in your space.
            </>
          )}
        </p>
      </PageHero>

      <Section tone="navy" compact labelledBy="glance">
        <Container>
          <h2 id="glance" className="visually-hidden">
            {b.name} at a glance
          </h2>
          <div className={styles.featured} style={{ marginBottom: 0 }}>
            <div>
              <p>{b.categories.carpet ? "Products listed" : "Floors listed"}</p>
              <strong>{b.count.toLocaleString("en-US")}</strong>
            </div>
            <div>
              <p>Flooring types</p>
              <strong>{cats.map((c) => c.label).join(", ")}</strong>
            </div>
            <div>
              <p>Collections</p>
              <strong>{b.collections.length ? b.collections.length : "Ask us"}</strong>
            </div>
          </div>
        </Container>
      </Section>

      {isShaw && (
        <Section tone="ivory" labelledBy="shaw-prices">
          <Container>
            <SectionHead id="shaw-prices" kicker="Installed prices · Los Angeles" title="Shaw flooring prices, material + labor">
              <p>Starting prices per square foot for Shaw flooring supplied and installed by our own crews.</p>
            </SectionHead>
            <ShawPriceCards linkPage />
            <PriceCall product="Shaw Floors (installed)" />
          </Container>
        </Section>
      )}

      {b.featured.length > 0 && (
        <Section tone="ivory" labelledBy="featured">
          <Container>
            <SectionHead id="featured" kicker="A selection" title={`Floors from ${b.name}`}>
              <p>A few examples from the range. Browse the full list by flooring type.</p>
            </SectionHead>
            <ul className={styles.grid}>
              {b.featured.map((it) => (
                <ProductCard key={it.id} item={it} brandName={b.name} />
              ))}
            </ul>
            <div className={styles.more} style={{ flexWrap: "wrap", gap: "var(--space-4)" }}>
              {cats.map((c) => (
                <ButtonLink key={c.key} href={catalogHref({ category: c.key, brand: b.slug })} variant="secondary">
                  {b.name} {c.label} ({b.categories[c.key]})
                </ButtonLink>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {series.length > 0 && (
        <Section tone="white" labelledBy="shaw-collections">
          <Container>
            <SectionHead id="shaw-collections" kicker="Collections" title={`${series.length} Shaw Floors collections`}>
              <p>Each collection has its own page with every color, the specifications and answers to common questions.</p>
            </SectionHead>
            <div className={styles.glanceGrid}>
              {catalogCategories
                .filter((c) => series.some((x) => x.category === c.key))
                .map((c) => (
                  <div key={c.key}>
                    <h3>Shaw {c.label}</h3>
                    <ul className={styles.collections}>
                      {series
                        .filter((x) => x.category === c.key)
                        .map((x) => (
                          <li key={x.slug}>
                            <Link href={shawSeriesHref(x)}>
                              {x.name} <span className="visually-hidden">{productNoun(x)}</span>
                            </Link>{" "}
                            <span className={styles.count}>({x.items.length})</span>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
            </div>
          </Container>
        </Section>
      )}

      {summaries.some((x) => x.rows.length) && (
        <Section tone="white" labelledBy="range">
          <Container>
            <SectionHead id="range" kicker="At a glance" title={`The ${b.name} range`}>
              <p>
                A summary of the {b.name} {unitOf(b)} in our catalog, from the manufacturer’s published specifications.
                Ask us which options suit your rooms, subfloor and budget.
              </p>
            </SectionHead>
            <div className={styles.glanceGrid}>
              {summaries
                .filter((x) => x.rows.length)
                .map(({ cat, rows, collections, count }) => (
                  <table key={cat.key} className={styles.glance}>
                    <caption>
                      {b.name} {cat.label}: {count.toLocaleString("en-US")} {cat.key === "carpet" ? "styles" : "floors"} in{" "}
                      {collections} {collections === 1 ? "collection" : "collections"}
                    </caption>
                    <tbody>
                      {rows.map((r) => (
                        <tr key={r.key}>
                          <th scope="row">{r.key === "Colors" ? "Colors per style" : r.key}</th>
                          <td>
                            {r.values.join(", ")}
                            {r.more ? ` and ${r.more} more` : ""}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ))}
            </div>
          </Container>
        </Section>
      )}

      {isShaw ? (
        <Section tone="ivory" compact labelledBy="all-floors">
          <Container>
            <h2 id="all-floors" className={styles.brandsHeading}>
              More Shaw Floors products
            </h2>
            <p>
              The {series.length} collections above cover {inSeries.toLocaleString("en-US")} of the {b.count.toLocaleString("en-US")} Shaw
              products in our catalog. The other {(b.count - inSeries).toLocaleString("en-US")}, mostly individual carpet styles and small tile
              series, are in the catalog browser, and we can order any current Shaw product.
            </p>
            <div className={styles.more} style={{ flexWrap: "wrap", gap: "var(--space-4)" }}>
              {cats.map((c) => (
                <ButtonLink key={c.key} href={catalogHref({ category: c.key, brand: b.slug })} variant="secondary">
                  Shaw {c.label} ({b.categories[c.key]})
                </ButtonLink>
              ))}
            </div>
          </Container>
        </Section>
      ) : (
      <Section tone="ivory" labelledBy="all-floors">
        <Container>
          <SectionHead id="all-floors" kicker="Full list" title={`All ${b.count.toLocaleString("en-US")} ${b.name} ${unitOf(b)}`}>
            <p>Every {b.name} {unitOf(b, 1)} in our online catalog, by type and collection. Ask us about any of them.</p>
          </SectionHead>
          <div className={styles.floorList}>
            {all.map(({ cat, items }) => (
              <div key={cat.key}>
                <h3>
                  {b.name} {cat.label} ({items.length})
                </h3>
                <div className={styles.floorGroups}>
                  {byCollection(items).map(([col, list]) => (
                    <div key={col || "other"} className={styles.floorGroup}>
                      <h4>{col || (byCollection(items).length > 1 ? "Other floors" : cat.label)}</h4>
                      <ul>
                        {list.map((it) => (
                          <li key={it.id}>
                            {it.t}
                            {it.c === "carpet" && it.s?.Colors ? ` (${it.s.Colors} colors)` : ""}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
      )}

      <FaqSection faqs={isShaw ? [brandFaqs(b)[0], shawPricesSummaryFaq(), ...brandFaqs(b).slice(1)] : brandFaqs(b)} tone="white" title={`${b.name} at V & A Flooring`} intro="Quick answers about buying and installing this brand." />

      <Section tone="sand" labelledBy="more-brands">
        <Container>
          <SectionHead id="more-brands" kicker="Compare" title="Other brands with similar floors" />
          <ul className={styles.collections}>
            {others.map((x) => (
              <li key={x.slug}>
                <Link href={brandHref(x.slug)}>{x.name}</Link>
              </li>
            ))}
          </ul>
          <p style={{ marginTop: "var(--space-5)" }}>
            <TextLink href={routes.brands}>All brands we offer</TextLink>
          </p>
          <p className={styles.note}>
            {b.name} is a trademark of its owner, named here to identify products we offer; this does not imply
            endorsement of V&nbsp;&amp;&nbsp;A Flooring&nbsp;Inc. Product information is from the manufacturer and can
            change.
          </p>
        </Container>
      </Section>

      <InquiryCta
        title={`Interested in ${b.name}?`}
        body="Tell us the floor or collection and the rooms it’s for. We’ll confirm availability and pricing, and include installation in your estimate."
        ctaLabel="Ask About Materials"
      />
    </>
  );
}
