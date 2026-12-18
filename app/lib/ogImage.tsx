import { ImageResponse } from "next/og";
import { cornerPath, CYCLE_SIZE, cyclePath, edgePath } from "@/lib/hypercube";
import type { Copy } from "@/lib/copy";
import { siteMetadata } from "@/lib/metadata";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

type OgCardOptions = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  footer?: string;
  // Shows the sample report instead of the hypercube cycle.
  report?: Copy["report"];
};

const INK = "#16150f";
const DRAWING = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="460" viewBox="0 0 ${CYCLE_SIZE} ${CYCLE_SIZE}"><path d="${edgePath()}" fill="none" stroke="${INK}" stroke-width="0.6" opacity="0.22"/><path d="${cornerPath()}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="${cyclePath()}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
)}`;

const ReportPanel = ({ report }: { report: Copy["report"] }) => (
  <div style={{ display: "flex", flexDirection: "column", width: 500, backgroundColor: "#ffffff", padding: 32 }}>
    <div style={{ fontSize: 20 }}>{report.label}</div>
    <div style={{ marginTop: 4, marginBottom: 14, fontSize: 28 }}>{report.system}</div>
    {report.checks.map((check) => (
      <div
        key={check.text}
        style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, borderTop: "1px solid #d6d5ce", padding: "10px 0", fontSize: 20 }}
      >
        <div style={{ display: "flex", flex: 1 }}>{check.text}</div>
        <div style={{ display: "flex", padding: "2px 10px", backgroundColor: check.holds ? "#f1f1ee" : INK, color: check.holds ? INK : "#ffffff" }}>
          {check.holds ? report.holds : report.fails}
        </div>
      </div>
    ))}
    <div style={{ marginTop: 14, fontSize: 32 }}>{report.verdict}</div>
  </div>
);

// One visual language for every share card: the brand colour, black, and one drawing.
export const renderOgCard = ({ eyebrow, title, subtitle, footer = "elexpe.dev", report }: OgCardOptions) =>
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
        {report ? (
          <ReportPanel report={report} />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={DRAWING} alt="" width={460} height={460} />
        )}
      </div>
    ),
    OG_SIZE,
  );
