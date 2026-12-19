import type { Metadata } from "next";
import { ExperiencePage } from "@/components/ExperiencePage";
import { PATHS } from "@/lib/copy";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Experience",
  description:
    "Victor Elexpe's work on data, cloud, and AI platforms at Almanzor Cloud, Seguros Ocaso, Havas Media Group, and Telefónica, his open-source fixes, and his studies.",
  path: PATHS.experience.en,
  locale: "en",
  languages: PATHS.experience,
});

export default function Page() {
  return <ExperiencePage locale="en" />;
}
