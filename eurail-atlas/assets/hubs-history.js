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
    const sources = Array.isArray(raw.sources) ? raw.sources : [];
    const sourceIds = new Set(sources.map(s => s && s.id));
    if (!sources.length) bad('no sources');
    for (const s of sources) if (!s || !s.id || !s.title || !safeUrl(s.url)) bad(`source ${s && s.id} needs an id, a title and an https url`);
    const cite = (ids, what) => {
      if (!Array.isArray(ids) || !ids.length) return bad(`${what} cites no source`);
      for (const sid of ids) if (!sourceIds.has(sid)) bad(`${what} cites unknown source ${sid}`);
    };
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
export function historyCardHtml(e, { corridorLabel = id => id, nowYear = 2026, mergedNote = '', compact = false } = {}) {
  const srcById = new Map((e.sources || []).map(s => [s.id, s]));
  const cite = ids => (ids || []).map(id => {
    const s = srcById.get(id); const n = (e.sources || []).indexOf(s) + 1;
    return s ? `<a class="hist-cite" href="#hist-src-${esc(e.id)}-${n}" title="${esc(s.title)}">[${n}]</a>` : '';
  }).join('');
  const slip = slipText(e);
  const speeds = [
    e.operatingSpeedKmh ? `${esc(e.operatingSpeedKmh)} km/h operating` : null,
    e.designSpeedKmh ? `${esc(e.designSpeedKmh)} km/h design` : null
  ].filter(Boolean).join(' · ');
  const sec = e.section || {};
  const openBadge = e.partialYear != null && e.fullYear != null && e.fullYear !== e.partialYear
    ? `OPENED ${e.partialYear}–${e.fullYear}` : `OPENED ${e.fullYear ?? e.openYear}`;
  const milestones = [...(e.milestones || [])].sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const head = compact ? '' : `
    <div class="card hist-card">
      <div class="card-title">
        <span style="color:var(--c-upgraded)">Completed Project</span>
      </div>
      <div style="font-size:14px;font-weight:800;line-height:1.25">${esc(e.name)}${e.localName ? ` <span style="font-weight:600;color:var(--text-2);font-size:11.5px">(${esc(e.localName)})</span>` : ''}</div>
      <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;align-items:center">
        <span class="mono badge badge-up">${openBadge}</span>
        <span class="badge badge-fast">${esc(typeLabel(e.type))}</span>
        ${speeds ? `<span class="mono" style="font-size:10.5px;color:var(--text-2);font-weight:700">${speeds}</span>` : ''}
      </div>
      ${e.summary ? `<div style="font-size:11.5px;line-height:1.48;color:var(--text-1);margin-top:8px">${esc(e.summary)}</div>` : ''}
      <div class="mono" style="font-size:10.5px;color:var(--text-2);margin-top:6px">
        ${esc(sec.from)} → ${esc(sec.to)}${Number.isFinite(sec.km) ? ` · ${esc(sec.km)} km` : ''}${(e.countries || []).length ? ` · ${e.countries.map(esc).join(', ')}` : ''}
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
    ${(e.journeyEffect || []).length ? `
      <div class="card">
        <div class="card-title">Journey Effect</div>
        <div style="display:flex;flex-direction:column;gap:5px">
          ${e.journeyEffect.map(j => `
            <div class="dest-row">
              <div style="font-weight:700">${esc(j.pair)} ${cite(j.sourceIds)}</div>
              <div class="mono" style="text-align:right;flex-shrink:0">
                <div style="font-size:10px;color:var(--text-3);text-decoration:line-through">${esc(j.before)}</div>
                <div style="font-weight:800;color:var(--c-upgraded)">${esc(j.after)}</div>
              </div>
            </div>`).join('')}
        </div>
      </div>` : ''}
    ${(e.corridors || []).length ? `
      <div class="card">
        <div class="card-title">On These Hubs Lines</div>
        <div style="display:flex;flex-direction:column;gap:5px">
          ${e.corridors.map(c => `<div class="dest-row" data-edge="${esc(c)}"><div style="font-weight:700">${esc(corridorLabel(c))}</div></div>`).join('')}
        </div>
      </div>` : ''}
    <div class="card">
      <div class="card-title">Sources</div>
      <ol class="hist-sources">
        ${(e.sources || []).map((s, i) => {
          const u = safeUrl(s.url);
          return `<li id="hist-src-${esc(e.id)}-${i + 1}">${u ? `<a class="ext-link" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} ↗</a>` : esc(s.title)}<span class="hist-src-meta">${esc(s.publisher || '')}${s.accessed ? ` · accessed ${esc(s.accessed)}` : ''}</span></li>`;
        }).join('')}
      </ol>
    </div>
  `;
}
