import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { PATHS } from "@/lib/copy";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  absoluteTitle: "Victor Elexpe — Consultoría de datos, cloud e IA en Madrid",
  description:
    "Consultoría de datos, cloud e IA en Madrid. Plataformas de datos, arquitectura en Google Cloud y sistemas de IA que funcionan en producción.",
  path: PATHS.home.es,
  type: "profile",
  locale: "es",
  languages: PATHS.home,
});

export default function Page() {
  return <HomePage locale="es" />;
}
