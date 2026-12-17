import { ImageResponse } from "next/og";
import { SHAW } from "@/lib/shaw-collections";
import { SHAW_PRICES, money } from "@/lib/shaw-pricing";
import { business } from "@/content/site";

/** Share image for the Shaw price page: the five starting prices on brand colors. */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Shaw Floors installed starting prices per square foot in Los Angeles, from V & A Flooring Inc";
export const dynamicParams = false;
export const generateStaticParams = () => [{ brand: SHAW }];

export default async function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#172B3A", color: "#F7F4EE", padding: 64, position: "relative" }}>
        <div style={{ position: "absolute", top: 32, left: 32, right: 32, bottom: 32, border: "2px solid rgba(217,194,156,0.6)", display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 6, color: "#D9C29C", fontWeight: 700 }}>AUTHORIZED SHAW FLOORS RETAILER</div>
          <div style={{ display: "flex", fontSize: 64, fontWeight: 700, lineHeight: 1.05, marginTop: 22 }}>Shaw flooring, installed</div>
          <div style={{ display: "flex", fontSize: 30, color: "#E3CDA4", marginTop: 12 }}>Starting prices per sq ft · material + labor · Los Angeles</div>
          <div style={{ display: "flex", gap: 16, marginTop: 44 }}>
            {SHAW_PRICES.map((p) => (
              <div key={p.key} style={{ display: "flex", flexDirection: "column", flex: 1, background: "#213848", borderTop: "5px solid #AA8453", padding: "22px 20px" }}>
                <div style={{ display: "flex", fontSize: 22, color: "#E6DED1", fontWeight: 600, height: 58 }}>{p.key === "lvp" ? "Luxury Vinyl Plank" : p.label}</div>
                <div style={{ display: "flex", fontSize: 18, color: "#D9C29C", letterSpacing: 2, marginTop: 6 }}>FROM</div>
                <div style={{ display: "flex", fontSize: 52, fontWeight: 800, marginTop: 2 }}>{money(p.price)}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", marginTop: "auto", fontSize: 26, fontWeight: 700, letterSpacing: 2 }}>V &amp; A FLOORING INC{business.phone ? ` · ${business.phone}` : ""} · SUN VALLEY, LA</div>
        </div>
      </div>
    ),
    size,
  );
}
