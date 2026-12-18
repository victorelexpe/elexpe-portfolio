import type { Metadata } from "next";
import { ConsultingPage } from "@/components/ConsultingPage";
import { PATHS } from "@/lib/copy";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "AI, Data & Cloud Consulting",
  description:
    "Consulting on AI verification, agents in production, and data platforms on Google Cloud, by Victor Elexpe in Madrid. Experience in telecom, media, and insurance.",
  path: PATHS.consulting.en,
  languages: PATHS.consulting,
});

export default function Page() {
  return <ConsultingPage locale="en" />;
}
