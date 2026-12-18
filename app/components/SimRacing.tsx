import { PageHeader } from "@/components/PageHeader";
import { TrackTile } from "@/components/sim/TrackTile";
import { SIM_RACING } from "@/lib/constants";

export const SimRacing = () => (
  <>
    <PageHeader
      title="Sim racing"
      intro={`Off the clock, in ${SIM_RACING.platforms.join(" and ")}. Usually in a ${SIM_RACING.car}, on a ${SIM_RACING.rig}.`}
    />
    <section className="bg-ink py-20 text-white">
      <div className="shell">
        <div className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {SIM_RACING.laps.map((lap, index) => (
            <TrackTile key={lap.track} lap={lap} index={index} />
          ))}
        </div>
        <p className="mt-16 text-sm text-white/60">
          Track outlines: f1-circuits (MIT) · © OpenStreetMap contributors
        </p>
      </div>
    </section>
  </>
);
