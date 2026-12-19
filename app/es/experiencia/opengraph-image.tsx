import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/ogImage";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Experiencia — Victor Elexpe";

export default function OgImage() {
  return renderOgCard({
    eyebrow: "Experiencia",
    title: "Telecomunicaciones, medios, seguros y universidad",
    subtitle: "Dónde he trabajado y dónde he estudiado.",
  });
}
