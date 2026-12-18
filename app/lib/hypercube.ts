// The square-free Hamiltonian cycle of the 8-dimensional hypercube published in
// github.com/victorelexpe/inscribed-squares-hypercube (data/counterexamples/Q8.json).
// Each digit is the coordinate that changes at that step, starting from vertex 0.
const FLIPS =
  "0237214012705143503423047046042542372302712072162712652160167031036536726705146204265245273274275342347047621620564562051351261205341523572132156123026403475075125146536571241504604153147137160165472502634234752701241574621620365367167031631731061041651461";

const DIMENSION = 8;
export const CYCLE_SIZE = 400;
const STEP = 37;

// Petrie projection: each dimension is a direction, spread evenly over half a turn.
const DIRECTIONS = Array.from({ length: DIMENSION }, (_, k) => {
  const angle = (Math.PI * (k + 0.5)) / DIMENSION;
  return [Math.cos(angle) * STEP, Math.sin(angle) * STEP];
});

const position = (vertex: number) => {
  let x = CYCLE_SIZE / 2;
  let y = CYCLE_SIZE / 2;
  DIRECTIONS.forEach(([dx, dy], k) => {
    const sign = (vertex >> k) & 1 ? 1 : -1;
    x += sign * dx;
    y += sign * dy;
  });
  return `${x.toFixed(1)} ${y.toFixed(1)}`;
};

const VERTICES = Array.from({ length: 1 << DIMENSION }, (_, vertex) => vertex);

// Several corners and edges share a place in the projection, so each is kept once.
export const cornerPath = () =>
  Array.from(new Set(VERTICES.map((vertex) => `M${position(vertex)}h0`))).join("");

export const edgePath = () =>
  Array.from(
    new Set(
      VERTICES.flatMap((vertex) =>
        DIRECTIONS.map((_, k) => 1 << k)
          .filter((bit) => !(vertex & bit))
          .map((bit) => `M${position(vertex)}L${position(vertex | bit)}`),
      ),
    ),
  ).join("");

// One closed line through all 256 corners.
export const cyclePath = () => {
  let vertex = 0;
  const points = FLIPS.split("").map((flip) => {
    const point = position(vertex);
    vertex ^= 1 << Number(flip);
    return point;
  });
  return `M${points.join("L")}Z`;
};
