// Through-service lines at detail zoom (owner bug, 4 Dec: Wien→Venezia crossed the Venice lagoon).
//
// A reviewed through line's published coords come from the coarse network tier (vertices up to about 20 km apart).
// Its geometryLineage names, per consecutive call pair (a leg), the source edges that path was built from, in order,
// with `reversed` flags. Where the viewer has loaded every source edge of a leg as a detailed row from the spatial
// chunks, that leg is drawn from those rows: the same railway path the frequency layer draws, with no extra bytes and
// no data revision. Every other leg keeps its own piece of the published line, cut at its two calls. The join rule is
// the composer's: concatenate in order and drop a piece's first point when it equals the previous last point; small
// gaps (station offsets, coarse vs detailed rounding) are kept as they are.
//
// Fail-closed: a line whose lineage is missing or malformed, whose calls cannot be placed on its published line, or
// that has a published schematic connector leg (it stays exactly as published, dashed) is not stitched. Nothing here
// changes a line's geometryStatus, services, counts or dash; only its drawn coords and `_throughGeometry`, which the
// panel reads ('detail' only when every leg is drawn from detailed rows).

const samePoint = (a, b) => a && b && a[0] === b[0] && a[1] === b[1];
// A prepared row may carry its full geometry only in `_world` (packed web-mercator units, atlas-core worldPoint) with
// `coords` holding just its ends: read every point, as [lon, lat].
// Many through lines share the same spatial rows: each row's points are unpacked once (rows are immutable once
// prepared; a replaced row is a new object).
const unpacked = new WeakMap();
export function pointsOf(row) {
  const world = row?._world;
  if (world instanceof Float64Array && world.length >= 4 && world.length % 2 === 0 && world.length / 2 >= (row.coords?.length || 0)) {
    const known = unpacked.get(world);
    if (known) return known;
    const out = new Array(world.length / 2);
    for (let i = 0; i < out.length; i++) {
      const x = world[2 * i], y = world[2 * i + 1];
      out[i] = [x / 256 * 360 - 180, Math.atan(Math.sinh(Math.PI * (1 - 2 * y / 256))) * 180 / Math.PI];
    }
    unpacked.set(world, out);
    return out;
  }
  return Array.isArray(row?.coords) ? row.coords : [];
}
const d2 = (p, q) => { const dx = (p[0] - q[0]) * Math.cos((p[1] + q[1]) * Math.PI / 360), dy = p[1] - q[1]; return dx * dx + dy * dy; };
const metres = (p, q) => Math.sqrt(d2(p, q)) * 111320;
// A detailed leg must start and end within this distance of its two calls (the composer tolerates station joins up
// to 1 km); otherwise it is not used and the leg keeps its published piece.
export const LEG_END_TOLERANCE_M = 2000;

// The detailed rows of one leg, each oriented to continue from the previous end (the first from the leg's first
// call), with `reversed` deciding only a tie; null unless the result starts and ends near the leg's two calls.
function detailedLeg(rows, reversed, from, to) {
  const out = [];
  let cursor = from;
  rows.forEach((row, i) => {
    const forward = pointsOf(row.row), backward = [...forward].reverse();
    const df = d2(cursor, forward[0]), db = d2(cursor, backward[0]);
    const piece = df < db ? forward : db < df ? backward : (reversed[i] === true ? backward : forward);
    append(out, piece);
    cursor = out[out.length - 1];
  });
  return metres(out[0], from) <= LEG_END_TOLERANCE_M && metres(out[out.length - 1], to) <= LEG_END_TOLERANCE_M ? out : null;
}

function append(coords, piece) {
  const start = coords.length && samePoint(coords[coords.length - 1], piece[0]) ? 1 : 0;
  for (let k = start; k < piece.length; k++) coords.push(piece[k]);
}

// The index on `coords` of each call, in calling order: the first and last calls are the line's ends; each call in
// between is the nearest vertex at or after the previous call's. Null when a call has no known position.
export function callIndices(coords, points) {
  if (points.some(point => !point)) return null;
  const out = [0];
  for (let k = 1; k < points.length - 1; k++) {
    let best = out[k - 1], bestD = Infinity;
    for (let j = out[k - 1]; j < coords.length; j++) { const d = d2(coords[j], points[k]); if (d < bestD) { bestD = d; best = j; } }
    out.push(best);
  }
  out.push(coords.length - 1);
  return out;
}

// `lookup(id)` → {row, detailed} for a source edge row the viewer holds, or null; `stationPoint(id)` → [lon, lat]
// or null. Returns null (keep the published line) or {coords, detail: 'all' | 'partial' | 'none'}.
export function stitchThrough(edge, lookup, stationPoint) {
  const lineage = edge?.geometryLineage, stops = edge?.stops, published = pointsOf(edge);
  if (!edge?.throughConnection || !Array.isArray(lineage) || !lineage.length || !Array.isArray(stops) || stops.length < 2
    || !Array.isArray(published) || published.length < 2) return null;
  let at = null, points = null, line = published;
  const coords = [];
  let detailed = 0;
  for (const leg of lineage) {
    if (!leg || leg.schematicConnector) return null;
    const ids = leg.sourceEdges, reversed = leg.reversed, range = leg.callRange;
    if (!Array.isArray(ids) || !ids.length || !Array.isArray(reversed) || reversed.length !== ids.length
      || !Array.isArray(range) || range.length !== 2 || !(range[0] >= 0 && range[1] > range[0] && range[1] < stops.length)) return null;
    if (!points) {
      points = stops.map(stop => stationPoint(Array.isArray(stop) ? stop[0] : stop));
      if (points.some(point => !point)) return null;
      // The published line may run either way between the line's ends: slice it in calling order.
      if (d2(line[0], points[0]) > d2(line[line.length - 1], points[0])) line = [...line].reverse();
      at = callIndices(line, points);
      if (!at) return null;
    }
    const rows = ids.map(id => typeof id === 'string' ? lookup(id) : null);
    if (rows.every(row => row?.detailed && pointsOf(row.row).length >= 2)) {
      const leg = detailedLeg(rows, reversed, points[range[0]], points[range[1]]);
      if (leg) { detailed++; append(coords, leg); continue; }
    }
    // Two calls can snap to the same coarse vertex (vertices are far apart): that leg then adds no new point.
    append(coords, line.slice(at[range[0]], at[range[1]] + 1));
  }
  if (!detailed || coords.length < 2) return null;
  return { coords, detail: detailed === lineage.length ? 'all' : 'partial' };
}

// A key that changes exactly when a line's stitched result would: which of its source edges are held in detail.
export function stitchKey(edge, lookup) {
  let key = '';
  for (const leg of edge?.geometryLineage || []) for (const id of leg?.sourceEdges || []) {
    const row = lookup(id);
    key += row?.detailed ? 'D' + (row.row?._pointCount || row.row?.coords?.length || 0) + ',' : '-,';
  }
  return key;
}
