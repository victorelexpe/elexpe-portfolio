import { HOME_INTRO } from "@/lib/constants";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/ogImage";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Victor Elexpe — Data, Cloud & AI Consultant in Madrid";

export default function OgImage() {
  return renderOgCard({
    eyebrow: "Data, Cloud & AI Consultant",
    title: HOME_INTRO,
  });
}
