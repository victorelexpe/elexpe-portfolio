import { COPY } from "@/lib/copy";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/ogImage";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Consulting — Victor Elexpe";

export default function OgImage() {
  return renderOgCard({
    eyebrow: "Consulting",
    title: "AI verification, agents in production, and data platforms",
    report: COPY.en.report,
  });
}
