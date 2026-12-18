import { cornerPath, CYCLE_SIZE, cyclePath, edgePath } from "@/lib/hypercube";

const PATH = cyclePath();
const CORNERS = cornerPath();
const EDGES = edgePath();

export const HypercubeCycle = ({ label, className = "" }: { label: string; className?: string }) => (
  <svg viewBox={`0 0 ${CYCLE_SIZE} ${CYCLE_SIZE}`} role="img" aria-label={label} className={className}>
    <path d={EDGES} fill="none" stroke="currentColor" strokeWidth={0.6} opacity={0.22} />
    <path d={CORNERS} stroke="currentColor" strokeWidth={5} strokeLinecap="round" />
    <path
      d={PATH}
      pathLength={1}
      className="cycle-draw"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinejoin="round"
    />
  </svg>
);
