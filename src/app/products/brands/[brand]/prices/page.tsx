import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { TextLink } from "@/components/ui/TextLink";
import { FaqSection } from "@/components/home/FaqSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { PriceCall, ShawPriceCards } from "@/components/catalog/ShawPrices";
import { brandHref, catalogHref } from "@/content/catalog";
import { routes } from "@/content/navigation";
import { business, telHref } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { AUTHORIZED_LINE, SHAW, SHAW_NAME, productNoun, shawSeries, shawSeriesHref, topShawSeries } from "@/lib/shaw-collections";
import {
  CALL_LINE,
  EXAMPLE_AREAS,
  PRICES_AS_OF,
  PRICES_AS_OF_LABEL,
  SHAW_PRICES,
  SHAW_PRICES_PATH,
  exampleTotal,
  money,
  shawPriceFaqs,
  shawPricesJsonLd,
} from "@/lib/shaw-pricing";
import local from "./page.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => [{ brand: SHAW }];

type Params = { params: Promise<{ brand: string }> };

const TITLE = "Shaw Flooring Prices in Los Angeles, Installed";
const DESCRIPTION =
  "Shaw Floors installed in LA, material + labor: carpet from $2.75/sq ft, carpet tile $3.50, LVP $3.65, engineered wood $9, tile $9.50. Call for details.";

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  if ((await params).brand !== SHAW) return {};
  return pageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: SHAW_PRICES_PATH,
    image: { url: `${SHAW_PRICES_PATH}/opengraph-image`, width: 1200, height: 630, alt: "Shaw Floors installed starting prices in Los Angeles from V & A Flooring Inc" },
  });
}

export default async function ShawPricesPage({ params }: Params) {
  if ((await params).brand !== SHAW) notFound();
  const series = shawSeries();
  const counts = (cat: string | null) => (cat ? series.filter((x) => x.category === cat).length : 0);
  const lvp = series.filter((x) => x.category === "vinyl" && productNoun(x) === "Luxury Vinyl Plank");
  const links: { title: string; items: { name: string; href: string }[] }[] = [
    { title: "Shaw carpet", items: topShawSeries("carpet", 10).map((x) => ({ name: x.name, href: shawSeriesHref(x) })) },
    { title: "Shaw luxury vinyl plank", items: lvp.sort((a, b) => b.items.length - a.items.length).slice(0, 10).map((x) => ({ name: x.name, href: shawSeriesHref(x) })) },
    { title: "Shaw engineered hardwood", items: topShawSeries("hardwood", 10).map((x) => ({ name: x.name, href: shawSeriesHref(x) })) },
    { title: "Shaw tile", items: topShawSeries("tile", 10).map((x) => ({ name: x.name, href: shawSeriesHref(x) })) },
  ];

  return (
    <>
      <JsonLd data={shawPricesJsonLd(SHAW_PRICES_PATH)} />
      <PageHero
        pageType="WebPage"
        updated={PRICES_AS_OF}
        mentions={[{ "@type": "Brand", name: SHAW_NAME }]}
        description={DESCRIPTION}
        kicker={`${AUTHORIZED_LINE} · Sun Valley, Los Angeles`}
        title={TITLE}
        subtitle={`Starting prices per square foot, material + labor · as of ${PRICES_AS_OF_LABEL}`}
        crumbs={[
          { name: "Products", href: routes.products },
          { name: "Brands", href: routes.brands },
          { name: SHAW_NAME, href: brandHref(SHAW) },
          { name: "Prices", href: SHAW_PRICES_PATH },
        ]}
        actions={
          <>
            {business.phone && (
              <ButtonLink href={telHref(business.phone)} variant="light">
                Call {business.phone}
              </ButtonLink>
            )}
            <ButtonLink href={`${routes.estimate}?product=${encodeURIComponent("Shaw Floors (installed)")}`} variant="outline-light">
              Request an Estimate
            </ButtonLink>
          </>
        }
      >
        <p>
          {business.name} is an authorized Shaw Floors retailer in Sun Valley, Los Angeles. We supply Shaw flooring and
          install it with our own crews, so these prices include both the material and the installation labor: Shaw
          carpet from {money(SHAW_PRICES[0].price)}, carpet tile from {money(SHAW_PRICES[1].price)}, luxury vinyl plank
          (LVP) from {money(SHAW_PRICES[2].price)}, engineered hardwood from {money(SHAW_PRICES[3].price)} and tile from{" "}
          {money(SHAW_PRICES[4].price)} per square foot.
        </p>
      </PageHero>

      <Section tone="ivory" labelledBy="starting-prices">
        <Container>
          <SectionHead id="starting-prices" kicker="Installed prices" title="Shaw starting prices per square foot">
            <p>
              Material + labor, installed in Los Angeles, Orange and Ventura counties. Updated{" "}
              <time dateTime={PRICES_AS_OF}>{PRICES_AS_OF_LABEL}</time>.
            </p>
          </SectionHead>
          <ShawPriceCards />
          <PriceCall product="Shaw Floors (installed)" />
        </Container>
      </Section>

      <Section tone="white" labelledBy="examples">
        <Container>
          <SectionHead id="examples" kicker="Cost examples" title="What a Shaw floor costs at the starting price">
            <p>
              The starting price multiplied by the area. These are examples, not quotes: your estimate depends on the
              collection, the layout and the subfloor.
            </p>
          </SectionHead>
          <div className={local.tableWrap} role="region" aria-label="Shaw installed cost examples table" tabIndex={0}>
            <table className={local.table}>
              <caption className="visually-hidden">Shaw flooring installed cost examples in Los Angeles at the starting price</caption>
              <thead>
                <tr>
                  <th scope="col">Shaw flooring type</th>
                  <th scope="col">Installed from</th>
                  {EXAMPLE_AREAS.map((a) => (
                    <th scope="col" key={a}>
                      {a.toLocaleString("en-US")} sq ft
                    </th>
                  ))}
                  <th scope="col">Collections</th>
                </tr>
              </thead>
              <tbody>
                {SHAW_PRICES.map((p) => (
                  <tr key={p.key}>
                    <th scope="row">{p.label}</th>
                    <td className={local.num}>
                      <strong>{money(p.price)}</strong>/sq ft
                    </td>
                    {EXAMPLE_AREAS.map((a) => (
                      <td className={local.num} key={a}>
                        {exampleTotal(p, a)}
                      </td>
                    ))}
                    <td>
                      {p.category ? (
                        <Link href={catalogHref({ category: p.category, brand: SHAW })}>
                          {p.key === "lvp" ? `${lvp.length} LVP collections` : `${counts(p.category)} collections`}
                        </Link>
                      ) : (
                        "Ask us"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      <Section tone="sand" labelledBy="price-factors">
        <Container>
          <div className={local.split}>
            <div>
              <SectionHead id="price-factors" kicker="Your price" title="What’s included, and what changes the price" align="stack" />
              <h3 className={local.subhead}>Included in the starting price</h3>
              <ul className={local.list}>
                <li>Shaw Floors material, ordered directly from Shaw through our own Shaw account.</li>
                <li>Installation labor by our own crews.</li>
              </ul>
            </div>
            <div>
              <h3 className={local.subhead}>What can change your price</h3>
              <ul className={local.list}>
                <li>The Shaw collection and color you choose.</li>
                <li>The size and layout of the area, and stairs.</li>
                <li>Removing the existing floor, if needed.</li>
                <li>The condition of the subfloor and any preparation it needs.</li>
                <li>Trims, transitions and thresholds.</li>
              </ul>
              <p className={local.callLine}>{CALL_LINE}</p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white" labelledBy="by-type">
        <Container>
          <SectionHead id="by-type" kicker="Browse" title="Popular Shaw collections by type">
            <p>Each collection page lists every color, the specifications and its starting installed price.</p>
          </SectionHead>
          <div className={local.cols}>
            {links.map((g) => (
              <div key={g.title}>
                <h3 className={local.subhead}>{g.title}</h3>
                <ul className={local.links}>
                  {g.items.map((x) => (
                    <li key={x.href}>
                      <Link href={x.href}>Shaw {x.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p style={{ marginTop: "var(--space-6)" }}>
            <TextLink href={brandHref(SHAW)}>All {series.length} Shaw Floors collections</TextLink>
          </p>
        </Container>
      </Section>

      <Section tone="navy" labelledBy="call-us">
        <Container>
          <div className={local.cta}>
            <div>
              <p className="kicker">More details</p>
              <h2 id="call-us">Questions about a Shaw floor? Call us.</h2>
            </div>
            <div>
              <p className={local.ctaBody}>
                Tell us the city, the rooms or approximate square footage and the Shaw collection you like. We’ll answer
                questions, confirm availability and give you an exact installed price. Samples are at our Sun Valley
                showroom.
              </p>
              <PriceCall product="Shaw Floors (installed)" tone="dark" />
            </div>
          </div>
        </Container>
      </Section>

      <FaqSection faqs={shawPriceFaqs()} tone="white" id="price-faq" title="Shaw flooring prices: questions" />

      <Section tone="ivory" compact labelledBy="price-terms">
        <Container>
          <h2 id="price-terms" className="visually-hidden">
            About these prices
          </h2>
          <p className={local.fine}>
            Starting prices per square foot for Shaw Floors material and installation labor by {business.name} in the
            Los Angeles area, as of {PRICES_AS_OF_LABEL}. Not a quote; prices can change. Shaw Floors and its collection
            names are trademarks of Shaw Industries.
          </p>
        </Container>
      </Section>
    </>
  );
}
