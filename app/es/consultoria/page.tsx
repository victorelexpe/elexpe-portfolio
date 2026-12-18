import type { Metadata } from "next";
import { ConsultingPage } from "@/components/ConsultingPage";
import { PATHS } from "@/lib/copy";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Consultoría de IA, datos y cloud en Madrid",
  description:
    "Verificación de IA, agentes en producción y plataformas de datos en Google Cloud, con Victor Elexpe en Madrid. Experiencia en telecomunicaciones, medios y seguros.",
  path: PATHS.consulting.es,
  locale: "es",
  languages: PATHS.consulting,
});

export default function Page() {
  return <ConsultingPage locale="es" />;
}
