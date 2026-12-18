import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { PATHS } from "@/lib/copy";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  absoluteTitle: "Victor Elexpe — Consultoría de IA, datos y cloud en Madrid",
  description:
    "Consultoría de IA, datos y cloud en Madrid. Verifico sistemas de IA antes de que dependas de ellos, pongo límites a los agentes y construyo software fiable.",
  path: PATHS.home.es,
  type: "profile",
  locale: "es",
  languages: PATHS.home,
});

export default function Page() {
  return <HomePage locale="es" />;
}
