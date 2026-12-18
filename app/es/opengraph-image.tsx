import { COPY } from "@/lib/copy";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/ogImage";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Victor Elexpe — Consultoría de IA, datos y cloud en Madrid";

export default function OgImage() {
  return renderOgCard({
    eyebrow: "Consultoría de IA, datos y cloud",
    title: COPY.es.home.intro,
    report: COPY.es.report,
  });
}
