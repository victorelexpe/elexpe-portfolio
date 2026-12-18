import { COPY } from "@/lib/copy";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/ogImage";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Victor Elexpe — Consultoría de datos, cloud e IA en Madrid";

export default function OgImage() {
  return renderOgCard({
    eyebrow: "Consultoría de datos, cloud e IA",
    title: COPY.es.home.intro,
  });
}
