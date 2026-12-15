import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/ogImage";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Research — Victor Elexpe";

export default function OgImage() {
  return renderOgCard({
    eyebrow: "Research",
    title: "Problems with an answer anyone can check",
    subtitle: "AI agents propose, an exact verifier decides.",
  });
}
