import type { Metadata } from "next";
import { ConsultingPage } from "@/components/ConsultingPage";
import { PATHS } from "@/lib/copy";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Consultoría de datos, cloud e IA en Madrid",
  description:
    "Consultoría de plataformas de datos, arquitectura en Google Cloud e IA en producción, con Victor Elexpe en Madrid. Experiencia en telecomunicaciones, medios y seguros.",
  path: PATHS.consulting.es,
  locale: "es",
  languages: PATHS.consulting,
});

export default function Page() {
  return <ConsultingPage locale="es" />;
}
