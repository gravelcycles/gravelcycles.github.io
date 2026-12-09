// Hubs: completed rail projects on the corridor lines (owner, 8 Dec 2026: "show past completed projects
// (including timeline shifts) on the track lines that we show").
//
// The data is the sourced project history (config/hubs-project-history.json, bundled as
// hubs-project-history.js and loaded only after the map has drawn). This module holds the pure parts: reading
// and checking the records, the year each one opened, its timeline shift, the part of a Hubs corridor line it
// covers, and the project card. Nothing here invents a fact: a missing date, speed or source stays missing, and
// a project with no Hubs corridor gets a pin at its section, never a drawn line.

export const HISTORY_FORMAT = 'hubs-project-history-v1';
export const MILESTONE_KINDS = ['approved', 'construction_start', 'partial_opening', 'opened', 'full_opening'];
export const PROJECT_TYPES = ['new_hsl', 'upgrade', 'tunnel', 'bridge', 'city_link', 'station', 'electrification', 'signalling'];
const TYPE_LABEL = {
  new_hsl: 'New high-speed line', upgrade: 'Line upgrade', tunnel: 'Tunnel', bridge: 'Bridge', city_link: 'City link',
  station: 'Station', electrification: 'Electrification', signalling: 'Signalling'
};
const KIND_LABEL = {
  approved: 'Approved', construction_start: 'Construction start', partial_opening: 'Partial opening',
  opened: 'Opened', full_opening: 'Full opening'
};

export function yearOf(date) {
  const m = /^(\d{4})(?:-(0[1-9]|1[0-2])(?:-(0[1-9]|[12]\d|3[01]))?)?$/.exec(String(date ?? ''));
  return m ? Number(m[1]) : null;
}

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function safeUrl(u) {
  try { const x = new URL(String(u)); return x.protocol === 'https:' ? x.href : null; } catch (_) { return null; }
}

// Country names for a project's ISO codes (owner, 9 Dec 2026: "prefix each project with country/ies involved").
// One table for every record; a code missing here is refused by normalizeHistory, never shown raw. Names follow
// the rest of the atlas (Great Britain, Czechia).
export const COUNTRY_NAMES = {
  AL: 'Albania', AT: 'Austria', BA: 'Bosnia and Herzegovina', BE: 'Belgium', BG: 'Bulgaria', BY: 'Belarus',
  CH: 'Switzerland', CZ: 'Czechia', DE: 'Germany', DK: 'Denmark', EE: 'Estonia', ES: 'Spain', FI: 'Finland',
  FR: 'France', GB: 'Great Britain', GR: 'Greece', HR: 'Croatia', HU: 'Hungary', IE: 'Ireland', IT: 'Italy',
  LI: 'Liechtenstein', LT: 'Lithuania', LU: 'Luxembourg', LV: 'Latvia', MD: 'Moldova', ME: 'Montenegro',
  MK: 'North Macedonia', NL: 'Netherlands', NO: 'Norway', PL: 'Poland', PT: 'Portugal', RO: 'Romania', RS: 'Serbia',
  SE: 'Sweden', SI: 'Slovenia', SK: 'Slovakia', TR: 'Turkey', XK: 'Kosovo'
};

// "France / Spain": the record's countries in its own order. '' when it names none.
export function countriesLabel(codes) {
  return (Array.isArray(codes) ? codes : []).map(c => COUNTRY_NAMES[c]).filter(Boolean).join(' / ');
}

// The name shown everywhere a completed project appears: "Italy · Naples–Bari AV/AC".
export function displayName(e) {
  const c = countriesLabel(e && e.countries);
  return c ? `${c} · ${e.name}` : String((e && e.name) ?? '');
}

// Before → after fields a card may show (sourced only). value checks are deliberately narrow.
export const CHANGE_FIELDS = {
  lineSpeedKmh: { label: 'Line speed', valid: v => Number.isInteger(v) && v >= 20 && v <= 400, rule: 'needs a whole km/h between 20 and 400', fmt: v => `${v} km/h` },
  tracks: { label: 'Tracks', valid: v => Number.isInteger(v) && v >= 1 && v <= 6, rule: 'needs a whole number of tracks from 1 to 6', fmt: v => (v === 1 ? 'single track' : v === 2 ? 'double track' : `${v} tracks`) },
  electrification: { label: 'Power', valid: v => typeof v === 'string' && !!v.trim() && v.length <= 60, rule: 'needs text up to 60 characters', fmt: v => v },
  signalling: { label: 'Signalling', valid: v => typeof v === 'string' && !!v.trim() && v.length <= 60, rule: 'needs text up to 60 characters', fmt: v => v },
  trainsPerHour: { label: 'Trains per hour', valid: v => Number.isFinite(v) && v > 0 && v <= 60, rule: 'needs a number above 0 and up to 60', fmt: v => `${v} per hour` },
  route: { label: 'Route', valid: v => typeof v === 'string' && !!v.trim() && v.length <= 60, rule: 'needs text up to 60 characters', fmt: v => v }
};
const SECTION_STATUS = { under_construction: 'under construction', planned: 'planned' };
const isLatLon = v => Array.isArray(v) && v.length === 2 && v.every(Number.isFinite) && Math.abs(v[0]) <= 90 && Math.abs(v[1]) <= 180;

// Read the dataset. Returns { entries, problems }: entries are only the records that pass; every problem is named.
export function normalizeHistory(doc, { corridorIds = new Set(), projectIds = new Set() } = {}) {
  const problems = [];
  const entries = [];
  if (!doc || doc.format !== HISTORY_FORMAT || !Array.isArray(doc.projects)) {
    return { entries, problems: [`format is not ${HISTORY_FORMAT}`] };
  }
  const seen = new Set();
  for (const raw of doc.projects) {
    const id = raw && typeof raw.id === 'string' ? raw.id : '';
    const bad = m => problems.push(`${id || '(no id)'}: ${m}`);
    const before = problems.length;
    if (!/^[a-z0-9_]+$/.test(id)) bad('id must be lower-case letters, digits and _');
    if (seen.has(id)) bad('duplicate id');
    seen.add(id);
    if (!raw.name) bad('no name');
    // Every name carries its country prefix, so a record names at least one known country.
    if (!Array.isArray(raw.countries) || !raw.countries.length) bad('countries must list at least one ISO code');
    else for (const c of raw.countries) if (!COUNTRY_NAMES[c]) bad(`unknown country code ${c}`);
    if (!PROJECT_TYPES.includes(raw.type)) bad(`unknown type ${raw.type}`);
    if (!Array.isArray(raw.corridors)) bad('corridors is not a list');
    for (const c of raw.corridors || []) if (!corridorIds.has(c)) bad(`unknown Hubs corridor ${c}`);
    const sec = raw.section || {};
    if (!isLatLon(sec.fromLatLon) || !isLatLon(sec.toLatLon)) bad('section needs fromLatLon and toLatLon');
    // Optional: the part of the project that a corridor carries, when the project runs past that corridor
    // (for example a line that leaves the drawn corridor at a junction). Keys must be corridors of the record.
    const cs = raw.corridorSections;
    if (cs != null) {
      if (typeof cs !== 'object' || Array.isArray(cs)) bad('corridorSections is not an object');
      else for (const [k, v] of Object.entries(cs)) {
        if (!(raw.corridors || []).includes(k)) bad(`corridorSections names ${k}, which is not one of its corridors`);
        if (!v || !v.from || !v.to || !isLatLon(v.fromLatLon) || !isLatLon(v.toLatLon)) bad(`corridorSections ${k} needs from, to, fromLatLon and toLatLon`);
      }
    }
    // Optional: true when one from/to spans separate built pieces; the map then draws no span for it.
    if (raw.sectionsDisjoint != null && typeof raw.sectionsDisjoint !== 'boolean') bad('sectionsDisjoint must be true or false');
    if (raw.summary && String(raw.summary).length > 160) bad('summary is longer than 160 characters');
    // A summary is shown only on a card without whatChanged; when it states a number or date it cites its sources.
    if (raw.summarySourceIds != null && !Array.isArray(raw.summarySourceIds)) bad('summarySourceIds is not a list');
    const sources = Array.isArray(raw.sources) ? raw.sources : [];
    const sourceIds = new Set(sources.map(s => s && s.id));
    if (!sources.length) bad('no sources');
    for (const s of sources) if (!s || !s.id || !s.title || !safeUrl(s.url)) bad(`source ${s && s.id} needs an id, a title and an https url`);
    const cite = (ids, what) => {
      if (!Array.isArray(ids) || !ids.length) return bad(`${what} cites no source`);
      for (const sid of ids) if (!sourceIds.has(sid)) bad(`${what} cites unknown source ${sid}`);
    };
    // Every numeric or dated field cites its own sources (planning, 9 Dec): section km, speeds, and a name or local
    // name with a number in it. A record-level source is not enough.
    if (sec.km != null) cite(sec.kmSourceIds, 'section.km');
    if (raw.operatingSpeedKmh != null) cite(raw.operatingSpeedSourceIds, 'operatingSpeedKmh');
    if (raw.designSpeedKmh != null) cite(raw.designSpeedSourceIds, 'designSpeedKmh');
    if (/\d/.test(String(raw.name ?? ''))) cite(raw.nameSourceIds, 'name');
    if (/\d/.test(String(raw.localName ?? ''))) cite(raw.localNameSourceIds, 'localName');
    if ((/\d/.test(String(sec.from ?? '')) || /\d/.test(String(sec.to ?? '')))) cite(sec.sourceIds, 'section ends');
    // Where cited sources disagree on a value, the card says so: { fields, text, sourceIds } per conflict.
    if (raw.conflicts != null) {
      if (!Array.isArray(raw.conflicts)) bad('conflicts is not a list');
      else raw.conflicts.forEach((c, i) => {
        if (!c || !Array.isArray(c.fields) || !c.fields.length || typeof c.text !== 'string' || !c.text.trim() || c.text.length > 120) bad(`conflicts[${i}] needs fields and text up to 120 characters`);
        cite(c && c.sourceIds, `conflicts[${i}]`);
      });
    }
    if (raw.summary && !raw.whatChanged && /\d/.test(String(raw.summary))) cite(raw.summarySourceIds, 'summary');
    else if (Array.isArray(raw.summarySourceIds) && raw.summarySourceIds.length) cite(raw.summarySourceIds, 'summary');
    const milestones = Array.isArray(raw.milestones) ? raw.milestones : [];
    for (const m of milestones) {
      if (!MILESTONE_KINDS.includes(m.kind)) bad(`unknown milestone kind ${m.kind}`);
      if (yearOf(m.date) == null) bad(`milestone ${m.kind} has no valid date`);
      cite(m.sourceIds, `milestone ${m.kind}`);
    }
    for (const p of raw.plannedOpenings || []) {
      if (yearOf(p.target) == null) bad('planned opening has no valid target');
      if (p.announced != null && yearOf(p.announced) == null) bad('planned opening has an invalid announced date');
      cite(p.sourceIds, 'planned opening');
    }
    for (const j of raw.journeyEffect || []) cite(j.sourceIds, `journey effect ${j.pair}`);
    // The card's explanation (owner, 9 Dec): what changed, sourced before → after values, the built sections of
    // a phased project and a few engineering facts. All optional; every value cites a source and a missing
    // value stays absent (the card says "not known"). A computed value must say so (derived: true and a note).
    if (raw.lineSpeed != null) bad('lineSpeed is replaced by before.lineSpeedKmh and after.lineSpeedKmh');
    const wc = raw.whatChanged;
    if (wc != null) {
      if (!wc || typeof wc.text !== 'string' || !wc.text.trim() || wc.text.length > 140) bad('whatChanged needs text up to 140 characters');
      cite(wc && wc.sourceIds, 'whatChanged');
    }
    for (const side of ['before', 'after']) {
      const o = raw[side];
      if (o == null) continue;
      if (typeof o !== 'object' || Array.isArray(o)) { bad(`${side} is not an object`); continue; }
      for (const [k, v] of Object.entries(o)) {
        const ok = CHANGE_FIELDS[k];
        if (!ok) { bad(`${side} has an unknown field ${k}`); continue; }
        if (!v || typeof v !== 'object' || !ok.valid(v.value)) { bad(`${side}.${k} ${ok.rule}`); continue; }
        if (v.note != null && (typeof v.note !== 'string' || v.note.length > 80)) bad(`${side}.${k}.note must be text up to 80 characters`);
        if (v.derived != null && v.derived !== true) bad(`${side}.${k}.derived must be true when present`);
        // The stretch a value describes when it is not the whole section (batch 32). A before and an after value
        // are compared only when they describe the same stretch.
        if (v.stretch != null && (typeof v.stretch !== 'string' || !v.stretch.trim() || v.stretch.length > 60)) bad(`${side}.${k}.stretch must be text up to 60 characters`);
        if (v.derived && !v.note) bad(`${side}.${k} is derived and needs a note saying how`);
        cite(v.sourceIds, `${side}.${k}`);
      }
    }
    if (raw.sections != null) {
      if (!Array.isArray(raw.sections) || !raw.sections.length) bad('sections must be a non-empty list');
      else raw.sections.forEach((x, i) => {
        const w = `sections[${i}]`;
        if (!x || !x.from || !x.to) return bad(`${w} needs from and to`);
        // An opened section is drawn, so it needs both ends; an unopened one may be listed without coordinates.
        const placed = isLatLon(x.fromLatLon) && isLatLon(x.toLatLon);
        if (x.opened != null && !placed) bad(`${w} is open and needs fromLatLon and toLatLon`);
        if (!placed && (x.fromLatLon != null || x.toLatLon != null)) bad(`${w} has an invalid fromLatLon or toLatLon`);
        if (x.note != null && (typeof x.note !== 'string' || x.note.length > 80)) bad(`${w}.note must be text up to 80 characters`);
        if (x.km != null && !(Number.isFinite(x.km) && x.km > 0 && x.km < 2000)) bad(`${w}.km must be a positive number`);
        const hasOpened = x.opened != null, hasStatus = x.status != null;
        if (hasOpened === hasStatus) bad(`${w} needs either opened or status`);
        if (hasOpened && yearOf(x.opened) == null) bad(`${w}.opened is not a valid date`);
        if (hasStatus && !SECTION_STATUS[x.status]) bad(`${w}.status must be under_construction or planned`);
        if (x.expected != null && (hasOpened || yearOf(x.expected) == null)) bad(`${w}.expected must be a date on an unopened section`);
        cite(x.sourceIds, w);
      });
      if (raw.sectionsDisjoint) bad('sections replaces sectionsDisjoint: drop sectionsDisjoint');
    }
    if (raw.engFacts != null) {
      if (!Array.isArray(raw.engFacts) || raw.engFacts.length > 3) bad('engFacts must be a list of up to 3');
      else raw.engFacts.forEach((f, i) => {
        if (!f || typeof f.text !== 'string' || !f.text.trim() || f.text.length > 120) bad(`engFacts[${i}] needs text up to 120 characters`);
        cite(f && f.sourceIds, `engFacts[${i}]`);
      });
    }
    if (problems.length > before) continue;

    const yearsOf = kinds => milestones.filter(m => kinds.includes(m.kind)).map(m => yearOf(m.date)).sort((a, b) => a - b);
    const partialYear = yearsOf(['partial_opening'])[0] ?? null;
    const openedYear = yearsOf(['opened', 'full_opening'])[0] ?? null;
    const fullYear = yearsOf(['full_opening'])[0] ?? openedYear;
    const openYear = [partialYear, openedYear].filter(y => y != null).sort((a, b) => a - b)[0] ?? null;
    // The original plan: the target of the earliest announcement (an undated announcement sorts last).
    const plans = [...(raw.plannedOpenings || [])]
      .map(p => ({ announced: yearOf(p.announced), target: yearOf(p.target), sourceIds: p.sourceIds }))
      .sort((a, b) => (a.announced ?? 1e4) - (b.announced ?? 1e4) || a.target - b.target);
    const plannedYear = plans.length ? plans[0].target : null;
    // Completion, for the slip: the opening ('opened'), else the full opening, else the latest partial opening.
    // A project opened as a whole and later joined to the network (a 'full_opening') slips against its opening.
    const doneYear = yearsOf(['opened'])[0] ?? yearsOf(['full_opening'])[0] ?? yearsOf(['partial_opening']).at(-1) ?? null;
    const slip = plannedYear != null && doneYear != null ? doneYear - plannedYear : null;
    entries.push({
      ...raw,
      openYear, partialYear, fullYear, doneYear, plannedYear, plans, slip,
      mergesWith: projectIds.has(id) ? id : null
    });
  }
  return { entries, problems };
}

// Only projects that have opened are history; the rest are the future timeline's (PROJECTS).
export function completedEntries(entries) { return entries.filter(e => e.openYear != null); }

// The first year the slider reaches back to: the earliest opening, floored to five years. null with no data.
export function historyFloor(entries, presentYear) {
  const ys = completedEntries(entries).map(e => e.openYear).filter(y => y < presentYear);
  if (!ys.length) return null;
  return Math.floor(Math.min(...ys) / 5) * 5;
}

// A route's completed projects: those on any of its corridors, newest opening first (the route panel's
// "Show past projects" list; owner, 9 Dec 2026).
export function routeCompleted(entries, corridorIds) {
  const ids = new Set(corridorIds || []);
  return completedEntries(entries)
    .filter(e => (e.corridors || []).some(c => ids.has(c)))
    .sort((a, b) => (b.fullYear ?? b.openYear) - (a.fullYear ?? a.openYear) || a.name.localeCompare(b.name));
}

export function slipText(e) {
  if (e.slip == null) return null;
  const done = e.doneYear ?? e.fullYear ?? e.openYear;
  const verb = e.partialYear != null && e.partialYear !== done && !(e.milestones || []).some(m => m.kind === 'opened' && yearOf(m.date) === done)
    ? 'fully opened' : 'opened';
  if (e.slip === 0) return `planned ${e.plannedYear} → ${verb} ${done} (on time)`;
  const n = Math.abs(e.slip);
  return `planned ${e.plannedYear} → ${verb} ${done} (${e.slip > 0 ? '+' : '−'}${n} yr${n === 1 ? '' : 's'})`;
}

// State of a project in a given year: 'full', 'partial' or null (not open yet).
export function stateInYear(e, year) {
  if (e.openYear == null || year < e.openYear) return null;
  if (e.fullYear != null && year >= e.fullYear) return 'full';
  if (e.partialYear != null && (e.fullYear == null || year < e.fullYear)) return 'partial';
  return 'full';
}

// The part of a corridor polyline ([[lat, lon], ...]) between the points nearest to two section ends.
// Distances use a local equirectangular approximation, enough to pick the nearest point on a drawn line.
export function sectionWaypoints(waypoints, fromLL, toLL) {
  if (!Array.isArray(waypoints) || waypoints.length < 2) return null;
  const k = Math.cos((waypoints[0][0] * Math.PI) / 180);
  const xy = ([lat, lon]) => [lon * k, lat];
  const pts = waypoints.map(xy);
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const nearest = ll => {
    const [px, py] = xy(ll);
    let best = { d: Infinity, s: 0, dist: 0 };
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const L2 = (bx - ax) ** 2 + (by - ay) ** 2 || 1e-12;
      const t = Math.max(0, Math.min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / L2));
      const qx = ax + t * (bx - ax), qy = ay + t * (by - ay);
      const d = Math.hypot(px - qx, py - qy);
      if (d < best.d) best = { d, s: cum[i] + t * (cum[i + 1] - cum[i]), dist: d };
    }
    return best;
  };
  const a = nearest(fromLL), b = nearest(toLL);
  let s0 = Math.min(a.s, b.s), s1 = Math.max(a.s, b.s);
  if (s1 - s0 < 1e-6) return null;
  const at = s => {
    for (let i = 0; i < pts.length - 1; i++) {
      if (s <= cum[i + 1] || i === pts.length - 2) {
        const t = cum[i + 1] > cum[i] ? (s - cum[i]) / (cum[i + 1] - cum[i]) : 0;
        return [waypoints[i][0] + t * (waypoints[i + 1][0] - waypoints[i][0]), waypoints[i][1] + t * (waypoints[i + 1][1] - waypoints[i][1])];
      }
    }
    return waypoints[waypoints.length - 1];
  };
  const out = [at(s0)];
  for (let i = 1; i < pts.length - 1; i++) if (cum[i] > s0 && cum[i] < s1) out.push(waypoints[i]);
  out.push(at(s1));
  // A section end far from the drawn line (more than ~0.6° away) does not lie on this corridor.
  return { waypoints: out, offLine: Math.max(a.dist, b.dist) > 0.6 };
}

// How a completed project shows on one of its corridors: { waypoints } for a drawn section, { point: true } for a
// station or a short city link at a corridor end (shown as a pin only), or null when it does not lie on the line.
// A pin needs both ends within ~0.15° of the drawn line; a section needs both ends within ~0.6°.
export function corridorSection(e, corridorId, waypoints) {
  const sec = (e.corridorSections && e.corridorSections[corridorId]) || e.section || {};
  const got = sectionWaypoints(waypoints, sec.fromLatLon, sec.toLatLon);
  if (got) return got.offLine ? null : { waypoints: got.waypoints };
  const near = ll => nearestDistance(waypoints, ll) <= 0.15;
  return Array.isArray(waypoints) && waypoints.length > 1 && near(sec.fromLatLon) && near(sec.toLatLon) ? { point: true } : null;
}

function nearestDistance(waypoints, ll) {
  if (!Array.isArray(waypoints) || waypoints.length < 2 || !isLatLon(ll)) return Infinity;
  const k = Math.cos((waypoints[0][0] * Math.PI) / 180);
  const px = ll[1] * k, py = ll[0];
  let best = Infinity;
  for (let i = 0; i < waypoints.length - 1; i++) {
    const ax = waypoints[i][1] * k, ay = waypoints[i][0], bx = waypoints[i + 1][1] * k, by = waypoints[i + 1][0];
    const L2 = (bx - ax) ** 2 + (by - ay) ** 2 || 1e-12;
    const t = Math.max(0, Math.min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / L2));
    best = Math.min(best, Math.hypot(px - (ax + t * (bx - ax)), py - (ay + t * (by - ay))));
  }
  return best;
}

export function typeLabel(t) { return TYPE_LABEL[t] || t; }

// A small timeline: milestones as dots, the originally planned year as a ghost tick.
export function historyTimelineHtml(e, nowYear) {
  const years = [
    ...(e.milestones || []).map(m => yearOf(m.date)),
    ...e.plans.map(p => p.target),
    ...e.plans.map(p => p.announced).filter(y => y != null)
  ].filter(y => y != null);
  const lo = Math.min(...years), hi = Math.max(...years, lo + 1);
  const pct = y => Math.max(2, Math.min(98, 2 + ((y - lo) / (hi - lo)) * 96));
  const dots = (e.milestones || []).map(m => {
    const y = yearOf(m.date);
    const cls = m.kind === 'partial_opening' ? 'hist-dot partial' : (m.kind === 'opened' || m.kind === 'full_opening' ? 'hist-dot open' : 'hist-dot');
    return `<div class="${cls}" style="left:${pct(y).toFixed(1)}%" title="${esc(KIND_LABEL[m.kind])}: ${esc(m.date)}"></div>`;
  }).join('');
  const ghosts = e.plans.map((p, i) => `<div class="hist-ghost${i === 0 ? ' first' : ''}" style="left:${pct(p.target).toFixed(1)}%" title="Planned ${p.target}${p.announced != null ? ` (announced ${p.announced})` : ''}"></div>`).join('');
  const now = nowYear >= lo && nowYear <= hi ? `<div class="tl-now" style="left:${pct(nowYear).toFixed(1)}%"></div>` : '';
  return `<div class="tl-track hist-track" role="img" aria-label="Timeline ${lo} to ${hi}">${now}${ghosts}${dots}</div>
    <div class="mono hist-axis"><span>${lo}</span><span>${hi}</span></div>`;
}

// The project card (the panel's history deep-dive). corridorLabel(id) names a Hubs corridor.
// The honest opening status: a phased project (sections[]) is "Partly open" until every section has opened.
export function phaseStatus(e) {
  const secs = Array.isArray(e.sections) ? e.sections : [];
  if (secs.length) {
    const yrs = secs.filter(x => x.opened != null).map(x => yearOf(x.opened)).filter(y => y != null).sort((p, q) => p - q);
    const span = yrs.length ? (yrs[0] === yrs.at(-1) ? `${yrs[0]}` : `${yrs[0]}–${yrs.at(-1)}`) : '';
    const n = secs.length, k = yrs.length;
    if (!k) return { label: 'Not open yet', partial: true };
    if (k === n) return { label: n === 1 ? `Opened ${span}` : `Opened in ${n} sections, ${span}`, partial: false };
    return { label: `Partly open: ${k} of ${n} sections, ${span}`, partial: true };
  }
  const label = e.partialYear != null && e.fullYear != null && e.fullYear !== e.partialYear
    ? `Opened ${e.partialYear}–${e.fullYear}` : `Opened ${e.fullYear ?? e.openYear}`;
  return { label, partial: false };
}

// The card's top label, from the opening status (planning, 9 Dec): never "completed" while the status is partial.
export function cardKindLabel(status) {
  if (!status || !status.partial) return 'Completed Project';
  return /^Partly open/.test(status.label) ? 'Partly Open Project' : 'Project in Progress';
}

// A note that only repeats its own value or stretch label adds nothing and is not shown (planning, 9 Dec:
// "Tracks · new sections · double track" over "new sections are double track"). Source ids count as content.
const FILLER = new Set(['a', 'an', 'the', 'is', 'are', 'was', 'were', 'of', 'on', 'in', 'and', 'stretch', 'section', 'sections']);
export function noteAddsInfo(note, shown = []) {
  let t = ` ${String(note ?? '').toLowerCase()} `;
  for (const x of shown) if (x) t = t.split(String(x).toLowerCase()).join(' ');
  return t.split(/[^\p{L}\p{N}_]+/u).some(w => w && !FILLER.has(w));
}

// Minutes in an "h:mm" journey time, or null.
function journeyMinutes(t) {
  const m = /^(\d{1,2}):([0-5]\d)$/.exec(String(t ?? '').trim());
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
}

// The time a journey change saved, worked out from its two quoted times: "−30 min", "−2 h 42 min", "+5 min".
// null when either time is missing or not "h:mm", or nothing changed.
export function journeySaving(j) {
  const b = journeyMinutes(j && j.before), a = journeyMinutes(j && j.after);
  if (b == null || a == null || a === b) return null;
  const d = Math.abs(a - b), sign = a < b ? '−' : '+';
  return d < 60 ? `${sign}${d} min` : `${sign}${Math.floor(d / 60)} h${d % 60 ? ` ${d % 60} min` : ''}`;
}

// A before and an after value describe the same stretch: both the whole section, or the same named stretch.
export function sameStretch(b, a) {
  return !!b && !!a && (b.stretch ?? null) === (a.stretch ?? null);
}

// How the card splits a record's before/after values (batch 32; owner, 9 Dec: "the before after is kinda junk").
// journeys: city-pair times known on both sides. pairs: fields known on both sides for the same stretch.
// today: values known only after (or for another stretch than the before value); before: values known only before.
export function changeParts(e) {
  const journeys = [], pairs = [], today = [], before = [];
  for (const j of e.journeyEffect || []) {
    if (j.before && j.after) journeys.push(j);
    else if (j.after) today.push({ journey: j });
    else if (j.before) before.push({ journey: j });
  }
  for (const [k, f] of Object.entries(CHANGE_FIELDS)) {
    const b = (e.before || {})[k], a = (e.after || {})[k];
    if (sameStretch(b, a)) { pairs.push({ k, f, b, a }); continue; }
    if (a) today.push({ k, f, v: a });
    if (b) before.push({ k, f, v: b });
  }
  return { journeys, pairs, today, before };
}

// The card's before/after: travel time first, then only rows known on both sides for the same stretch, then the
// line as it is today and what is known only of before. A part with nothing in it is left out; a record with no
// journey change and no paired row has no comparison at all. Never a "not known" cell.
export function changeCardHtml(e, cite = () => '') {
  // A note may name another source by its id ("full line max 250 (nb_fs)"): shown as that source's [n] link.
  const ids = (e.sources || []).map(x => x.id).filter(Boolean).sort((p, q) => q.length - p.length);
  const noteHtml = t => {
    let h = esc(t);
    for (const id of ids) h = h.split(esc(id)).join(`\u0000${id}\u0000`);
    return h.replace(/\u0000([^\u0000]+)\u0000/g, (_, id) => cite([id])).replace(/\(\s*(<a [^)]*?<\/a>(?:,?\s*<a [^)]*?<\/a>)*)\s*\)/g, '$1');
  };
  const val = (v, f, cls) => `<span class="hs-v ${typeof v.value === 'number' ? 'mono' : 'txt'} ${cls}">${esc(f.fmt(v.value))}</span>${v.derived ? ' <span class="hs-der">derived</span>' : ''} ${cite(v.sourceIds)}${v.note && noteAddsInfo(v.note, [f.fmt(v.value), v.stretch]) ? `<span class="hs-note">${noteHtml(v.note)}</span>` : ''}`;
  const stretch = s => (s ? ` <span class="hs-stretch">${esc(s)}</span>` : '');
  const { journeys, pairs, today, before } = changeParts(e);
  const out = [];
  if (journeys.length || pairs.length) {
    const jrows = journeys.map(j => {
      const sv = journeySaving(j);
      return `<div class="hs-journey" data-change="journey"><span class="hs-jpair">${esc(j.pair)}</span><span class="hs-jtimes"><span class="mono hs-v before">${esc(j.before)}</span><span class="hs-arrow" aria-hidden="true">→</span><span class="mono hs-v after">${esc(j.after)}</span>${sv ? ` <span class="mono hs-save" title="worked out from the two times">(${esc(sv)})</span>` : ''} ${cite(j.sourceIds)}</span></div>`;
    }).join('');
    const prow = pairs.map(({ k, f, b, a }) => `<div class="hs-row" data-change="${k}"><span class="hs-k">${esc(f.label)}${stretch(b.stretch)}</span><span class="hs-side">${val(b, f, 'before')}</span><span class="hs-arrow" aria-hidden="true">→</span><span class="hs-side">${val(a, f, 'after')}</span></div>`).join('');
    out.push(`
    <div class="card hist-change">
      <div class="card-title">Before → After</div>
      ${jrows}${prow}
    </div>`);
  }
  const list = (items, title, cls, side) => (items.length ? `
    <div class="card ${cls}">
      <div class="card-title">${title}</div>
      <ul class="hs-spec">${items.map(x => (x.journey
        ? `<li data-${side}="journey"><span class="hs-k">${esc(x.journey.pair)}</span> <span class="mono hs-v ${side}">${esc(x.journey[side])}</span> ${cite(x.journey.sourceIds)}</li>`
        : `<li data-${side}="${x.k}"><span class="hs-k">${esc(x.f.label)}${stretch(x.v.stretch)}</span> ${val(x.v, x.f, side)}</li>`)).join('')}</ul>
    </div>` : '');
  out.push(list(today, 'The Line Today', 'hist-today', 'after'));
  out.push(list(before, 'Before', 'hist-before', 'before'));
  return out.join('');
}

// A phased project's sections, in opening order, each with its own status.
export function sectionsCardHtml(e, cite = () => '') {
  const secs = Array.isArray(e.sections) ? e.sections : [];
  if (!secs.length) return '';
  const key = x => (x.opened != null ? `0${x.opened}` : `1${x.expected ?? '9999'}`);
  const st = phaseStatus(e);
  return `
    <div class="card hist-sections">
      <div class="card-title"><span>Sections</span><span class="mono" style="color:var(--text-3)">${esc(st.label)}</span></div>
      ${[...secs].sort((p, q) => key(p).localeCompare(key(q))).map(x => {
        const open = x.opened != null;
        const when = open ? `opened ${esc(x.opened)}` : `${esc(SECTION_STATUS[x.status])}${x.expected ? `, expected ${esc(x.expected)}` : ''}`;
        return `<div class="hsec-row ${open ? 'open' : 'todo'}"><span class="hsec-dot" aria-hidden="true"></span><span class="hsec-name">${esc(x.from)} → ${esc(x.to)}${Number.isFinite(x.km) ? ` <span class="mono hsec-km">${esc(x.km)} km</span>` : ''}</span><span class="mono hsec-when">${when} ${cite(x.sourceIds)}</span>${x.note ? `<span class="hsec-note">${esc(x.note)}</span>` : ''}</div>`;
      }).join('')}
    </div>`;
}

// Text naming record sources by id ("w-man: 90 → 44 min"): each whole id is shown as that source's [n] link.
function idsAsCites(e, t, cite) {
  const ids = new Set((e.sources || []).map(x => x.id).filter(Boolean));
  return String(t ?? '').split(/([A-Za-z0-9_-]+)/).map(w => (ids.has(w) ? cite([w]) : esc(w))).join('');
}

// Values on which the cited sources disagree: each names the sources and what they give (never a silent pick).
export function conflictsHtml(e, cite = () => '') {
  const c = Array.isArray(e.conflicts) ? e.conflicts : [];
  if (!c.length) return '';
  return `
    <div class="card hist-conflicts">
      <div class="card-title">Where Sources Differ</div>
      <ul>${c.map(x => `<li data-conflict="${esc(x.fields.join(' '))}">${idsAsCites(e, x.text, cite)}</li>`).join('')}</ul>
    </div>`;
}

// One to three sourced engineering facts, collapsible (open at first).
export function engFactsHtml(e, cite = () => '') {
  const f = Array.isArray(e.engFacts) ? e.engFacts : [];
  if (!f.length) return '';
  return `
    <details class="card hist-eng" open>
      <summary class="card-title">Engineering Facts <span class="mono" style="color:var(--text-3)">${f.length}</span></summary>
      <ul>${f.map(x => `<li>${esc(x.text)} ${cite(x.sourceIds)}</li>`).join('')}</ul>
    </details>`;
}

export function historyCardHtml(e, { corridorLabel = id => id, nowYear = 2026, mergedNote = '', compact = false } = {}) {
  const srcById = new Map((e.sources || []).map(s => [s.id, s]));
  const cite = ids => (ids || []).map(id => {
    const s = srcById.get(id); const n = (e.sources || []).indexOf(s) + 1;
    return s ? `<a class="hist-cite" href="#hist-src-${esc(e.id)}-${n}" title="${esc(s.title)}">[${n}]</a>` : '';
  }).join('');
  const phased = Array.isArray(e.sections) && e.sections.length > 0;
  const status = phaseStatus(e);
  // A partly open project has no completion to slip against; its sections card gives each piece's date.
  const slip = status.partial ? null : slipText(e);
  const speeds = [
    e.operatingSpeedKmh ? `${esc(e.operatingSpeedKmh)} km/h operating ${cite(e.operatingSpeedSourceIds)}` : null,
    e.designSpeedKmh ? `${esc(e.designSpeedKmh)} km/h design ${cite(e.designSpeedSourceIds)}` : null
  ].filter(Boolean).join(' · ');
  const sec = e.section || {};
  const milestones = [...(e.milestones || [])].sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const head = compact ? '' : `
    <div class="card hist-card">
      <div class="card-title">
        <span class="hist-kind" style="color:${status.partial ? '#f59e0b' : 'var(--c-upgraded)'}">${esc(cardKindLabel(status))}</span>
      </div>
      <div class="hist-name" style="font-size:14px;font-weight:800;line-height:1.25">${esc(displayName(e))}${e.localName ? ` <span style="font-weight:600;color:var(--text-2);font-size:11.5px">(${esc(e.localName)})</span>` : ''}</div>
      <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;align-items:center">
        <span class="mono badge ${status.partial ? 'badge-part' : 'badge-up'}">${esc(status.label.toUpperCase())}</span>
        <span class="badge badge-fast">${esc(typeLabel(e.type))}</span>
        ${speeds ? `<span class="mono" style="font-size:10.5px;color:var(--text-2);font-weight:700">${speeds}</span>` : ''}
      </div>
      ${e.whatChanged ? `<div class="hist-what">${esc(e.whatChanged.text)} ${cite(e.whatChanged.sourceIds)}</div>` : ''}
      ${/* With whatChanged the old summary repeats the same facts: show it only for a record without one. */ ''}
      ${e.summary && !e.whatChanged ? `<div class="hist-summary" style="font-size:11.5px;line-height:1.48;color:var(--text-1);margin-top:8px">${esc(e.summary)} ${cite(e.summarySourceIds)}</div>` : ''}
      <div class="mono" style="font-size:10.5px;color:var(--text-2);margin-top:6px">
        ${phased ? `${e.sections.length} sections` : `${esc(sec.from)} → ${esc(sec.to)}${Number.isFinite(sec.km) ? ` · ${esc(sec.km)} km ${cite(sec.kmSourceIds)}` : ''}`}
      </div>
      ${slip ? `<div class="hist-slip${e.slip > 0 ? ' late' : ''}">${esc(slip)}</div>` : ''}
      ${mergedNote}
    </div>`;
  return `${head}
    <div class="card">
      <div class="card-title"><span>${compact ? 'Project History' : 'Timeline'}</span><span class="mono" style="color:var(--text-3)">${e.plans.length ? 'ghost tick = planned' : ''}</span></div>
      ${historyTimelineHtml(e, nowYear)}
      <div class="hist-ms">
        ${milestones.map(m => `<div class="hist-ms-row"><span class="mono">${esc(m.date)}</span><span>${esc(KIND_LABEL[m.kind])} ${cite(m.sourceIds)}</span></div>`).join('')}
        ${e.plans.map(p => `<div class="hist-ms-row plan"><span class="mono">${p.announced ?? '—'}</span><span>Planned opening ${p.target} ${cite(p.sourceIds)}</span></div>`).join('')}
      </div>
    </div>
    ${changeCardHtml(e, cite)}
    ${conflictsHtml(e, cite)}
    ${sectionsCardHtml(e, cite)}
    ${engFactsHtml(e, cite)}
    ${(e.corridors || []).length ? `
      <div class="card">
        <div class="card-title">On These Hubs Lines</div>
        <div style="display:flex;flex-direction:column;gap:5px">
          ${e.corridors.map(c => `<div class="dest-row" data-edge="${esc(c)}"><div style="font-weight:700">${esc(corridorLabel(c))}</div></div>`).join('')}
        </div>
      </div>` : ''}
    <div class="card">
      <div class="card-title">Sources to Explore</div>
      <ol class="hist-sources">
        ${(e.sources || []).map((s, i) => {
          const u = safeUrl(s.url);
          return `<li id="hist-src-${esc(e.id)}-${i + 1}">${u ? `<a class="ext-link" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} ↗</a>` : esc(s.title)}<span class="hist-src-meta">${esc(s.publisher || '')}${s.accessed ? ` · accessed ${esc(s.accessed)}` : ''}</span></li>`;
        }).join('')}
      </ol>
    </div>
  `;
}
