// Strands that enter tangled and leave in order. Each row is the vertical slot of
// every strand at one column; the last columns are sorted.
const COLUMNS = [
  [4, 0, 7, 2, 8, 1, 6, 3, 5],
  [1, 6, 3, 8, 0, 5, 2, 7, 4],
  [7, 2, 5, 0, 6, 3, 8, 1, 4],
  [2, 4, 0, 6, 1, 8, 3, 7, 5],
  [0, 1, 2, 3, 4, 5, 6, 7, 8],
  [0, 1, 2, 3, 4, 5, 6, 7, 8],
  [0, 1, 2, 3, 4, 5, 6, 7, 8],
];
const COLUMN_WIDTH = 100;
const SLOT_HEIGHT = 26;
const WIDTH = (COLUMNS.length - 1) * COLUMN_WIDTH;
const HEIGHT = 8 * SLOT_HEIGHT + 20;

const slotY = (slot: number) => 10 + slot * SLOT_HEIGHT;

const strandPath = (strand: number) =>
  COLUMNS.slice(1).reduce((path, column, index) => {
    const x = index * COLUMN_WIDTH;
    const middle = x + COLUMN_WIDTH / 2;
    const from = slotY(COLUMNS[index][strand]);
    const to = slotY(column[strand]);
    return `${path}C${middle} ${from} ${middle} ${to} ${x + COLUMN_WIDTH} ${to}`;
  }, `M0 ${slotY(COLUMNS[0][strand])}`);

const STRANDS = COLUMNS[0].map((_, strand) => strandPath(strand));

export const Untangle = ({ label }: { label: string }) => (
  <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={label} className="w-full">
    {STRANDS.map((path) => (
      <path key={path} d={path} pathLength={1} className="cycle-draw" fill="none" stroke="currentColor" strokeWidth={3} />
    ))}
  </svg>
);
