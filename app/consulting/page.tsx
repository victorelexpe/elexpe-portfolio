import type { Metadata } from "next";
import { ConsultingPage } from "@/components/ConsultingPage";
import { PATHS } from "@/lib/copy";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Data, Cloud & AI Consulting",
  description:
    "Consulting on data platforms, Google Cloud architecture, and AI in production, by Victor Elexpe in Madrid. Experience in telecom, media, and insurance.",
  path: PATHS.consulting.en,
  languages: PATHS.consulting,
});

export default function Page() {
  return <ConsultingPage locale="en" />;
}
