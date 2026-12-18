import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { PATHS } from "@/lib/copy";
import { pageMetadata, siteMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  description: siteMetadata.description,
  path: PATHS.home.en,
  type: "profile",
  languages: PATHS.home,
});

export default function Page() {
  return <HomePage locale="en" />;
}
