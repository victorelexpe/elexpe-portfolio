import { COPY } from "@/lib/copy";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/ogImage";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Consultoría — Victor Elexpe";

export default function OgImage() {
  return renderOgCard({
    eyebrow: "Consultoría",
    title: "Verificación de IA, agentes en producción y plataformas de datos",
    report: COPY.es.report,
  });
}
