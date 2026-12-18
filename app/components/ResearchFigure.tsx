import { HypercubeCycle } from "@/components/HypercubeCycle";
import type { ResearchArticle } from "@/lib/constants";

// Q3 drawn as two nested squares. Vertices are indexed by their binary label.
const CUBE: [number, number][] = [
  [20, 180], [180, 180], [20, 20], [180, 20],
  [65, 135], [135, 135], [65, 65], [135, 65],
];
const CUBE_EDGES = CUBE.flatMap((_, a) =>
  [1, 2, 4].filter((bit) => !(a & bit)).map((bit) => [a, a | bit] as const),
);
// The Gray code 000, 001, 011, 010, 110, 111, 101, 100.
const CYCLE = [0, 1, 3, 2, 6, 7, 5, 4];
// Opposite edges of the outer face, both on the cycle: an inscribed square.
const SQUARE_EDGES = [[0, 1], [2, 3]] as const;

const HypercubeFigure = () => (
  <svg
    viewBox="0 0 200 200"
    role="img"
    aria-label="A cube with a closed route through its eight corners. The route uses the top and bottom edges of the outer face, which form an inscribed square."
    className="mx-auto w-full max-w-xs"
  >
    <rect x={20} y={20} width={160} height={160} className="fill-signal/30" />
    {CUBE_EDGES.map(([a, b]) => (
      <line key={`${a}-${b}`} x1={CUBE[a][0]} y1={CUBE[a][1]} x2={CUBE[b][0]} y2={CUBE[b][1]} className="stroke-rule" strokeWidth={1.5} />
    ))}
    <polygon points={CYCLE.map((v) => CUBE[v].join(",")).join(" ")} fill="none" className="stroke-ink" strokeWidth={2} strokeLinejoin="round" />
    {SQUARE_EDGES.map(([a, b]) => (
      <line key={`${a}-${b}`} x1={CUBE[a][0]} y1={CUBE[a][1]} x2={CUBE[b][0]} y2={CUBE[b][1]} className="stroke-signal group-hover:stroke-white" strokeWidth={7} strokeLinecap="round" />
    ))}
    {CUBE.map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r={4.5} className="fill-ink" />
    ))}
  </svg>
);

// Alquerque board: column a-e is x, rank 1 (the hunters' side) is at the bottom.
const POINTS = [0, 1, 2, 3, 4];
const at = (v: number) => 20 + v * 40;
// Every diagonal of the full board, as [x1, y1, x2, y2].
const DIAGONALS = [
  [0, 0, 4, 4], [0, 4, 4, 0],
  [0, 2, 2, 0], [2, 0, 4, 2], [4, 2, 2, 4], [2, 4, 0, 2],
];
// Ten hunters on ranks 1 and 2, plus the two extras on a3 and e3.
const HUNTERS = [
  ...[3, 4].flatMap((y) => POINTS.map((x) => [x, y])),
  [0, 2],
  [4, 2],
];

const AlquerqueFigure = () => (
  <svg
    viewBox="0 0 200 200"
    role="img"
    aria-label="A five by five alquerque board. The hare stands in the centre. Ten hunters fill the two bottom rows and two more stand at the ends of the middle row."
    className="mx-auto w-full max-w-xs"
  >
    <g className="stroke-ink" strokeWidth={1.2}>
      {POINTS.map((v) => (
        <g key={v}>
          <line x1={at(0)} y1={at(v)} x2={at(4)} y2={at(v)} />
          <line x1={at(v)} y1={at(0)} x2={at(v)} y2={at(4)} />
        </g>
      ))}
      {DIAGONALS.map(([x1, y1, x2, y2]) => (
        <line key={`${x1}${y1}${x2}${y2}`} x1={at(x1)} y1={at(y1)} x2={at(x2)} y2={at(y2)} />
      ))}
    </g>
    {HUNTERS.map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={at(x)} cy={at(y)} r={10} className="fill-ink" />
    ))}
    <circle cx={at(2)} cy={at(2)} r={11} className="fill-signal stroke-ink group-hover:fill-white" strokeWidth={3} />
  </svg>
);

const FIGURES = {
  hypercube: {
    Drawing: HypercubeFigure,
    caption:
      "In three dimensions, every such route has an inscribed square. Here the route uses two opposite edges of the outer face.",
  },
  alquerque: {
    Drawing: AlquerqueFigure,
    caption:
      "One of the starting positions: the hare in the centre, twelve hunters below and beside it, on the board with all diagonals.",
  },
};

export const ResearchDrawing = ({ figure }: { figure: ResearchArticle["figure"] }) => {
  const { Drawing } = FIGURES[figure];
  return <Drawing />;
};

export const ResearchFigure = ({ figure }: { figure: ResearchArticle["figure"] }) => {
  const { Drawing, caption } = FIGURES[figure];
  return (
    <figure className="my-14 bg-mist p-8 sm:p-12">
      <Drawing />
      <figcaption className="mx-auto mt-6 max-w-sm text-center text-meta text-ink-muted">
        {caption}
      </figcaption>
    </figure>
  );
};

// The counterexample itself, for the section that states the answer.
export const SquareFreeCycleFigure = () => (
  <figure className="my-10 bg-signal p-8 sm:p-12">
    <HypercubeCycle
      label="One continuous line that visits the 256 corners of an eight-dimensional cube and returns to where it started"
      className="mx-auto w-full max-w-md"
    />
    <figcaption className="mx-auto mt-6 max-w-sm text-center text-meta">
      One line through all 256 corners of the eight-dimensional cube, with no inscribed square.
    </figcaption>
  </figure>
);
