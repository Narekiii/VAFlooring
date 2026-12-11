import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FeatureList } from "@/components/ui/FeatureList";
import { Figure } from "@/components/ui/Figure";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { Steps } from "@/components/ui/Steps";
import { TextLink } from "@/components/ui/TextLink";
import { Glance } from "@/components/detail/Glance";
import { FaqSection } from "@/components/home/FaqSection";
import { InquiryCta } from "@/components/home/InquiryCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { cities, cityHref } from "@/content/cities";
import { productNoun, shawSeriesHref, shawTurnoverVinyl, topShawSeries } from "@/lib/shaw-collections";
import { images } from "@/content/images";
import { estimateFor, routes } from "@/content/navigation";
import type { Faq } from "@/content/services";
import { business, facts, licenseLine, regionLine, telHref } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { propertyManagementJsonLd } from "@/lib/structured-data";
import styles from "./page.module.css";

const description =
  "Flooring for property managers in Los Angeles: LVP, carpet, laminate and baseboards for apartment unit turnovers and common areas, with set pricing for management companies.";

export const metadata = pageMetadata({
  title: "Flooring for Property Managers & Unit Turnovers in LA",
  description,
  path: routes.propertyManagement,
  image: images.livingWide,
});

const summary = `${business.name} supplies and installs flooring for apartment unit turnovers and common areas for property management companies, apartment owners and HOAs across ${regionLine}. We install luxury vinyl plank, carpet, laminate and baseboards between tenants, keep a standard product for your units when you want one, and offer set pricing for property management companies on common turnover scopes.`;

const scopes = [
  {
    title: "Luxury vinyl plank (LVP)",
    body: "Click-together plank with an attached pad is a common turnover choice: it installs quickly over a prepared subfloor and gives every unit the same look.",
  },
  {
    title: "Carpet and pad",
    body: "Carpet for bedrooms, stairs and whole units, including FHA-compliant carpet for properties that need it.",
  },
  {
    title: "Laminate",
    body: "Wood-look laminate for units where it fits the budget and the room.",
  },
  {
    title: "Baseboards and moldings",
    body: "New baseboards and moldings supplied and installed with the floor, so the unit is finished in one visit.",
  },
  {
    title: "Common areas",
    body: "Corridors, lobbies, stairs and amenity rooms, scheduled around the residents who use them.",
  },
];

const reasons = [
  {
    title: "Set pricing for management companies",
    body: "We offer set per-square-foot and per-linear-foot pricing for property management companies on common turnover scopes, so you can budget units before you call. Ask for our price sheet.",
  },
  {
    title: "Materials and installation from one company",
    body: "We supply the flooring from our own warehouse and install it with our own crews, so there is one company to call and one invoice.",
  },
  {
    title: "Capacity for portfolios",
    body: `${facts.installationCrewsLong}, so several units or several properties can be scheduled at once.`,
  },
  {
    title: "The same floor in every unit",
    body: "Pick a standard product for your units and we keep using it, so a unit turned this year matches the one turned last year.",
  },
  {
    title: "Licensed, insured and lead-safe",
    body: `${business.license ? `California ${licenseLine(business.license)}` : "Licensed"}${business.bondedInsured ? ", bonded and insured" : ""}.${business.epaLeadSafe ? " EPA Lead-Safe Certified Firm for buildings built before 1978." : ""}${business.dirRegistration ? ` Registered with the California DIR as a public works contractor (#${business.dirRegistration}) for projects that require it.` : ""}`,
  },
];

const steps = [
  {
    title: "Send the unit and the date",
    body: "Tell us the property address, the unit number, the rooms or approximate square footage, and the move-in date you are working toward.",
  },
  {
    title: "We measure and quote",
    body: "We measure the unit, check the subfloor and confirm what the price includes, such as baseboards, transitions and stairs.",
  },
  {
    title: "Install between tenants",
    body: "Our crew installs the floor in the vacant unit and coordinates access with your on-site manager or maintenance team.",
  },
  {
    title: "Unit ready to show",
    body: "When the work is done we tell you, and we stay reachable if anything needs attention.",
  },
];

const faqs: Faq[] = [
  {
    q: "Do you offer special pricing for property management companies?",
    a: "Yes. We offer set pricing for property management companies on common turnover scopes, such as luxury vinyl plank with attached pad, carpet, laminate and baseboards, with material and installation included. Contact us for the current price sheet.",
  },
  {
    q: "Can you install flooring between move-out and move-in?",
    a: "Yes. Tell us the move-in date when you request the unit. We measure, confirm the scope and schedule the installation in the vacant unit so it is ready in time.",
  },
  {
    q: "Can you handle several units or several properties at once?",
    a: `Yes. With ${facts.installationCrewsLong.toLowerCase()}, we can schedule multiple units and properties, and we work with on-site managers and maintenance teams on access.`,
  },
  {
    q: "Can you keep the same flooring across all our units?",
    a: "Yes. Choose a standard product for your properties and we keep using it on each turnover, so units match. If a product is discontinued by the manufacturer, we show you the closest options before ordering.",
  },
  {
    q: "Do you work in older apartment buildings?",
    a: business.epaLeadSafe
      ? `Yes. ${business.name} is an EPA Lead-Safe Certified Firm (certification ${business.epaLeadSafe}), and we follow lead-safe work practices in buildings built before 1978 when a job disturbs painted surfaces, such as replacing baseboards.`
      : "Yes. We review the building’s age and condition before work starts.",
  },
  {
    q: "Do you install baseboards and FHA carpet?",
    a: "Yes. We supply and install baseboards and moldings with the floor, and we carry FHA-compliant carpet for properties that need it.",
  },
  ...(business.dirRegistration
    ? [
        {
          q: "Can you work on publicly funded or affordable housing projects?",
          a: `Yes. ${business.name} is registered with the California Department of Industrial Relations as a public works contractor (registration #${business.dirRegistration}), which is required for public works projects in California.`,
        },
      ]
    : []),
];

export default function PropertyManagementPage() {
  const glance: [string, string][] = [
    ["Who it’s for", "Property managers, apartment owners, HOAs"],
    ["What we install", "LVP, carpet, laminate, baseboards"],
    ["Pricing", "Set pricing for management companies (ask for the price sheet)"],
    ["Installation capacity", facts.installationCrewsLong],
    ["Service area", regionLine],
    ...(business.epaLeadSafe ? ([["Older buildings", "EPA Lead-Safe Certified Firm"]] as [string, string][]) : []),
  ];

  return (
    <>
      <PageHero
        description={description}
        kicker="Property management"
        title={"Flooring for Property Managers & Apartment Turnovers"}
        subtitle="Units ready for the next tenant, at set pricing."
        image={images.livingWide}
        crumbs={[
          { name: "Installation", href: routes.installation },
          { name: "Property Managers", href: routes.propertyManagement },
        ]}
        actions={
          <>
            <ButtonLink href={estimateFor.turnover} variant="light">
              Request Turnover Pricing
            </ButtonLink>
            {business.phone && (
              <a className={styles.call} href={telHref(business.phone)}>
                Call {business.phone}
              </a>
            )}
          </>
        }
      >
        <p>{summary}</p>
      </PageHero>

      <Glance items={glance} />

      <Section tone="white" labelledBy="scopes-title">
        <Container>
          <SectionHead id="scopes-title" kicker="Turnover scopes" title="What we install in rental units">
            <p>Supplied from our warehouse and installed by our own crews, following each manufacturer’s instructions.</p>
          </SectionHead>
          <FeatureList items={scopes} />
        </Container>
      </Section>

      <Section tone="navy" labelledBy="price-title">
        <Container>
          <div className={styles.price}>
            <div>
              <p className="kicker">Pricing</p>
              <h2 id="price-title">Set pricing for property management companies</h2>
            </div>
            <div className={styles.priceBody}>
              <p>
                For common turnover scopes we offer set pricing to property management companies, with material and
                installation included: luxury vinyl plank with attached pad, laminate and FHA carpet priced per square
                foot, and baseboards priced per linear foot.
              </p>
              <p>Ask for our current price sheet and we’ll send it with our license and insurance details.</p>
              <div className={styles.actions}>
                <ButtonLink href={estimateFor.turnover} variant="light">
                  Request Turnover Pricing
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="ivory" labelledBy="why-title">
        <Container>
          <SectionHead id="why-title" kicker="Why managers call us" title="Built for the way turnovers work" />
          <FeatureList items={reasons} />
        </Container>
      </Section>

      <Section tone="sand" labelledBy="steps-title">
        <Container>
          <SectionHead id="steps-title" kicker="How it works" title="From move-out to ready to rent" />
          <Steps steps={steps} />
        </Container>
      </Section>

      <Section tone="white" labelledBy="space-title">
        <Container>
          <div className={styles.split}>
            <Figure image={images.lobby} ratio="4 / 3" sizes="(min-width: 64rem) 32rem, 100vw" />
            <div className={styles.splitBody}>
              <h2 id="space-title">Common areas and larger projects</h2>
              <p>
                Beyond single units, we install flooring in corridors, lobbies, stairs and amenity rooms, and for full
                building renovations. For larger scopes, see our commercial and multifamily page.
              </p>
              <TextLink href={routes.commercial}>Commercial &amp; multifamily flooring</TextLink>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="sand" labelledBy="shaw-pm-title">
        <Container>
          <SectionHead id="shaw-pm-title" kicker="Authorized Shaw Floors retailer" title="Shaw floors for rental turnovers">
            <p>
              We order Shaw products directly from Shaw. These luxury vinyl lines have a 20 mil or heavier wear layer, the usual
              choice for rental units, and the carpet collections suit apartment turnovers. Pick one standard floor for your
              properties and we’ll keep using it.
            </p>
          </SectionHead>
          <ul className={styles.areas}>
            {[...shawTurnoverVinyl(8), ...topShawSeries("carpet", 3)].map((x) => (
              <li key={x.slug}>
                <a href={shawSeriesHref(x)}>
                  Shaw {x.name}
                  <span className="visually-hidden"> {productNoun(x)}</span>
                </a>
              </li>
            ))}
            <li>
              <a href="/products/brands/shaw-floors">All Shaw collections</a>
            </li>
          </ul>
        </Container>
      </Section>

      <FaqSection
        faqs={faqs}
        tone="ivory"
        id="pm-faq-title"
        title="Property management FAQ"
        intro="Common questions from property managers and apartment owners."
      />

      <Section tone="white" compact labelledBy="pm-areas-title">
        <Container>
          <h2 id="pm-areas-title" className={styles.areasTitle}>
            Where we install turnover flooring
          </h2>
          <ul className={styles.areas}>
            {cities.map((c) => (
              <li key={c.slug}>
                <a href={cityHref(c)}>{c.name}</a>
              </li>
            ))}
            <li>
              <a href={routes.serviceAreas}>All service areas</a>
            </li>
          </ul>
        </Container>
      </Section>

      <InquiryCta
        title="Have units coming up?"
        body="Tell us the property, how many units and when you need them ready. We’ll send our property management pricing and follow up to schedule a measure."
        ctaLabel="Request Turnover Pricing"
        ctaHref={estimateFor.turnover}
      />
      <JsonLd data={propertyManagementJsonLd(routes.propertyManagement, summary)} />
    </>
  );
}
