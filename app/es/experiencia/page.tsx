import type { Metadata } from "next";
import { ExperiencePage } from "@/components/ExperiencePage";
import { PATHS } from "@/lib/copy";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Experiencia",
  description:
    "El trabajo de Victor Elexpe en plataformas de datos, cloud e IA en Almanzor Cloud, Seguros Ocaso, Havas Media Group y Telefónica, sus arreglos en código abierto y su formación.",
  path: PATHS.experience.es,
  locale: "es",
  languages: PATHS.experience,
});

export default function Page() {
  return <ExperiencePage locale="es" />;
}
