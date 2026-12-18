import { HOME_INTRO } from "@/lib/constants";
import { COPY } from "@/lib/copy";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/ogImage";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Victor Elexpe — AI, Data & Cloud Consultant in Madrid";

export default function OgImage() {
  return renderOgCard({
    eyebrow: "AI, Data & Cloud Consultant",
    title: HOME_INTRO,
    report: COPY.en.report,
  });
}
