import type { Metadata } from "next";
import { SimRacing } from "@/components/SimRacing";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Sim racing",
  description:
    "Victor Elexpe's sim racing in Assetto Corsa Competizione and iRacing, usually in a McLaren 720S GT3 Evo: lap times by circuit.",
  path: "/sim-racing",
});

export default function SimRacingPage() {
  return (
    <main>
      <SimRacing />
    </main>
  );
}
