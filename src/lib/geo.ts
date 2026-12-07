// Simple equirectangular projection for the island. At 6–10°N one degree of
// longitude is ~0.99 of a degree of latitude, so no correction is needed.
const LON0 = 79.55;
const LAT0 = 9.95;
const K = 220;

export const MAP_W = Math.round((81.98 - LON0) * K);
export const MAP_H = Math.round((LAT0 - 5.8) * K);

export function project(lat: number, lon: number): [number, number] {
  return [+((lon - LON0) * K).toFixed(1), +((LAT0 - lat) * K).toFixed(1)];
}

// Hand-traced coastline, clockwise from Kankesanthurai (lat, lon).
const coast: [number, number][] = [
  [9.82, 80.05], [9.83, 80.2], [9.82, 80.25], [9.74, 80.33], [9.66, 80.42], [9.55, 80.52],
  [9.42, 80.64], [9.27, 80.81], [9.1, 80.9], [8.95, 81.0], [8.8, 81.1], [8.68, 81.19],
  [8.58, 81.24], [8.48, 81.33], [8.33, 81.39], [8.15, 81.44], [7.95, 81.55], [7.78, 81.65],
  [7.6, 81.73], [7.4, 81.83], [7.15, 81.87], [6.9, 81.86], [6.8, 81.82], [6.62, 81.75],
  [6.47, 81.65], [6.36, 81.53], [6.25, 81.38], [6.17, 81.23], [6.11, 81.1], [6.05, 80.95],
  [6.01, 80.8], [5.95, 80.62], [5.92, 80.58], [5.94, 80.46], [5.98, 80.35], [6.03, 80.22],
  [6.1, 80.12], [6.22, 80.05], [6.4, 79.99], [6.6, 79.95], [6.8, 79.88], [6.95, 79.84],
  [7.15, 79.83], [7.4, 79.8], [7.6, 79.79], [7.85, 79.79], [8.1, 79.73], [8.27, 79.71],
  [8.4, 79.82], [8.6, 79.87], [8.8, 79.9], [8.97, 79.88], [9.06, 79.8], [9.09, 79.74],
  [9.1, 79.9], [9.08, 80.03], [9.25, 80.08], [9.42, 80.12], [9.55, 80.1], [9.62, 80.03],
  [9.68, 79.9], [9.76, 79.92],
];

// Smooth closed path through the midpoints, using each traced point as a
// quadratic control point. Reads as a drawn line rather than a polygon.
function smoothClosed(pts: [number, number][]): string {
  const p = pts.map(([la, lo]) => project(la, lo));
  const mid = (a: [number, number], b: [number, number]) =>
    [((a[0] + b[0]) / 2).toFixed(1), ((a[1] + b[1]) / 2).toFixed(1)].join(" ");
  let d = `M ${mid(p[p.length - 1], p[0])}`;
  for (let i = 0; i < p.length; i++) {
    const next = p[(i + 1) % p.length];
    d += ` Q ${p[i][0]} ${p[i][1]} ${mid(p[i], next)}`;
  }
  return d + " Z";
}

export const coastPath = smoothClosed(coast);

function line(pts: [number, number][]): string {
  return pts
    .map(([la, lo], i) => {
      const [x, y] = project(la, lo);
      return `${i ? "L" : "M"} ${x} ${y}`;
    })
    .join(" ");
}

// Main line: Colombo – Peradeniya – Hatton – Nanu Oya – Haputale – Ella – Badulla
export const railHills = line([
  [6.933, 79.85], [7.15, 80.1], [7.32, 80.39], [7.27, 80.6], [7.1, 80.62], [6.89, 80.6],
  [6.95, 80.74], [6.85, 80.86], [6.77, 80.96], [6.87, 81.05], [6.99, 81.06],
]);
// Kandy branch off Peradeniya
export const railKandy = line([[7.27, 80.6], [7.293, 80.635]]);
// Coast line: Colombo – Galle – Matara – Beliatta
export const railCoast = line([
  [6.933, 79.85], [6.6, 79.96], [6.3, 80.03], [6.03, 80.22], [5.96, 80.45], [5.95, 80.54], [6.05, 80.73],
]);

export const towns: { name: string; lat: number; lon: number; anchor?: "start" | "end" }[] = [
  { name: "Colombo", lat: 6.927, lon: 79.861, anchor: "end" },
  { name: "Jaffna", lat: 9.661, lon: 80.025 },
  { name: "Trincomalee", lat: 8.587, lon: 81.215 },
  { name: "Batticaloa", lat: 7.717, lon: 81.7, anchor: "end" },
];
