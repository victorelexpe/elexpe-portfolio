import { ImageResponse } from "next/og";
import { cornerPath, CYCLE_SIZE, cyclePath, edgePath } from "@/lib/hypercube";
import { siteMetadata } from "@/lib/metadata";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

type OgCardOptions = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  footer?: string;
};

const INK = "#16150f";
const DRAWING = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="460" viewBox="0 0 ${CYCLE_SIZE} ${CYCLE_SIZE}"><path d="${edgePath()}" fill="none" stroke="${INK}" stroke-width="0.6" opacity="0.22"/><path d="${cornerPath()}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="${cyclePath()}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
)}`;

// One visual language for every share card: the brand colour, black, and the hypercube cycle.
export const renderOgCard = ({ eyebrow, title, subtitle, footer = "elexpe.dev" }: OgCardOptions) =>
  new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 40,
          backgroundColor: "#68b6ff",
          color: INK,
          padding: "64px 48px 64px 72px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, height: "100%" }}>
          <div style={{ fontSize: 28 }}>{eyebrow}</div>
          <div style={{ marginTop: 28, fontSize: title.length > 60 ? 50 : 60, lineHeight: 1.08, letterSpacing: -1.5 }}>
            {title}
          </div>
          {subtitle ? <div style={{ marginTop: 24, fontSize: 28, lineHeight: 1.35 }}>{subtitle}</div> : null}
          <div style={{ marginTop: "auto", fontSize: 26 }}>{`${siteMetadata.author} · ${footer}`}</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={DRAWING} alt="" width={460} height={460} />
      </div>
    ),
    OG_SIZE,
  );
