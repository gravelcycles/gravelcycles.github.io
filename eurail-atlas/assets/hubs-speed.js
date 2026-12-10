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
  // A through train two timetables publish in parts, joined by a reviewed continuation, says so (PA5, 9 Dec).
  if (t.source != null && t.source !== 'primary' && t.source !== 'continuation') out.push(`${where}: source is not primary or continuation`);
  if (out.length) return out;
  const moving = BANDS.reduce((s, b) => s + t.bandMin[b.code], 0);
  if (Math.abs(moving + t.dwellMin - t.runMin) > 1.01) out.push(`${where}: band minutes + dwell ≠ end-to-end time`);
  if (t.movingKmh + 0.5 < t.avgKmh) out.push(`${where}: moving average below the scheduled average`);
  return out;
}

// Trains a day (PA5, 9 Dec): perDay is the direct trains on each delivery date, trainsPerDay its median day (0 when
// trains run on fewer than half the days), trainsWeek its sum. `trains` counts run patterns, not trains, and is not
// read. The card refuses a file whose counts disagree with each other.
export function medianDay(perDay) {
  const s = [...perDay].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
}
function countProblems(d, dates, w) {
  const out = [];
  const per = d.perDay;
  if (!Array.isArray(per) || !per.length || !per.every(n => Number.isInteger(n) && n >= 0)) return [`${w}: no per-day train counts`];
  if (Array.isArray(dates) && per.length !== dates.length) out.push(`${w}: ${per.length} per-day counts for ${dates.length} dates`);
  if (!Number.isInteger(d.trainsWeek) || d.trainsWeek < 1) out.push(`${w}: no train count for the week`);
  else if (per.reduce((a, b) => a + b, 0) !== d.trainsWeek) out.push(`${w}: trainsWeek is not the sum of the days`);
  if (!Number.isInteger(d.trainsPerDay) || d.trainsPerDay < 0) out.push(`${w}: no trains-a-day count`);
  else if (d.trainsPerDay !== medianDay(per)) out.push(`${w}: trainsPerDay is not the median day`);
  for (const k of ['fromStation', 'toStation']) if (d[k] != null && typeof d[k] !== 'string') out.push(`${w}: ${k} is not a name`);
  return out;
}

// Cross-feed copies (hubs-speed data lane, planning 9 Dec 2026): directions[].crossFeedCopyTrains counts trains the
// detector found listed twice across timetable sources. Absent = no detector ran (packets before it): counts shown as
// before. > 0 = that DIRECTION's trainsPerDay, perDay and trainsWeek are withheld everywhere, and so is any figure
// built from them (the corridor's trains a day); the reverse direction keeps its own count.
export const COUNT_WITHHELD_TEXT = 'Train count withheld: the timetable sources may list some trains twice';
export function countWithheld(d) {
  if (!d || !Object.prototype.hasOwnProperty.call(d, 'crossFeedCopyTrains') || d.crossFeedCopyTrains === undefined) return false;
  const v = d.crossFeedCopyTrains;
  // Fail safe: present but not a non-negative integer (negative, string, null, fraction) is read as withheld, since
  // the detector ran and its answer cannot be trusted to say the count is clean.
  if (!Number.isInteger(v) || v < 0) return true;
  return v > 0;
}

// "about 108 direct trains a day"; a direction with trains on fewer than half the days: "9 direct trains a week".
export function trainCountLabel(d) {
  if (countWithheld(d)) return COUNT_WITHHELD_TEXT;
  const n = d && d.trainsPerDay, w = d && d.trainsWeek;
  if (Number.isInteger(n) && n > 0) return `about ${n} direct train${n === 1 ? '' : 's'} a day`;
  if (Number.isInteger(w) && w > 0) return `${w} direct train${w === 1 ? '' : 's'} a week`;
  return '';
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
      problems.push(...countProblems(d, doc.dates, w));
      problems.push(...trainProblems(d.median, `${w}.median`), ...trainProblems(d.fastest, `${w}.fastest`));
    }
  }
  return { ok: problems.length === 0, problems };
}

// The cards (panelHtml, compactHtml) follow the same rule as the time model: only a `measured` corridor shows its
// directions' times; a `partial` or other status never does, whatever the packet lists under it (lane A, 10 Dec).
export function corridorSpeed(doc, corridorId) {
  if (corridorStatus(doc, corridorId) !== 'measured') return null;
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
      ${t.fromStation && t.toStation ? `<div class="spd-stations">${esc(t.fromStation)} → ${esc(t.toStation)}${t.source === 'continuation' ? ' · one train, published in parts by two timetables' : ''}</div>` : ''}
    </div>`;
  const dirs = c.directions.map(d => {
    const shares = bandShares(d.median).filter(s => s.min > 0);
    return `
      <div class="spd-dir">
        <div class="spd-dir-head">${esc(cityName(d.from))} → ${esc(cityName(d.to))} <span class="spd-n">${esc(trainCountLabel(d))} · ${Math.round(d.median.distKm)} km</span></div>
        ${d.fromStation && d.toStation ? `<div class="spd-dir-stations">${esc(d.fromStation)} → ${esc(d.toStation)}</div>` : ''}
        ${row('Median', d.median)}
        ${d.fastest && d.trainsWeek > 1 ? row('Fastest', d.fastest) : ''}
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

// ---- Served-week corridor times (batch C2, planning 9 Dec 2026) ----
// CORRIDORS carries no per-week value (time, distance, trains a day): a corridor's time is read at run time from the
// served week's packet, and only a corridor with at least one measured direction has one. Every other status keeps
// its own wording and no time. Never a fallback to an older hand-typed value.
export const ONE_DIRECTION_LABEL = 'one direction measured';
// Partial: direct trains run but too few could be measured (PA5: no time is ever given without a measured train).
export const PARTIAL_TEXT = "Direct trains run, but this week's data gives no reliable time";
export const NOT_MEASURED_TEXT = "No direct train found in this week's timetable data";
export const SPLIT_TEXT = 'Train split at the border in the source';
export const NOT_COVERED_TEXT = 'Not covered by our timetable sources';
// "No direct train" only with a reviewed reason ("no rail link: sea crossing" → "No direct train: no rail link (sea
// crossing)"); without one the corridor reads as not measured. PA5's own "… this week" wording is never used.
export function noDirectTrainText(reason) {
  const r = typeof reason === 'string' ? reason.trim() : '';
  if (!r) return null;
  const i = r.indexOf(':');
  return `No direct train: ${i > 0 ? `${r.slice(0, i).trim()} (${r.slice(i + 1).trim()})` : r}`;
}

export const CORRIDOR_STATUSES = ['measured', 'partial', 'notMeasured', 'sourceNotCovered', 'splitAtBorder', 'cityNotCovered', 'noDirectTrain'];
// The C2 model reads coverage.corridorStatus: a packet without it (or with an unknown corridor or status) gives no
// times at all rather than a guess.
export function validateWeekModel(doc, { corridorIds = null } = {}) {
  const problems = [];
  const st = doc && doc.coverage && doc.coverage.corridorStatus;
  if (!st || typeof st !== 'object' || !Object.keys(st).length) return { ok: false, problems: ['no coverage.corridorStatus'] };
  for (const [id, v] of Object.entries(st)) {
    if (corridorIds && !corridorIds.has(id)) problems.push(`${id}: status for a corridor Hubs does not have`);
    if (!CORRIDOR_STATUSES.includes(v)) problems.push(`${id}: unknown status ${JSON.stringify(v)}`);
  }
  if (corridorIds) for (const id of corridorIds) if (!(id in st)) problems.push(`${id}: no status`);
  return { ok: problems.length === 0, problems };
}

export function corridorStatus(doc, id) {
  const st = doc && doc.coverage && doc.coverage.corridorStatus;
  return st && typeof st[id] === 'string' ? st[id] : null;
}

// Only a `measured` corridor's directions give a time: `partial` means too few trains could be measured (PA5), so it
// never carries one, whatever the packet lists under it.
function measuredDirections(doc, id) {
  if (corridorStatus(doc, id) !== 'measured') return [];
  const c = doc && doc.corridors ? doc.corridors[id] : null;
  return (c && Array.isArray(c.directions) ? c.directions : [])
    .filter(d => d && d.median && Number.isFinite(d.median.runMin) && d.median.runMin > 0 && Number.isFinite(d.median.distKm) && d.median.distKm > 0);
}

// One corridor in the served week: { status, timeMin, distKm, freqDay, directions, oneDirection, text }. timeMin is
// the mean of the measured directions' median run time (rounded), distKm likewise; null with no measured direction,
// and then `text` says why.
export function corridorWeek(doc, id) {
  const status = corridorStatus(doc, id);
  const dirs = measuredDirections(doc, id);
  if (dirs.length) {
    const mean = f => Math.round(dirs.reduce((s, d) => s + f(d), 0) / dirs.length);
    // The corridor's trains a day averages its directions: one withheld direction withholds the whole figure.
    const withheld = dirs.some(countWithheld);
    const perDay = withheld ? [] : dirs.map(d => d.trainsPerDay).filter(n => Number.isInteger(n) && n > 0);
    return {
      status, directions: dirs.length, oneDirection: dirs.length === 1,
      timeMin: mean(d => d.median.runMin), distKm: mean(d => d.median.distKm),
      freqDay: perDay.length ? Math.round(perDay.reduce((a, b) => a + b, 0) / perDay.length) : null,
      countWithheld: withheld,
      text: dirs.length === 1 ? ONE_DIRECTION_LABEL : null
    };
  }
  let text;
  if (status === 'partial') text = PARTIAL_TEXT;
  else if (status === 'splitAtBorder') text = SPLIT_TEXT;
  else if (status === 'sourceNotCovered' || status === 'cityNotCovered') text = NOT_COVERED_TEXT;
  else if (status === 'noDirectTrain') text = noDirectTrainText(doc.coverage.noDirectTrainReasons && doc.coverage.noDirectTrainReasons[id]) || NOT_MEASURED_TEXT;
  else text = NOT_MEASURED_TEXT; // notMeasured, a measured status with no usable direction, or no status at all
  return { status, directions: 0, oneDirection: false, timeMin: null, distKm: null, freqDay: null, countWithheld: false, text };
}

// The one count every network-wide output quotes: N corridors with a time (at least one measured direction), K of
// them measured in one direction only, out of the packet's corridors.
export function measuredLineCounts(doc) {
  const ids = Object.keys((doc && doc.coverage && doc.coverage.corridorStatus) || {});
  let n = 0, k = 0;
  for (const id of ids) {
    const w = corridorWeek(doc, id);
    if (w.timeMin != null) { n++; if (w.oneDirection) k++; }
  }
  return { n, k, total: ids.length };
}

export function measuredLinesText(doc) {
  const { n, k, total } = measuredLineCounts(doc);
  return `Times use measured lines only (${n} of ${total} this week${k ? `; ${k} measured in one direction only` : ''})`;
}
