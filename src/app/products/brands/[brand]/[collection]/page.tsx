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
import { FaqSection } from "@/components/home/FaqSection";
import { ProductCard } from "@/components/catalog/ProductCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { brandHref, catalogCategories, categoryLabel } from "@/content/catalog";
import { routes } from "@/content/navigation";
import { business, telHref } from "@/content/site";
import { specSummary } from "@/lib/catalog-data";
import { pageMetadata, siteUrl } from "@/lib/seo";
import {
  AUTHORIZED_LINE,
  SHAW,
  SHAW_NAME,
  getShawSeries,
  productNoun,
  seriesCompare,
  seriesDescription,
  seriesFaqs,
  seriesFit,
  seriesIntro,
  seriesNotes,
  seriesTitle,
  shawSeries,
  shawSeriesHref,
} from "@/lib/shaw-collections";
import { SeriesPriceBand } from "@/components/catalog/ShawPrices";
import { PRICES_AS_OF, SHAW_PRICES_PATH, money, seriesPrice, seriesPriceDescription, seriesPriceFaq, seriesPriceJsonLd } from "@/lib/shaw-pricing";
import styles from "@/components/catalog/Catalog.module.css";
import local from "./page.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => shawSeries().map((s) => ({ brand: SHAW, collection: s.slug }));

type Params = { params: Promise<{ brand: string; collection: string }> };

const SPEC_KEYS: Record<string, string[]> = {
  carpet: ["Fiber", "Face weight", "Width", "Colors"],
  default: ["Construction", "Species", "Width", "Length", "Thickness", "Wear layer", "Installation", "Finish"],
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { brand, collection } = await params;
  const s = brand === SHAW ? getShawSeries(collection) : undefined;
  if (!s) return {};
  const t = seriesTitle(s);
  return pageMetadata({
    // Keep the full title (with " | V & A Flooring Inc") near 65 characters: add the city when it fits.
    title: t.length <= 31 ? `${t}, Los Angeles` : t.length <= 40 ? `${t}, LA` : t,
    description: seriesPriceDescription(s, seriesDescription(s)),
    path: shawSeriesHref(s),
    image: { url: `${shawSeriesHref(s)}/opengraph-image`, width: 1200, height: 630, alt: `${t}, from an authorized Shaw Floors retailer` },
  });
}

export default async function ShawCollectionPage({ params }: Params) {
  const { brand, collection } = await params;
  const s = brand === SHAW ? getShawSeries(collection) : undefined;
  if (!s) notFound();

  const cat = catalogCategories.find((c) => c.key === s.category)!;
  const rows = specSummary(s.items, SPEC_KEYS[s.category] ?? SPEC_KEYS.default, 8);
  const notes = seriesNotes(s);
  const price = seriesPrice(s);
  const baseFaqs = seriesFaqs(s);
  const faqs = [baseFaqs[0], seriesPriceFaq(s), ...baseFaqs.slice(1)];
  const siblings = shawSeries().filter((x) => x.category === s.category && x.slug !== s.slug);
  const fit = seriesFit(s);
  const compare = seriesCompare(s);
  const unit = s.category === "carpet" ? "styles" : s.category === "tile" ? "colors and formats" : "colors";
  const ask = `${routes.estimate}?product=${encodeURIComponent(`Shaw Floors – ${s.name} (${productNoun(s)})`)}`;
  const base = siteUrl();
  const itemList = base && {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${seriesTitle(s)} colors available from ${business.name}`,
    numberOfItems: s.items.length,
    itemListElement: s.items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `Shaw ${s.name} ${it.t}${it.sku ? ` (${it.sku})` : ""}`,
      ...(it.img ? { image: it.img } : {}),
    })),
  };

  return (
    <>
      <JsonLd data={itemList} />
      <JsonLd data={seriesPriceJsonLd(s, shawSeriesHref(s))} />
      <PageHero
        pageType="CollectionPage"
        updated={PRICES_AS_OF}
        mentions={[{ "@type": "Brand", name: SHAW_NAME }]}
        description={seriesPriceDescription(s, seriesDescription(s))}
        kicker={`${AUTHORIZED_LINE} · Sun Valley, Los Angeles`}
        title={seriesTitle(s)}
        subtitle={`${s.items.length} ${unit} · supplied and installed by ${business.name}`}
        crumbs={[
          { name: "Products", href: routes.products },
          { name: "Brands", href: routes.brands },
          { name: SHAW_NAME, href: brandHref(SHAW) },
          { name: s.name, href: shawSeriesHref(s) },
        ]}
        actions={
          <>
            <ButtonLink href={ask} variant="light">
              Ask About {s.name}
            </ButtonLink>
            {business.phone && (
              <a className={local.call} href={telHref(business.phone)}>
                Call {business.phone}
              </a>
            )}
          </>
        }
      >
        <p>{seriesIntro(s)}</p>
        <SeriesPriceBand price={price} name={s.name} />
      </PageHero>

      {rows.length > 0 && (
        <Section tone="white" labelledBy="specs">
          <Container>
            <div className={local.split}>
              <div>
                <SectionHead id="specs" kicker="Specifications" title={`Shaw ${s.name} at a glance`}>
                  <p>
                    From Shaw Floors’ published specifications
                    {s.sources.length > 4 ? `, across ${s.sources.length} sizes and styles` : s.sources.length > 1 ? `, across ${s.sources.join(", ")}` : ""}.
                  </p>
                </SectionHead>
                <table className={styles.glance}>
                  <caption className="visually-hidden">Shaw {s.name} specifications</caption>
                  <tbody>
                    <tr>
                      <th scope="row">Brand</th>
                      <td>{SHAW_NAME}</td>
                    </tr>
                    <tr>
                      <th scope="row">Type</th>
                      <td>{productNoun(s)}</td>
                    </tr>
                    <tr>
                      <th scope="row">Installed price</th>
                      <td>
                        {price ? (
                          <>
                            From <strong>{money(price.price)} per sq ft</strong>, material + labor (Los Angeles area)
                          </>
                        ) : (
                          <>Call for pricing</>
                        )}{" "}
                        · <Link href={SHAW_PRICES_PATH}>Shaw prices</Link>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">{s.category === "carpet" ? "Styles" : s.category === "tile" ? "Colors and formats" : "Colors"}</th>
                      <td>{s.items.length}</td>
                    </tr>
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
              </div>
              <div>
                <h2 className={local.notesTitle}>What to know</h2>
                <dl className={local.notes}>
                  {notes.map((n) => (
                    <div key={n.title}>
                      <dt>{n.title}</dt>
                      <dd>{n.body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Container>
        </Section>
      )}

      <Section tone="ivory" labelledBy="colors">
        <Container>
          <SectionHead id="colors" kicker={s.category === "carpet" ? "Styles" : "Colors"} title={`All ${s.items.length} Shaw ${s.name} ${unit}`}>
            <p>Manufacturer photos. Colors vary on screen, so ask us for samples before you choose.</p>
          </SectionHead>
          <ul className={styles.grid}>
            {s.items.map((it) => (
              <ProductCard key={it.id} item={it} brandName={SHAW_NAME} />
            ))}
          </ul>
        </Container>
      </Section>

      {(fit.length > 0 || compare.rows.length > 1) && (
        <Section tone="white" labelledBy="fit">
          <Container>
            <div className={local.split}>
              {fit.length > 0 && (
                <div>
                  <SectionHead id="fit" kicker="Where it fits" title={`Good uses for Shaw ${s.name}`}>
                    <p>General guidance from the specifications. We’ll confirm the right choice for your rooms and subfloor.</p>
                  </SectionHead>
                  <ul className={local.fit}>
                    {fit.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}
              {compare.rows.length > 1 && (
                <div>
                  <h2 className={local.notesTitle} id="compare">
                    How {s.name} compares
                  </h2>
                  <div className={local.tableWrap} role="region" aria-labelledby="compare" tabIndex={0}>
                    <table className={local.compare}>
                      <caption className="visually-hidden">Shaw {s.name} compared with similar Shaw collections</caption>
                      <thead>
                        <tr>
                          <th scope="col">Collection</th>
                          {compare.columns.map((c) => (
                            <th scope="col" key={c}>
                              {c}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {compare.rows.map((r) => (
                          <tr key={r.series.slug} className={r.current ? local.current : undefined}>
                            <th scope="row">
                              {r.current ? (
                                <span aria-current="page">{r.series.name}</span>
                              ) : (
                                <Link href={shawSeriesHref(r.series)}>{r.series.name}</Link>
                              )}
                            </th>
                            {r.cells.map((c, i) => (
                              <td key={i}>{c}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </Container>
        </Section>
      )}

      <Section tone="navy" compact labelledBy="why">
        <Container>
          <div className={local.why}>
            <div>
              <p className="kicker">{AUTHORIZED_LINE}</p>
              <h2 id="why">Buy and install Shaw {s.name} with one company</h2>
            </div>
            <ul>
              <li>Ordered directly from Shaw Floors through our own Shaw account.</li>
              <li>Samples at our Sun Valley showroom, or brought to your project.</li>
              <li>Installed by our own crews, with subfloor preparation to Shaw’s requirements.</li>
              <li>Licensed California contractor{business.license ? `, CSLB #${business.license.number}` : ""}.</li>
            </ul>
          </div>
        </Container>
      </Section>

      <FaqSection faqs={faqs} tone="white" id="shaw-faq" title={`Shaw ${s.name}: questions`} />

      {siblings.length > 0 && (
        <Section tone="sand" labelledBy="more">
          <Container>
            <SectionHead id="more" kicker="Compare" title={`Other Shaw ${s.category === "vinyl" ? "vinyl & LVP" : categoryLabel(s.category).toLowerCase()} collections`} />
            <ul className={styles.collections}>
              {siblings.map((x) => (
                <li key={x.slug}>
                  <Link href={shawSeriesHref(x)}>Shaw {x.name}</Link>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: "var(--space-5)", display: "flex", gap: "var(--space-6)", flexWrap: "wrap" }}>
              <TextLink href={brandHref(SHAW)}>All Shaw Floors collections</TextLink>
              <TextLink href={`/products/${cat.productSlug}`}>{cat.label} flooring guide</TextLink>
            </p>
            <p className={styles.note}>
              Shaw Floors and its collection names are trademarks of Shaw Industries. Product information and photos are
              from the manufacturer and can change; we confirm current colors and availability when you order.
            </p>
          </Container>
        </Section>
      )}

      <InquiryCta
        title={`Pricing for Shaw ${s.name}`}
        body={`${price ? `Shaw ${s.name} starts at ${money(price.price)} per sq ft installed, material + labor. ` : ""}For more details, call us or tell us the rooms or approximate square footage and your city. We’ll confirm the color, availability and your exact installed price.`}
        ctaLabel={`Ask About ${s.name}`}
        ctaHref={ask}
      />
    </>
  );
}
