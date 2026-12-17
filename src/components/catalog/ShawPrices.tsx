import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { routes } from "@/content/navigation";
import { business, telHref } from "@/content/site";
import { CALL_LINE, PRICE_NOTE, PRICES_AS_OF_LABEL, SHAW_PRICES, SHAW_PRICES_PATH, money, type ShawPrice } from "@/lib/shaw-pricing";
import styles from "./ShawPrices.module.css";

const estimateFor = (p: ShawPrice | string) =>
  `${routes.estimate}?product=${encodeURIComponent(typeof p === "string" ? p : `Shaw Floors – ${p.label} (installed)`)}`;

/** Phone + estimate buttons used under every Shaw price. */
export function PriceCall({ product, tone = "light" }: { product: ShawPrice | string; tone?: "light" | "dark" }) {
  return (
    <div className={`${styles.call} ${tone === "dark" ? styles.callDark : ""}`}>
      {business.phone && (
        <a className={styles.phone} href={telHref(business.phone)}>
          Call {business.phone}
        </a>
      )}
      <ButtonLink href={estimateFor(product)} variant={tone === "dark" ? "outline-light" : "secondary"}>
        Request an Estimate
      </ButtonLink>
    </div>
  );
}

/** The five Shaw starting prices as cards. `linkPage` adds a link to the full price page. */
export function ShawPriceCards({ linkPage = false, headingLevel = 3 }: { linkPage?: boolean; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <>
      <ul className={styles.cards}>
        {SHAW_PRICES.map((p) => (
          <li key={p.key} id={p.key} className={styles.card}>
            <H className={styles.label}>Shaw {p.label}</H>
            <p className={styles.from}>Installed from</p>
            <p className={styles.price}>
              <data value={p.price.toFixed(2)}>{money(p.price)}</data>
              <span> per sq ft</span>
            </p>
            <p className={styles.incl}>Material + labor</p>
            <p className={styles.blurb}>{p.blurb}</p>
          </li>
        ))}
      </ul>
      <p className={styles.note}>
        {PRICE_NOTE} Prices as of {PRICES_AS_OF_LABEL}. <strong>{CALL_LINE}</strong>
        {linkPage && (
          <>
            {" "}
            <Link href={SHAW_PRICES_PATH}>See Shaw prices and cost examples</Link>.
          </>
        )}
      </p>
    </>
  );
}

/** One collection's starting price, for the collection page hero area. */
export function SeriesPriceBand({ price, name }: { price: ShawPrice | null; name: string }) {
  return (
    <div className={styles.band}>
      {price ? (
        <p className={styles.bandPrice}>
          <span className={styles.bandFrom}>Installed from</span>{" "}
          <strong>
            <data value={price.price.toFixed(2)}>{money(price.price)}</data> per sq ft
          </strong>{" "}
          <span className={styles.bandIncl}>material + labor</span>
        </p>
      ) : (
        <p className={styles.bandPrice}>
          <strong>Call for pricing</strong> <span className={styles.bandIncl}>on Shaw {name}, supplied and installed</span>
        </p>
      )}
      <p className={styles.bandNote}>
        {price ? "Starting price in the Los Angeles area. " : ""}
        {CALL_LINE} <Link href={SHAW_PRICES_PATH}>All Shaw prices</Link>
      </p>
    </div>
  );
}
