import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { FaqSection } from "@/components/home/FaqSection";
import { InquiryCta } from "@/components/home/InquiryCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { allFlooringQuestions, flooringQuestions } from "@/content/flooring-questions";
import { images } from "@/content/images";
import { routes } from "@/content/navigation";
import { productHref, products } from "@/content/products";
import { publishedServices, serviceHref } from "@/content/services";
import { business, telHref } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { faqJsonLd } from "@/lib/structured-data";
import styles from "./page.module.css";

const description =
  "Straight answers to common flooring questions: LVP over tile, attached pads, acclimation, subfloors, estimates, lead-safe work in older homes and contractor licensing in California.";

export const metadata = pageMetadata({
  title: "Flooring Questions, Answered",
  description,
  path: routes.faq,
  image: images.showroomPlanks,
});

const tones = ["white", "ivory", "white"] as const;

export default function FlooringQuestionsPage() {
  return (
    <>
      <PageHero
        description={description}
        updated="2026-12-17"
        kicker="Flooring questions"
        title="Flooring Questions, Answered"
        image={images.showroomPlanks}
        crumbs={[{ name: "Flooring Questions", href: routes.faq }]}
        actions={
          <>
            <ButtonLink href={routes.estimate} variant="light">
              Request an Estimate
            </ButtonLink>
            {business.phone && (
              <a className={styles.call} href={telHref(business.phone)}>
                Ask us: {business.phone}
              </a>
            )}
          </>
        }
      >
        <p>
          The questions customers ask us most before choosing or installing a floor, answered plainly. If yours isn’t here,
          call or visit the Sun Valley showroom and ask.
        </p>
      </PageHero>

      <Section tone="sand" compact labelledBy="toc-title">
        <Container>
          <h2 id="toc-title" className={styles.tocTitle}>
            On this page
          </h2>
          <ul className={styles.toc}>
            {flooringQuestions.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`}>{g.title}</a>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {flooringQuestions.map((g, i) => (
        <FaqSection key={g.id} id={g.id} faqs={g.faqs} title={g.title} intro={g.intro} tone={tones[i % tones.length]} schema={false} />
      ))}

      <Section tone="sand" labelledBy="more-title">
        <Container>
          <h2 id="more-title" className={styles.moreTitle}>
            More answers by floor type
          </h2>
          <div className={styles.more}>
            <div>
              <h3>Choosing</h3>
              <ul>
                {products.map((p) => (
                  <li key={p.slug}>
                    <Link href={productHref(p)}>{p.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Installing</h3>
              <ul>
                {publishedServices.map((s) => (
                  <li key={s.slug}>
                    <Link href={serviceHref(s)}>{s.name}</Link>
                  </li>
                ))}
                <li>
                  <Link href={routes.propertyManagement}>Flooring for property managers</Link>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <InquiryCta />
      <JsonLd data={faqJsonLd(allFlooringQuestions)} />
    </>
  );
}
