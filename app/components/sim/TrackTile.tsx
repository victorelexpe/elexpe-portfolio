import type { SimLap } from "@/lib/constants";
import { TRACK_PATHS } from "@/lib/trackPaths";

type TrackTileProps = {
  lap: SimLap;
  index: number;
};

// Roughly one second of animation per kilometre, so longer tracks lap slower.
const lapSeconds = (lengthKm: number) => Math.max(4, lengthKm * 0.9);

export const TrackTile = ({ lap, index }: TrackTileProps) => {
  const path = TRACK_PATHS[lap.outline];
  const duration = lapSeconds(lap.lengthKm);

  return (
    <article className="group border-t border-white/30 pt-5">
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="h-56 w-full text-white transition-colors duration-300 group-hover:text-signal"
      >
        <path
          d={path}
          pathLength={1}
          className="track-outline"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <g className="track-dot">
          <circle r={2.6} className="fill-signal" />
          <animateMotion
            dur={`${duration}s`}
            begin={`-${(index * 1.3) % duration}s`}
            repeatCount="indefinite"
            path={path}
          />
        </g>
      </svg>

      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h2 className="text-title font-semibold">{lap.track}</h2>
        {lap.time ? <p className="display text-section tabular-nums text-signal">{lap.time}</p> : null}
      </div>
      <p className="mt-1 text-meta text-white/70">
        {lap.lengthKm.toFixed(3)} km, {lap.country}
        {lap.time ? ". Best lap" : ". No time yet"}
        {lap.game ? ` in ${lap.game}` : ""}
      </p>
    </article>
  );
};
