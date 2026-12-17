import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink, buttonClass } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { FaqSection } from "@/components/home/FaqSection";
import { InquiryCta } from "@/components/home/InquiryCta";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { Glance } from "@/components/detail/Glance";
import { JsonLd } from "@/components/seo/JsonLd";
import { TextLink } from "@/components/ui/TextLink";
import { cities, cityHref, getCity } from "@/content/cities";
import { productNoun, shawSeriesHref, topShawSeries } from "@/lib/shaw-collections";
import { CALL_LINE, PRICES_AS_OF, SHAW_PRICES, SHAW_PRICES_PATH, money } from "@/lib/shaw-pricing";
import { images } from "@/content/images";
import { routes } from "@/content/navigation";
import { caseStudies, publishedProjects } from "@/content/projects";
import { publishedServices, serviceHref, type Faq } from "@/content/services";
import { business, directionsHref, facts, hoursLines, licenseLine, telHref } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { cityServiceJsonLd } from "@/lib/structured-data";
import styles from "./page.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

type Params = { params: Promise<{ city: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = getCity((await params).city);
  if (!c) return {};
  return pageMetadata({
    title: `Flooring Installation in ${c.name}, CA`,
    description: c.metaDescription,
    path: cityHref(c),
    image: images.storefront,
  });
}

export default async function CityPage({ params }: Params) {
  const c = getCity((await params).city);
  if (!c) notFound();

  const local = publishedProjects.filter((p) => p.location?.toLowerCase().startsWith(c.name.toLowerCase()));
  const hours = hoursLines();
  const directions = directionsHref();
  const a = business.address;
  const isHome = c.slug === "sun-valley";
  const place = c.kind === "city" ? `${c.name}, ${c.county}` : `${c.name}, Los Angeles`;

  const glance: [string, string][] = [
    ["Area", place],
    ["ZIP codes", c.zips.join(", ")],
    ["Distance from our showroom", isHome ? "In Sun Valley, on Pendleton St" : `About ${c.miles} miles (Sun Valley)`],
    ["Flooring we install", "Hardwood, luxury vinyl plank, laminate, carpet and tile"],
    ["Installation capacity", facts.installationCrewsLong],
    ...(business.license
      ? ([["License", `California ${licenseLine(business.license)}${business.bondedInsured ? ", bonded & insured" : ""}`]] as [string, string][])
      : []),
  ];

  const faqs: Faq[] = [
    {
      q: `Do you install flooring in ${c.name}?`,
      a: `Yes. ${business.name} supplies and installs hardwood, luxury vinyl plank, laminate, carpet and tile in ${c.name}, including ${c.neighborhoods.slice(0, 3).join(", ")}${c.zips.length > 1 ? ` (ZIP codes ${c.zips.join(", ")})` : ` (ZIP code ${c.zips[0]})`}.`,
    },
    {
      q: isHome ? "Where is your flooring showroom in Sun Valley?" : `How far is your showroom from ${c.name}?`,
      a: isHome
        ? `Our showroom, design center and warehouse are at ${a ? `${a.streetAddress}, ${a.addressLocality}, ${a.addressRegion} ${a.postalCode}` : "Pendleton St in Sun Valley"}${hours.length ? ` (${hours.join("; ")})` : ""}.`
        : `Our showroom is in Sun Valley, about ${c.miles} miles from the center of ${c.name}. You can see hardwood, luxury vinyl plank, laminate, carpet and tile samples there${hours.length ? ` (${hours.join("; ")})` : ""}.`,
    },
    {
      q: `Do you work on older homes, condos and apartment buildings in ${c.name}?`,
      a: c.propertyNote,
    },
    {
      q: `How much does Shaw flooring cost installed in ${c.name}?`,
      a: `${business.name} is an authorized Shaw Floors retailer. Starting prices per square foot in ${c.name}, material + labor: ${SHAW_PRICES.map((p) => `${p.long.replace(/^Shaw /, "")} from ${money(p.price)}`).join(", ")}. Your price depends on the collection, the area and the subfloor. ${CALL_LINE}`,
    },
    {
      q: `Do you work with property managers and apartment owners in ${c.name}?`,
      a: "Yes. We install flooring for rental unit turnovers and common areas, and we offer set pricing for property management companies on common turnover scopes. See our property management page or contact us for the price sheet.",
    },
  ];

  return (
    <>
      <PageHero
        description={c.metaDescription}
        updated={PRICES_AS_OF}
        kicker={`Service areas · ${c.county}`}
        title={`Flooring Installation in ${c.name}, CA`}
        image={images.storefront}
        crumbs={[
          { name: "Service Areas", href: routes.serviceAreas },
          { name: c.name, href: cityHref(c) },
        ]}
        actions={
          <>
            <ButtonLink href={routes.estimate} variant="light">
              Request an Estimate
            </ButtonLink>
            {business.phone && (
              <a className={styles.call} href={telHref(business.phone)}>
                Call {business.phone}
              </a>
            )}
          </>
        }
      >
        <p>{c.intro}</p>
      </PageHero>

      <Glance items={glance} title={`${c.name} at a glance`} />

      <Section tone="ivory" labelledBy="local-title">
        <Container>
          <div className={styles.local}>
            <div className={styles.article}>
              <h2 id="local-title">Flooring for {c.name} homes and buildings</h2>
              {c.housing.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
              <p>
                We serve {c.neighborhoods.join(", ")} and the rest of {c.name}. Materials and installation come from one
                company, so you have one point of contact from choosing the floor to the finished job.
              </p>
            </div>
            <div className={styles.aside}>
              <p className="kicker">Property managers</p>
              <h2 id="pm-title" className={styles.asideTitle}>
                Rental units in {c.name}?
              </h2>
              <p>
                We install flooring for unit turnovers between tenants, with set pricing for property management companies on
                common scopes.
              </p>
              <TextLink href={routes.propertyManagement}>Flooring for property managers</TextLink>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white" labelledBy="svc-title">
        <Container>
          <SectionHead id="svc-title" kicker="Services" title={`Flooring we install in ${c.name}`}>
            <p>Each floor type is supplied by us and installed by our own crews, following the manufacturer’s instructions.</p>
          </SectionHead>
          <ServicesGrid headingId="svc-title" only={publishedServices.map(serviceHref)} />
        </Container>
      </Section>

      {local.length > 0 && (
        <Section tone="sand" labelledBy="work-title">
          <Container>
            <SectionHead id="work-title" kicker="Our work" title={`Recent projects in ${c.name}`} />
            <ul className={styles.work}>
              {local.map((p) => (
                <li key={p.slug}>
                  <h3>
                    {caseStudies.includes(p) ? <Link href={`${routes.projects}/${p.slug}`}>{p.name}</Link> : p.name}
                  </h3>
                  {p.summary && <p>{p.summary}</p>}
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      {a && (
        <Section tone="sand" compact labelledBy="loc-title">
          <Container>
            <div className={styles.location}>
              <div>
                <h2 id="loc-title">{isHome ? "Visit our Sun Valley showroom" : `Visit our showroom, ${c.miles} miles from ${c.name}`}</h2>
                {hours.length > 0 && <p className={styles.locHours}>{hours.join(" · ")}</p>}
                {directions && (
                  <a href={directions} className={buttonClass("primary")} target="_blank" rel="noopener noreferrer">
                    Get Directions<span className="visually-hidden"> (opens Google Maps in a new tab)</span>
                  </a>
                )}
              </div>
              <address>
                <strong>{business.name}</strong>
                <br />
                {a.streetAddress}
                <br />
                {a.addressLocality}, {a.addressRegion} {a.postalCode}
                {business.phone && (
                  <>
                    <br />
                    <a href={telHref(business.phone)}>{business.phone}</a>
                  </>
                )}
              </address>
            </div>
          </Container>
        </Section>
      )}

      <FaqSection faqs={faqs} tone="white" id="city-faq-title" title={`${c.name} flooring FAQ`} />

      <Section tone="sand" compact labelledBy="shaw-title">
        <Container>
          <h2 id="shaw-title" className={styles.nearbyTitle}>
            Shaw Floors in {c.name}
          </h2>
          <p className={styles.shawIntro}>
            V &amp; A Flooring Inc is an authorized Shaw Floors retailer. Shaw flooring installed in {c.name}, material + labor,
            starts at {SHAW_PRICES.map((p) => `${money(p.price)}/sq ft for ${p.long.replace(/^Shaw /, "").replace(/ \(LVP\)$/, "")}`).join(", ")}.{" "}
            <Link href={SHAW_PRICES_PATH}>See Shaw prices</Link>. Popular Shaw collections we supply and install in {c.name}:
          </p>
          <ul className={styles.nearby}>
            {[...topShawSeries("vinyl", 4), ...topShawSeries("hardwood", 3), ...topShawSeries("carpet", 2), ...topShawSeries("tile", 2)].map((x) => (
              <li key={x.slug}>
                <Link href={shawSeriesHref(x)}>
                  Shaw {x.name}
                  <span className="visually-hidden"> {productNoun(x)}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/products/brands/shaw-floors">All Shaw collections</Link>
            </li>
          </ul>
        </Container>
      </Section>

      <Section tone="ivory" compact labelledBy="nearby-title">
        <Container>
          <h2 id="nearby-title" className={styles.nearbyTitle}>
            Nearby areas we serve
          </h2>
          <ul className={styles.nearby}>
            {c.nearby
              .map((s) => getCity(s))
              .filter((n) => n !== undefined)
              .map((n) => (
                <li key={n.slug}>
                  <Link href={cityHref(n)}>Flooring in {n.name}</Link>
                </li>
              ))}
            <li>
              <Link href={routes.serviceAreas}>All service areas</Link>
            </li>
          </ul>
        </Container>
      </Section>

      <InquiryCta
        title={`Planning a floor in ${c.name}?`}
        body="Tell us the address or ZIP code, the rooms or approximate area and your timing. We’ll follow up to talk through materials, scope and scheduling."
      />
      <JsonLd data={cityServiceJsonLd(c)} />
    </>
  );
}
