// Hubs: scheduled average speed vs moving average (owner, 8 Dec 2026: "train average speed vs actual moving
// average [...] some way to show stoppage time vs actual moving speeds or percent time in each speed range").
//
// The numbers come from the served week's timetable, derived for that delivery by rail_data/hubs_speed.py and
// published as assets/hubs-speed.json (registered in rail_data/site_derivatives.py). This module only reads and
// draws them; the page works the same when the file is absent (an older delivery, or a held week).
//
// Honesty: a timetable gives times at stops only, so a speed here is the AVERAGE BETWEEN STOPS (segment rail
// distance ÷ scheduled time from departure to the next arrival), never an instantaneous speed. A nonstop run is
// one segment: its slowing near cities cannot be seen here.

import { uiAssetURLIfPresent } from './ui-assets.js?v=0df7139e1d582466';

export const SPEED_FORMAT = 'hubs-speed-v1';
// The Hubs speed key (hubs.html #speed-legend, hubs-app.js speedBand): 175+, 135–174, 100–134, <100 km/h.
export const BANDS = [
  { code: 'hsr', min: 175, color: 'var(--c-spd-1)', label: '175+ km/h' },
  { code: 'fast', min: 135, color: 'var(--c-spd-2)', label: '135–174' },
  { code: 'ic', min: 100, color: 'var(--c-spd-3)', label: '100–134' },
  { code: 'slow', min: 0, color: 'var(--c-spd-4)', label: '<100' }
];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function speedDataURL(options) { return uiAssetURLIfPresent('./hubs-speed.json', import.meta.url, options); }

// "6–12 Dec 2026" from the delivery's own dates (never a hard-coded week).
export function weekLabel(dates) {
  if (!Array.isArray(dates) || !dates.length) return null;
  const ds = [...dates].sort();
  const p = d => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d); return m ? { y: +m[1], m: +m[2] - 1, d: +m[3] } : null; };
  const a = p(ds[0]), b = p(ds[ds.length - 1]);
  if (!a || !b) return null;
  if (a.y === b.y && a.m === b.m) return a.d === b.d ? `${a.d} ${MONTHS[a.m]} ${a.y}` : `${a.d}–${b.d} ${MONTHS[a.m]} ${a.y}`;
  if (a.y === b.y) return `${a.d} ${MONTHS[a.m]} – ${b.d} ${MONTHS[b.m]} ${a.y}`;
  return `${a.d} ${MONTHS[a.m]} ${a.y} – ${b.d} ${MONTHS[b.m]} ${b.y}`;
}

const TRAIN_KEYS = ['runMin', 'distKm', 'avgKmh', 'movingKmh', 'dwellMin', 'stops'];
function trainProblems(t, where) {
  const out = [];
  if (!t || typeof t !== 'object') return [`${where}: missing`];
  for (const k of TRAIN_KEYS) if (!Number.isFinite(t[k]) || t[k] < 0) out.push(`${where}: ${k} is not a non-negative number`);
  if (!t.bandMin || BANDS.some(b => !Number.isFinite(t.bandMin[b.code]) || t.bandMin[b.code] < 0)) out.push(`${where}: bandMin needs every band`);
  // Optional: the boarding and alighting stations the distance and time are measured between.
  for (const k of ['fromStation', 'toStation']) if (t[k] != null && typeof t[k] !== 'string') out.push(`${where}: ${k} is not a name`);
  if (out.length) return out;
  const moving = BANDS.reduce((s, b) => s + t.bandMin[b.code], 0);
  if (Math.abs(moving + t.dwellMin - t.runMin) > 1.01) out.push(`${where}: band minutes + dwell ≠ end-to-end time`);
  if (t.movingKmh + 0.5 < t.avgKmh) out.push(`${where}: moving average below the scheduled average`);
  return out;
}

// Check the file before anything is drawn from it. Returns { ok, problems }.
export function validateSpeed(doc, { corridorIds = null } = {}) {
  const problems = [];
  if (!doc || doc.format !== SPEED_FORMAT) return { ok: false, problems: [`format is not ${SPEED_FORMAT}`] };
  if (!weekLabel(doc.dates)) problems.push('no delivery dates');
  if (!doc.distance || typeof doc.distance !== 'string') problems.push('the distance used is not stated');
  if (!doc.corridors || typeof doc.corridors !== 'object') problems.push('no corridors');
  for (const [id, c] of Object.entries(doc.corridors || {})) {
    if (corridorIds && !corridorIds.has(id)) problems.push(`${id}: not a Hubs corridor`);
    for (const [i, d] of (c.directions || []).entries()) {
      const w = `${id}[${i}]`;
      if (!d.from || !d.to) problems.push(`${w}: no direction`);
      if (!Number.isInteger(d.trains) || d.trains < 1) problems.push(`${w}: no train count`);
      problems.push(...trainProblems(d.median, `${w}.median`), ...trainProblems(d.fastest, `${w}.fastest`));
    }
  }
  return { ok: problems.length === 0, problems };
}

export function corridorSpeed(doc, corridorId) {
  const c = doc && doc.corridors ? doc.corridors[corridorId] : null;
  return c && Array.isArray(c.directions) && c.directions.length ? c : null;
}

export function speedLine(t) {
  const stopped = t.stops > 0
    ? `${Math.round(t.dwellMin)} min stopped at ${t.stops} stop${t.stops === 1 ? '' : 's'}`
    : 'nonstop';
  return `avg ${Math.round(t.avgKmh)} km/h · moving ${Math.round(t.movingKmh)} km/h · ${stopped}`;
}

// Share of running (moving) time in each band, rounded to whole percent.
export function bandShares(t) {
  const moving = BANDS.reduce((s, b) => s + t.bandMin[b.code], 0) || 1;
  return BANDS.map(b => ({ ...b, pct: Math.round((t.bandMin[b.code] / moving) * 100), min: t.bandMin[b.code] }));
}

// One stacked bar: moving time coloured by band (fastest first), stopped time grey, widths by minutes.
export function speedBarHtml(t, { label = '' } = {}) {
  const total = t.runMin || 1;
  const parts = BANDS.filter(b => t.bandMin[b.code] > 0).map(b =>
    `<span class="spd-seg" style="width:${((t.bandMin[b.code] / total) * 100).toFixed(2)}%;background:${b.color}" title="${esc(b.label)}: ${Math.round(t.bandMin[b.code])} min"></span>`);
  if (t.dwellMin > 0) parts.push(`<span class="spd-seg stop" style="width:${((t.dwellMin / total) * 100).toFixed(2)}%" title="Stopped: ${Math.round(t.dwellMin)} min"></span>`);
  return `<div class="spd-bar" role="img" aria-label="${esc(label || speedLine(t))}">${parts.join('')}</div>`;
}

function fmtMin(m) { const r = Math.round(m); const h = Math.floor(r / 60); return h ? `${h}h ${String(r % 60).padStart(2, '0')}m` : `${r}m`; }

// The line in the corridor time card: the median train of the first direction.
export function compactHtml(doc, corridorId) {
  const c = corridorSpeed(doc, corridorId);
  if (!c) return '';
  const t = c.directions[0].median;
  return `<div class="spd-compact">${speedBarHtml(t)}<div class="spd-line mono">${esc(speedLine(t))}</div></div>`;
}

// The panel card: each direction's median and fastest train, the band shares, and what the numbers are.
export function panelHtml(doc, corridorId, cityName = id => id) {
  const c = corridorSpeed(doc, corridorId);
  if (!c) return '';
  const week = weekLabel(doc.dates);
  const row = (kind, t) => `
    <div class="spd-row">
      <div class="spd-row-head"><span>${kind}${t.dep && t.arr ? ` <span class="mono spd-times">${esc(t.dep)}→${esc(t.arr)}</span>` : ''}${t.service ? ` <span class="spd-svc">${esc(t.service)}</span>` : ''}</span><span class="mono">${fmtMin(t.runMin)}</span></div>
      ${speedBarHtml(t, { label: `${kind}: ${speedLine(t)}` })}
      <div class="spd-line mono">${esc(speedLine(t))}</div>
      ${t.fromStation && t.toStation ? `<div class="spd-stations">${esc(t.fromStation)} → ${esc(t.toStation)}</div>` : ''}
    </div>`;
  const dirs = c.directions.map(d => {
    const shares = bandShares(d.median).filter(s => s.min > 0);
    return `
      <div class="spd-dir">
        <div class="spd-dir-head">${esc(cityName(d.from))} → ${esc(cityName(d.to))} <span class="spd-n">${d.trains} direct train${d.trains === 1 ? '' : 's'} · ${Math.round(d.median.distKm)} km</span></div>
        ${row('Median', d.median)}
        ${d.fastest && d.trains > 1 ? row('Fastest', d.fastest) : ''}
        ${shares.length ? `<div class="spd-shares">${shares.map(s => `<span><i style="background:${s.color}"></i>${esc(s.label)} ${s.pct}%</span>`).join('')}<span><i class="stop"></i>stopped ${Math.round(d.median.dwellMin)} min</span></div>` : ''}
      </div>`;
  }).join('');
  return `
    <div class="card spd-card" id="spd-card">
      <div class="card-title"><span>Average vs Moving Speed</span><span class="mono" style="color:var(--text-3)">${esc(week || '')}</span></div>
      ${dirs}
      <div class="spd-note">Speeds are <strong>averages between stops</strong>: each stretch's rail distance ÷ its scheduled time from departure to the next arrival, not instantaneous speed. A nonstop stretch is one average, so slowing near cities inside it is not visible. Distance: ${esc(doc.distance)}. Based on the ${esc(week || 'served')} timetable.</div>
    </div>`;
}
