import { ImageResponse } from "next/og";
import { SHAW, getShawSeries, productNoun, shawSeries } from "@/lib/shaw-collections";
import { money, seriesPrice } from "@/lib/shaw-pricing";

/** Share image per Shaw collection: brand colors, collection name and the authorized-retailer line. */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Shaw Floors collection at V & A Flooring Inc, an authorized Shaw Floors retailer in Sun Valley, Los Angeles";
export const dynamicParams = false;
export const generateStaticParams = () => shawSeries().map((s) => ({ brand: SHAW, collection: s.slug }));

export default async function Image({ params }: { params: Promise<{ brand: string; collection: string }> }) {
  const { collection } = await params;
  const s = getShawSeries(collection);
  const name = s ? `Shaw ${s.name}` : "Shaw Floors";
  const noun = s ? productNoun(s) : "Flooring";
  const count = s ? `${s.items.length} ${s.category === "carpet" ? "styles" : s.category === "tile" ? "colors and formats" : "colors"}` : "";
  const price = s ? seriesPrice(s) : null;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#172B3A", color: "#F7F4EE", padding: 72, position: "relative" }}>
        <div style={{ position: "absolute", top: 36, left: 36, right: 36, bottom: 36, border: "2px solid rgba(217,194,156,0.6)", display: "flex" }} />
        <div style={{ position: "absolute", right: 72, bottom: 72, width: 210, height: 184, display: "flex", flexWrap: "wrap" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 146, height: 57, background: "#23394E" }} />
          <div style={{ position: "absolute", left: 153, top: 0, width: 57, height: 120, background: "#23394E" }} />
          <div style={{ position: "absolute", left: 63, top: 127, width: 147, height: 57, background: "#23394E" }} />
          <div style={{ position: "absolute", left: 0, top: 63, width: 57, height: 121, background: "#23394E" }} />
          <div style={{ position: "absolute", left: 63, top: 63, width: 83, height: 57, background: "#AA8453" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#D9C29C", fontWeight: 700 }}>AUTHORIZED SHAW FLOORS RETAILER</div>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 820 }}>
            <div style={{ display: "flex", fontSize: name.length > 26 ? 66 : 82, fontWeight: 700, lineHeight: 1.05 }}>{name}</div>
            <div style={{ display: "flex", fontSize: 38, color: "#E3CDA4", marginTop: 18 }}>{noun}</div>
            {count && <div style={{ display: "flex", fontSize: 28, color: "#C9D0D6", marginTop: 14 }}>{count} · samples and installation</div>}
            {price && (
              <div style={{ display: "flex", alignItems: "baseline", marginTop: 26, fontSize: 30, color: "#D9C29C" }}>
                INSTALLED FROM&nbsp;<span style={{ fontSize: 46, fontWeight: 800, color: "#F7F4EE" }}>{money(price.price)}</span>&nbsp;/ SQ FT · MATERIAL + LABOR
              </div>
            )}
          </div>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 700, letterSpacing: 2 }}>V &amp; A FLOORING INC · SUN VALLEY, LOS ANGELES</div>
        </div>
      </div>
    ),
    size,
  );
}
