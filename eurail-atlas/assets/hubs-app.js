import { EUROPE_GEO, CITIES, PMF_BUCKETS, PROJECTS, CORRIDORS, FEATURED_PAIRS, PROJECT_FACTS, PROJECT_FORECAST_METHOD, PROJECT_FORECASTS, CORRIDOR_FACTS, PROJECT_FACT_SOURCES, CORRIDOR_FACT_SOURCES } from './hubs-data.js?v=adc49fc8096f4a57';
import * as HUBS_DATA from './hubs-data.js?v=adc49fc8096f4a57';
import { countriesLabel, countryCodesLabel, displayName } from './hubs-countries.js?v=14cf1c676d193266';
import { corridorWeek, measuredLineCounts, measuredLinesText, weekLabel, ONE_DIRECTION_LABEL, COUNT_WITHHELD_TEXT } from './hubs-speed.js?v=ed47a6917d49708c';

const SVG_NS = 'http://www.w3.org/2000/svg';
export const CITY_BY_ID = Object.fromEntries(CITIES.map(c => [c.id, c]));
export const CORRIDOR_BY_ID = Object.fromEntries(CORRIDORS.map(c => [c.id, c]));
export const PROJECT_BY_ID = Object.fromEntries(PROJECTS.map(p => [p.id, p]));

// Geographically accurate Lambert Conformal Conic (Europe LCC: λ0=11°E, φ0=50°N, φ1=42°N, φ2=57°N)
// Equal X/Y scale preserves true shapes, angles, and continental proportions (no Mercator or aspect distortion).
export const PROJ = { W: 1210, H: 785, SCALE: 1650, CX: 580, CY: 460 };
const LCC = (() => {
  const DEG = Math.PI / 180;
  const lon0 = 11 * DEG, lat0 = 50 * DEG, lat1 = 42 * DEG, lat2 = 57 * DEG;
  const n = Math.log(Math.cos(lat1) / Math.cos(lat2)) /
            Math.log(Math.tan(Math.PI / 4 + lat2 / 2) / Math.tan(Math.PI / 4 + lat1 / 2));
  const F = (Math.cos(lat1) * Math.pow(Math.tan(Math.PI / 4 + lat1 / 2), n)) / n;
  const rho = latRad => F / Math.pow(Math.tan(Math.PI / 4 + latRad / 2), n);
  return { DEG, lon0, n, rho, rho0: rho(lat0) };
})();

export function project(lon, lat) {
  const clampedLat = Math.max(24, Math.min(76, lat));
  const r = LCC.rho(clampedLat * LCC.DEG);
  const theta = LCC.n * (lon * LCC.DEG - LCC.lon0);
  const x = PROJ.CX + PROJ.SCALE * r * Math.sin(theta);
  const y = PROJ.CY - PROJ.SCALE * (LCC.rho0 - r * Math.cos(theta));
  return [x, y];
}

export function haversineKm(a, b) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLon = ((b.lon - a.lon) * Math.PI) / 180;
  const s = Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

export function fmtTime(mins) {
  const m = Math.round(mins);
  const h = Math.floor(m / 60);
  const rem = m % 60;
  if (h === 0) return `${rem}m`;
  return `${h}h ${String(rem).padStart(2, '0')}m`;
}

export function fmtShortTime(mins) {
  const m = Math.round(mins);
  const h = Math.floor(m / 60);
  const rem = m % 60;
  if (h === 0) return `${rem}m`;
  return rem === 0 ? `${h}h` : `${h}h${String(rem).padStart(2, '0')}`;
}

// Present and future projects carry the same "Country · Name" prefix as completed ones (owner, 9 Dec: "prefix each
// project with country/ies involved"), from PROJECTS countries[] and the one shared table (hubs-countries.js).
export function projectDisplayName(p) { return displayName(p); }

// The short name used in toasts and map labels: the name before any bracket, prefixed.
export function projectShortDisplayName(p) {
  const c = countriesLabel(p && p.countries);
  const n = String(p.name).split('(')[0].trim();
  return c ? `${c} · ${n}` : n;
}

// Map labels: the full country names when the label stays short, else the codes ("HU/RS").
export const MAP_LABEL_PREFIX_MAX = 30;
export function projectMapPrefix(p, rest) {
  const full = countriesLabel(p && p.countries);
  if (!full) return '';
  return full.length + 3 + String(rest).length <= MAP_LABEL_PREFIX_MAX ? full : countryCodesLabel(p.countries);
}

// A project's opening year in a scenario, or null when there is none. The official scenario uses only the sourced
// official year (null when unknown or disputed: never active there, shown as "opening date not known" or "sources
// disagree"); the likely and cautious scenarios use our forecast years (SF1), which every unopened project has.
// A project whose sourced official date is before the 2026 baseline (Koralm, Vienna–Bratislava: both opened in 2025)
// is open in every scenario: an opening that happened is a fact, not an estimate.
export function openedBeforeBaseline(proj) {
  return Number.isFinite(proj && proj.officialYear) && proj.officialYear < YEAR_MIN;
}
export function scenarioYear(proj, scenario) {
  if (openedBeforeBaseline(proj)) return proj.officialYear;
  const y = scenario === 'official' ? proj.officialYear : (scenario === 'p80' ? proj.p80Year : proj.p50Year);
  return Number.isFinite(y) ? y : null;
}

export const OPENING_DATE_UNKNOWN = 'opening date not known';

// True only for a sourced year at or before effYear; a null year is never open.
export function isOpenBy(yr, effYear) {
  return Number.isFinite(yr) && yr <= effYear;
}

// A project value FC2 derived from its sources (status "corrected-derived": e.g. brenner_south_p1's 2034, finished
// together with the Brenner Base Tunnel) is marked "derived" wherever it is shown; it never passes as an official date.
export const DERIVED = 'derived';
export function factIsDerived(p, field, facts = PROJECT_FACTS) {
  const st = facts && p && facts[p.id] && facts[p.id].status ? facts[p.id].status[field] : null;
  return st === 'corrected-derived';
}
export function factMethod(p, field, facts = PROJECT_FACTS) {
  const m = facts && p && facts[p.id] && facts[p.id].method ? facts[p.id].method[field] : null;
  return typeof m === 'string' && m.trim() ? m : null;
}
// FC2's F1 qualifier for a sourced value (PROJECT_FACTS[id].labels[field]): rail_baltica's 2030 is "phase 1, single
// track", fehmarnbelt's cost is "estimate including €1 billion reserves". Shown in brackets after the value wherever
// the value is shown; '' when there is none.
export function factLabel(p, field, facts = PROJECT_FACTS) {
  const l = facts && p && facts[p.id] && facts[p.id].labels ? facts[p.id].labels[field] : null;
  return typeof l === 'string' && l.trim() ? l.trim() : '';
}
// A project fact whose sources disagree is null in PROJECTS and listed in PROJECT_FACTS[id].conflicts[field] (FC2;
// 11 projects, 17 fields). Planning, 9 Dec: conflicts are shown, never picked silently. Wherever a conflicting field
// is displayed, every sourced value shows, each with its source; an opening-date conflict reads "sources disagree
// (2032 / 2027)" instead of "opening date not known", and the project stays never-active with no estimate.
// Distinct values in source order, each with the sources that give it.
export function projectConflict(p, field, facts = PROJECT_FACTS, sources = PROJECT_FACT_SOURCES) {
  const list = facts && p && facts[p.id] && facts[p.id].conflicts ? facts[p.id].conflicts[field] : null;
  if (!Array.isArray(list)) return [];
  const out = [];
  for (const x of list) {
    if (!x || x.value === null || x.value === undefined || x.value === '') continue;
    const src = sources && sources[x.sourceId] ? sources[x.sourceId] : null;
    let row = out.find(o => o.value === x.value);
    if (!row) { row = { value: x.value, sources: [], quotes: [] }; out.push(row); }
    if (src && !row.sources.some(s => s.url === src.url)) row.sources.push(src);
    // The source's own words for this value (e.g. rail_baltica's 2030 is phase 1 only), shown beside it on the card.
    if (typeof x.quote === 'string' && x.quote.trim() && !row.quotes.includes(x.quote.trim())) row.quotes.push(x.quote.trim());
  }
  return out.length >= 2 ? out : [];
}
export function projectConflictFields(p, facts = PROJECT_FACTS) {
  const c = facts && p && facts[p.id] && facts[p.id].conflicts ? facts[p.id].conflicts : {};
  return Object.keys(c).filter(f => projectConflict(p, f, facts).length);
}
// "2032 / 2027": the values only, for tight places; units added by the caller.
export function conflictValuesText(rows, fmt = v => String(v)) {
  return rows.map(r => fmt(r.value)).join(' / ');
}
const escHtml = v => String(v).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
// Each value with its source links: "2032 (Wikipedia (es)) / 2027 (Wikipedia (en))". With quotes (opening-date rows),
// each value carries its source's quoted words beside it, so a date's scope (a first phase, a construction end) is
// never lost.
export function conflictSourcesHtml(rows, fmt = v => String(v), { quotes = false } = {}) {
  return rows.map(r => `<span class="cf-val"><strong>${escHtml(fmt(r.value))}</strong>${quotes && r.quotes && r.quotes.length ? ` ${r.quotes.map(q => `<q class="cf-quote">${escHtml(q)}</q>`).join(' ')}` : ''}${r.sources.length ? ` <span class="cf-src">(${r.sources.map(s => `<a href="${escHtml(s.url)}" target="_blank" rel="noopener">${escHtml(s.publisher || s.title || 'source')}</a>`).join(', ')})</span>` : ''}</span>`).join(' / ');
}
const fmtConflictYear = v => (Number.isFinite(v) ? fmtYear(v) : String(v));
// What a conflicting field is, in words, for the "Sources disagree" card.
export function conflictFieldLabel(p, field, edgeName = id => id) {
  if (field === 'officialYear') return 'Opening date';
  if (field === 'cost') return 'Cost';
  if (field === 'name') return 'Length';
  const m = /^effects\.(\d+)\.(maxSpeed|timeMin|deltaMin)$/.exec(field);
  if (m) {
    const ef = p.effects && p.effects[+m[1]];
    const where = ef ? edgeName(ef.edgeId) : 'a line';
    return m[2] === 'maxSpeed' ? `Top speed, ${where}` : m[2] === 'timeMin' ? `New time, ${where}` : `Time saved, ${where}`;
  }
  return field;
}
export function fmtConflictValue(field, v) {
  if (!Number.isFinite(v)) return String(v);
  if (field === 'officialYear') return fmtYear(v);
  if (/\.maxSpeed$/.test(field)) return `${v} km/h`;
  if (/\.timeMin$/.test(field)) return `${v} min`;
  if (/\.deltaMin$/.test(field)) return `${Math.abs(v)} min`;
  return String(v);
}
export const SOURCES_DISAGREE = 'sources disagree';
export function officialConflictText(p) {
  const rows = Number.isFinite(p && p.officialYear) ? [] : projectConflict(p, 'officialYear');
  return rows.length ? `${SOURCES_DISAGREE} (${conflictValuesText(rows, fmtConflictYear)})` : '';
}
// The "Sources disagree" card: every conflicting field of a project, each value with its source links. '' for none.
export function projectConflictsCardHtml(p, edgeName = corridorNameOf) {
  const rows = projectConflictFields(p).map(f => {
    const cf = projectConflict(p, f);
    return `<div class="cf-row" data-conflict="${escHtml(f)}"><span class="cf-k">${escHtml(conflictFieldLabel(p, f, edgeName))}:</span> ${f === 'officialYear' ? `${SOURCES_DISAGREE} (${conflictValuesText(cf, fmtConflictYear)}): ` : ''}${conflictSourcesHtml(cf, v => fmtConflictValue(f, v), { quotes: f === 'officialYear' })}</div>`;
  });
  return rows.length ? `<div class="card cf-card" data-conflicts="${rows.length}"><div class="card-title">Sources disagree</div><div class="cf-note">Our sources give different values; we show each one and pick none.</div>${rows.join('')}</div>` : '';
}
function corridorNameOf(id) {
  const c = CORRIDOR_BY_ID[id];
  if (!c) return id;
  const a = CITY_BY_ID[c.from], b = CITY_BY_ID[c.to];
  return `${(a && (a.short || a.name)) || c.from}–${(b && (b.short || b.name)) || c.to}`;
}
export function officialIsDerived(p) {
  return Number.isFinite(p && p.officialYear) && factIsDerived(p, 'officialYear');
}
// The official date as shown: "2034 (derived)" for a derived date, "opening date not known" for none.
export function fmtOfficial(p) {
  const t = fmtYear(p.officialYear);
  if (!Number.isFinite(p.officialYear)) return officialConflictText(p) || t;
  const marks = [officialIsDerived(p) ? DERIVED : '', factLabel(p, 'officialYear')].filter(Boolean);
  return marks.length ? `${t} (${marks.join('; ')})` : t;
}
// The year a scenario shows for a project, marked when the official scenario shows a derived date.
export function fmtScenarioYear(p, scenario) {
  // Short form for pins and badges: the year and the derived mark only (the F1 label shows on the cards).
  const y = scenarioYear(p, scenario);
  // A disputed opening date reads "sources disagree" here; the values (which can be long source wording, e.g.
  // "2032 (Oiã–Soure construction end)") show on the row line, the inspector badge and the Sources disagree card.
  if (!Number.isFinite(y) && officialConflictText(p)) return SOURCES_DISAGREE;
  const t = fmtYear(y);
  if (forecastOnlyYear(p, scenario, y)) return `${SCENARIO_SHORT[scenario] || SCENARIO_SHORT.p50}: ${t}`;
  return scenario === 'official' && officialIsDerived(p) ? `${t} (${DERIVED})` : t;
}
// A project with no sourced opening date (undated, or its sources disagree) has only our forecast year in the likely
// and cautious scenarios, so that year always carries its forecast label ("Likely: 2039", "ACTIVE (2039, LIKELY)"),
// never a bare year that reads as an opening date (HUB15, lane A). A dated project keeps its plain year.
export function forecastOnlyYear(p, scenario, y) {
  return scenario !== 'official' && !!p && !Number.isFinite(p.officialYear) && Number.isFinite(y);
}

// Ascending by year; projects with no known year sort last (never as year 0).
export function compareYears(a, b) {
  const fa = Number.isFinite(a), fb = Number.isFinite(b);
  if (fa && fb) return a - b;
  if (fa) return -1;
  if (fb) return 1;
  return 0;
}

// P50/P80 and the PMF are our forecast from the superforecaster lane's written method (SF1, 10 Dec), so the page calls
// them "our estimate" / "our forecast", never statistical chances (planning, 9 Dec, wording only). Every unopened
// project carries one, dated or not (an undated or disputed official date shows as such beside our years). A project
// with none reads "no estimate" and is never active in that scenario unless it opened before 2026.
export const NO_ESTIMATE = 'no estimate';
export const SCENARIO_LABELS = { official: 'Official target', p50: 'Our estimate: likely', p80: 'Our estimate: cautious' };
// Short forms for tight rows; P50/P80 stay only as small secondary text.
export const SCENARIO_SHORT = { official: 'Official target', p50: 'Likely', p80: 'Cautious' };
export const ESTIMATE_TITLE = 'Our estimate of when it opens';
export const ESTIMATE_NOTE = 'Our forecast, from a written method; not an official date.';
export const METHOD_SUMMARY = 'How we forecast';
export const CRITERION_LABEL = 'What counts as open';
// FC2 adds a visitor sentence, PROJECT_FORECAST_METHOD_PUBLIC, in C2; until then the full method text is used when it
// reads as prose (METHOD_CODE_WORDS below).
const METHOD_SRC = typeof HUBS_DATA.PROJECT_FORECAST_METHOD_PUBLIC === 'string' && HUBS_DATA.PROJECT_FORECAST_METHOD_PUBLIC.trim()
  ? HUBS_DATA.PROJECT_FORECAST_METHOD_PUBLIC : PROJECT_FORECAST_METHOD;
export const FORECAST_METHOD_TEXT = typeof METHOD_SRC === 'string' ? METHOD_SRC.trim() : '';
// The method text is shown only when it reads as prose for visitors: field names or "null" (data documentation) are
// never shown on the page; FC2 owns the wording.
export const METHOD_CODE_WORDS = /\b(null|undefined|NaN|p50Year|p80Year|pmf|officialYear)\b/;
// A corridor fact whose sources disagree (FC2 PR1b: lyon-marseille top speed, 300 on frwiki, 320 on enwiki) is null in
// CORRIDORS and listed in CORRIDOR_FACTS[id].conflicts[field]. The page shows every sourced value, never picks one.
export function corridorConflictValues(id, field, facts = CORRIDOR_FACTS) {
  const list = facts && facts[id] && facts[id].conflicts ? facts[id].conflicts[field] : null;
  if (!Array.isArray(list)) return [];
  const out = [];
  for (const x of list) if (x && Number.isFinite(x.value) && !out.includes(x.value)) out.push(x.value);
  return out.length >= 2 ? out : [];
}
// "300 or 320 km/h (sources differ)", or '' when there is no conflict.
export function fmtConflict(values, unit) {
  if (!values || values.length < 2) return '';
  return `${values.slice(0, -1).join(', ')} or ${values[values.length - 1]}${unit ? ' ' + unit : ''} (sources differ)`;
}
// A line's top speed as shown: the value, or both sides of a source conflict, or '' (left out).
export function fmtEdgeTopSpeed(e, unit = 'km/h') {
  if (Number.isFinite(e && e.curMaxSpeed)) return `${e.curMaxSpeed}${unit ? ' ' + unit : ''}`;
  return fmtConflict(corridorConflictValues(e && e.id, 'maxSpeed'), unit);
}
// The short form in tooltips and lists: "160 max", "300 or 320 max (sources differ)", or ''.
export function fmtEdgeMaxShort(e) {
  if (Number.isFinite(e && e.curMaxSpeed)) return `${e.curMaxSpeed} max`;
  const v = corridorConflictValues(e && e.id, 'maxSpeed');
  return v.length ? `${v.slice(0, -1).join(', ')} or ${v[v.length - 1]} max (sources differ)` : '';
}
export function scenarioLabel(scenario) {
  return SCENARIO_LABELS[scenario] || SCENARIO_LABELS.p50;
}
export function fmtForecast(yr) {
  return Number.isFinite(yr) ? fmtYear(yr) : NO_ESTIMATE;
}
// An estimate slot for a project: its year, "opened 2025" for one already open, or "no estimate".
export function fmtEstimate(p, scenario) {
  if (openedBeforeBaseline(p)) return `opened ${fmtOfficial(p)}`;
  return fmtForecast(scenario === 'p80' ? p.p80Year : p.p50Year);
}
// "Official target 2031 · Likely 2032 · Cautious 2034" pieces for the cards and the table. HL20, 9 Dec: no "P50" /
// "P80" codes beside "not a statistical forecast" (they read as statistical percentiles).
// A project open before 2026 carries no forecast: its line is the official date and the year it opened, no Likely or
// Cautious slot (SF1: opened projects have no forecast).
export function estimateLineHtml(p, sep = ' · ') {
  if (openedBeforeBaseline(p)) return [
    `${SCENARIO_SHORT.official}: <strong style="color:var(--c-spd-1)">${fmtOfficial(p)}</strong>`,
    `Opened: <strong style="color:var(--c-upgraded)">${fmtOfficial(p)}</strong>`
  ].map(x => `<span>${x}</span>`).join(sep);
  return [
    `${SCENARIO_SHORT.official}: <strong style="color:var(--c-spd-1)">${fmtOfficial(p)}</strong>`,
    `${SCENARIO_SHORT.p50}: <strong style="color:var(--c-upgraded)">${fmtEstimate(p, 'p50')}</strong>`,
    `${SCENARIO_SHORT.p80}: <strong style="color:#c084fc">${fmtEstimate(p, 'p80')}</strong>`
  ].map(x => `<span>${x}</span>`).join(sep);
}
// This project's resolution criterion from the latest forecast round (what counts as open), or ''.
export function forecastCriterion(p) {
  const f = p && PROJECT_FORECASTS && PROJECT_FORECASTS[p.id];
  return f && typeof f.criterion === 'string' ? f.criterion.trim() : '';
}
// "How we forecast": the method prose from the data, then this project's criterion; collapsed by default, all text
// escaped. '' when the data has no method text, or the text reads as data documentation (METHOD_CODE_WORDS).
export function forecastMethodHtml(p) {
  if (!FORECAST_METHOD_TEXT || METHOD_CODE_WORDS.test(FORECAST_METHOD_TEXT)) return '';
  const crit = forecastCriterion(p);
  return `<details class="est-method"><summary>${METHOD_SUMMARY}</summary><div class="est-method-text">${escHtml(FORECAST_METHOD_TEXT)}</div>${crit ? `<div class="est-criterion" data-criterion="1"><strong>${CRITERION_LABEL}:</strong> ${escHtml(crit)}</div>` : ''}</details>`;
}
// The estimate panel: the chart of our forecast, or a plain "no estimate" line, never an empty chart, 0% bars or NaN.
// A project open before 2026 has no forecast and no panel. The method text is PROJECT_FORECAST_METHOD, from the data.
export function estimatePanelHtml(p, { title = true } = {}) {
  if (openedBeforeBaseline(p)) return '';
  const head = title ? `<div class="est-title">${ESTIMATE_TITLE}</div><div class="est-note">${ESTIMATE_NOTE}</div>` : '';
  const method = forecastMethodHtml(p);
  if (!hasPmf(p)) return `${head}<div class="est-none" data-est-none="1">${NO_ESTIMATE}</div>`;
  const maxPmf = Math.max(...p.pmf, 1);
  return `${head}<div class="pmf-chart" style="margin-top:4px" aria-label="${ESTIMATE_TITLE}: ${p.name}, by year">
    ${p.pmf.map((pct, i) => `
      <div class="pmf-col">
        <span class="pmf-pct mono">${pct > 0 ? pct + '%' : ''}</span>
        <div class="pmf-bar" style="height:${Math.max(4, Math.round((pct / maxPmf) * 44))}px;opacity:${pct > 0 ? 1 : 0.18}"></div>
        <span class="pmf-lbl mono">${PMF_BUCKETS[i]}</span>
      </div>
    `).join('')}
  </div>${method}`;
}
export function hasPmf(p) {
  return Array.isArray(p && p.pmf) && p.pmf.length === PMF_BUCKETS.length && p.pmf.every(Number.isFinite);
}

// Display rule for null facts (HUB10, 9 Dec, with HL19): the opening date says "opening date not known" (planning);
// every other null fact is left out, the same as completed-project cards since batch 32 (owner: "no junk"). Nothing
// reads "null", "Est. null", 0 or NaN.
export function hasText(v) {
  return typeof v === 'string' && v.trim() !== '';
}
// Cost line: the sourced estimate, or '' (left out).
export function fmtCost(cost) {
  return hasText(cost) ? `Est. ${cost}` : '';
}
// A project's cost line with its F1 qualifier, or '' (left out).
export function fmtProjectCost(p) {
  const cf = p && !hasText(p.cost) ? projectConflict(p, 'cost') : [];
  if (cf.length) return `Est. ${fmtConflict(cf.map(r => r.value))}`;
  const t = fmtCost(p && p.cost);
  const l = t ? factLabel(p, 'cost') : '';
  return l ? `${t} (${l})` : t;
}
// " · "-joined parts, skipping the empty ones.
export function joinParts(...parts) {
  return parts.filter(x => x != null && x !== '').join(' · ');
}

// A future project's speed change on each line it touches (owner, 9 Dec: "the speed change: let's show it
// above/below the line (for future projects)"). The before speed is the line's speed just before the project opens:
// the corridor's 2026 top speed raised by any earlier project on it (the same rule as evaluateNetwork); the after
// speed is the project's own maxSpeed. A step appears only when both are in the data and the speed rises; a missing
// side gives no step, never a guess.
export function projectSpeedSteps(proj, scenario = 'p50', projects = PROJECTS, corridorById = CORRIDOR_BY_ID) {
  const steps = [];
  if (!proj) return steps;
  const order = projects.map((p, i) => ({ p, i, y: scenarioYear(p, scenario) }));
  const me = order.find(o => o.p === proj);
  if (!me) return steps;
  for (const ef of proj.effects || []) {
    const c = corridorById[ef.edgeId];
    if (!c || !Number.isFinite(c.maxSpeed) || !Number.isFinite(ef.maxSpeed)) continue;
    let prev = c.maxSpeed;
    let unordered = false;
    for (const o of order) {
      if (o.p === proj) continue;
      const touches = (o.p.effects || []).some(f => f.edgeId === ef.edgeId && Number.isFinite(f.maxSpeed));
      if (!touches) continue;
      // A project with no known year never opens, so it never raises the before speed. When this project's own
      // year is not known, another project on the same line makes the before speed unknown: no step, never a guess.
      if (me.y === null) { unordered = true; break; }
      if (o.y === null || !(o.y < me.y || (o.y === me.y && o.i < me.i))) continue;
      for (const f of o.p.effects || []) if (f.edgeId === ef.edgeId && Number.isFinite(f.maxSpeed)) prev = Math.max(prev, f.maxSpeed);
    }
    if (unordered) continue;
    if (ef.maxSpeed > prev) steps.push({ edgeId: ef.edgeId, from: prev, to: ef.maxSpeed });
  }
  return steps;
}

// Evaluate every corridor at a given year & scenario
export function fmtYear(yr) {
  if (!Number.isFinite(yr)) return OPENING_DATE_UNKNOWN;
  return yr >= 2051 ? '2050+' : String(yr);
}

// The open/opens badge on a project card; a project with no known year says so instead of a year.
// Badge scenario words: the estimate scenarios read LIKELY / CAUTIOUS (our estimate), never a bare P50/P80.
export const BADGE_SCENARIO = { official: 'OFFICIAL', p50: 'LIKELY', p80: 'CAUTIOUS' };
// With the project passed, a dated project with no estimate reads "NO ESTIMATE (OFFICIAL TARGET 2032)" in an estimate
// scenario: its opening date is known, only our estimate is missing.
export function projectYearBadge(yr, isOpen, openWord, pendingWord, scenario, derived = false, proj = null) {
  if (!Number.isFinite(yr)) {
    if (proj && scenario !== 'official' && Number.isFinite(proj.officialYear))
      return `${NO_ESTIMATE.toUpperCase()} (${SCENARIO_SHORT.official.toUpperCase()} ${fmtOfficial(proj).toUpperCase()})`;
    if (proj && officialConflictText(proj)) return `OPENING DATE: ${officialConflictText(proj).toUpperCase()}`;
    return OPENING_DATE_UNKNOWN.toUpperCase();
  }
  const mark = derived ? `, ${DERIVED.toUpperCase()}` : '';
  const fc = forecastOnlyYear(proj, scenario, yr) ? `, ${BADGE_SCENARIO[scenario] || String(scenario).toUpperCase()}` : '';
  if (isOpen) return `${openWord} (${fmtYear(yr)}${mark}${fc})`;
  return `${pendingWord ? pendingWord + ' ' : ''}${fmtYear(yr)} (${BADGE_SCENARIO[scenario] || String(scenario).toUpperCase()}${mark})`;
}

// The project timeline bar (official, likely and cautious dots). Its titles name each year: the official target, or
// our estimate (likely / cautious) for a forecast year, so an undated project's year never reads as an opening date.
export function timelineBarHtml(p, year) {
  const minY = 2026, maxY = 2052;
  const pct = y => Math.max(2, Math.min(98, ((Math.min(y, maxY) - minY) / (maxY - minY)) * 100));
  const hasOff = Number.isFinite(p.officialYear);
  const has50 = Number.isFinite(p.p50Year), has80 = Number.isFinite(p.p80Year);
  const pOff = hasOff ? pct(p.officialYear) : null, p50 = has50 ? pct(p.p50Year) : null, p80 = has80 ? pct(p.p80Year) : null;
  const pNow = pct(year >= 2051 ? 2051 : year);
  const dots = [pOff, p50, p80].filter(x => x !== null);
  if (!dots.length) return '';
  const left = Math.min(...dots), right = Math.max(...dots);
  return `
    <div class="tl-track" title="Timeline (2026–2050+): ${SCENARIO_SHORT.official} ${fmtOfficial(p)}, our estimate likely ${fmtEstimate(p, 'p50')}, cautious ${fmtEstimate(p, 'p80')}">
      <div class="tl-now" style="left:${pNow.toFixed(1)}%"></div>
      <div class="tl-range" style="left:${left.toFixed(1)}%;width:${Math.max(2, right - left).toFixed(1)}%"></div>
      ${hasOff ? `<div class="tl-dot off" style="left:${pOff.toFixed(1)}%" title="${SCENARIO_SHORT.official}: ${fmtOfficial(p)}"></div>` : ''}
      ${has50 ? `<div class="tl-dot p50" style="left:${p50.toFixed(1)}%" title="${SCENARIO_LABELS.p50}: ${fmtForecast(p.p50Year)}"></div>` : ''}
      ${has80 ? `<div class="tl-dot p80" style="left:${p80.toFixed(1)}%" title="${SCENARIO_LABELS.p80}: ${fmtForecast(p.p80Year)}"></div>` : ''}
    </div>
  `;
}

// ---- The served week (batch C2, planning 9 Dec 2026) ----
// Corridor times, distances and trains a day come from the served week's hubs-speed.json at run time; CORRIDORS
// carries none. Until the packet is set, no corridor has a time (the page shows "Loading train times…" and computes
// no route, ripple or ranking). Only a corridor with a measured direction gets a time; every other status keeps its
// own wording. Never a fallback to the old curated values.
let servedWeek = null; // { doc, byId: { [corridorId]: corridorWeek }, week, counts, linesText }
let servedWeekFailed = false;
export const LOADING_TIMES_TEXT = 'Loading train times…';
export const TIMES_FAILED_TEXT = 'Train times could not be loaded.';
export function setServedWeekFailed(v) { servedWeekFailed = !!v; }
// What a line or city with no time says while the week is not set: loading, or the plain failure.
export function timesPendingText() { return servedWeekFailed ? TIMES_FAILED_TEXT : LOADING_TIMES_TEXT; }
export function setServedWeek(doc) {
  if (!doc) { servedWeek = null; return null; }
  servedWeekFailed = false;
  const byId = {};
  for (const c of CORRIDORS) byId[c.id] = corridorWeek(doc, c.id);
  servedWeek = { doc, byId, week: weekLabel(doc.dates), counts: measuredLineCounts(doc), linesText: measuredLinesText(doc) };
  return servedWeek;
}
export function getServedWeek() { return servedWeek; }
// The measured-lines note (hubs-speed.js measuredLinesText): the one line every network-wide output carries.
export function networkTimesNote() { return servedWeek ? servedWeek.linesText : ''; }

export function evaluateNetwork(year, scenario) {
  const effYear = year >= 2051 ? 2065 : year;
  const activeProjects = PROJECTS.filter(p => isOpenBy(scenarioYear(p, scenario), effYear));
  const activeIds = new Set(activeProjects.map(p => p.id));

  const edges = {};
  for (const c of CORRIDORS) {
    const wk = servedWeek ? servedWeek.byId[c.id] : null;
    const timeMin = wk ? wk.timeMin : null;
    const distKm = wk ? wk.distKm : null;
    edges[c.id] = {
      ...c,
      // Per-week values from the served week only (null: no measured train, or the packet not loaded yet).
      timeMin,
      distKm,
      freqDay: wk ? wk.freqDay : null,
      countWithheld: !!(wk && wk.countWithheld), // a direction's count may list trains twice: no figure shown
      weekStatus: wk ? wk.status : null,
      weekText: wk ? wk.text : null,      // the status wording, or "one direction measured" beside a time
      oneDirection: !!(wk && wk.oneDirection),
      timeSource: timeMin != null ? 'week' : null,
      curDistKm: distKm,
      curTime: timeMin,
      curMaxSpeed: c.maxSpeed,
      curTier: c.tier,
      curBroken: c.broken,
      upgraded: false,
      healed: false,
      // An open project whose effect says the line changes (a non-broken tier) but gives no sourced broken: false:
      // the line is no longer drawn as the 2026 gap, and it is not counted as healed (the gap's fate is not known).
      gapUnknown: false,
      // An open project gave this line no sourced time (its status text stands in for a time).
      projectNoTime: false,
      activeProjects: [],
      latestOpenYear: 0,
      allProjects: [],
      statusNote: null,
      curWaypoints: c.waypoints
    };
  }

  // Track all projects touching each edge (for inspection even before opening)
  for (const p of PROJECTS) {
    for (const ef of p.effects) {
      if (edges[ef.edgeId]) {
        edges[ef.edgeId].allProjects.push({ project: p, effect: ef, openYear: scenarioYear(p, scenario) });
      }
    }
  }

  // Apply active projects in chronological order
  const orderedActive = [...activeProjects].sort((a, b) => scenarioYear(a, scenario) - scenarioYear(b, scenario));
  for (const p of orderedActive) {
    p.effects.forEach((ef, ei) => {
      const e = edges[ef.edgeId];
      if (!e) return;
      if (ef.distKm != null) e.curDistKm = e.curDistKm == null ? ef.distKm : Math.min(e.curDistKm, ef.distKm);
      // A project's sourced time applies on its own (a line with no measured time takes it); a time cut needs a base,
      // so on a line with no time it gives none (never a guessed time).
      if (ef.timeMin == null && !(ef.deltaMin != null && e.curTime != null)) e.projectNoTime = true;
      if (ef.timeMin != null && (e.curTime == null || ef.timeMin < e.curTime)) { e.curTime = ef.timeMin; e.timeSource = 'project'; e.timeDerived = factIsDerived(p, `effects.${ei}.timeMin`); }
      if (ef.deltaMin != null && e.curTime != null) {
        e.curTime = Math.max(25, e.curTime + ef.deltaMin);
        e.timeSource = 'project';
        if (factIsDerived(p, `effects.${ei}.deltaMin`)) e.timeDerived = true;
      }
      if (ef.maxSpeed != null) e.curMaxSpeed = Math.max(e.curMaxSpeed, ef.maxSpeed);
      if (ef.tier != null) e.curTier = ef.tier;
      if (ef.broken === false && e.broken) {
        e.curBroken = false;
        e.healed = true;
        e.gapUnknown = false;
      } else if (e.curBroken && ef.broken == null && ef.tier != null && ef.tier !== 'broken') {
        e.gapUnknown = true;
      }
      if (ef.statusText) e.statusNote = ef.statusText;
      e.upgraded = true;
      e.activeProjects.push(p);
      e.latestOpenYear = Math.max(e.latestOpenYear, scenarioYear(p, scenario));
      if (e.newWaypoints) e.curWaypoints = e.newWaypoints;
    });
  }

  const kmh = (km, min) => (Number.isFinite(km) && Number.isFinite(min) && min > 0 ? Math.round(km / (min / 60)) : null);
  for (const e of Object.values(edges)) {
    e.hasTime = Number.isFinite(e.curTime);
    if (!e.hasTime) e.curTime = null;
    // A saving needs both times; a line that only gains a project's time has no "vs 2026".
    e.savedMin = e.hasTime && Number.isFinite(e.timeMin) ? Math.max(0, e.timeMin - e.curTime) : 0;
    e.avgSpeed = kmh(e.curDistKm, e.curTime);
    e.baseAvgSpeed = kmh(e.distKm, e.timeMin);
    const straightKm = haversineKm(CITY_BY_ID[e.from], CITY_BY_ID[e.to]);
    e.straightKm = Math.round(straightKm);
    e.straightSpeed = kmh(straightKm, e.curTime);
  }

  return { edges, activeProjects, activeIds };
}

// Dijkstra multi-hop shortest path across the hub graph. Only lines with a time are used (never a guessed time). A
// city whose own direct line from the origin has no time is not reached at all: it shows that line's status
// (`blockedBy`), never a detour time routed around it.
export function computeShortestPaths(originId, edges) {
  const adj = {};
  const blockedBy = {};
  for (const c of CITIES) adj[c.id] = [];
  for (const e of Object.values(edges)) {
    if (!Number.isFinite(e.curTime)) {
      if (e.from === originId) blockedBy[e.to] = e;
      else if (e.to === originId) blockedBy[e.from] = e;
      continue;
    }
    adj[e.from].push({ to: e.to, edge: e });
    adj[e.to].push({ to: e.from, edge: e });
  }

  const dist = {};
  const prev = {};
  const visited = new Set();
  for (const c of CITIES) dist[c.id] = Infinity;
  dist[originId] = 0;

  while (true) {
    let u = null, best = Infinity;
    for (const c of CITIES) {
      if (!visited.has(c.id) && dist[c.id] < best) {
        best = dist[c.id];
        u = c.id;
      }
    }
    if (!u) break;
    visited.add(u);

    for (const { to, edge } of adj[u]) {
      // Add 15-min realistic interchange transfer when chaining legs (0 for first hop)
      const transferPenalty = u === originId ? 0 : 15;
      const alt = dist[u] + edge.curTime + transferPenalty;
      if (alt < dist[to]) {
        dist[to] = alt;
        prev[to] = { from: u, edge };
      }
    }
  }

  // Routing may pass through a blocked city to reach others; only the blocked pair itself gets no time.
  for (const id of Object.keys(blockedBy)) if (id !== originId) dist[id] = Infinity;

  function getPath(targetId) {
    if (!Number.isFinite(dist[targetId])) return null;
    const hops = [];
    let cur = targetId;
    while (cur && cur !== originId && prev[cur]) {
      hops.unshift({ from: prev[cur].from, to: cur, edge: prev[cur].edge });
      cur = prev[cur].from;
    }
    return { totalMin: dist[targetId], hops };
  }

  return { dist, getPath, blockedBy };
}

// Davis equation physics helper (from NOTES.md empirical 8-car electric train)
export function davisTelemetry(speedKmh, gradePct) {
  const v = speedKmh / 3.6; // m/s
  const massKg = 420000;
  const g = 9.81;
  const fRoll = 4200 + 48 * v;          // N
  const fAero = 4.65 * v * v;           // N (calibrated to ~14.1 kWh/km aero at 300 km/h)
  const fGrade = massKg * g * (gradePct / 100); // N
  const fTotal = Math.max(0, fRoll + fAero + fGrade);
  const mechKW = (fTotal * v) / 1000;
  const auxKW = 300;
  const elecMW = (mechKW / 0.87 + auxKW) / 1000;
  const kwhPerKm = (elecMW * 1000) / Math.max(speedKmh, 1);
  const whPerSeatKm = (kwhPerKm * 1000) / 440; // ~440 seats 8-car train
  return {
    elecMW: elecMW.toFixed(2),
    kwhPerKm: kwhPerKm.toFixed(1),
    whPerSeatKm: Math.round(whPerSeatKm)
  };
}

// Paint rules shared by the map and the tests: a line is drawn as a gap (red dashes, GAP pill, break markers, red
// train dots, red glow) only while it is broken and no open project has changed it; it carries the upgrade mark
// (halo) when an open project cut its time by 10+ minutes, healed it, changed its gap, or gave it no sourced time.
export function edgeDrawnBroken(e) { return !!(e.curBroken && !e.gapUnknown); }
export function edgeUpgradeMarked(e) { return !!(e.upgraded && (e.savedMin >= 10 || e.healed || e.gapUnknown || e.projectNoTime)); }
export const OPENED_LABEL = 'Project open; effect on the gap unconfirmed';
// Honest Effective-Speed Classification (NEVER hidden by "upgraded" flag!)
export function speedBand(e) {
  if (edgeDrawnBroken(e)) return { code: 'broken', color: 'var(--c-broken)', width: 2.1, dash: '2.5 5.5', label: 'Broken / Gap' };
  // An open project changes a 2026 gap but its effect on through trains is not sourced: the project colour, dashed,
  // never a speed colour without a time and never "healed".
  if (e.gapUnknown && !Number.isFinite(e.avgSpeed)) return { code: 'opened', color: 'var(--c-upgraded)', width: 2.3, dash: '5 4', label: OPENED_LABEL };
  // No time (no measured train this week, or the packet not loaded): a neutral line, never a speed colour.
  if (!Number.isFinite(e.avgSpeed)) return { code: 'notime', color: 'var(--c-notime)', width: 1.6, dash: '1.5 4', label: e.hasTime ? 'average speed not known' : hasText(e.weekText) ? e.weekText : timesPendingText() };
  if (e.avgSpeed >= 175) return { code: 'hsr', color: 'var(--c-spd-1)', width: 3.6, dash: '', label: 'True HSR (175+ km/h)' };
  if (e.avgSpeed >= 135) return { code: 'fast', color: 'var(--c-spd-2)', width: 2.9, dash: '', label: 'Fast HSR / Mixed (135–174)' };
  if (e.avgSpeed >= 100) return { code: 'ic', color: 'var(--c-spd-3)', width: 2.25, dash: '', label: 'Intercity (100–134)' };
  return { code: 'slow', color: 'var(--c-spd-4)', width: 1.9, dash: '6 4', label: 'Slow / Mountain (<100)' };
}

// Hover/tap tooltips are built from the network of the year on screen. A tooltip stays open across a re-render
// (a tap on a phone, or a year change while hovering), so it is rebuilt from its subject, never kept as text.
// The time line of a corridor: its time (marked as the served week's, or a project's), or its status wording and no
// time. "one direction measured" sits beside every time built on a single measured direction.
export function edgeTimeLabel(e) {
  if (!e.hasTime) return hasText(e.weekText) ? e.weekText : timesPendingText();
  const parts = [fmtTime(e.curTime) + (e.timeDerived ? ` (${DERIVED})` : '')];
  if (e.oneDirection && e.timeSource === 'week') parts.push(ONE_DIRECTION_LABEL);
  return parts.join(' · ');
}
export function edgeTimeSourceText(e) {
  if (!e.hasTime) return '';
  if (e.timeSource === 'week') return servedWeek && servedWeek.week ? `${servedWeek.week} timetable` : 'served week timetable';
  return 'project time';
}
// An open project that gave this line no sourced time: its status text (or, with none, that it is open and its new
// time is not known) is shown in place of a time, never a guessed time.
export function projectNoTimeNote(e) {
  if (!e.projectNoTime || !e.upgraded || e.hasTime) return '';
  return hasText(e.statusNote) ? e.statusNote : PROJECT_OPEN_NO_TIME;
}
export const PROJECT_OPEN_NO_TIME = 'Project open; no published new time yet';
export function corridorTooltipHtml(e, extraHtml = '') {
  const a = CITY_BY_ID[e.from].name;
  const b = CITY_BY_ID[e.to].name;
  const delta = e.savedMin > 0 ? ` <span style="color:var(--c-upgraded);font-weight:800">(−${fmtTime(e.savedMin)} vs ${servedWeek && servedWeek.week ? servedWeek.week : 'this week'})</span>` : '';
  const band = speedBand(e);
  const maxShort = fmtEdgeMaxShort(e);
  const status = e.gapUnknown
    ? `<span style="color:var(--c-upgraded);font-weight:800">${escHtml(OPENED_LABEL)}</span>`
    : e.curBroken
    ? `<span style="color:var(--c-broken);font-weight:800">BROKEN / TRANSFER GAP</span>`
    : e.hasTime && Number.isFinite(e.avgSpeed)
      ? `<span style="color:${band.color};font-weight:800">${e.avgSpeed} km/h avg</span> ${maxShort ? ` · ${maxShort}` : ''} (${band.label})`
      : (maxShort ? maxShort : '');
  const src = edgeTimeSourceText(e);
  const projNote = projectNoTimeNote(e);
  return `
      <div style="font-weight:800;font-size:12px;margin-bottom:2px">${a} ↔ ${b}</div>
      <div class="${e.hasTime ? 'mono ' : ''}tt-time" style="font-size:11.5px;font-weight:700">${escHtml(edgeTimeLabel(e))}${delta}</div>
      ${src ? `<div class="tt-week" style="color:var(--text-3);font-size:10px">${escHtml(src)}</div>` : ''}
      ${status ? `<div style="color:var(--text-2);margin-top:2px">${status}</div>` : ''}
      ${projNote ? `<div class="tt-project" style="color:var(--c-upgraded);margin-top:2px;font-size:10.5px">${escHtml(projNote)}</div>` : ''}
      ${extraHtml}
      ${hasText(e.brands) ? `<div style="color:var(--text-3);margin-top:3px;font-size:10px">${e.brands}</div>` : ''}
    `;
}

// One row of a project's "Corridors Upgraded" card: the line, its status text, and the time cell (C2: the base is the
// served week's measured time, struck through; a sourced new time, a sourced cut on that base, or both sides of a
// source conflict; a cut on a line with no measured time shows the line's status and no time).
export function projectEffectRowHtml(p, ef, ei, e) {
  if (!e) return '';
  const a = CITY_BY_ID[e.from].short || CITY_BY_ID[e.from].name;
  const b = CITY_BY_ID[e.to].short || CITY_BY_ID[e.to].name;
  // A sourced time (or time cut) only; with neither, the new time is not known (never the old time again).
  // C2: e.timeMin is the served week's time (null without a measured train); a time cut needs it.
  const hasBase = Number.isFinite(e.timeMin);
  const targetT = ef.timeMin != null ? ef.timeMin : (ef.deltaMin != null && hasBase ? Math.max(25, e.timeMin + ef.deltaMin) : null);
  const cfTime = targetT === null ? projectConflict(p, `effects.${ei}.timeMin`) : [];
  const cfDelta = targetT === null && !cfTime.length ? projectConflict(p, `effects.${ei}.deltaMin`) : [];
  const cfSpeed = ef.maxSpeed == null ? projectConflict(p, `effects.${ei}.maxSpeed`) : [];
  const cfTimeText = cfTime.length ? fmtConflict(cfTime.map(r => fmtShortTime(r.value)))
    : cfDelta.length && hasBase ? fmtConflict(cfDelta.map(r => fmtShortTime(Math.max(25, e.timeMin + r.value)))) : '';
  const baseLine = hasBase ? `<div class="base-struck" style="font-size:10px;color:var(--text-3);text-decoration:line-through">${fmtShortTime(e.timeMin)}</div>` : '';
  // A time cut on a line with no measured time this week: the line's status, never a guessed time.
  const noBase = !hasBase && targetT === null && (ef.deltaMin != null || projectConflict(p, `effects.${ei}.deltaMin`).length)
    ? `<div class="row-status" style="text-align:right;flex-shrink:1;font-size:9.5px;color:var(--text-3)">${escHtml(edgeTimeLabel(e))}</div>` : '';
  return `
    <div class="dest-row" data-edge="${e.id}">
      <div>
        <div style="font-weight:700">${a} ↔ ${b}</div>
        ${hasText(ef.statusText) ? `<div style="font-size:9.5px;color:var(--text-3)">${ef.statusText}</div>` : ''}
        ${cfSpeed.length ? `<div class="cf-line" data-conflict="effects.${ei}.maxSpeed" style="font-size:9.5px;color:var(--text-2)">Top speed ${fmtConflict(cfSpeed.map(r => r.value), 'km/h')}</div>` : ''}
      </div>
      ${targetT === null ? (cfTimeText ? `<div class="mono cf-line" data-conflict="effects.${ei}.${cfTime.length ? 'timeMin' : 'deltaMin'}" style="text-align:right;flex-shrink:1;font-size:10px">
        ${baseLine}
        <div style="font-weight:800;color:var(--c-upgraded)">${cfTimeText}</div>
      </div>` : noBase) : `<div class="mono" style="text-align:right;flex-shrink:0">
        ${baseLine}
        <div style="font-weight:800;color:var(--c-upgraded)">${fmtShortTime(targetT)}${factIsDerived(p, `effects.${ei}.timeMin`) || (ef.timeMin == null && factIsDerived(p, `effects.${ei}.deltaMin`)) ? ` (${DERIVED})` : ''}</div>
      </div>`}
    </div>
  `;
}

// Owner, 23 Dec 2026: a line's panel says why it is slow and, in a separate section, the projects to make it faster,
// each about a paragraph with numbered references. FC5 writes the sourced text in hubs-writeups.js (WRITEUPS[corridorId]
// = { slowWhy, fasterWhy: { text, refs: [source ids] } }; "[n]" in the text cites refs[n-1]); with none, the panel says
// it is still being researched and never fills the gap with other wording. The write-ups load only when a line panel
// first opens (HUB18, 24 Dec: ~38 KB gzip kept off page load); until then the panel says so, never "researching".
// The line panel's figure boxes: only those with a value (no "—" placeholders); none at all when empty.
export function kpiGridHtml(boxes) {
  const shown = (boxes || []).filter(Boolean);
  return shown.length ? `<div class="kpi-grid">${shown.join('')}</div>` : '';
}
export const LINE_SLOW_TITLE = 'Why it’s slow';
export const LINE_FASTER_TITLE = 'Projects to make it faster';
export const EXPLAIN_RESEARCHING = 'The explanation for this line is still being researched.';
export const EXPLAIN_LOADING = 'Loading the explanation for this line…';
export const EXPLAIN_FAILED = 'The explanation for this line could not be loaded. Open the line again to retry.';
let lineWriteups = null; // { WRITEUPS, WRITEUP_SOURCES } once hubs-writeups.js is loaded
let lineWriteupsLoading = null;
export function setLineWriteups(mod) {
  lineWriteups = mod ? { WRITEUPS: mod.WRITEUPS || {}, WRITEUP_SOURCES: mod.WRITEUP_SOURCES || {} } : null;
}
export function lineWriteupsLoaded() { return !!lineWriteups; }
// The corridor's write-up entry ({ slowWhy?, fasterWhy? }), or null (none, or not loaded yet).
export function lineWriteup(c) { return (lineWriteups && c && lineWriteups.WRITEUPS[c.id]) || null; }
// The literal specifier lets the UI build stamp ?v= on it (ui_assets MODULE_REFERENCE). A failed load is retried on
// the next call.
export function loadLineWriteups() {
  if (lineWriteups) return Promise.resolve(lineWriteups);
  if (!lineWriteupsLoading) {
    lineWriteupsLoading = import('./hubs-writeups.js?v=c6b177b9f4b6f0f7').then(mod => { setLineWriteups(mod); return lineWriteups; })
      .finally(() => { lineWriteupsLoading = null; });
  }
  return lineWriteupsLoading;
}
// Source ids resolve in project, then corridor, then write-up-only sources (ids are unique across the three).
export function lineRefSource(id) {
  return (PROJECT_FACT_SOURCES && PROJECT_FACT_SOURCES[id]) || (CORRIDOR_FACT_SOURCES && CORRIDOR_FACT_SOURCES[id])
    || (lineWriteups && lineWriteups.WRITEUP_SOURCES[id]) || null;
}
// The explanation as shown, from a write-up entry ({ slowWhy?, fasterWhy? }): null when it has none (or empty text).
export function lineExplain(w, field) {
  const x = w && w[field];
  if (!x || !hasText(x.text)) return null;
  const refs = (Array.isArray(x.refs) ? x.refs : []).map(id => ({ id, src: lineRefSource(id) }));
  return { text: x.text, refs };
}
export function lineExplainHtml(w, field) {
  const x = lineExplain(w, field);
  if (!x) return `<p class="line-explain-none" data-explain="${field}">${EXPLAIN_RESEARCHING}</p>`;
  const body = escHtml(x.text).replace(/\[(\d+)\]/g, (m, n) => {
    const r = x.refs[Number(n) - 1];
    return r && r.src ? `<sup class="ref-cite"><a href="${escHtml(r.src.url)}" target="_blank" rel="noopener">[${n}]</a></sup>` : m;
  });
  const list = x.refs.filter(r => r.src).map(r => `<li><a href="${escHtml(r.src.url)}" target="_blank" rel="noopener">${escHtml(r.src.title || r.src.url)}</a>${r.src.publisher ? ` <span class="ref-pub">${escHtml(r.src.publisher)}</span>` : ''}</li>`).join('');
  return `<p class="line-explain" data-explain="${field}">${body}</p>${list ? `<ol class="line-refs">${list}</ol>` : ''}`;
}

// A line card's explanation body. Until hubs-writeups.js is in, a loading (or failed) line only: neither the paragraph
// nor "still being researched" nor the short note, so a sourced line never flashes the researching text. Then the
// paragraph; on the slow card, the corridor's short sourced note (PR1) shows only while it has no paragraph.
export function lineExplainSlotHtml(edge, field, status = lineWriteups ? 'ready' : 'loading') {
  if (status !== 'ready') {
    return `<p class="line-explain-${status === 'failed' ? 'failed' : 'loading'}" data-explain-pending="${field}">${status === 'failed' ? EXPLAIN_FAILED : EXPLAIN_LOADING}</p>`;
  }
  const w = lineWriteup(edge);
  const hasSlow = !!lineExplain(w, 'slowWhy');
  return lineExplainHtml(w, field) + (field === 'slowWhy' && !hasSlow && hasText(edge.why) ? '<p class="line-explain-note">' + edge.why + '</p>' : '');
}

// The cue on a tapped (pinned) corridor time card: the whole card opens the Hubs panel on that corridor.
export const TIME_CARD_CUE_HTML = '<span class="tc-details" aria-hidden="true">Details <span class="tc-chev">›</span></span>';

export function cityTooltipHtml(city, originId, reachMin, baseMin, blockedEdge = null) {
  let reachHtml = `<div style="color:var(--text-2)">Click to see fastest reach across Europe</div>`;
  if (originId && originId !== city.id && !Number.isFinite(reachMin)) {
    // No time: the pair's own line status (never a detour), or loading / failed while the week is not set.
    const why = !servedWeek ? timesPendingText() : blockedEdge ? edgeTimeLabel(blockedEdge) : 'No time from the measured lines';
    reachHtml = `<div class="tt-time" style="font-weight:700;margin-top:2px">From ${CITY_BY_ID[originId].name}: ${escHtml(why)}</div>`;
  } else if (originId && originId !== city.id && Number.isFinite(reachMin)) {
    const origName = CITY_BY_ID[originId].name;
    const saved = Number.isFinite(baseMin) ? Math.max(0, baseMin - reachMin) : 0;
    reachHtml = `
        <div class="mono" style="font-weight:700;margin-top:2px">From ${origName}: ${fmtTime(reachMin)} ${saved >= 10 ? `<span style="color:var(--c-upgraded)">(−${fmtTime(saved)})</span>` : ''}</div>
        <div style="color:var(--text-3);font-size:10px;margin-top:2px">Click to compare full route & upgrades</div>
      `;
  }
  return `<div style="font-weight:800;font-size:12px">${city.name} <span style="color:var(--text-3)">(${city.country})</span></div>${reachHtml}`;
}

// The tooltip for a subject ({ kind: 'corridor' | 'city', id }) in a given network: what renderMap shows again
// after every year, scenario or selection change. Null when the subject is not in the network.
export function tooltipHtmlFor(subject, net, { originId = null, reachData = null, baseReachData = null } = {}) {
  if (!subject || !net) return null;
  if (subject.kind === 'corridor') {
    const e = net.edges[subject.id];
    return e ? corridorTooltipHtml(e) : null;
  }
  if (subject.kind === 'city') {
    const city = CITY_BY_ID[subject.id];
    if (!city) return null;
    const reachMin = reachData ? reachData.dist[city.id] : undefined;
    const baseMin = baseReachData ? baseReachData.dist[city.id] : null;
    const blocked = reachData && reachData.blockedBy ? reachData.blockedBy[city.id] || null : null;
    return cityTooltipHtml(city, originId, reachMin, baseMin, blocked);
  }
  return null;
}

// Timeline milestones: tappable year chips under the slider (2051 is shown as 2050+).
export const YEAR_MIN = 2026;
export const YEAR_MAX = 2051;
export const YEAR_MILESTONES = [2026, 2030, 2035, 2040, 2045, 2051];
// The map shows the present and the future (owner, 9 Dec 2026: "map should just show present and future"). The
// "Explore past projects" button enters past mode: only then does the slider reach back before 2026, to the earliest
// opening in the completed-project history (hubs-history.js) floored to five years. Without the data, or outside
// past mode, the slider starts at 2026.
let yearFloor = YEAR_MIN;
export function setYearFloor(y) { yearFloor = Number.isFinite(y) && y < YEAR_MIN ? Math.round(y) : YEAR_MIN; return yearFloor; }
export function getYearFloor() { return yearFloor; }
export function clampYear(yr) {
  const n = Math.round(Number(yr));
  return Number.isFinite(n) ? Math.max(yearFloor, Math.min(YEAR_MAX, n)) : YEAR_MIN;
}
// Slider position (0..1) of a year on the current range.
export function yearAt(y, floor = yearFloor) { return (Math.min(YEAR_MAX, Math.max(floor, y)) - floor) / (YEAR_MAX - floor); }

// The core of the hub network: tier-1 hubs inside the 10th–90th percentile of their projected x and y, so the
// outliers (Lisbon, Dublin, Athens, Istanbul, Helsinki, Kyiv...) do not set the zoom. Derived from the data.
export function coreHubBounds(cities = CITIES, trim = 0.1) {
  const pts = cities.filter(c => c.tier === 1).map(c => project(c.lon, c.lat));
  const q = (vals, f) => { const s = [...vals].sort((a, b) => a - b); return s[Math.floor(f * (s.length - 1))]; };
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  return { minX: q(xs, trim), maxX: q(xs, 1 - trim), minY: q(ys, trim), maxY: q(ys, 1 - trim) };
}

// The view (viewBox) that fits box (map units) inside the free screen area avail ({ left, top, right, bottom } px)
// of an svg drawn at rect ({ left, top, width, height } px) with preserveAspectRatio meet and the PROJ aspect.
// The zoom never goes further out than maxW (map units wide) nor further in than minW.
export function fitViewToArea(box, rect, avail, { padPx = 18, minW = 190, maxW = 1320 } = {}) {
  const availW = Math.max(40, avail.right - avail.left - padPx * 2);
  const availH = Math.max(40, avail.bottom - avail.top - padPx * 2);
  const bw = Math.max(1, box.maxX - box.minX), bh = Math.max(1, box.maxY - box.minY);
  // meet: scale = min(rect.width / w, rect.height / h) with h = w * PROJ.H / PROJ.W
  const fit = Math.min(rect.width, rect.height * PROJ.W / PROJ.H);
  let s = Math.min(availW / bw, availH / bh);
  let w = Math.max(minW, Math.min(maxW, fit / s));
  s = fit / w;
  const h = w * PROJ.H / PROJ.W;
  const offX = rect.left + (rect.width - w * s) / 2;
  const offY = rect.top + (rect.height - h * s) / 2;
  const acx = (avail.left + avail.right) / 2, acy = (avail.top + avail.bottom) / 2;
  const bcx = (box.minX + box.maxX) / 2, bcy = (box.minY + box.maxY) / 2;
  return { x: bcx - (acx - offX) / s, y: bcy - (acy - offY) / s, w, h };
}

export function buildShareParams(state, { embed = false } = {}) {
  const p = new URLSearchParams();
  if (state.year !== 2026) p.set('year', String(state.year));
  if (state.scenario !== 'p50') p.set('scenario', state.scenario);
  if (state.theme !== 'dark') p.set('theme', state.theme);
  if (state.pillMode !== 'time') p.set('pill', state.pillMode);
  if (state.evolutionFocus) p.set('evo', '1');
  if (state.pastMode && state.year >= YEAR_MIN && !state.selectedHistoryId) p.set('past', '1');
  if (state.selectedProjectId) p.set('project', state.selectedProjectId);
  else if (state.selectedHistoryId) p.set('hproject', state.selectedHistoryId);
  else if (state.projectsSpotlight) p.set('projects', '1');
  else if (state.originId && state.destId) p.set('pair', `${state.originId},${state.destId}`);
  else if (state.originId) p.set('origin', state.originId);
  if (embed) p.set('embed', '1');
  return p;
}

function bootHubsApp() {
  let renderProjectsDialog = () => {};

  // Application State
  const state = {
    year: 2026,
    scenario: 'p50',       // 'official' | 'p50' | 'p80'
    theme: 'dark',         // 'dark' | 'light' | 'blueprint'
    pillMode: 'time',      // 'time' | 'speed' | 'off' (Zero-overlap collision-aware!)
    animateTrains: true,
    showUpgradeHalos: true,
    showTerrain: true,
    originId: null,        // selected city
    destId: null,          // second city for route comparison
    selectedCorridorId: null,
    selectedProjectId: null,
    selectedHistoryId: null, // a completed project from the history data (hubs-history.js)
    pastMode: false,         // "Explore past projects": the slider reaches back before 2026 (needs the history data)
    routePastKey: null,      // 'origin|dest' of the route whose "Show past projects" list is open
    projectsSpotlight: false,
    evolutionFocus: false,
    playing: false,
    playTimer: null,
    view: { x: -210, y: 92, w: 1320, h: 845 }, // Conformal Europe LCC framing Lisbon..Kyiv & Helsinki..Athens
    dragging: false,
    dragStart: null
  };

  function reachColor(mins) {
    if (mins <= 120) return 'var(--reach-1)';
    if (mins <= 240) return 'var(--reach-2)';
    if (mins <= 360) return 'var(--reach-3)';
    if (mins <= 540) return 'var(--reach-4)';
    return 'var(--reach-5)';
  }


  function edgeStrokeColor(e) {
    return speedBand(e).color;
  }

  function edgeGlowColor(e) {
    if (e.upgraded && e.savedMin >= 10 && state.showUpgradeHalos) return 'var(--c-upgraded-glow)';
    if (edgeDrawnBroken(e)) return 'rgba(239, 68, 68, 0.22)';
    if (e.avgSpeed >= 175) return 'var(--c-hsr-glow)';
    return 'transparent';
  }

  
  // SVG element factory
  function el(tag, attrs = {}) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    return node;
  }

  function buildPathD(waypoints) {
    return waypoints.map(([lat, lon], idx) => {
      const [x, y] = project(lon, lat);
      return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
  }

  function polylinePoints(waypoints) {
    return waypoints.map(([lat, lon]) => project(lon, lat));
  }

  function pointAlongPolyline(pts, t) {
    if (pts.length < 2) return pts[0] || [0, 0];
    let total = 0;
    const segs = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
      segs.push(d);
      total += d;
    }
    let target = Math.max(0, Math.min(1, t)) * total;
    for (let i = 0; i < segs.length; i++) {
      if (target <= segs[i] || i === segs.length - 1) {
        const f = segs[i] ? target / segs[i] : 0;
        return [
          pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f,
          pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f
        ];
      }
      target -= segs[i];
    }
    return pts[pts.length - 1];
  }

  // DOM References
  const svg = document.getElementById('vector-map');
  const layerLand = document.getElementById('layer-land');
  const layerTerrain = document.getElementById('layer-terrain');
  const layerGrid = document.getElementById('layer-grid');
  const layerRails = document.getElementById('layer-rails');
  const layerHighlight = document.getElementById('layer-highlight');
  const layerTrains = document.getElementById('layer-trains');
  const layerPills = document.getElementById('layer-pills');
  const layerCities = document.getElementById('layer-cities');
  const layerProjects = document.getElementById('layer-projects');
  // City names painted above the completed-project dots (past mode only; see renderMap).
  const layerCityNames = document.getElementById('layer-city-names');
  const tooltip = document.getElementById('map-tooltip');
  const toastEl = document.getElementById('toast');
  const toastTxt = document.getElementById('toast-txt');
  const sbBody = document.getElementById('sb-body');
  const selOrigin = document.getElementById('sel-origin');
  const selDest = document.getElementById('sel-dest');
  const yearSlider = document.getElementById('year-slider');
  const yearNum = document.getElementById('year-num');
  const yearTag = document.getElementById('year-tag');
  const playBtn = document.getElementById('play-btn');
  const yearPrev = document.getElementById('year-prev');
  const yearNext = document.getElementById('year-next');
  const yearTicks = [...document.querySelectorAll('.year-tick[data-year]')];

  // Render static geographically accurate European basemap (Natural Earth 50m + Conformal LCC)
  function renderBasemap() {
    // True curved conic Lat/Lon Graticule
    for (let lon = -10; lon <= 40; lon += 5) {
      let d = '';
      for (let lat = 32; lat <= 68; lat += 2) {
        const [x, y] = project(lon, lat);
        d += `${lat === 32 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)} `;
      }
      layerGrid.appendChild(el('path', { d, class: 'graticule-line' }));
    }
    for (let lat = 36; lat <= 64; lat += 4) {
      let d = '';
      for (let lon = -14; lon <= 42; lon += 2) {
        const [x, y] = project(lon, lat);
        d += `${lon === -14 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)} `;
      }
      layerGrid.appendChild(el('path', { d, class: 'graticule-line' }));
    }

    // High-resolution country polygons from Natural Earth 50m
    for (const country of EUROPE_GEO) {
      let d = '';
      for (const ring of country.p) {
        d += ring.map(([lon, lat], i) => {
          const [x, y] = project(lon, lat);
          return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
        }).join('') + 'Z ';
      }
      layerLand.appendChild(el('path', {
        d,
        class: country.f ? 'land-frame' : 'land-main',
        'data-country': country.n
      }));
    }

    // Clean, clearly labeled mountain barrier callouts (subtle typography — no confusing grey dashed worms!)
    const mountainLabels = [
      { label: '▲ ALPS', lat: 46.55, lon: 10.1, rot: -10 },
      { label: '▲ PYRENEES', lat: 42.68, lon: 0.45, rot: 14 },
      { label: '▲ APENNINES', lat: 43.05, lon: 12.95, rot: 46 },
      { label: '▲ CARPATHIANS', lat: 46.5, lon: 25.3, rot: 42 },
      { label: '▲ DINARIC ALPS', lat: 43.7, lon: 17.6, rot: 36 }
    ];
    for (const m of mountainLabels) {
      const [x, y] = project(m.lon, m.lat);
      const t = el('text', {
        x: x.toFixed(1), y: y.toFixed(1),
        'text-anchor': 'middle',
        transform: `rotate(${m.rot} ${x.toFixed(1)} ${y.toFixed(1)})`,
        fill: 'var(--terrain-ridge)',
        'font-size': '7.5',
        'font-weight': '800',
        'letter-spacing': '0.16em',
        'pointer-events': 'none',
        opacity: '0.78'
      });
      t.textContent = m.label;
      layerTerrain.appendChild(t);
    }
  }

  // Track train animation objects
  let trainSprites = [];
  let lastNet = null;
  let baseNet2026 = null;
  let prevActiveProjectIds = new Set(['koralm']);
  let hasBooted = false;

  let layoutRaf = null;
  // While a finger or the mouse moves the map (drag or pinch), the labels and pills move with it as SVG and the
  // collision layout (DOM reads and writes for every label) waits for the gesture to end. Trains pause too.
  let mapGesture = false;
  let layoutPending = false;
  function setMapGesture(on) {
    if (mapGesture === on) return;
    mapGesture = on;
    svg.classList.toggle('in-gesture', on);
    if (!on) { updateViewBox(); if (layoutPending) { layoutPending = false; scheduleCollisionLayout(); } }
  }
  function scheduleCollisionLayout() {
    if (mapGesture) { layoutPending = true; return; }
    if (layoutRaf) return;
    layoutRaf = requestAnimationFrame(() => {
      layoutRaf = null;
      layoutLabelsAndPills();
    });
  }

  // The svg's box before any gesture transform (the svg fills the stage), for every screen <-> map conversion.
  function svgBox() { return (document.getElementById('map-stage') || svg).getBoundingClientRect(); }

  // During a gesture the drawn map is moved and scaled as one composited layer (a CSS transform from the view last
  // drawn to the view under the fingers), so no frame redraws the SVG; the viewBox is written once when it ends.
  let drawnView = null;
  function gestureTransform(from, to) {
    const rect = svgBox();
    const fit = Math.min(rect.width, rect.height * PROJ.W / PROJ.H);
    const s0 = fit / from.w, s1 = fit / to.w, k = s1 / s0;
    const off = (v, s) => [(rect.width - v.w * s) / 2, (rect.height - v.h * s) / 2];
    const [o0x, o0y] = off(from, s0), [o1x, o1y] = off(to, s1);
    // a map point u is at o0 + (u - from.x) * s0 before and at o1 + (u - to.x) * s1 after
    const tx = o1x + (from.x - to.x) * s1 - o0x * k;
    const ty = o1y + (from.y - to.y) * s1 - o0y * k;
    return { k, tx, ty };
  }
  function updateViewBox() {
    if (mapGesture && drawnView) {
      const { k, tx, ty } = gestureTransform(drawnView, state.view);
      svg.style.transform = `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${k.toFixed(5)})`;
      return;
    }
    const { x, y, w, h } = state.view;
    svg.setAttribute('viewBox', `${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
    svg.style.transform = '';
    drawnView = { x, y, w, h };
    scheduleCollisionLayout();
  }

  const DEFAULT_VIEW = { x: -210, y: 92, w: 1320, h: 845 };

  function zoomToCoords(latLonList, pad = 110, minSpanW = 300) {
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const [lat, lon] of latLonList) {
      const [x, y] = project(lon, lat);
      minX = Math.min(minX, x); maxX = Math.max(maxX, x);
      minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    }
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    const spanW = Math.max(minSpanW, (maxX - minX) + pad * 2.2);
    const spanH = Math.max(minSpanW * 0.73, (maxY - minY) + pad * 2.0);
    const ratio = PROJ.W / PROJ.H;
    let w = spanW, h = spanH;
    if (w / h > ratio) h = w / ratio; else w = h * ratio;
    w = Math.min(DEFAULT_VIEW.w, w);
    h = Math.min(DEFAULT_VIEW.h, h);
    // Account for left sidebar when open so zoomed route sits centered in the open map pane
    const sidebarShift = document.body.classList.contains('sidebar-closed') ? 0 : w * 0.14;
    state.view = {
      x: cx - w / 2 - sidebarShift,
      y: cy - h / 2 + h * 0.03,
      w, h
    };
    updateViewBox();
  }

  // Phones: portrait up to 720 px wide, or landscape up to 500 px tall (as hubs.css).
  const PHONE_QUERY = '(max-width: 720px), (max-height: 500px)';
  const isPhoneLayout = () => (window.matchMedia ? window.matchMedia(PHONE_QUERY).matches : window.innerWidth <= 720);

  // Phones frame the core hubs in the map area left free between the top strip and the timeline dock.
  function phoneHomeView() {
    const rect = svgBox();
    const bottomOf = id => { const n = document.getElementById(id); if (!n) return 0; const r = n.getBoundingClientRect(); return r.height ? r.bottom : 0; };
    const topOf = id => { const n = document.getElementById(id); if (!n) return rect.bottom; const r = n.getBoundingClientRect(); return r.height ? r.top : rect.bottom; };
    const top = Math.max(rect.top, bottomOf('top-bar'), bottomOf('sidebar-open-btn'));
    const bottom = Math.min(rect.bottom, topOf('timeline-dock'), topOf('map-key-btn'));
    const avail = { left: rect.left, right: rect.right - 52, top, bottom }; // the zoom buttons sit on the right edge
    return fitViewToArea(coreHubBounds(), rect, avail, { padPx: 36, maxW: DEFAULT_VIEW.w });
  }

  function resetView() {
    if (isPhoneLayout() && document.body.classList.contains('sidebar-closed')) state.view = phoneHomeView();
    else state.view = document.body.classList.contains('sidebar-closed')
      ? { x: 40, y: 95, w: 1030, h: 720 }
      : { ...DEFAULT_VIEW };
    updateViewBox();
  }

  // Dynamic Screen-Space Zero-Overlap Collision Engine for City Labels & Corridor Pills!
  let renderedCityMeta = [];
  let renderedPillMeta = [];
  let renderedSpeedMeta = [];
  let renderedHistMeta = [];

  function svgToScreenMapper() {
    const rect = svgBox();
    const { x, y, w, h } = state.view;
    const scale = Math.min(rect.width / w, rect.height / h);
    const offX = rect.left + (rect.width - w * scale) / 2;
    const offY = rect.top + (rect.height - h * scale) / 2;
    return {
      scale,
      rect,
      toScreen: (ux, uy) => [offX + (ux - x) * scale, offY + (uy - y) * scale]
    };
  }

  // A city label's screen box for one candidate spot (dx, dy from the city dot; SVG text-anchor).
  function cityLabelBox(sx, sy, dx, dy, anchor, estW, estH, owner) {
    const x1 = anchor === 'start' ? sx + dx : anchor === 'end' ? sx + dx - estW : sx + dx - estW / 2;
    return { x1, y1: sy + dy - estH + 2, x2: x1 + estW, y2: sy + dy + 2, owner };
  }

  function boxesOverlap(a, b, pad = 2) {
    return !(a.x2 + pad < b.x1 || a.x1 - pad > b.x2 || a.y2 + pad < b.y1 || a.y1 - pad > b.y2);
  }

  function layoutLabelsAndPills() {
    const mapper = svgToScreenMapper();
    const { scale, rect, toScreen } = mapper;
    if (rect.width < 10 || scale <= 0) return;

    // Keep text and pills visually consistent across zoom levels (shrink SVG-unit size as you zoom in!)
    const invScale = Math.max(0.32, Math.min(1.08, 1.02 / scale));
    const occupied = [];

    // Reserve sidebar + top/bottom UI safe zones so map labels stay out of chrome
    const sbOpen = !document.body.classList.contains('sidebar-closed');
    const minVisX = sbOpen ? 352 : 12;
    const maxVisX = rect.width - 14;
    const minVisY = 58;
    const dockEl = document.getElementById('timeline-dock');
    const dockTop = dockEl && dockEl.offsetHeight > 0 ? dockEl.getBoundingClientRect().top - rect.top - 6 : Infinity;
    const maxVisY = Math.min(rect.height - 102, dockTop);

    // Reserve floating bottom-right speed legend box so pills/labels stay cleanly clear of it
    const legEl = document.getElementById('speed-legend');
    if (legEl && legEl.offsetWidth > 0) {
      const lr = legEl.getBoundingClientRect();
      occupied.push({ x1: lr.left - 6, y1: lr.top - 6, x2: lr.right + 6, y2: lr.bottom + 6, owner: '__legend' });
    }
    for (const id of ['map-key-btn', 'btn-past']) {
      const keyEl = document.getElementById(id);
      if (!keyEl || keyEl.offsetWidth <= 0) continue;
      const kr = keyEl.getBoundingClientRect();
      occupied.push({ x1: kr.left - 6, y1: kr.top - 6, x2: kr.right + 6, y2: kr.bottom + 6, owner: '__legend' });
    }

    // 1. Reserve every visible city dot (tagged by owner id so a city label doesn't collide with ITS OWN dot!)
    for (const cm of renderedCityMeta) {
      const [sx, sy] = toScreen(cm.x, cm.y);
      cm.sx = sx; cm.sy = sy;
      cm.dotEl.setAttribute('r', (cm.baseR * Math.max(0.5, Math.min(1.05, invScale * 1.05))).toFixed(2));
      if (cm.capRingEl) {
        cm.capRingEl.setAttribute('r', ((cm.baseR + 2.3) * Math.max(0.5, Math.min(1.05, invScale * 1.05))).toFixed(2));
      }
      if (sx >= minVisX - 8 && sx <= maxVisX + 8 && sy >= minVisY - 8 && sy <= maxVisY + 8) {
        occupied.push({ x1: sx - 5, y1: sy - 5, x2: sx + 5, y2: sy + 5, owner: cm.city.id });
      }
    }

    // 2. Place City Labels greedily in strict priority order (capitals & megahubs first!), trying 8 candidate offsets
    const sortedCities = [...renderedCityMeta].sort((a, b) => a.prio - b.prio);
    const CANDIDATE_OFFSETS = [
      [8, 3.5, 'start'],
      [-8, 3.5, 'end'],
      [0, -9, 'middle'],
      [0, 15, 'middle'],
      [7, -7, 'start'],
      [-7, -7, 'end'],
      [7, 14, 'start'],
      [-7, 14, 'end']
    ];

    // Completed-project dots (past mode; placed in 4b with the same screen math): see 2b. Where a name keeps a spot
    // over a dot, the name is painted above the dot (layer-city-names).
    const histDots = renderedHistMeta.map(m => {
      const sk = (1 / Math.max(0.25, scale)) * scale;
      const [hx, hy] = toScreen(+m.ux, +m.uy);
      const cy = hy + m.dy * sk;
      return { x1: hx - 5 * sk, y1: cy - 5 * sk, x2: hx + 5 * sk, y2: cy + 5 * sk };
    });

    const movable = [];
    for (const cm of sortedCities) {
      const { sx, sy, lblEl, textLen, mustShow, isCap, tier, city } = cm;
      if (sx < minVisX || sx > maxVisX || sy < minVisY || sy > maxVisY) {
        lblEl.style.display = 'none';
        continue;
      }
      const screenFontPx = mustShow ? 11.5 : (isCap || tier === 1 ? 10.6 : 9.4);
      const svgFontPx = screenFontPx / scale;
      lblEl.style.fontSize = `${svgFontPx.toFixed(2)}px`;
      lblEl.style.strokeWidth = `${(3.2 / scale).toFixed(2)}px`;

      const estW = textLen * (screenFontPx * 0.56) + 5;
      const estH = screenFontPx + 2.5;
      let placed = null;

      for (const [dx, dy, anchor] of CANDIDATE_OFFSETS) {
        const box = cityLabelBox(sx, sy, dx, dy, anchor, estW, estH, city.id);
        if (box.x1 < minVisX || box.x2 > maxVisX || box.y1 < minVisY || box.y2 > maxVisY) continue;
        if (!occupied.some(o => o.owner !== city.id && boxesOverlap(box, o, 2.5))) {
          placed = { dx, dy, anchor, box };
          break;
        }
      }

      if (placed || mustShow) {
        const use = placed || {
          dx: 8, dy: 3.5, anchor: 'start',
          box: { x1: sx + 8, y1: sy - estH + 5.5, x2: sx + 8 + estW, y2: sy + 5.5, owner: city.id }
        };
        lblEl.setAttribute('x', (use.dx / scale).toFixed(2));
        lblEl.setAttribute('y', (use.dy / scale).toFixed(2));
        lblEl.setAttribute('text-anchor', use.anchor);
        lblEl.style.display = '';
        occupied.push(use.box);
        if (histDots.length && placed) movable.push({ cm, box: use.box, estW, estH });
      } else {
        lblEl.style.display = 'none';
      }
    }
    // 2b. A placed name over a completed-project dot moves to another of its spots when one clears every dot, label
    // and reserved box (its own old box aside): no name is dropped for it, and the dot stays in sight.
    for (const mv of movable) {
      if (!histDots.some(o => boxesOverlap(mv.box, o, 1))) continue;
      const { sx, sy, lblEl, city } = mv.cm;
      for (const [dx, dy, anchor] of CANDIDATE_OFFSETS) {
        const box = cityLabelBox(sx, sy, dx, dy, anchor, mv.estW, mv.estH, city.id);
        if (box.x1 < minVisX || box.x2 > maxVisX || box.y1 < minVisY || box.y2 > maxVisY) continue;
        if (histDots.some(o => boxesOverlap(box, o, 1))) continue;
        if (occupied.some(o => o !== mv.box && o.owner !== city.id && boxesOverlap(box, o, 2.5))) continue;
        Object.assign(mv.box, box);
        lblEl.setAttribute('x', (dx / scale).toFixed(2));
        lblEl.setAttribute('y', (dy / scale).toFixed(2));
        lblEl.setAttribute('text-anchor', anchor);
        break;
      }
    }

    // 3. Place Corridor Time/Speed Pills with generous airy clearance + minimum screen-length guard!
    const sortedPills = [...renderedPillMeta].sort((a, b) => {
      if (a.isHL !== b.isHL) return a.isHL ? -1 : 1;
      if (a.prio !== b.prio) return a.prio - b.prio;
      if (a.isBroken !== b.isBroken) return a.isBroken ? -1 : 1;
      return b.svgLen - a.svgLen;
    });

    const T_CANDIDATES = [0.50, 0.38, 0.62, 0.28, 0.72];

    for (const pm of sortedPills) {
      if (state.pillMode === 'off' && !pm.isHL) {
        pm.pillG.style.display = 'none';
        continue;
      }
      const screenLen = pm.svgLen * scale;
      // Keep continent view airy: only drop pills on segments >= 76px on screen (zoom in to reveal shorter ones!)
      if (!pm.isHL && screenLen < 76) {
        pm.pillG.style.display = 'none';
        continue;
      }

      const pillScreenW = pm.pillW;
      const pillScreenH = 16;
      let placedPt = null;
      let placedBox = null;

      for (const t of T_CANDIDATES) {
        const [ux, uy] = pointAlongPolyline(pm.pts, t);
        const [sx, sy] = toScreen(ux, uy);
        const yShift = pm.isBroken ? -12 : 0;
        const box = {
          x1: sx - pillScreenW / 2,
          y1: sy + yShift - pillScreenH / 2,
          x2: sx + pillScreenW / 2,
          y2: sy + yShift + pillScreenH / 2,
          owner: '__pill'
        };
        if (box.x1 < minVisX || box.x2 > maxVisX || box.y1 < minVisY || box.y2 > maxVisY) continue;
        if (!occupied.some(o => boxesOverlap(box, o, o.owner === '__pill' ? 6.5 : 4.0))) {
          placedPt = [ux, uy + (yShift / scale)];
          placedBox = box;
          break;
        }
      }

      if (placedPt || pm.isHL) {
        const [ux, uy] = placedPt || pointAlongPolyline(pm.pts, 0.5);
        const pillScale = 1 / scale;
        pm.pillG.setAttribute('transform', `translate(${ux.toFixed(1)}, ${uy.toFixed(1)}) scale(${pillScale.toFixed(3)})`);
        pm.pillG.style.display = '';
        if (placedBox) occupied.push(placedBox);
      } else {
        pm.pillG.style.display = 'none';
      }
    }

    // 4. Keep Project Spotlight pins crisp & constant screen size across zoom levels
    const pinScale = (1 / Math.max(0.25, scale)).toFixed(3);
    for (const pinG of layerProjects.children) {
      const ux = pinG.getAttribute('data-ux');
      const uy = pinG.getAttribute('data-uy');
      if (ux && uy) {
        const dy = pinG.getAttribute('data-dy');
        pinG.setAttribute('transform', `translate(${ux}, ${uy}) scale(${pinScale})${dy ? ` translate(0, ${dy})` : ''}`);
      }
    }

    // 4b. Completed-project labels (past mode): every dot stays; labels give way to city labels, dots, pills and each
    // other. Full label where it fits, else the short one, else none. Only a selected project always gets one; a
    // just-opened one is tried first.
    if (renderedHistMeta.length) {
      const sk = (1 / Math.max(0.25, scale)) * scale;
      const dots = renderedHistMeta.map(m => {
        const [sx, sy] = toScreen(+m.ux, +m.uy);
        m.sx = sx; m.sy = sy + m.dy * sk;
        return { x1: m.sx - 5 * sk, y1: m.sy - 5 * sk, x2: m.sx + 5 * sk, y2: m.sy + 5 * sk, owner: '__hdot' };
      });
      const taken = [...occupied, ...dots];
      const order = [...renderedHistMeta].sort((a, b) => a.prio - b.prio);
      for (const m of order) {
        let done = null;
        for (const text of [m.full, m.short]) {
          const pw = Math.max(40, text.length * 5.2 + 16);
          const w = pw * sk, h = 19 * sk, gap = 7 * sk;
          // Right, left, above, below the dot (screen px), as label-unit offsets of the label's left/centre.
          const cands = [];
          for (const r of [1, 2.6]) {
            const g2 = gap * r;
            cands.push([m.sx + g2, m.sy - h / 2], [m.sx - g2 - w, m.sy - h / 2], [m.sx - w / 2, m.sy - g2 - h], [m.sx - w / 2, m.sy + g2],
              [m.sx + g2 * 0.7, m.sy - g2 * 0.7 - h], [m.sx - g2 * 0.7 - w, m.sy - g2 * 0.7 - h], [m.sx + g2 * 0.7, m.sy + g2 * 0.7], [m.sx - g2 * 0.7 - w, m.sy + g2 * 0.7]);
          }
          for (const [bx, by] of cands) {
            const box = { x1: bx, y1: by, x2: bx + w, y2: by + h, owner: '__hlbl' };
            if (box.x1 < minVisX || box.x2 > maxVisX || box.y1 < minVisY || box.y2 > maxVisY) continue;
            if (taken.some(o => boxesOverlap(box, o, 2))) continue;
            done = { text, pw, box, ox: (bx - m.sx) / sk, oy: (by - m.sy) / sk + 9.5 };
            break;
          }
          if (done) break;
        }
        if (!done && m.must) {
          const pw = Math.max(40, m.full.length * 5.2 + 16);
          done = { text: m.full, pw, box: { x1: m.sx + 7 * sk, y1: m.sy - 9.5 * sk, x2: m.sx + 7 * sk + pw * sk, y2: m.sy + 9.5 * sk }, ox: 7, oy: 0 };
        }
        if (done) {
          if (m.t.textContent !== done.text) m.t.textContent = done.text;
          m.rect.setAttribute('width', done.pw.toFixed(1));
          m.t.setAttribute('x', (done.pw / 2).toFixed(1));
          m.lg.setAttribute('transform', `translate(${done.ox.toFixed(1)}, ${done.oy.toFixed(1)})`);
          m.lg.style.display = '';
          m.g.dataset.label = done.text === m.full ? 'full' : 'short';
          taken.push(done.box);
        } else {
          m.lg.style.display = 'none';
          m.g.dataset.label = 'none';
        }
      }
    }

    // 3b. Future-project speed changes: beside the line, above or below it, never over a station label, dot or pill.
    if (renderedSpeedMeta.length) {
      for (const pinG of layerProjects.children) {
        const r = pinG.getBoundingClientRect();
        if (r.width > 0) occupied.push({ x1: r.left, y1: r.top, x2: r.right, y2: r.bottom, owner: '__pin' });
      }
    }
    for (const sm of renderedSpeedMeta) {
      let done = false;
      for (const t of [0.5, 0.4, 0.6, 0.3, 0.7, 0.2, 0.8]) {
        const [ux, uy] = pointAlongPolyline(sm.pts, t);
        const [ax, ay] = pointAlongPolyline(sm.pts, Math.max(0, t - 0.03));
        const [bx, by] = pointAlongPolyline(sm.pts, Math.min(1, t + 0.03));
        const len = Math.hypot(bx - ax, by - ay) || 1;
        const nx = -(by - ay) / len, ny = (bx - ax) / len;
        const [sx, sy] = toScreen(ux, uy);
        for (const off of [-15, 15, -27, 27]) {
          // Far enough from the line that the label never covers it or its time pill.
          const cx = sx + nx * off, cy = sy + ny * off;
          const box = { x1: cx - sm.w / 2, y1: cy - 8, x2: cx + sm.w / 2, y2: cy + 8, owner: '__speed' };
          if (box.x1 < minVisX || box.x2 > maxVisX || box.y1 < minVisY || box.y2 > maxVisY) continue;
          if (occupied.some(o => boxesOverlap(box, o, 3))) continue;
          sm.g.setAttribute('transform', `translate(${(ux + (nx * off) / scale).toFixed(1)}, ${(uy + (ny * off) / scale).toFixed(1)}) scale(${(1 / scale).toFixed(3)})`);
          sm.g.style.display = '';
          occupied.push(box);
          done = true;
          break;
        }
        if (done) break;
      }
      // A selected project's own pin sits on its line and can leave no room beside it at continent zoom (phones):
      // the label then hangs just below or above that pin, still only where it clears every label and dot.
      if (!done && sm.sel) {
        const pin = [...layerProjects.children].find(g => g.dataset.project === sm.project);
        const pr = pin && pin.getBoundingClientRect();
        if (pr && pr.width > 0) {
          const cx = (pr.left + pr.right) / 2;
          for (const dy of [pr.bottom - pr.top, -(pr.bottom - pr.top)]) {
            const cy = (pr.top + pr.bottom) / 2 + dy;
            const box = { x1: cx - sm.w / 2, y1: cy - 8, x2: cx + sm.w / 2, y2: cy + 8, owner: '__speed' };
            if (box.x1 < minVisX || box.x2 > maxVisX || box.y1 < minVisY || box.y2 > maxVisY) continue;
            if (occupied.some(o => o.owner !== '__pin' && boxesOverlap(box, o, 3))) continue;
            const ux = pin.getAttribute('data-ux'), uy = pin.getAttribute('data-uy'), ddy = pin.getAttribute('data-dy');
            sm.g.setAttribute('transform', `translate(${ux}, ${uy}) scale(${pinScale})${ddy ? ` translate(0, ${ddy})` : ''} translate(0, ${(dy / (pinScale * scale)).toFixed(1)})`);
            sm.g.style.display = '';
            occupied.push(box);
            done = true;
            break;
          }
        }
      }
      if (!done) sm.g.style.display = 'none';
    }
  }

  // Render Corridors, Cities, Pills, Highlight Path & Train Sprites
  function renderMap() {
    const net = evaluateNetwork(state.year, state.scenario);
    lastNet = net;
    if (!baseNet2026) baseNet2026 = evaluateNetwork(2026, state.scenario);

    // Check newly unlocked projects for subtle toast when scrubbing forward (skip initial boot render; show latest unlocks first)
    const newlyOpened = net.activeProjects
      .filter(p => !prevActiveProjectIds.has(p.id))
      .sort((a, b) => scenarioYear(b, state.scenario) - scenarioYear(a, state.scenario));
    if (hasBooted && !state.evolutionFocus && newlyOpened.length > 0 && state.year > 2026) {
      const names = newlyOpened.slice(0, 2).map(p => projectShortDisplayName(p)).join(' + ');
      showToast(`${fmtYear(state.year)} Unlocked: ${names}${newlyOpened.length > 2 ? ` (+${newlyOpened.length - 2})` : ''}`);
    }
    prevActiveProjectIds = new Set(net.activeIds);
    hasBooted = true;

    // Compute active route or city reach
    let reachData = null;
    let baseReachData = null;
    let activeRoute = null;
    let baseRoute = null;
    const highlightEdgeIds = new Set();

    // No route, reach or ranking without the served week's times (never from the old curated values).
    if (state.originId && servedWeek) {
      reachData = computeShortestPaths(state.originId, net.edges);
      baseReachData = computeShortestPaths(state.originId, baseNet2026.edges);
      if (state.destId && state.destId !== state.originId) {
        activeRoute = reachData.getPath(state.destId);
        baseRoute = baseReachData.getPath(state.destId);
        if (activeRoute) {
          for (const h of activeRoute.hops) highlightEdgeIds.add(h.edge.id);
        }
      }
    }
    if (state.selectedCorridorId) {
      highlightEdgeIds.add(state.selectedCorridorId);
    }
    // A pair joined by a direct line with no time (or no times yet): highlight that line, never a detour.
    if (state.originId && state.destId && !activeRoute) {
      const direct = CORRIDORS.find(c => (c.from === state.originId && c.to === state.destId) || (c.to === state.originId && c.from === state.destId));
      if (direct) highlightEdgeIds.add(direct.id);
    }
    if (state.selectedProjectId && PROJECT_BY_ID[state.selectedProjectId]) {
      for (const ef of PROJECT_BY_ID[state.selectedProjectId].effects) highlightEdgeIds.add(ef.edgeId);
      if (state.selectedProjectId === 'koralm') highlightEdgeIds.add('graz-venice');
    } else if (state.projectsSpotlight) {
      for (const p of PROJECTS) {
        for (const ef of p.effects) highlightEdgeIds.add(ef.edgeId);
      }
      highlightEdgeIds.add('graz-venice');
    }

    const histSel = hist && state.selectedHistoryId ? hist.byId.get(state.selectedHistoryId) : null;
    // A selected completed project highlights its whole Hubs line(s) (owner: "highlight the whole line (napoli -
    // bari) and then maybe change the color ... for the actual impacted parts"); every other line greys out and
    // the built sections are drawn on top in the completed-project green (renderHistoryLayer).
    if (histSel) for (const c of histSel.corridors || []) if (CORRIDOR_BY_ID[c]) highlightEdgeIds.add(c);
    const hasFocus = highlightEdgeIds.size > 0 || !!histSel;
    // Before 2026 the map shows completed projects on today's lines: the lines recede, their 2026 times and trains
    // are hidden (they are not the past year's), and each opened project's section is drawn on its corridor.
    const pastMode = !!hist && state.pastMode && state.year < YEAR_MIN;
    // A route's "Show past projects" toggle draws only that route's completed sections (any year).
    const routePast = hist && !pastMode && activeRoute && state.routePastKey === routeKey()
      ? hist.mod.routeCompleted(hist.entries, activeRoute.hops.map(h => h.edge.id)) : null;
    const drawHist = !!hist && !!(pastMode || histSel || (routePast && routePast.length));

    // Clear dynamic layers
    layerRails.innerHTML = '';
    layerHighlight.innerHTML = '';
    layerPills.innerHTML = '';
    layerCities.innerHTML = '';
    layerProjects.innerHTML = '';
    if (layerCityNames) layerCityNames.innerHTML = '';
    layerTrains.innerHTML = '';
    layerTerrain.style.display = state.showTerrain ? '' : 'none';
    trainSprites = [];
    renderedCityMeta = [];
    renderedPillMeta = [];
    renderedSpeedMeta = [];
    renderedHistMeta = [];

    // Evolution Focus mode (auto-active on Play!): quiet unchanged tracks, embolden cumulative upgrades, flash brand-new arrivals!
    const evoMode = state.evolutionFocus && !hasFocus && state.year > 2026;
    const effYrNow = state.year >= 2051 ? 2065 : state.year;
    const justOpenedEdgeIds = new Set();

    // Draw corridors (unchanged first, then cumulative upgraded, then JUST OPENED right on top!)
    const sortedEdges = Object.values(net.edges).sort((a, b) => {
      const aJust = evoMode && a.upgraded && (state.year >= 2051 ? a.latestOpenYear >= 2051 : a.latestOpenYear === state.year) ? 2 : (a.upgraded ? 1 : 0);
      const bJust = evoMode && b.upgraded && (state.year >= 2051 ? b.latestOpenYear >= 2051 : b.latestOpenYear === state.year) ? 2 : (b.upgraded ? 1 : 0);
      if (evoMode && aJust !== bJust) return aJust - bJust;
      return (a.curBroken || !Number.isFinite(a.avgSpeed) ? -1 : a.avgSpeed) - (b.curBroken || !Number.isFinite(b.avgSpeed) ? -1 : b.avgSpeed);
    });

    for (const e of sortedEdges) {
      const isHL = highlightEdgeIds.has(e.id);
      const isDim = hasFocus && !isHL;
      // A time-less open project still marks its line (halo), so a year change shows on the map.
      const isCumulativeUp = edgeUpgradeMarked(e);
      const isJustOpened = evoMode && e.upgraded && (state.year >= 2051 ? e.latestOpenYear >= 2051 : e.latestOpenYear === state.year);
      if (isJustOpened) justOpenedEdgeIds.add(e.id);
      const isEvoQuiet = (evoMode && !isCumulativeUp && !isJustOpened) || (pastMode && !isHL);
      const dimCls = isDim ? ' dimmed' : (isEvoQuiet ? ' evo-quiet' : '');

      const d = buildPathD(e.curWaypoints);
      const band = speedBand(e);
      const color = band.color;
      const glow = edgeGlowColor(e);
      const isBroken = edgeDrawnBroken(e);
      const hasUpgradeHalo = isCumulativeUp && state.showUpgradeHalos;

      // If corridor switched alignment (e.g. Fehmarnbelt / Rail Baltica), draw ghost old alignment
      if (e.upgraded && e.newWaypoints) {
        layerRails.appendChild(el('path', {
          d: buildPathD(e.waypoints),
          class: `rail-ghost${dimCls}`
        }));
      }

      // Luminous animated arrival bloom for corridors opening THIS year!
      if (isJustOpened) {
        layerRails.appendChild(el('path', { d, class: 'evo-just-opened-bloom' }));
      }

      // Outer emerald upgrade halo (emboldened in Evolution Focus to show cumulative build-up!)
      if (hasUpgradeHalo || (band.code === 'hsr' && !isEvoQuiet) || isHL) {
        layerRails.appendChild(el('path', {
          d,
          class: `rail-glow${dimCls}`,
          stroke: hasUpgradeHalo ? 'var(--c-upgraded-glow)' : glow,
          'stroke-width': isHL ? 10.5 : (isJustOpened ? band.width + 8.5 : (hasUpgradeHalo ? (evoMode ? band.width + 6.8 : band.width + 5.2) : 6.4))
        }));
      }

      if (isHL) {
        layerHighlight.appendChild(el('path', { d, class: 'route-highlight-glow' }));
      }

      // Core speed-encoded rail stroke (emboldened on cumulative upgrades & just-opened lines!)
      const strokeW = isHL
        ? Math.max(4.2, band.width + 1.1)
        : (isJustOpened ? Math.max(4.4, band.width + 1.4) : (evoMode && isCumulativeUp ? band.width + 0.9 : band.width));
      const lineAttrs = {
        d,
        class: `rail-line${dimCls}`,
        stroke: color,
        'stroke-width': strokeW
      };
      if (band.dash) lineAttrs['stroke-dasharray'] = band.dash;
      layerRails.appendChild(el('path', lineAttrs));
      if (isJustOpened) {
        layerRails.appendChild(el('path', { d, class: 'evo-just-opened-core' }));
      }

      // Compute SVG polyline length for smart screen-space pill placement
      const pts = polylinePoints(e.curWaypoints);
      let svgLen = 0;
      for (let i = 0; i < pts.length - 1; i++) {
        svgLen += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
      }
      const mid = pointAlongPolyline(pts, 0.5);

      if (isBroken && !isDim && !isEvoQuiet) {
        const gBreak = el('g', { transform: `translate(${mid[0].toFixed(1)}, ${mid[1].toFixed(1)})`, 'pointer-events': 'none' });
        gBreak.appendChild(el('circle', { r: 6.2, fill: 'none', stroke: 'var(--c-broken)', 'stroke-width': 1.4, class: 'pulse-ring' }));
        gBreak.appendChild(el('circle', { r: 3.4, fill: 'var(--c-broken)', stroke: '#fff', 'stroke-width': 0.9 }));
        layerRails.appendChild(gBreak);
      }

      // Hit target for hover & click
      const hit = el('path', { d, class: 'rail-hit', 'data-edge': e.id });
      hit.addEventListener('mouseenter', ev => showCorridorTooltip(ev, e));
      hit.addEventListener('mousemove', moveTooltip);
      hit.addEventListener('mouseleave', hideTooltip);
      hit.addEventListener('click', ev => {
        ev.stopPropagation();
        selectCorridor(e.id);
        pinCorridorCard(ev, e.id);
      });
      layerRails.appendChild(hit);

      if (pastMode) continue;
      // A line with no time this week carries no pill and no train (its status is in its tooltip and panel).
      if (!e.hasTime && !isBroken) continue;
      // Travel-Time or Effective-Speed Pill (positioned & collision-filtered in screen space!)
      const pillG = el('g', {
        class: `time-pill-g${isDim ? ' dimmed' : (isEvoQuiet ? ' evo-quiet-pill' : '')}`,
        'data-edge': e.id,
        style: 'display:none'
      });
      let txt;
      if (state.pillMode === 'speed') {
        txt = isBroken ? 'GAP ✕' : Number.isFinite(e.avgSpeed) ? `${e.avgSpeed} km/h${e.savedMin >= 10 ? ' ↑' : ''}` : fmtShortTime(e.curTime);
      } else {
        txt = isBroken
          ? (e.hasTime ? `${fmtShortTime(e.curTime)} ✕` : 'GAP ✕')
          : (e.savedMin >= 10 ? `${fmtShortTime(e.curTime)} ↓` : fmtShortTime(e.curTime));
      }
      const padW = Math.max(30, txt.length * 5.4 + 10);
      pillG.appendChild(el('rect', {
        x: (-padW / 2).toFixed(1), y: -8, width: padW.toFixed(1), height: 16,
        class: `time-pill-bg${hasUpgradeHalo ? ' upgraded' : (isBroken ? ' broken' : '')}`,
        stroke: hasUpgradeHalo ? 'var(--c-upgraded)' : (isBroken ? 'var(--c-broken)' : color)
      }));
      const tNode = el('text', { x: 0, y: 0.5, class: 'time-pill-txt' });
      tNode.textContent = txt;
      pillG.appendChild(tNode);
      pillG.addEventListener('mouseenter', ev => showCorridorTooltip(ev, e));
      pillG.addEventListener('mousemove', moveTooltip);
      pillG.addEventListener('mouseleave', hideTooltip);
      pillG.addEventListener('click', ev => {
        ev.stopPropagation();
        selectCorridor(e.id);
        pinCorridorCard(ev, e.id);
      });
      layerPills.appendChild(pillG);

      renderedPillMeta.push({
        pillG, pts, svgLen, pillW: padW,
        isHL: isHL || isJustOpened, isBroken, prio: isJustOpened ? 0 : (evoMode && isCumulativeUp ? 1 : (e.labelPriority || 2))
      });

      // Animated Train Sprite (velocity strictly proportional to real effective avgSpeed!)
      if (state.animateTrains && !isDim && !isEvoQuiet && (isBroken || Number.isFinite(e.avgSpeed))) {
        const dot = el('circle', {
          r: isHL ? 3.2 : (band.code === 'hsr' ? 2.4 : 1.9),
          fill: isBroken ? 'var(--c-broken)' : '#ffffff',
          stroke: color,
          'stroke-width': 1.3,
          'pointer-events': 'none'
        });
        layerTrains.appendChild(dot);
        const speedNorm = isBroken ? 0.03 : Math.max(0.035, Math.min(0.28, e.avgSpeed / 920));
        trainSprites.push({
          dot, pts, broken: isBroken,
          t: ((e.curDistKm || 0) % 100) / 100,
          dir: 1,
          speed: speedNorm,
          pauseTimer: 0
        });
      }
    }

    // Draw Cities (capitals get a subtle crisp outer ring; labels placed by zero-overlap solver!)
    for (const city of CITIES) {
      const [x, y] = project(city.lon, city.lat);
      const isOrigin = state.originId === city.id;
      const isDest = state.destId === city.id;
      const inRoute = activeRoute && activeRoute.hops.some(h => h.from === city.id || h.to === city.id);
      const reachMin = reachData ? reachData.dist[city.id] : null;
      const isCap = !!city.capital;

      let dotFill = 'var(--city-dot)';
      let dotR = isCap ? 3.8 : (city.tier === 1 ? 3.5 : (city.tier === 2 ? 2.7 : 2.2));
      if (isOrigin || isDest) {
        dotFill = isOrigin ? 'var(--accent)' : 'var(--c-upgraded)';
        dotR = 5.4;
      } else if (reachData && Number.isFinite(reachMin)) {
        dotFill = reachColor(reachMin);
        dotR = isCap || city.tier === 1 ? 4.4 : 3.2;
      }

      const g = el('g', { class: 'city-group', transform: `translate(${x.toFixed(1)}, ${y.toFixed(1)})` });
      if (isOrigin || isDest) {
        g.appendChild(el('circle', { r: 9.5, fill: 'none', stroke: dotFill, 'stroke-width': 1.7, class: 'pulse-ring' }));
      }
      let capRingEl = null;
      if (isCap && !isOrigin && !isDest) {
        capRingEl = el('circle', {
          r: dotR + 2.3, fill: 'none', stroke: dotFill, 'stroke-width': 0.9, opacity: 0.45,
          'vector-effect': 'non-scaling-stroke'
        });
        g.appendChild(capRingEl);
      }
      const dotEl = el('circle', {
        r: dotR,
        fill: dotFill,
        stroke: 'var(--city-stroke)',
        'stroke-width': isOrigin || isDest ? 1.8 : 1.2,
        'vector-effect': 'non-scaling-stroke'
      });
      g.appendChild(dotEl);

      // Easy click hit ring
      g.appendChild(el('circle', { r: 9, fill: 'transparent' }));

      const shortName = city.short || city.name;
      const lbl = el('text', {
        x: 7, y: 3,
        'text-anchor': 'start',
        class: `city-label tier-${city.tier}${isCap ? ' capital' : ''}`,
        opacity: (hasFocus && !isOrigin && !isDest && !inRoute && !isCap && city.tier > 1) ? '0.42' : '1'
      });
      lbl.textContent = shortName;
      // While completed-project dots are drawn (layer-projects, above the cities), the name goes to a layer above
      // them, at the same place: no dot ever covers a city name (planning, 9 Dec: every project keeps its dot). The
      // name keeps its halo and pointer-events: none, so a dot under it is still tapped, and the city dot, hit ring
      // and tooltip stay in the city group below the dots.
      if (drawHist && layerCityNames) {
        const ng = el('g', { class: 'city-name-g', transform: g.getAttribute('transform') });
        ng.appendChild(lbl);
        layerCityNames.appendChild(ng);
      } else g.appendChild(lbl);

      g.addEventListener('mouseenter', ev => showCityTooltip(ev, city, reachMin, baseReachData ? baseReachData.dist[city.id] : null));
      g.addEventListener('mousemove', moveTooltip);
      g.addEventListener('mouseleave', hideTooltip);
      g.addEventListener('click', ev => {
        ev.stopPropagation();
        handleCityClick(city.id);
      });
      layerCities.appendChild(g);

      const mustShow = isOrigin || isDest || inRoute;
      const prio = isOrigin || isDest ? 0 : (inRoute ? 1 : (isCap && city.tier === 1 ? 2 : (city.tier === 1 ? 3 : (isCap ? 4 : (city.tier === 2 ? 5 : 6)))));
      renderedCityMeta.push({
        city, x, y, dotEl, capRingEl, baseR: dotR, lblEl: lbl,
        textLen: shortName.length, mustShow, isCap, tier: city.tier, prio
      });
    }

    if (drawHist) renderHistoryLayer(pastMode, histSel, routePast);

    // Render pop-in Arrival Callout Badges for projects unlocking THIS exact year during Evolution Focus!
    if (evoMode && !state.projectsSpotlight && !state.selectedProjectId) {
      const openingNow = net.activeProjects.filter(p => {
        const y = scenarioYear(p, state.scenario);
        return state.year >= 2051 ? y >= 2051 : y === state.year;
      });
      const mapper = svgToScreenMapper();
      const placedArr = [];
      for (const p of openingNow) {
        const ll = projectAnchorLatLon(p);
        if (!ll) continue;
        const [ux, uy] = project(ll[1], ll[0]);
        const [sx, sy] = mapper.toScreen(ux, uy);
        // Compute headline time saved or healed status for this project
        let bestSaved = 0, anyHealed = false;
        for (const ef of p.effects) {
          const ed = net.edges[ef.edgeId];
          if (!ed) continue;
          if (ed.healed) anyHealed = true;
          if (ed.savedMin > bestSaved) bestSaved = ed.savedMin;
        }
        const shortN = p.name.split('(')[0]
          .replace(/\b(High-Speed|Railway|Upgrade|Modernization|Segregated|Underground|Standard-Gauge|Immersed|Network|Corridor|Electrification|Double-Track|Full|Bypass|Approaches|Phase 1|Phase 2|Link|Cross-Border)\b/gi, '')
          .replace(/\s+/g, ' ').trim();
        const namePart = shortN.length > 18 ? shortN.split(' ').slice(0, 2).join(' ') : shortN;
        const deltaPart = anyHealed ? 'HEALED ✓' : (bestSaved >= 10 ? `−${fmtShortTime(bestSaved)}` : 'OPEN');
        const lblTxt = `✦ ${projectMapPrefix(p, namePart)} · ${namePart} · ${deltaPart}`;
        const pw = Math.max(82, lblTxt.length * 5.4 + 16);
        const box = { x1: sx - pw / 2, y1: sy - 28, x2: sx + pw / 2, y2: sy - 8 };
        if (placedArr.some(o => boxesOverlap(box, o, 4))) continue;
        placedArr.push(box);

        const ay = uy - (18 / Math.max(0.25, mapper.scale));
        const pinG = el('g', {
          class: 'evo-arrival-pin',
          'data-ux': ux.toFixed(1),
          'data-uy': ay.toFixed(1),
          transform: `translate(${ux.toFixed(1)}, ${ay.toFixed(1)}) scale(${(1 / Math.max(0.25, mapper.scale)).toFixed(3)})`
        });
        pinG.appendChild(el('rect', {
          x: (-pw / 2).toFixed(1), y: -10, width: pw.toFixed(1), height: 20,
          class: 'evo-arrival-bg'
        }));
        const pt = el('text', { x: 0, y: 0.5, class: 'evo-arrival-txt' });
        pt.textContent = lblTxt;
        pinG.appendChild(pt);
        pinG.addEventListener('click', ev => {
          ev.stopPropagation();
          if (state.playing) togglePlay();
          selectProject(p.id, true);
        });
        layerProjects.appendChild(pinG);
      }
    }

    // Render interactive Megaproject Milestone Pins when spotlighting projects
    if (state.projectsSpotlight || state.selectedProjectId) {
      const pinsToShow = state.selectedProjectId
        ? [PROJECT_BY_ID[state.selectedProjectId]]
        : PROJECTS;
      const mapper = svgToScreenMapper();
      const placedPins = [];
      for (const p of pinsToShow) {
        const ll = projectAnchorLatLon(p);
        if (!ll) continue;
        const [ux, uy] = project(ll[1], ll[0]);
        const [sx, sy] = mapper.toScreen(ux, uy);
        const yr = scenarioYear(p, state.scenario);
        const wCol = projectWaveColor(p);
        const rawName = p.name.split('(')[0].replace(/\b(High-Speed|Railway|Upgrade|Modernization|Segregated|Underground|Standard-Gauge|Immersed|Network|Corridor|Electrification|Double-Track|Full|Bypass|Approaches|Phase 1|Phase 2|Link|Cross-Border)\b/gi, '').replace(/\s+/g, ' ').trim();
        const cleanName = rawName.length > 18 ? rawName.split(' ').slice(0, 2).join(' ') : rawName;
        const pinName = cleanName || p.id;
        const pinPre = projectMapPrefix(p, pinName);
        const shortLbl = `⚡ ${pinPre} · ${pinName}${Number.isFinite(yr) ? ` · ${fmtScenarioYear(p, state.scenario)}` : ''}`;
        const pw = Math.max(70, shortLbl.length * 5.2 + 16);
        const box = { x1: sx - pw / 2, y1: sy - 10, x2: sx + pw / 2, y2: sy + 10 };
        if (!state.selectedProjectId && placedPins.some(o => boxesOverlap(box, o, 5))) continue;
        placedPins.push(box);

        const pinG = el('g', {
          class: 'proj-pin-g',
          'data-project': p.id,
          'data-ux': ux.toFixed(1),
          'data-uy': uy.toFixed(1),
          transform: `translate(${ux.toFixed(1)}, ${uy.toFixed(1)}) scale(${(1 / Math.max(0.25, mapper.scale)).toFixed(3)})`
        });
        pinG.appendChild(el('rect', {
          x: (-pw / 2).toFixed(1), y: -9.5, width: pw.toFixed(1), height: 19,
          class: 'proj-pin-bg', stroke: wCol
        }));
        const pt = el('text', { x: 0, y: 0.5, class: 'proj-pin-txt' });
        pt.textContent = shortLbl;
        pinG.appendChild(pt);
        pinG.addEventListener('click', ev => {
          ev.stopPropagation();
          selectProject(p.id, true);
        });
        layerProjects.appendChild(pinG);
      }
      // The speed change of each shown future project, as a label beside its line (placed in layoutLabelsAndPills,
      // above or below the line, only where it clears station labels, dots and pills).
      for (const p of pinsToShow) {
        for (const st of projectSpeedSteps(p, state.scenario)) {
          const c = CORRIDOR_BY_ID[st.edgeId];
          if (!c || !Array.isArray(c.waypoints) || c.waypoints.length < 2) continue;
          const txt = `${st.from} → ${st.to} km/h`;
          const w = Math.max(54, txt.length * 5.4 + 12);
          const g = el('g', { class: 'speed-step-g', 'data-project': p.id, 'data-edge': st.edgeId, 'aria-hidden': 'true' });
          g.appendChild(el('rect', { x: (-w / 2).toFixed(1), y: -7.5, width: w.toFixed(1), height: 15, rx: 7.5, class: 'speed-step-bg' }));
          const t = el('text', { x: 0, y: 0.5, class: 'speed-step-txt' });
          t.textContent = txt;
          g.appendChild(t);
          g.style.display = 'none';
          layerPills.appendChild(g);
          renderedSpeedMeta.push({ g, pts: polylinePoints(c.waypoints), w, sel: !!state.selectedProjectId, project: p.id });
        }
      }
    }

    layoutLabelsAndPills();
    updateClearFocusBar();
    renderSidebar(net, reachData, baseReachData, activeRoute, baseRoute);
    refreshTooltip(net, reachData, baseReachData);
  }

  // Selection Handlers & Effortless Return to All Rail
  function clearSelection(resetCam = false) {
    backStack.length = 0;
    const hadAny = !!(state.originId || state.destId || state.selectedCorridorId || state.selectedProjectId || state.selectedHistoryId || state.projectsSpotlight || state.evolutionFocus);
    state.selectedHistoryId = null;
    syncHistoryMarks();
    state.originId = null;
    state.destId = null;
    state.selectedCorridorId = null;
    state.selectedProjectId = null;
    state.projectsSpotlight = false;
    state.evolutionFocus = false;
    state.routePastKey = null;
    const spBtn = document.getElementById('btn-proj-spotlight');
    if (spBtn) spBtn.classList.remove('active');
    syncDropdowns();
    if (resetCam) resetView();
    if (hadAny) renderMap();
  }

  // ---- "← Back": one level up, the same button at the top left of every panel (owner, 9 Dec 2026) ----
  // Each step deeper from a selection remembers where it came from; without a remembered step the parent is
  // derived: a route goes to its first city, anything else to all rail (in past mode, the past-projects list).
  const backStack = [];
  const snapView = () => ({ originId: state.originId, destId: state.destId, selectedCorridorId: state.selectedCorridorId,
    selectedProjectId: state.selectedProjectId, selectedHistoryId: state.selectedHistoryId,
    projectsSpotlight: state.projectsSpotlight, pastMode: state.pastMode, year: state.year });
  const hasSelection = () => !!(state.originId || state.selectedProjectId || state.selectedHistoryId || state.projectsSpotlight);
  function pushBack() {
    if (!hasSelection()) return;
    backStack.push(snapView());
    if (backStack.length > 12) backStack.shift();
  }
  function backTarget() {
    if (backStack.length) {
      const v = backStack[backStack.length - 1];
      if (v.selectedHistoryId && hist && hist.byId.has(v.selectedHistoryId)) return hist.mod.displayName(hist.byId.get(v.selectedHistoryId));
      if (v.selectedProjectId && PROJECT_BY_ID[v.selectedProjectId]) return projectShortDisplayName(PROJECT_BY_ID[v.selectedProjectId]);
      if (v.projectsSpotlight) return 'all projects';
      if (v.originId && v.destId) return `${CITY_BY_ID[v.originId]?.short || CITY_BY_ID[v.originId]?.name} ↔ ${CITY_BY_ID[v.destId]?.short || CITY_BY_ID[v.destId]?.name}`;
      if (v.originId) return CITY_BY_ID[v.originId]?.name || v.originId;
    }
    if (state.originId && state.destId && !state.selectedProjectId && !state.selectedHistoryId && !state.projectsSpotlight) return CITY_BY_ID[state.originId]?.name || 'city';
    return state.pastMode ? 'past projects' : 'all rail';
  }
  function backBarHtml() {
    const to = backTarget();
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    return `<div class="panel-back-bar"><button id="btn-panel-back" type="button" class="panel-back" aria-label="Back to ${esc(to)}"><span aria-hidden="true">←</span> <span class="pb-lab">Back to</span> <span class="pb-to">${esc(to)}</span></button></div>`;
  }
  // Phones scroll the whole sheet (hubs.css, HUB17): after Back, show the top of the panel returned to, keeping the
  // header scrolled away if it was. A no-op on desktop, where #sidebar does not scroll.
  function goBack() {
    goBackTo();
    const sheet = document.getElementById('sidebar');
    if (sheet.scrollTop > sbBody.offsetTop) sheet.scrollTop = sbBody.offsetTop;
  }
  function goBackTo() {
    if (backStack.length) {
      const v = backStack.pop();
      if (v.pastMode !== state.pastMode) { if (state.playing) togglePlay(); state.pastMode = v.pastMode && !!hist; applyYearRange(); }
      Object.assign(state, { originId: v.originId, destId: v.destId, selectedCorridorId: v.selectedCorridorId,
        selectedProjectId: v.selectedProjectId, selectedHistoryId: v.selectedHistoryId, projectsSpotlight: v.projectsSpotlight });
      state.year = clampYear(v.year);
      document.getElementById('btn-proj-spotlight')?.classList.toggle('active', !!state.projectsSpotlight);
      syncDropdowns(); syncHistoryMarks(); syncSliderVisual(); dismissCard();
      renderMap();
      return;
    }
    if (state.originId && state.destId && !state.selectedProjectId && !state.selectedHistoryId && !state.projectsSpotlight) {
      state.destId = null; state.selectedCorridorId = null; state.routePastKey = null;
      syncDropdowns(); renderMap();
      return;
    }
    clearSelection(false);
  }
  function addBackBar() {
    sbBody.insertAdjacentHTML('afterbegin', backBarHtml());
    document.getElementById('btn-panel-back').addEventListener('click', goBack);
  }

  function updateClearFocusBar() {
    const bar = document.getElementById('clear-focus-bar');
    const lbl = document.getElementById('cf-label');
    if (!bar) return;
    if (state.selectedProjectId && PROJECT_BY_ID[state.selectedProjectId]) {
      lbl.textContent = `Project: ${projectShortDisplayName(PROJECT_BY_ID[state.selectedProjectId])}`;
      bar.style.display = 'inline-flex';
    } else if (hist && state.selectedHistoryId && hist.byId.has(state.selectedHistoryId)) {
      { const he = hist.byId.get(state.selectedHistoryId); lbl.textContent = `${hist.mod.phaseStatus(he).partial ? 'Partly open' : 'Completed'}: ${hist.mod.displayName(he)}`; }
      bar.style.display = 'inline-flex';
    } else if (state.projectsSpotlight) {
      lbl.textContent = `Megaprojects Spotlight (${PROJECTS.length} projects)`;
      bar.style.display = 'inline-flex';
    } else if (state.originId && state.destId) {
      const a = CITY_BY_ID[state.originId]?.short || CITY_BY_ID[state.originId]?.name;
      const b = CITY_BY_ID[state.destId]?.short || CITY_BY_ID[state.destId]?.name;
      lbl.textContent = `Route: ${a} ↔ ${b}`;
      bar.style.display = 'inline-flex';
    } else if (state.originId) {
      lbl.textContent = `Reach from ${CITY_BY_ID[state.originId]?.name}`;
      bar.style.display = 'inline-flex';
    } else if (state.evolutionFocus && state.year > 2026) {
      const built = lastNet ? lastNet.activeProjects.length : 0;
      const healed = lastNet ? Object.values(lastNet.edges).filter(e => e.healed).length : 0;
      lbl.textContent = `${state.playing ? '▶ ' : ''}Evolution ${fmtYear(state.year)} · ${built}/${PROJECTS.length} built${healed ? ` · ${healed} healed` : ''}`;
      bar.style.display = 'inline-flex';
    } else {
      bar.style.display = 'none';
    }
  }

  function handleCityClick(cityId) {
    if (cardPinned) dismissCard();
    backStack.length = 0;
    state.selectedCorridorId = null;
    state.selectedProjectId = null;
    state.selectedHistoryId = null;
    syncHistoryMarks();
    state.projectsSpotlight = false;
    document.getElementById('btn-proj-spotlight')?.classList.remove('active');
    if (!state.originId || (state.originId && state.destId)) {
      state.originId = cityId;
      state.destId = null;
    } else if (state.originId === cityId) {
      state.originId = null;
      state.destId = null;
    } else {
      state.destId = cityId;
    }
    syncDropdowns();
    renderMap();
  }

  function selectCorridor(edgeId) {
    const e = CORRIDOR_BY_ID[edgeId];
    if (!e) return;
    if (state.selectedProjectId || state.selectedHistoryId || state.projectsSpotlight) pushBack();
    state.selectedProjectId = null;
    state.selectedHistoryId = null;
    syncHistoryMarks();
    state.projectsSpotlight = false;
    document.getElementById('btn-proj-spotlight')?.classList.remove('active');
    state.selectedCorridorId = edgeId;
    state.originId = e.from;
    state.destId = e.to;
    syncDropdowns();
    renderMap();
  }

  function projectWaveColor(p) {
    const yr = scenarioYear(p, state.scenario);
    if (yr === null) return '#94a3b8';        // Opening date not known
    if (yr <= 2030) return '#10b981'; // Near-term (2026-2030)
    if (yr <= 2039) return '#22d3ee'; // Mid-term (2031-2039)
    return '#c084fc';                 // Long-term (2040-2050+)
  }

  function renderTimelineBar(p) { return timelineBarHtml(p, state.year); }

  function renderLinksHtml(p) {
    if (!p.links || !p.links.length) return '';
    return `<div class="ext-links">${p.links.map(l => `<a class="ext-link" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`).join('')}</div>`;
  }

  function projectAnchorLatLon(p) {
    const coords = [];
    for (const ef of p.effects) {
      const c = CORRIDOR_BY_ID[ef.edgeId];
      if (!c) continue;
      const wps = c.newWaypoints || c.waypoints;
      coords.push(wps[Math.floor(wps.length / 2)]);
    }
    if (!coords.length) {
      // Koralm baseline proof sits between Graz & Klagenfurt
      if (p.id === 'koralm') return [46.78, 14.95];
      return null;
    }
    const avgLat = coords.reduce((s, x) => s + x[0], 0) / coords.length;
    const avgLon = coords.reduce((s, x) => s + x[1], 0) / coords.length;
    return [avgLat, avgLon];
  }

  // ---- Average vs moving speed (assets/hubs-speed.json, derived from the served week; absent → nothing shown) ----
  let spd = null; // { mod, doc }
  // The timetable is the served week's: it is shown for 2026 and for the history years (whose lines are 2026).
  const speedCompact = id => (spd && state.year <= YEAR_MIN ? spd.mod.compactHtml(spd.doc, id) : '');
  const speedPanel = id => (spd && state.year <= YEAR_MIN ? spd.mod.panelHtml(spd.doc, id, cid => CITY_BY_ID[cid]?.name || cid) : '');
  // C2: the corridor times themselves come from this file. It is asked for right after the first draw (the map never
  // waits for it), by the served week's own versioned URL (cache-friendly). Until it arrives the map says "Loading
  // train times…" and nothing is routed or ranked; on failure it says so plainly, with a Retry button.
  const timesStatus = document.getElementById('times-status');
  const timesStatusTxt = document.getElementById('times-status-txt');
  const timesRetry = document.getElementById('times-retry');
  function setTimesStatus(kind) {
    if (!timesStatus) return;
    timesStatus.hidden = kind === 'ready';
    timesStatus.classList.toggle('failed', kind === 'failed');
    timesStatus.dataset.state = kind;
    timesStatusTxt.textContent = kind === 'failed' ? TIMES_FAILED_TEXT : LOADING_TIMES_TEXT;
    if (timesRetry) timesRetry.hidden = kind !== 'failed';
  }
  let speedLoading = null;
  async function fetchSpeed() {
    const mod = await import('./hubs-speed.js?v=ed47a6917d49708c');
    const url = mod.speedDataURL();
    if (!url) throw new Error('hubs-speed.json is not in this delivery');
    const res = await fetch(url);
    if (!res.ok) throw new Error(`hubs-speed.json: HTTP ${res.status}`);
    const doc = await res.json();
    const { ok, problems } = mod.validateSpeed(doc, { corridorIds: new Set(Object.keys(CORRIDOR_BY_ID)) });
    const model = mod.validateWeekModel(doc, { corridorIds: new Set(Object.keys(CORRIDOR_BY_ID)) });
    if (!ok || !model.ok) throw new Error(`hubs-speed.json not used: ${[...problems, ...model.problems].slice(0, 5).join('; ')}`);
    return { mod, doc };
  }
  function loadSpeed() {
    if (speedLoading) return speedLoading;
    setServedWeekFailed(false);
    setTimesStatus('loading');
    speedLoading = fetchSpeed().then(({ mod, doc }) => {
      spd = { mod, doc };
      setServedWeek(doc);
      baseNet2026 = null;
      document.body.classList.add('has-speed');
      document.body.classList.remove('times-failed');
      setTimesStatus('ready');
      renderMap();
    }, err => {
      console.warn('Hubs: train times not loaded:', err && err.message);
      setServedWeekFailed(true);
      document.body.classList.add('times-failed');
      setTimesStatus('failed');
      renderMap();
    }).finally(() => { speedLoading = null; });
    return speedLoading;
  }
  timesRetry?.addEventListener('click', () => loadSpeed());

  // ---- Line write-ups (hubs-writeups.js, loaded when a line panel first opens) ----
  let lineExplainEdge = null; // the edge whose line cards are drawn
  function fillLineExplainSlots(status) {
    document.querySelectorAll('[data-explain-slot]').forEach(slot => {
      if (!lineExplainEdge || slot.dataset.corridor !== lineExplainEdge.id) return;
      slot.innerHTML = lineExplainSlotHtml(lineExplainEdge, slot.dataset.explainSlot, status);
    });
  }
  function requestLineWriteups() {
    loadLineWriteups().then(() => fillLineExplainSlots('ready'), err => {
      console.warn('Hubs: line write-ups not loaded:', err && err.message);
      fillLineExplainSlots('failed');
    });
  }

  // ---- Completed projects (history data, loaded after the first draw; the page works the same without it) ----
  let hist = null; // { mod, entries, byId }
  const pendingDeepLink = { year: null, hproject: null, past: false };
  const corridorLabel = id => {
    const c = CORRIDOR_BY_ID[id];
    if (!c) return id;
    return `${CITY_BY_ID[c.from]?.name || c.from} ↔ ${CITY_BY_ID[c.to]?.name || c.to}`;
  };

  function scheduleHistoryLoad() {
    const go = () => loadHistory().catch(err => {
      // An absent or unreadable history file leaves the page as it is (2026 to 2050+).
      if (typeof console !== 'undefined') console.info('Hubs: completed-project history not loaded:', err && err.message);
    });
    if ('requestIdleCallback' in window) window.requestIdleCallback(go, { timeout: 1500 });
    else setTimeout(go, 300);
  }

  async function loadHistory() {
    const [mod, data] = await Promise.all([import('./hubs-history.js?v=84df9400a117c77d'), import('./hubs-project-history.js?v=6e297efbc38dc84a')]);
    const { entries, problems } = mod.normalizeHistory(data.default, {
      corridorIds: new Set(Object.keys(CORRIDOR_BY_ID)), projectIds: new Set(Object.keys(PROJECT_BY_ID))
    });
    if (problems.length) console.warn(`Hubs: ${problems.length} history record(s) skipped:`, problems.slice(0, 5));
    const done = mod.completedEntries(entries);
    if (!done.length) return;
    hist = { mod, entries: done, byId: new Map(done.map(e => [e.id, e])), sections: new Map() };
    hist.floor = mod.historyFloor(done, YEAR_MIN);
    if (hist.floor != null) {
      // The floor chip exists from now on but shows only in past mode (CSS: body.past-mode).
      const row = document.querySelector('.tick-row');
      if (row && !row.querySelector(`.year-tick[data-year="${hist.floor}"]`)) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'year-tick past'; b.dataset.year = String(hist.floor); b.textContent = String(hist.floor);
        b.setAttribute('aria-pressed', 'false');
        b.setAttribute('aria-label', `${hist.floor}: completed projects`);
        b.addEventListener('click', () => setYear(b.dataset.year));
        row.insertBefore(b, row.firstChild);
        yearTicks.unshift(b);
      }
      document.body.classList.add('has-history');
      window.addEventListener('resize', thinYearTicks, { passive: true });
    }
    // Deep links: a past year, ?past=1 or ?hproject= open past mode.
    let needRender = false;
    if (hist.floor != null && (pendingDeepLink.year != null || pendingDeepLink.past)) {
      enterPastMode({ render: false, year: pendingDeepLink.year != null ? pendingDeepLink.year : state.year });
      needRender = true;
    }
    if (pendingDeepLink.hproject && hist.byId.has(pendingDeepLink.hproject)) { selectHistory(pendingDeepLink.hproject, true); needRender = false; }
    syncSliderVisual();
    // A route panel that is open gains its "Show past projects" control; a merged project its history.
    if (needRender || (state.originId && state.destId) || (state.selectedProjectId && hist.byId.has(state.selectedProjectId))) renderMap();
  }

  const routeKey = () => (state.originId && state.destId ? `${state.originId}|${state.destId}` : null);

  // Past mode: the slider range, the floor chip, the tick positions and the button follow it.
  function applyYearRange() {
    const floor = state.pastMode && hist && hist.floor != null ? hist.floor : YEAR_MIN;
    setYearFloor(floor);
    yearSlider.min = String(floor);
    for (const t of yearTicks) t.style.setProperty('--at', yearAt(Number(t.dataset.year), floor).toFixed(4));
    document.body.classList.toggle('past-mode', state.pastMode);
    const lbl = document.querySelector('label[for="year-slider"]');
    if (lbl) lbl.textContent = state.pastMode ? `Year (${floor} to 2050+; before 2026: completed projects)` : 'Projection year (2026 to 2050+)';
    const btn = document.getElementById('btn-past');
    if (btn) {
      btn.setAttribute('aria-pressed', state.pastMode ? 'true' : 'false');
      btn.querySelector('.past-lbl').textContent = state.pastMode ? 'Back to present' : 'Explore past projects';
      btn.querySelector('.past-ico').textContent = state.pastMode ? '⏩' : '🕰';
    }
    thinYearTicks();
  }

  function enterPastMode({ render = true, year = null } = {}) {
    if (!hist || hist.floor == null) return;
    if (state.playing) togglePlay();
    state.pastMode = true;
    state.routePastKey = null;
    applyYearRange();
    state.year = clampYear(year != null ? year : YEAR_MIN - 1);
    syncSliderVisual();
    if (!render) return;
    // The past opens on the whole map: a route, city or project selection is let go.
    Object.assign(state, { originId: null, destId: null, selectedCorridorId: null, selectedProjectId: null, selectedHistoryId: null, projectsSpotlight: false, evolutionFocus: false });
    document.getElementById('btn-proj-spotlight')?.classList.remove('active');
    syncDropdowns();
    syncHistoryMarks();
    dismissCard();
    renderMap();
  }

  function exitPastMode() {
    if (!state.pastMode) return;
    if (state.playing) togglePlay();
    state.pastMode = false;
    state.selectedHistoryId = null;
    backStack.length = 0;
    syncHistoryMarks();
    applyYearRange();
    state.year = clampYear(state.year);
    syncSliderVisual();
    renderMap();
  }

  // The route panel's collapsed "Show past projects" card (hidden when the route has no completed project).
  function renderRoutePastCard(route) {
    if (!hist || !route) return;
    const list = hist.mod.routeCompleted(hist.entries, route.hops.map(h => h.edge.id));
    if (!list.length) return;
    const open = state.routePastKey === routeKey();
    const esc = hist.mod.esc;
    const rows = open ? list.map(e => {
      const yr = hist.mod.stateInYear(e, YEAR_MIN) === 'partial' ? `${e.openYear} (part)` : String(e.fullYear ?? e.openYear);
      return `<div class="dest-row" data-hist-row="${esc(e.id)}" role="button" tabindex="0">
        <div><div style="font-weight:700">${esc(hist.mod.displayName(e))}</div><div style="font-size:9.5px;color:var(--text-3)">${esc(hist.mod.typeLabel(e.type))}${e.slip > 0 ? ` · +${e.slip} yr${e.slip === 1 ? '' : 's'} late` : ''}</div></div>
        <div class="mono" style="font-weight:800;color:var(--c-upgraded);flex-shrink:0">${esc(yr)}</div></div>`;
    }).join('') : '';
    const html = `<div class="route-past${open ? ' open' : ''}">
      <button id="btn-route-past" type="button" class="route-past-btn" aria-expanded="${open}" aria-controls="route-past-list">
        <span class="route-past-chev" aria-hidden="true">›</span><span class="route-past-lbl">${open ? 'Hide past projects' : 'Show past projects'} <span class="mono route-past-n">(${list.length})</span></span>
      </button>
      <div id="route-past-list" class="route-past-list"${open ? '' : ' hidden'}>${rows}
        ${open ? '<div style="font-size:9.5px;color:var(--text-3);margin-top:2px">Completed on this route, drawn on today\'s lines.</div>' : ''}</div>
    </div>`;
    const first = sbBody.querySelector('.card');
    if (first) first.insertAdjacentHTML('afterend', html); else sbBody.insertAdjacentHTML('beforeend', html);
    document.getElementById('btn-route-past').addEventListener('click', () => {
      state.routePastKey = open ? null : routeKey();
      renderMap();
    });
    sbBody.querySelectorAll('.route-past [data-hist-row]').forEach(r => {
      const go = () => selectHistory(r.dataset.histRow, true);
      r.addEventListener('click', go);
      r.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); } });
    });
  }

  // With a far-back floor the future ticks of the positioned (desktop) row crowd together: hide each one that
  // would touch the chip kept before it or the last chip. Phones lay the row out as flex chips (CSS) instead.
  function thinYearTicks() {
    const row = document.querySelector('.tick-row');
    if (!row) return;
    for (const t of yearTicks) t.classList.remove('tick-crowded');
    if (getComputedStyle(row).display === 'flex') return;
    const shown = yearTicks.filter(t => t.offsetParent !== null);
    if (shown.length < 3) return;
    const last = shown[shown.length - 1].getBoundingClientRect();
    let prev = shown[0].getBoundingClientRect();
    for (const t of shown.slice(1, -1)) {
      const r = t.getBoundingClientRect();
      if (r.left < prev.right + 6 || r.right > last.left - 6) t.classList.add('tick-crowded');
      else prev = r;
    }
  }

  // The drawn sections of a completed project: the part of each of its Hubs corridors between its section ends.
  // A phased project (sections[]) draws each section that had opened by the timeline year, never the gaps.
  function historySections(e) {
    const phased = Array.isArray(e.sections) && e.sections.length;
    const key = phased ? `${e.id}|${state.year}` : e.id;
    if (hist.sections.has(key)) return hist.sections.get(key);
    const out = [];
    // One from/to that spans separate built pieces would paint the gaps as built: no coloured span for it.
    if (e.sectionsDisjoint && !phased) { hist.sections.set(key, out); return out; }
    const pieces = phased
      ? e.sections.filter(x => x.opened != null && hist.mod.yearOf(x.opened) <= state.year).map(x => ({ section: x }))
      : [e];
    for (const piece of pieces) {
      for (const cid of e.corridors || []) {
        const c = CORRIDOR_BY_ID[cid];
        if (!c) continue;
        const sec = hist.mod.corridorSection(piece, cid, c.waypoints);
        if (sec && sec.waypoints) { out.push(sec.waypoints); if (phased) break; }
      }
    }
    hist.sections.set(key, out);
    return out;
  }

  function historyAnchor(e) {
    const secs = historySections(e);
    if (secs.length) {
      const pts = polylinePoints(secs[0]);
      const [x, y] = pointAlongPolyline(pts, 0.5);
      return { ux: x, uy: y };
    }
    const a = e.section.fromLatLon, b = e.section.toLatLon;
    const [ux, uy] = project((a[1] + b[1]) / 2, (a[0] + b[0]) / 2);
    return { ux, uy };
  }

  function renderHistoryLayer(pastMode, histSel, routePast) {
    const year = state.year;
    const shown = histSel
      ? [histSel]
      : (!pastMode && routePast) ? routePast
      : hist.entries.filter(e => hist.mod.stateInYear(e, year)).sort((a, b) => b.openYear - a.openYear);
    const mapper = svgToScreenMapper();
    const k = 1 / Math.max(0.25, mapper.scale);
    const onTop = [];
    for (const e of shown) {
      const st = hist.mod.stateInYear(e, year) || 'full';
      const just = pastMode && (e.openYear === year || e.fullYear === year);
      const sel = histSel === e;
      for (const wps of historySections(e)) {
        const d = buildPathD(wps);
        if (sel) layerHighlight.appendChild(el('path', { d, class: 'hist-case' }));
        layerHighlight.appendChild(el('path', { d, class: `hist-glow${just ? ' just' : ''}${sel ? ' sel' : ''}` }));
        layerHighlight.appendChild(el('path', { d, class: `hist-core${st === 'partial' ? ' partial' : ''}${sel ? ' sel' : ''}`, 'data-hist-sec': e.id }));
      }
      const { ux, uy } = historyAnchor(e);
      const [sx, sy] = mapper.toScreen(ux, uy);
      // Planning, 9 Dec: every completed project keeps its pin dot; only the labels declutter. A label is placed in
      // layoutLabelsAndPills after the city labels (city labels win): the full "✓ Country · Name · year" where it
      // fits, else the short "CC · Name" (planning: country code plus a short name), else none (the dot stays; hover shows the full name, a tap opens
      // the card, and the "Completed by" list lists every project).
      const yr = `${st === 'partial' && e.fullYear == null ? e.openYear : (e.fullYear ?? e.openYear)}${e.slip > 0 ? ` (+${e.slip})` : ''}`;
      const pre = hist.mod.countriesLabel(e.countries);
      const full = `✓ ${pre ? `${pre} · ` : ''}${e.name.length > 22 ? `${e.name.slice(0, 21).trim()}…` : e.name} · ${yr}`;
      const codes = countryCodesLabel(e.countries);
      const base = e.name.replace(/\s*\([^)]*\)/g, '').split(',')[0].trim();
      const short = `${codes ? `${codes} · ` : ''}${base.length > 14 ? `${base.slice(0, 13).trim()}…` : base}`;
      const dy = sel && historySections(e).length ? -24 : 0;
      const g = el('g', {
        class: `proj-pin-g hist-pin${just ? ' just' : ''}${sel ? ' sel' : ''}`,
        'data-ux': ux.toFixed(1), 'data-uy': uy.toFixed(1), 'data-hist': e.id,
        // The selected project's label sits just above its section, so the highlighted stroke stays in view.
        ...(dy ? { 'data-dy': String(dy) } : {}),
        role: 'button', tabindex: '0', 'aria-label': `${hist.mod.displayName(e)}, completed project`,
        transform: `translate(${ux.toFixed(1)}, ${uy.toFixed(1)}) scale(${k.toFixed(3)})${dy ? ` translate(0, ${dy})` : ''}`
      });
      const tip = el('title', {}); tip.textContent = full.replace(/^✓ /, ''); g.appendChild(tip);
      g.appendChild(el('circle', { r: 4.6, class: 'hist-pin-dot' }));
      const lg = el('g', { class: 'hist-pin-lbl' });
      const rect = el('rect', { x: 0, y: -9.5, width: 70, height: 19, class: 'proj-pin-bg hist-pin-bg' });
      const t = el('text', { x: 35, y: 0.5, class: 'proj-pin-txt' });
      t.textContent = full;
      lg.appendChild(rect); lg.appendChild(t); g.appendChild(lg);
      const open = ev => { ev.stopPropagation(); if (state.playing) togglePlay(); selectHistory(e.id, true); };
      g.addEventListener('click', open);
      g.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); open(ev); } });
      renderedHistMeta.push({ g, lg, rect, t, full, short, ux, uy, dy, must: sel, prio: sel ? 0 : just ? 1 : 2 });
      // A just-opened or selected label is drawn after the others, so a longer neighbouring label never covers it.
      if (just || sel) onTop.push(g); else layerProjects.appendChild(g);
    }
    for (const g of onTop) layerProjects.appendChild(g);
  }

  // Slider marks for the selected completed project: a ghost tick at the originally planned year, a solid one at
  // the opening (owner: "including timeline shifts").
  function syncHistoryMarks() {
    const track = document.querySelector('.scrub-track');
    if (!track) return;
    let marks = document.getElementById('hist-marks');
    const e = hist && state.selectedHistoryId ? hist.byId.get(state.selectedHistoryId) : null;
    if (!e) { if (marks) marks.remove(); return; }
    if (!marks) {
      marks = document.createElement('div');
      marks.id = 'hist-marks'; marks.className = 'hist-marks'; marks.setAttribute('aria-hidden', 'true');
      track.insertBefore(marks, track.children[1] || null);
    }
    const done = e.fullYear ?? e.openYear;
    marks.innerHTML = `${e.plannedYear != null && e.plannedYear !== done ? `<span class="hist-mark ghost" style="--at:${yearAt(e.plannedYear).toFixed(4)}" title="Planned ${e.plannedYear}"></span>` : ''}<span class="hist-mark open" style="--at:${yearAt(done).toFixed(4)}" title="Opened ${done}"></span>`;
  }

  function selectHistory(id, zoom = true) {
    const e = hist && hist.byId.get(id);
    if (!e) return;
    if (e.mergesWith) { selectProject(e.mergesWith, zoom); return; }
    if (state.selectedHistoryId !== id) pushBack();
    // A completed project is shown in past mode, at the year it opened unless a past year is already on screen.
    // A phased project opens at its latest opened section, so every piece built so far is drawn.
    const phasedYear = (e.sections || []).map(x => (x.opened != null ? hist.mod.yearOf(x.opened) : null)).filter(y => y != null).sort((a, b) => b - a)[0];
    if (!state.pastMode) enterPastMode({ render: false, year: state.year < YEAR_MIN ? state.year : (phasedYear ?? e.fullYear ?? e.openYear) });
    state.selectedHistoryId = id;
    state.selectedProjectId = null;
    state.projectsSpotlight = false;
    state.originId = null;
    state.destId = null;
    state.selectedCorridorId = null;
    document.getElementById('btn-proj-spotlight')?.classList.remove('active');
    syncDropdowns();
    dismissCard();
    document.body.classList.remove('sidebar-closed');
    syncHistoryMarks();
    renderMap();
    if (zoom) {
      const pts = historySections(e).flat();
      // A short section gets a closer view than a route, so the highlighted stroke reads at a glance.
      zoomToCoords(pts.length >= 2 ? pts : [e.section.fromLatLon, e.section.toLatLon], 70, 170);
    }
  }

  function renderHistoryListCard() {
    const open = hist.entries.filter(e => hist.mod.stateInYear(e, state.year)).sort((a, b) => b.openYear - a.openYear);
    const esc = hist.mod.esc;
    const rows = open.map(e => {
      const st = hist.mod.stateInYear(e, state.year);
      const yr = st === 'partial' ? `${e.openYear} (part)` : String(e.fullYear ?? e.openYear);
      return `<div class="dest-row" data-hist-row="${esc(e.id)}" role="button" tabindex="0">
        <div><div style="font-weight:700">${esc(hist.mod.displayName(e))}</div><div style="font-size:9.5px;color:var(--text-3)">${esc(hist.mod.typeLabel(e.type))}${e.slip > 0 ? ` · +${e.slip} yr${e.slip === 1 ? '' : 's'} late` : ''}</div></div>
        <div class="mono" style="font-weight:800;color:var(--c-upgraded);flex-shrink:0">${esc(yr)}</div></div>`;
    }).join('');
    sbBody.insertAdjacentHTML('afterbegin', `<div class="card hist-list">
      <div class="card-title"><span style="color:var(--c-upgraded)">Completed by ${state.year}</span><span class="mono" style="color:var(--text-3)">${open.length} / ${hist.entries.length}</span></div>
      ${open.length ? `<div style="display:flex;flex-direction:column;gap:5px">${rows}</div>` : `<div style="font-size:11px;color:var(--text-2)">No project in the history data had opened by ${state.year}.</div>`}
      <div style="font-size:9.5px;color:var(--text-3);margin-top:6px">Sourced openings drawn on today's lines. The cards below are the 2026 network.</div>
    </div>`);
    sbBody.querySelectorAll('[data-hist-row]').forEach(r => {
      const go = () => selectHistory(r.dataset.histRow, true);
      r.addEventListener('click', go);
      r.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); } });
    });
  }

  function renderHistoryInspector(e) {
    sbBody.innerHTML = hist.mod.historyCardHtml(e, { corridorLabel, nowYear: state.year });
    // Never an approximate line: the card says what the map shows.
    const onLine = (e.corridors || []).some(c => CORRIDOR_BY_ID[c]);
    const note = historySections(e).length
      ? `<div class="hist-legend"><span><span class="hl-line"></span> Bright: the whole Hubs line, in its speed colour</span><span><span class="hl-built"></span> Green: ${(e.sections || []).length ? `the sections open by ${state.year}` : 'the part this project built'}</span></div>`
      : (e.sections || []).length
      ? `<div class="hist-nosec">No section of this project had opened by ${state.year}.${onLine ? ' The whole Hubs line is highlighted.' : ''}</div>`
      : e.sectionsDisjoint
      ? `<div class="hist-nosec">Exact sections not drawn: the built pieces are separate stretches between ${hist.mod.esc(e.section.from)} and ${hist.mod.esc(e.section.to)}.${onLine ? ' The whole Hubs line is highlighted.' : ''}</div>`
      : `<div class="hist-nosec">Section not drawn: it does not resolve on a Hubs line, so the map shows a pin at its location.${onLine ? ' The whole Hubs line is highlighted.' : ''}</div>`;
    sbBody.querySelector('.hist-card')?.insertAdjacentHTML('beforeend', note);
    sbBody.querySelectorAll('[data-edge]').forEach(row => row.addEventListener('click', () => selectCorridor(row.dataset.edge)));
    const done = e.fullYear ?? e.openYear;
    if (state.year < done) {
      sbBody.querySelector('.hist-card')?.insertAdjacentHTML('beforeend',
        `<button id="btn-hist-jump" type="button" class="chip-btn active" style="width:100%;justify-content:center;margin-top:8px">⏩ Jump timeline to ${done}</button>`);
      document.getElementById('btn-hist-jump')?.addEventListener('click', () => setYear(done));
    }
  }

  function selectProject(projectId, zoom = true) {
    const p = PROJECT_BY_ID[projectId];
    if (!p) return;
    if (state.selectedProjectId !== projectId) pushBack();
    state.selectedHistoryId = null;
    syncHistoryMarks();
    state.selectedProjectId = projectId;
    state.originId = null;
    state.destId = null;
    state.selectedCorridorId = null;
    syncDropdowns();
    dismissCard();
    document.body.classList.remove('sidebar-closed');
    renderMap();
    if (zoom) {
      const pts = [];
      for (const ef of p.effects) {
        const c = CORRIDOR_BY_ID[ef.edgeId];
        if (!c) continue;
        const a = CITY_BY_ID[c.from], b = CITY_BY_ID[c.to];
        if (a) pts.push([a.lat, a.lon]);
        if (b) pts.push([b.lat, b.lon]);
      }
      if (!pts.length && p.id === 'koralm') pts.push([47.07, 15.42], [46.62, 14.31]);
      if (pts.length) zoomToCoords(pts, 130);
    }
  }

  function toggleProjectsSpotlight() {
    state.projectsSpotlight = !state.projectsSpotlight;
    if (state.projectsSpotlight) {
      state.originId = null;
      state.destId = null;
      state.selectedCorridorId = null;
      state.selectedProjectId = null;
      syncDropdowns();
    }
    const btn = document.getElementById('btn-proj-spotlight');
    if (btn) btn.classList.toggle('active', state.projectsSpotlight);
    renderMap();
  }

  function selectPair(fromId, toId, zoom = true) {
    if (state.selectedProjectId || state.selectedHistoryId || state.projectsSpotlight) pushBack();
    state.selectedHistoryId = null;
    syncHistoryMarks();
    state.selectedProjectId = null;
    state.projectsSpotlight = false;
    document.getElementById('btn-proj-spotlight')?.classList.remove('active');
    state.originId = fromId;
    state.destId = toId;
    // Check if there is a direct corridor between them
    const direct = CORRIDORS.find(c =>
      (c.from === fromId && c.to === toId) || (c.from === toId && c.to === fromId)
    );
    state.selectedCorridorId = direct ? direct.id : null;
    syncDropdowns();
    renderMap();
    if (zoom) {
      const a = CITY_BY_ID[fromId], b = CITY_BY_ID[toId];
      if (a && b) zoomToCoords([[a.lat, a.lon], [b.lat, b.lon]], 140);
    }
  }

  function syncDropdowns() {
    selOrigin.value = state.originId || '';
    selDest.value = state.destId || '';
  }

  // Tooltips & Toasts
  // The subject of the open tooltip, so renderMap can rebuild it for the year on screen.
  let tooltipSubject = null;
  // A tapped or clicked corridor pins its time card (while the panel is closed): it stays put, ignores hover, and a
  // tap on it opens the Hubs panel on that corridor. It goes away when the panel opens, on a tap or click on the
  // empty map, and on Escape.
  let cardPinned = false;
  // Hover cards are for a mouse only. A tap's emulated mouse events, a device without hover, or a phone whose panel
  // covers the map never show one (owner, 4 Dec: "when opening the hubs panel, the time card doesn't go away"); a
  // tap pins the time card instead (pinCorridorCard).
  let touchInput = false;
  window.addEventListener('pointerdown', ev => { touchInput = ev.pointerType === 'touch' || ev.pointerType === 'pen'; }, true);
  const noHover = () => !!(window.matchMedia && window.matchMedia('(hover: none)').matches);
  function hoverCardsOff() {
    return cardPinned || mapGesture || touchInput || noHover()
      || (isPhoneLayout() && !document.body.classList.contains('sidebar-closed'));
  }
  function showCorridorTooltip(ev, e) {
    if (hoverCardsOff()) return; // nor while a finger or the mouse moves the map
    tooltipSubject = { kind: 'corridor', id: e.id };
    tooltip.innerHTML = corridorTooltipHtml(e, speedCompact(e.id));
    tooltip.style.display = 'block';
    moveTooltip(ev);
  }

  function pinCorridorCard(ev, edgeId) {
    if (!document.body.classList.contains('sidebar-closed')) { cardPinned = false; return; }
    const e = lastNet && lastNet.edges[edgeId];
    if (!e) return;
    cardPinned = true;
    tooltipSubject = { kind: 'corridor', id: edgeId };
    tooltip.innerHTML = corridorTooltipHtml(e, speedCompact(e.id)) + TIME_CARD_CUE_HTML;
    tooltip.classList.add('pinned');
    tooltip.setAttribute('role', 'button');
    tooltip.setAttribute('tabindex', '0');
    tooltip.setAttribute('aria-label', `Open the Hubs panel on ${CITY_BY_ID[e.from].name} – ${CITY_BY_ID[e.to].name}`);
    tooltip.style.display = 'block';
    placeTooltip(ev.clientX, ev.clientY);
  }

  function showCityTooltip(ev, city, reachMin, baseMin) {
    if (hoverCardsOff()) return;
    tooltipSubject = { kind: 'city', id: city.id };
    tooltip.innerHTML = cityTooltipHtml(city, state.originId, reachMin, baseMin);
    tooltip.style.display = 'block';
    moveTooltip(ev);
  }

  // After a re-render the hovered or tapped element is gone, so its mouseleave never fires: rebuild the open
  // tooltip from the new network (new year, scenario or origin), or close it when its subject is gone.
  function refreshTooltip(net, reachData, baseReachData) {
    if (!tooltipSubject || tooltip.style.display !== 'block') return;
    if (!cardPinned && hoverCardsOff()) { dismissCard(); return; }
    let html = tooltipHtmlFor(tooltipSubject, net, { originId: state.originId, reachData, baseReachData });
    if (html != null && tooltipSubject.kind === 'corridor') html = corridorTooltipHtml(net.edges[tooltipSubject.id], speedCompact(tooltipSubject.id));
    if (html == null) { dismissCard(); return; }
    tooltip.innerHTML = cardPinned ? html + TIME_CARD_CUE_HTML : html;
  }

  // Beside the pointer, kept inside the window and above the timeline dock (measured, so a taller card fits too).
  function placeTooltip(cx, cy) {
    const w = tooltip.offsetWidth || 270, h = tooltip.offsetHeight || 100;
    const dock = document.getElementById('timeline-dock');
    const dockTop = dock && dock.getBoundingClientRect().height ? dock.getBoundingClientRect().top : window.innerHeight;
    const maxY = Math.max(8, Math.min(window.innerHeight, dockTop) - h - 8);
    // Never over the open panel (desktop: the card goes to the map side of it).
    const sb = document.getElementById('sidebar');
    const minX = !document.body.classList.contains('sidebar-closed') && sb && !isPhoneLayout() ? sb.getBoundingClientRect().right + 8 : 8;
    let x = Math.min(window.innerWidth - w - 8, Math.max(minX, cx + 14));
    let y = cy + 14;
    if (y > maxY) y = Math.max(8, Math.min(maxY, cy - h - 14));
    tooltip.style.left = `${Math.max(minX, x)}px`;
    tooltip.style.top = `${y}px`;
  }
  function moveTooltip(ev) { if (!cardPinned) placeTooltip(ev.clientX, ev.clientY); }
  function hideTooltip() { if (!cardPinned) dismissCard(); }
  function dismissCard() {
    cardPinned = false;
    tooltip.classList.remove('pinned');
    tooltip.removeAttribute('role');
    tooltip.removeAttribute('tabindex');
    tooltip.removeAttribute('aria-label');
    tooltip.style.display = 'none';
    tooltipSubject = null;
  }

  let toastTimer = null;
  function showToast(msg) {
    toastTxt.textContent = msg;
    toastEl.style.display = 'inline-flex';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.style.display = 'none'; }, 3400);
  }

  // =========================================================================
  // SIDEBAR INSPECTOR (Engineering Lab: the one view, with every card)
  // =========================================================================
  function renderSidebar(net, reachData, baseReachData, activeRoute, baseRoute) {
    // Update global honesty pill in header
    const hp = document.getElementById('honesty-pill');
    if (hist && state.year < YEAR_MIN) {
      hp.innerHTML = `<span class="honesty-dot proj"></span> ${state.year}: completed projects (sourced) · lines and times are 2026`;
    } else if (state.year === 2026) {
      hp.innerHTML = `<span class="honesty-dot"></span> 2026 baseline (curated)${servedWeek && servedWeek.week ? ` · times: ${servedWeek.week} timetable` : ''}`;
    } else {
      const scenLabel = scenarioLabel(state.scenario);
      hp.innerHTML = `<span class="honesty-dot proj"></span> ${fmtYear(state.year)} Projected Infrastructure (${scenLabel})`;
    }

    // Highlight active preset chips
    document.querySelectorAll('.preset-chip').forEach(ch => {
      const active = (ch.dataset.from === state.originId && ch.dataset.to === state.destId) ||
                     (ch.dataset.from === state.destId && ch.dataset.to === state.originId);
      ch.classList.toggle('active', active);
    });

    // CASE H: a completed project from the history data
    if (hist && state.selectedHistoryId && hist.byId.has(state.selectedHistoryId)) {
      renderHistoryInspector(hist.byId.get(state.selectedHistoryId));
      addBackBar();
      return;
    }

    // CASE P: Single Megaproject Deep-Dive Inspector
    if (state.selectedProjectId && PROJECT_BY_ID[state.selectedProjectId]) {
      renderProjectInspector(net, PROJECT_BY_ID[state.selectedProjectId]);
      addBackBar();
      return;
    }

    // CASE S: Megaprojects Spotlight Catalog
    if (state.projectsSpotlight) {
      renderProjectsSpotlightInspector(net);
      addBackBar();
      return;
    }

    // CASE A: Route / Corridor Selected (Origin + Destination)
    if (state.originId && state.destId && activeRoute) {
      renderRouteInspector(net, activeRoute, baseRoute);
      addBackBar();
      return;
    }

    // CASE A0: a pair with no time: before the week loads (loading / failed), or a pair whose own direct line has no
    // time (its status, never a detour), or a pair no measured line joins.
    if (state.originId && state.destId && state.destId !== state.originId && !activeRoute) {
      // A direct line keeps its whole inspector (facts, projects), with its status or the loading line in place of a time.
      const direct = Object.values(net.edges).find(e => (e.from === state.originId && e.to === state.destId) || (e.to === state.originId && e.from === state.destId));
      if (direct) renderRouteInspector(net, { totalMin: null, hops: [{ from: state.originId, to: state.destId, edge: direct }] }, null);
      else renderNoTimeRouteInspector(reachData);
      addBackBar();
      return;
    }

    // CASE B0: a city selected before the week loads: no reach is computed without times.
    if (state.originId && !reachData) {
      sbBody.innerHTML = `<div class="card"><div class="card-title"><span>${CITY_BY_ID[state.originId].name} Reach (${fmtYear(state.year)})</span></div>${timesPendingHtml()}</div>`;
      bindTimesRetry();
      addBackBar();
      return;
    }

    // CASE B: Single City Selected (Reach Expansion Explorer)
    if (state.originId && reachData) {
      renderCityReachInspector(net, reachData, baseReachData);
      addBackBar();
      return;
    }

    // CASE C: Europe Overview Dashboard (before 2026: the projects completed by that year come first)
    renderOverviewInspector(net);
    if (hist && state.year < YEAR_MIN) renderHistoryListCard();
  }

  // The note every network-wide output carries, and the neutral loading / plain failure line shown instead of times.
  function networkNoteHtml() {
    const t = networkTimesNote();
    return t ? `<div class="net-times-note" style="font-size:10px;color:var(--text-3);margin-top:6px">${escHtml(t)}</div>` : '';
  }
  function timesPendingHtml() {
    const failed = document.body.classList.contains('times-failed');
    return `<div class="times-pending${failed ? ' failed' : ''}" style="font-size:11px;color:${failed ? 'var(--c-broken)' : 'var(--text-2)'};margin-top:4px">${escHtml(timesPendingText())}${failed ? ' <button type="button" class="chip-btn times-retry" data-times-retry>Retry</button>' : ''}</div>`;
  }
  function bindTimesRetry() {
    sbBody.querySelectorAll('[data-times-retry]').forEach(b => b.addEventListener('click', () => loadSpeed()));
  }

  function renderNoTimeRouteInspector(reachData) {
    const origin = CITY_BY_ID[state.originId];
    const dest = CITY_BY_ID[state.destId];
    const blocked = reachData && reachData.blockedBy ? reachData.blockedBy[dest.id] : null;
    const body = !servedWeek ? timesPendingHtml()
      : `<div class="route-status" style="font-size:12px;font-weight:700;color:var(--text-1);margin-top:4px">${escHtml(blocked ? edgeTimeLabel(blocked) : 'No time from the measured lines')}</div>
         ${networkNoteHtml()}`;
    sbBody.innerHTML = `
      <div class="card">
        <div class="card-title"><span>${origin.name} ↔ ${dest.name}</span></div>
        ${body}
      </div>`;
    bindTimesRetry();
  }

  function renderProjectInspector(net, p) {
    const openYr = scenarioYear(p, state.scenario);
    const effYr = state.year >= 2051 ? 2065 : state.year;
    const isOpen = isOpenBy(openYr, effYr);
    const wCol = projectWaveColor(p);
    const jumpYr = openYr === null ? null : Math.min(2051, openYr);

    sbBody.innerHTML = `
      <div class="card" style="border-color:${wCol}">
        <div class="card-title">
          <span style="color:${wCol}">Megaproject Deep-Dive</span>
          <div style="display:flex;gap:4px">
            <button class="chip-btn" id="btn-all-projs" style="padding:3px 7px;font-size:10px">✦ All 39</button>
          </div>
        </div>
        <div style="font-size:14px;font-weight:800;line-height:1.25">${projectDisplayName(p)}</div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;align-items:center">
          <span class="mono badge ${isOpen ? 'badge-up' : 'badge-slow'}">${projectYearBadge(openYr, isOpen, 'ACTIVE', 'OPENS', state.scenario, state.scenario === 'official' && officialIsDerived(p), p)}</span>
          <span class="badge badge-fast">${p.region}</span>
          ${fmtProjectCost(p) ? `<span class="mono" data-cost style="font-size:10.5px;color:var(--text-2);font-weight:700">${fmtProjectCost(p)}</span>` : ''}
        </div>
        ${hasText(p.summary) ? `<div style="font-size:11.5px;line-height:1.48;color:var(--text-1);margin-top:8px">${p.summary}</div>` : ''}
        ${hasText(p.status2026) ? `<div style="font-size:10.5px;color:var(--text-2);margin-top:6px;padding:6px 8px;background:var(--ui-bg);border-radius:8px;border:1px solid var(--ui-border)">
          <strong style="color:var(--text-1)">Late-2026 Status:</strong> ${p.status2026}
        </div>` : ''}
        ${!isOpen && openYr !== null ? `<button id="btn-jump-open" type="button" class="chip-btn active" style="width:100%;justify-content:center;margin-top:8px">⏩ Jump Map Timeline to ${fmtYear(openYr)} to Watch Upgrade</button>` : ''}
        ${renderLinksHtml(p)}
      </div>

      <div class="card">
        <div class="card-title">
          <span>Timeline</span>
          <span class="mono" style="color:var(--text-3)">2026 → 2050+</span>
        </div>
        <div class="mono est-line" style="font-size:10px;color:var(--text-2);display:flex;flex-wrap:wrap;gap:2px 10px;justify-content:space-between">
          ${estimateLineHtml(p, '')}
        </div>
        ${officialIsDerived(p) ? `<div class="derived-note" style="font-size:10px;color:var(--text-3);margin-top:4px">Official date derived, not announced: ${factMethod(p, 'officialYear') || 'derived from its sources'}</div>` : ''}
        ${renderTimelineBar(p)}
        <div class="est-panel">${estimatePanelHtml(p)}</div>
      </div>

      ${p.effects.length ? `
        <div class="card">
          <div class="card-title">Corridors Upgraded by This Project</div>
          <div style="display:flex;flex-direction:column;gap:5px">
            ${p.effects.map((ef, ei) => projectEffectRowHtml(p, ef, ei, net.edges[ef.edgeId])).join('')}
          </div>
        </div>
      ` : ''}

      ${projectConflictsCardHtml(p)}

      <div class="card">
        <div class="card-title">Learn More &amp; Primary Sources</div>
        <div style="font-size:10.5px;color:var(--text-2)">Cited basis: ${p.source}</div>
        ${renderLinksHtml(p)}
      </div>
    `;

    const merged = hist && hist.byId.get(p.id);
    if (merged) {
      sbBody.insertAdjacentHTML('beforeend', hist.mod.historyCardHtml(merged, { corridorLabel, nowYear: state.year, compact: true }));
    }
    document.getElementById('btn-all-projs').addEventListener('click', () => {
      state.selectedProjectId = null;
      state.projectsSpotlight = true;
      document.getElementById('btn-proj-spotlight')?.classList.add('active');
      resetView();
      renderMap();
    });
    document.getElementById('btn-jump-open')?.addEventListener('click', () => setYear(jumpYr));
    sbBody.querySelectorAll('[data-edge]').forEach(row => {
      row.addEventListener('click', () => selectCorridor(row.dataset.edge));
    });
    sbBody.querySelectorAll('[data-focus-proj]').forEach(btn => {
      btn.addEventListener('click', () => selectProject(btn.dataset.focusProj, true));
    });
  }

  function renderProjectsSpotlightInspector(net) {
    const sorted = [...PROJECTS].sort((a, b) => compareYears(scenarioYear(a, state.scenario), scenarioYear(b, state.scenario)));
    const near = sorted.filter(p => isOpenBy(scenarioYear(p, state.scenario), 2030)).length;
    const mid = sorted.filter(p => { const y = scenarioYear(p, state.scenario); return y !== null && y >= 2031 && y <= 2039; }).length;
    const late = sorted.filter(p => { const y = scenarioYear(p, state.scenario); return y !== null && y >= 2040; }).length;
    const disputed = sorted.filter(p => scenarioYear(p, state.scenario) === null && officialConflictText(p)).length;
    const undated = sorted.filter(p => scenarioYear(p, state.scenario) === null).length - disputed;

    sbBody.innerHTML = `
      <div class="card">
        <div class="card-title">
          <span>✦ Megaprojects Spotlight</span>
        </div>
        <div class="kpi-grid">
          <div class="kpi-box"><div class="kpi-lbl">2026–30</div><div class="kpi-val mono" style="color:#10b981">${near}</div><div class="kpi-sub">Near-term</div></div>
          <div class="kpi-box"><div class="kpi-lbl">2031–39</div><div class="kpi-val mono" style="color:#22d3ee">${mid}</div><div class="kpi-sub">Mid-term</div></div>
          <div class="kpi-box"><div class="kpi-lbl">2040–50+</div><div class="kpi-val mono" style="color:#c084fc">${late}</div><div class="kpi-sub">Long-term</div></div>
        </div>
        ${undated ? `<div class="mono" data-undated-count="${undated}" style="font-size:10px;color:var(--text-3);margin-top:6px">${undated} with ${OPENING_DATE_UNKNOWN}</div>` : ''}
        ${disputed ? `<div class="mono" data-disputed-count="${disputed}" style="font-size:10px;color:var(--text-3);margin-top:2px">${disputed} where sources disagree on the opening date</div>` : ''}
        <button id="btn-open-roadmap" type="button" class="chip-btn active" style="width:100%;justify-content:center;margin-top:8px">Open Full Visual Timeline Roadmap (39)</button>
      </div>

      <div class="card">
        <div class="card-title">Click Any Project to Inspect &amp; Zoom</div>
        <div style="display:flex;flex-direction:column;gap:5px">
          ${sorted.map(p => {
            const yr = scenarioYear(p, state.scenario);
            const col = projectWaveColor(p);
            return `
              <div class="dest-row" data-proj="${p.id}">
                <div style="min-width:0">
                  <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${projectDisplayName(p)}</div>
                  <div style="font-size:9.5px;color:var(--text-3)">${joinParts(p.region, fmtProjectCost(p), `${SCENARIO_SHORT.official} ${fmtOfficial(p)} / ${SCENARIO_SHORT.p80} ${fmtEstimate(p, 'p80')}`)}</div>
                </div>
                <span class="mono badge" style="background:rgba(148,163,184,0.14);color:${col};flex-shrink:0">${fmtScenarioYear(p, state.scenario)}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    document.getElementById('btn-open-roadmap').addEventListener('click', () => { renderProjectsDialog(); document.getElementById('projects-dialog').showModal(); });
    sbBody.querySelectorAll('[data-proj]').forEach(row => {
      row.addEventListener('click', () => selectProject(row.dataset.proj, true));
    });
  }

  function renderOverviewInspector(net) {
    const allEdges = Object.values(net.edges);
    const brokenNow = allEdges.filter(e => e.curBroken).length;
    const brokenBase = CORRIDORS.filter(c => c.broken).length;
    // C2: speeds and rankings use measured lines only: the same set (lines with a served-week time) now and in 2026.
    const timed = allEdges.filter(e => !e.curBroken && Number.isFinite(e.avgSpeed) && Number.isFinite(e.baseAvgSpeed));
    const hsrNow = allEdges.filter(e => !e.curBroken && Number.isFinite(e.avgSpeed) && e.avgSpeed >= 175).length;
    const avgSpd = timed.length ? Math.round(timed.reduce((s, e) => s + e.avgSpeed, 0) / timed.length) : null;
    const avgBase = timed.length ? Math.round(timed.reduce((s, e) => s + e.baseAvgSpeed, 0) / timed.length) : null;
    const ready = !!servedWeek;

    let html = `
      <div class="kpi-grid">
        <div class="kpi-box">
          <div class="kpi-lbl">Avg Link Speed</div>
          <div class="kpi-val mono" style="color:var(--accent)">${ready && avgSpd !== null ? `${avgSpd} <span style="font-size:10px">km/h</span>` : '…'}</div>
          <div class="kpi-sub">${!ready ? 'Train times' : avgSpd > avgBase ? `+${avgSpd - avgBase} vs 2026` : '2026 baseline'}</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-lbl">Broken Links</div>
          <div class="kpi-val mono" style="color:${brokenNow === 0 ? 'var(--c-upgraded)' : 'var(--c-broken)'}">${brokenNow} / ${brokenBase}</div>
          <div class="kpi-sub">${brokenBase - brokenNow} healed</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-lbl">Projects Open</div>
          <div class="kpi-val mono" style="color:var(--c-upgraded)">${net.activeProjects.length} / ${PROJECTS.length}</div>
          <div class="kpi-sub">${ready ? `${hsrNow} HSR links` : 'Train times'}</div>
        </div>
      </div>
      ${ready ? networkNoteHtml() : timesPendingHtml()}

      <div class="card">
        <div class="card-title">Effective Speed Scale <span style="font-weight:600;color:var(--text-3)">Avg km/h First</span></div>
        <div class="legend-grid">
          <div class="leg-item"><span class="leg-swatch" style="height:3.5px;background:var(--c-spd-1)"></span>175+ km/h True HSR</div>
          <div class="leg-item"><span class="leg-swatch" style="height:3px;background:var(--c-spd-2)"></span>135–174 Fast HSR</div>
          <div class="leg-item"><span class="leg-swatch" style="height:2.3px;background:var(--c-spd-3)"></span>100–134 Intercity</div>
          <div class="leg-item"><span class="leg-swatch dashed"></span>&lt;100 Slow / Pass</div>
          <div class="leg-item"><span class="leg-swatch broken"></span>Broken / Gap</div>
          <div class="leg-item"><span class="leg-swatch opened"></span>Project open, gap unconfirmed</div>
          <div class="leg-item"><span class="sleg-halo"></span>Upgraded Halo</div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">
          Key European Corridors
          <span style="font-weight:600;color:var(--text-3)">Click to inspect</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:5px">
          ${FEATURED_PAIRS.map(fp => {
            const a = CITY_BY_ID[fp.from].short || CITY_BY_ID[fp.from].name;
            const b = CITY_BY_ID[fp.to].short || CITY_BY_ID[fp.to].name;
            // No times yet, or this pair has none (its own line's status, never a detour): no time on the row.
            const rNow = ready ? computeShortestPaths(fp.from, net.edges) : null;
            const pNow = rNow ? rNow.getPath(fp.to) : null;
            if (!pNow) {
              const blocked = rNow && rNow.blockedBy[fp.to];
              const why = !ready ? timesPendingText() : blocked ? edgeTimeLabel(blocked) : 'No time from the measured lines';
              return `
              <div class="dest-row" data-pair="${fp.from}|${fp.to}">
                <div>
                  <div style="font-weight:700">${a} ↔ ${b}</div>
                  <div style="font-size:10px;color:var(--text-3)">${fp.tag}</div>
                </div>
                <div class="pair-status" style="text-align:right;font-size:9.5px;color:var(--text-3);max-width:50%">${escHtml(why)}</div>
              </div>`;
            }
            const pBase = computeShortestPaths(fp.from, baseNet2026.edges).getPath(fp.to);
            const saved = pBase ? Math.max(0, pBase.totalMin - pNow.totalMin) : 0;
            const hasBroken = pNow.hops.some(h => h.edge.curBroken);
            return `
              <div class="dest-row" data-pair="${fp.from}|${fp.to}">
                <div>
                  <div style="font-weight:700">${a} ↔ ${b}</div>
                  <div style="font-size:10px;color:var(--text-3)">${fp.tag}</div>
                </div>
                <div style="text-align:right">
                  <div class="mono" style="font-weight:800;color:${hasBroken ? 'var(--c-broken)' : (saved >= 15 ? 'var(--c-upgraded)' : 'var(--text-1)')}">${fmtTime(pNow.totalMin)}</div>
                  ${saved >= 10
                    ? `<div class="mono" style="font-size:9.5px;color:var(--c-upgraded)">−${fmtTime(saved)} vs 2026</div>`
                    : `<div style="font-size:9.5px;color:var(--text-3)">${hasBroken ? 'Transfer / broken' : (pNow.hops.length === 1 ? 'Direct' : `${pNow.hops.length - 1} hub hop`)}</div>`}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    {
      const nextUp = PROJECTS
        .map(p => ({ p, yr: scenarioYear(p, state.scenario) }))
        .filter(x => x.yr > (state.year >= 2051 ? 2065 : state.year))
        .sort((a, b) => a.yr - b.yr)
        .slice(0, 4);
      html += `
        <div class="card">
          <div class="card-title">Next Milestones (${scenarioLabel(state.scenario)})</div>
          <div style="display:flex;flex-direction:column;gap:6px;font-size:11px">
            ${nextUp.length ? nextUp.map(({ p, yr }) => `
              <div class="dest-row" data-proj="${p.id}" style="padding:5px 7px">
                <span style="font-weight:700;color:var(--text-1)">${projectDisplayName(p)}</span>
                <span class="mono badge badge-up" style="flex-shrink:0">${fmtScenarioYear(p, state.scenario)}</span>
              </div>
            `).join('') : `<div style="color:var(--c-upgraded);font-weight:700">All ${PROJECTS.length} tracked European megaprojects are active in this scenario!</div>`}
          </div>
        </div>
      `;
    }

    sbBody.innerHTML = html;
    bindTimesRetry();
    sbBody.querySelectorAll('[data-pair]').forEach(row => {
      row.addEventListener('click', () => {
        const [f, t] = row.dataset.pair.split('|');
        selectPair(f, t, true);
      });
    });
    sbBody.querySelectorAll('[data-proj]').forEach(row => {
      row.addEventListener('click', () => selectProject(row.dataset.proj, true));
    });
  }

  function renderCityReachInspector(net, reachData, baseReachData) {
    const origin = CITY_BY_ID[state.originId];
    const others = CITIES
      .filter(c => c.id !== origin.id && Number.isFinite(reachData.dist[c.id]))
      .map(c => ({
        city: c,
        now: reachData.dist[c.id],
        base: baseReachData.dist[c.id],
        // A saving needs a 2026 time too (a city reached only through a future project's line has none).
        saved: Number.isFinite(baseReachData.dist[c.id]) ? Math.max(0, baseReachData.dist[c.id] - reachData.dist[c.id]) : 0,
        path: reachData.getPath(c.id)
      }))
      .sort((a, b) => a.now - b.now);

    const under2 = others.filter(x => x.now <= 120).length;
    const under4 = others.filter(x => x.now <= 240).length;
    const under4Base = others.filter(x => x.base <= 240).length;
    const under6 = others.filter(x => x.now <= 360).length;
    const under6Base = others.filter(x => x.base <= 360).length;

    const biggestWinners = [...others].filter(x => x.saved >= 20).sort((a, b) => b.saved - a.saved).slice(0, 6);

    sbBody.innerHTML = `
      <div class="card">
        <div class="card-title">
          <span>${origin.name} Reach (${fmtYear(state.year)})</span>
        </div>
        <div class="kpi-grid">
          <div class="kpi-box">
            <div class="kpi-lbl">&lt; 2h Hubs</div>
            <div class="kpi-val mono" style="color:var(--reach-1)">${under2}</div>
            <div class="kpi-sub">Sprint reach</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-lbl">&lt; 4h Hubs</div>
            <div class="kpi-val mono" style="color:var(--reach-2)">${under4}</div>
            <div class="kpi-sub">${under4 > under4Base ? `+${under4 - under4Base} vs 2026` : 'Plane-killer'}</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-lbl">&lt; 6h Hubs</div>
            <div class="kpi-val mono" style="color:var(--reach-3)">${under6}</div>
            <div class="kpi-sub">${under6 > under6Base ? `+${under6 - under6Base} vs 2026` : 'Day-trip'}</div>
          </div>
        </div>
        <div style="font-size:10.5px;color:var(--text-2);margin-top:8px">
          Click any destination below (or on the map) to inspect the route and see how megaprojects ripple across it.
        </div>
        ${networkNoteHtml()}
      </div>

      ${biggestWinners.length ? `
        <div class="card">
          <div class="card-title">Biggest Ripple Gains from ${origin.name}</div>
          <div style="display:flex;flex-direction:column;gap:5px">
            ${biggestWinners.map(x => `
              <div class="dest-row" data-dest="${x.city.id}">
                <div style="display:flex;align-items:center;gap:7px">
                  <span class="dest-band" style="background:${reachColor(x.now)}"></span>
                  <span style="font-weight:700">${x.city.name}</span>
                </div>
                <div class="mono" style="font-size:11px">
                  <span style="color:var(--text-3);text-decoration:line-through;margin-right:4px">${fmtShortTime(x.base)}</span>
                  <strong style="color:var(--c-upgraded)">${fmtShortTime(x.now)}</strong>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="card">
        <div class="card-title">Fastest Connections from ${origin.name}</div>
        <div style="display:flex;flex-direction:column;gap:5px">
          ${others.slice(0, 16).map(x => `
            <div class="dest-row" data-dest="${x.city.id}">
              <div style="display:flex;align-items:center;gap:7px">
                <span class="dest-band" style="background:${reachColor(x.now)}"></span>
                <div>
                  <div style="font-weight:700">${x.city.name} <span style="color:var(--text-3);font-weight:500">${x.city.country}</span></div>
                  <div style="font-size:9.5px;color:var(--text-3)">${x.path.hops.length === 1 ? 'Direct corridor' : `${x.path.hops.length} legs via ${CITY_BY_ID[x.path.hops[0].to].short || CITY_BY_ID[x.path.hops[0].to].name}`}</div>
                </div>
              </div>
              <div class="mono" style="text-align:right">
                <div style="font-weight:800">${fmtTime(x.now)}</div>
                ${x.saved >= 10 ? `<div style="font-size:9.5px;color:var(--c-upgraded)">−${fmtTime(x.saved)}</div>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    sbBody.querySelectorAll('[data-dest]').forEach(row => {
      row.addEventListener('click', () => selectPair(origin.id, row.dataset.dest, true));
    });
  }

  function renderRouteInspector(net, route, baseRoute) {
    const origin = CITY_BY_ID[state.originId];
    const dest = CITY_BY_ID[state.destId];
    // A leg that only has a project's time has no distance: then the route's track distance and speed are not known.
    const totalDist = route.hops.every(h => Number.isFinite(h.edge.curDistKm)) ? route.hops.reduce((s, h) => s + h.edge.curDistKm, 0) : null;
    const straightKm = Math.round(haversineKm(origin, dest));
    // route.totalMin is null for a direct line with no time (its status shows instead; nothing is computed).
    const timed = Number.isFinite(route.totalMin);
    const avgSpd = totalDist !== null && timed ? Math.round(totalDist / (route.totalMin / 60)) : null;
    const straightSpd = timed ? Math.round(straightKm / (route.totalMin / 60)) : null;
    const saved = baseRoute ? Math.max(0, baseRoute.totalMin - route.totalMin) : 0;
    const isDirect = route.hops.length === 1;
    // Pick the headline bottleneck/megaproject leg (slowest in 2026 baseline, or explicitly clicked corridor)
    const primaryEdge = (state.selectedCorridorId && route.hops.find(h => h.edge.id === state.selectedCorridorId)?.edge)
      || route.hops.reduce((best, h) =>
        (!best || (h.edge.baseAvgSpeed ?? Infinity) < (best.baseAvgSpeed ?? Infinity)) ? h.edge : best
      , null);

    // Collect all unique megaprojects affecting ANY hop along this route!
    const routeProjects = [];
    const seenP = new Set();
    for (const h of route.hops) {
      for (const item of h.edge.allProjects) {
        if (!seenP.has(item.project.id)) {
          seenP.add(item.project.id);
          routeProjects.push(item);
        }
      }
    }
    routeProjects.sort((a, b) => a.openYear - b.openYear);

    const hasBroken = route.hops.some(h => h.edge.curBroken);
    const statusBadge = hasBroken
      ? `<span class="badge badge-broken">BROKEN / TRANSFER GAP</span>`
      : (saved >= 15
        ? `<span class="badge badge-up">UPGRADED (−${fmtTime(saved)})</span>`
        : (avgSpd === null ? '' : avgSpd >= 165 ? `<span class="badge badge-hsr">TRUE HSR</span>` : `<span class="badge badge-fast">INTERCITY</span>`));
    const oneDirLegs = route.hops.filter(h => h.edge.oneDirection && h.edge.timeSource === 'week').length;

    let html = `
      <div class="card">
        <div class="card-title">
          <span>${origin.name} ↔ ${dest.name}</span>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px">
          <div>
            ${timed ? `<div class="mono" style="font-size:22px;font-weight:900;line-height:1">${fmtTime(route.totalMin)}</div>`
              : !servedWeek ? timesPendingHtml()
              : `<div class="route-status" style="font-size:13px;font-weight:800;line-height:1.25">${escHtml(edgeTimeLabel(primaryEdge))}</div>`}
            ${oneDirLegs ? `<div class="one-dir" style="font-size:10px;color:var(--text-3);margin-top:2px">${isDirect ? ONE_DIRECTION_LABEL : `${oneDirLegs} leg${oneDirLegs === 1 ? '' : 's'}: ${ONE_DIRECTION_LABEL}`}</div>` : ''}
            <div style="font-size:10.5px;color:var(--text-2);margin-top:3px">
              ${saved >= 10
                ? `2026 baseline: <strong class="mono">${fmtTime(baseRoute.totalMin)}</strong> → <strong style="color:var(--c-upgraded)">${Math.round((saved / baseRoute.totalMin) * 100)}% faster</strong>`
                : joinParts(hasBroken ? 'No through train today' : isDirect ? 'Direct corridor' : `${route.hops.length} corridor segments`, totalDist !== null ? `${totalDist} km track (${straightKm} km direct)` : '')}
            </div>
          </div>
          ${statusBadge}
        </div>
        ${kpiGridHtml([
          avgSpd !== null ? `<div class="kpi-box">
            <div class="kpi-lbl">Average speed</div>
            <div class="kpi-val mono">${avgSpd} <span style="font-size:9.5px">km/h</span></div>
            ${straightSpd !== null ? `<div class="kpi-sub">As the crow flies: ${straightSpd} km/h</div>` : ''}
          </div>` : '',
          timed && baseRoute ? `<div class="kpi-box">
            <div class="kpi-lbl">2026 → ${fmtYear(state.year)}</div>
            <div class="kpi-val mono" style="color:${saved > 0 ? 'var(--c-upgraded)' : 'var(--text-2)'}">${saved > 0 ? `−${fmtShortTime(saved)}` : 'Same'}</div>
            ${routeProjects.length ? `<div class="kpi-sub">${routeProjects.filter(x => x.openYear <= (state.year >= 2051 ? 2065 : state.year)).length} of ${routeProjects.length} projects open</div>` : ''}
          </div>` : '',
          hasBroken ? '' : `<div class="kpi-box">
            <div class="kpi-lbl">Directness</div>
            <div class="kpi-val mono">${isDirect ? 'Direct' : `${route.hops.length - 1} change${route.hops.length === 2 ? '' : 's'}`}</div>
            ${isDirect ? `<div class="kpi-sub">${primaryEdge.countWithheld && primaryEdge.timeSource === 'week' ? COUNT_WITHHELD_TEXT : Number.isFinite(primaryEdge.freqDay) && primaryEdge.timeSource === 'week' ? `about ${primaryEdge.freqDay} trains/day` : ''}</div>` : ''}
          </div>`,
        ])}
      </div>
    `;
    // Owner, 24 Dec: the two paragraphs (why slow, projects) come first; the detail cards follow them.
    let detailHtml = `
      ${isDirect ? speedPanel(primaryEdge.id) : ''}

      <!-- Segment Breakdown (always shown in all 3 modes!) -->
      <div class="card">
        <div class="card-title">Corridor Legs ${route.hops.length > 1 ? '(Graph Ripple)' : ''}</div>
        <div style="display:flex;flex-direction:column;gap:5px">
          ${route.hops.map(h => {
            const e = h.edge;
            const fa = CITY_BY_ID[h.from].short || CITY_BY_ID[h.from].name;
            const tb = CITY_BY_ID[h.to].short || CITY_BY_ID[h.to].name;
            return `
              <div class="dest-row" data-edge="${e.id}" style="${e.id === primaryEdge.id ? 'border-color:var(--ui-border)' : ''}">
                <div>
                  <div style="font-weight:700">${fa} → ${tb}</div>
                  <div style="font-size:9.5px;color:var(--text-3)">${joinParts(Number.isFinite(e.avgSpeed) ? `${e.avgSpeed} km/h avg` : '', fmtEdgeMaxShort(e), Number.isFinite(e.curDistKm) ? `${e.curDistKm} km` : '')}</div>
                </div>
                <div class="mono" style="text-align:right">
                  <div style="font-weight:800;color:${edgeStrokeColor(e)}">${escHtml(edgeTimeLabel(e))}</div>
                  ${e.savedMin >= 5 ? `<div style="font-size:9.5px;color:var(--c-upgraded)">−${fmtTime(e.savedMin)}</div>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    // Engineering facts (C1b): only sourced line facts. The data carries no elevation profile and no separation score,
    // so neither is drawn. The speed and gradient sliders and the Davis estimate need a sourced top speed and ruling
    // grade; without them the lab is not shown. Missing facts are left out (one line says so when none is sourced).
    {
      const eng = primaryEdge.eng || {};
      const hasGrade = Number.isFinite(eng.maxGrade);
      const hasSpeed = Number.isFinite(primaryEdge.curMaxSpeed);
      const showLab = hasGrade && hasSpeed;
      const labSpeed = hasSpeed ? Math.max(80, primaryEdge.curMaxSpeed) : null;
      const physNow = showLab ? davisTelemetry(labSpeed, eng.maxGrade) : null;
      const physFlat = davisTelemetry(120, 0);
      const fromC = CITY_BY_ID[primaryEdge.from], toC = CITY_BY_ID[primaryEdge.to];
      const specs = [];
      // A broken line (no through train today) shows no top speed or "fit for" note: those describe track sections,
      // not a journey anyone can make now (owner, 24 Dec: Madrid–Lisbon read "fit for 300 km/h").
      const noTrainToday = !!primaryEdge.curBroken;
      if (!noTrainToday && fmtEdgeTopSpeed(primaryEdge)) specs.push(`<div class="eng-spec" data-top-speed="1"><span>Top Speed</span><strong class="mono">${fmtEdgeTopSpeed(primaryEdge)}</strong></div>`);
      if (hasGrade) specs.push(`<div class="eng-spec"><span>Ruling Grade</span><strong class="mono">${eng.maxGrade}%</strong></div>`);
      if (hasText(eng.gauge)) specs.push(`<div class="eng-spec"><span>Track Gauge</span><strong class="mono">${eng.gauge}</strong></div>`);
      if (hasText(eng.voltage)) specs.push(`<div class="eng-spec"><span>Electrification</span><strong class="mono">${String(eng.voltage).split(' / ').map((v, i, a) => `<span class="nw">${v}${i < a.length - 1 ? ' /' : ''}</span>`).join(' ')}</strong></div>`);
      if (hasText(eng.separation)) specs.push(`<div class="eng-spec"><span>Traffic Separation</span><strong>${eng.separation}</strong></div>`);
      if (Number.isFinite(eng.peakElevM)) specs.push(`<div class="eng-spec"><span>Highest point</span><strong class="mono">${eng.peakElevM} m</strong></div>`);
      if (Number.isFinite(eng.tunnelPct)) specs.push(`<div class="eng-spec"><span>In tunnel</span><strong class="mono">${eng.tunnelPct}%</strong></div>`);

      detailHtml += `
        <div class="card" id="eng-facts-card" style="border-color:var(--accent)">
          <div class="card-title">
            <span>Engineering Facts (${fromC.short || fromC.name}–${toC.short || toC.name})</span>
            ${hasGrade ? `<span class="mono" style="color:var(--accent)">${eng.maxGrade}% MAX</span>` : ''}
          </div>
          ${!noTrainToday && hasText(eng.profileNote) ? `<div style="font-size:10.5px;color:var(--text-2);line-height:1.4">${eng.profileNote}</div>` : ''}
          ${specs.length ? `<div class="eng-specs">${specs.join('')}</div>` : ''}
          ${!specs.length && (noTrainToday || !hasText(eng.profileNote)) ? `<div class="eng-empty" style="font-size:10.5px;color:var(--text-3)">No sourced engineering facts for this line yet.</div>` : ''}
          ${showLab ? `
          <div class="lab-sliders">
            <div>
              <div class="lab-sl-lbl"><span>Test Speed</span><strong id="lab-spd-val" class="mono">${labSpeed} km/h</strong></div>
              <input id="lab-spd-sl" type="range" min="80" max="350" step="10" value="${labSpeed}" aria-label="Simulated train speed km/h" />
            </div>
            <div>
              <div class="lab-sl-lbl"><span>Ruling Grade</span><strong id="lab-grd-val" class="mono">${eng.maxGrade.toFixed(1)}%</strong></div>
              <input id="lab-grd-sl" type="range" min="0" max="4.0" step="0.1" value="${eng.maxGrade.toFixed(1)}" aria-label="Simulated track gradient percent" />
            </div>
          </div>
          <div class="eng-specs">
            <div class="eng-spec"><span>Traction Power</span><strong id="lab-mw" class="mono">${physNow.elecMW} MW</strong></div>
            <div class="eng-spec"><span>Davis Energy</span><strong id="lab-kwh" class="mono">${physNow.kwhPerKm} kWh/km</strong></div>
          </div>
          <div id="lab-note" style="font-size:9.5px;color:var(--text-3);margin-top:6px">
            Davis physics estimate (8-car 420t electric): ~${physNow.whPerSeatKm} Wh/seat-km on ruling grade vs ${physFlat.kwhPerKm} kWh/km flat at 120 km/h (regen recovers 60–80% downhill).
          </div>` : ''}
        </div>
      `;
    }

    // Bottleneck "Why It's Fast/Slow" + PMF Charts + Sources
    {
      const boxCls = primaryEdge.curBroken ? 'broken' : (primaryEdge.upgraded ? 'upgraded' : '');
      // PR1 nulls unverified prose (19 corridors have none, Vienna–Budapest among them): the card appears only when
      // there is a sourced sentence or a status note, never as an empty heading or box.
      const showNote = hasText(primaryEdge.statusNote) && !!primaryEdge.upgraded;
      const lineName = `${CITY_BY_ID[primaryEdge.from].short || CITY_BY_ID[primaryEdge.from].name}–${CITY_BY_ID[primaryEdge.to].short || CITY_BY_ID[primaryEdge.to].name}`;
      // The write-ups load on the first line panel; the slots fill in place when they arrive (no full re-render).
      lineExplainEdge = primaryEdge;
      if (!lineWriteupsLoaded()) requestLineWriteups();
      // Section 1: why the line is slow (FC5's sourced paragraph). Before it lands, the corridor's short sourced note
      // (PR1) still shows, under the "still being researched" line.
      html += `
        <div class="card line-explain-card" data-section="slow">
          <div class="card-title">${LINE_SLOW_TITLE} <span style="color:var(--text-3)">${lineName}</span></div>
          <div class="why-box ${boxCls}" data-explain-slot="slowWhy" data-corridor="${primaryEdge.id}">${lineExplainSlotHtml(primaryEdge, 'slowWhy')}</div>
        </div>
      `;

      // Section 2: the projects to make it faster: FC4's paragraph, this year's status, then the line's real projects
      // (PROJECTS effects) with their dates and forecast labels.
      {
        html += `
          <div class="card line-explain-card" data-section="faster">
            <div class="card-title">
              ${LINE_FASTER_TITLE}
              <span style="color:var(--text-3)">${routeProjects.length ? `${routeProjects.length} project${routeProjects.length > 1 ? 's' : ''}` : lineName}</span>
            </div>
            <div class="why-box ${primaryEdge.upgraded ? 'upgraded' : ''}">
              <div data-explain-slot="fasterWhy" data-corridor="${primaryEdge.id}">${lineExplainSlotHtml(primaryEdge, 'fasterWhy')}</div>
              ${showNote ? `<p><strong style="color:var(--c-upgraded)">${fmtYear(state.year)} Status:</strong> ${primaryEdge.statusNote}</p>` : ''}
            </div>
            ${routeProjects.length ? '' : `<p class="line-no-projects" style="font-size:10.5px;color:var(--text-3)">No project on this line is listed.</p>`}
            <div class="line-projects" style="display:flex;flex-direction:column;gap:8px;margin-top:8px">
              ${routeProjects.map(({ project: p, openYear }) => {
                const effYr = state.year >= 2051 ? 2065 : state.year;
                const isOpen = isOpenBy(openYear, effYr);
                return `
                  <div style="background:var(--ui-bg);border:1px solid ${isOpen ? 'var(--c-upgraded)' : 'var(--ui-border)'};border-radius:10px;padding:8px 9px">
                    <div style="display:flex;justify-content:space-between;gap:6px;align-items:baseline">
                      <strong style="font-size:11.5px">${projectDisplayName(p)}</strong>
                      <span class="mono badge ${isOpen ? 'badge-up' : 'badge-slow'}">${projectYearBadge(openYear, isOpen, 'OPEN', '', state.scenario, state.scenario === 'official' && officialIsDerived(p), p)}</span>
                    </div>
                    ${hasText(p.summary) ? `<div style="font-size:10.5px;color:var(--text-2);margin-top:4px;line-height:1.4">${p.summary}</div>` : ''}
                    <div class="mono" style="font-size:9.5px;color:var(--text-3);margin-top:5px">
                      ${estimateLineHtml(p)}${fmtProjectCost(p) ? ` · ${fmtProjectCost(p)}` : ''}
                    </div>
                    <div class="est-panel">${estimatePanelHtml(p)}</div>
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-top:5px">
                      <span style="font-size:9.5px;color:var(--text-3)">Source: ${p.source}</span>
                      <button type="button" class="proj-card-btn" data-focus-proj="${p.id}">Focus on Map</button>
                    </div>
                    ${renderLinksHtml(p)}
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }
    }
    html += detailHtml;

    sbBody.innerHTML = html;
    bindTimesRetry();
    renderRoutePastCard(route);

    sbBody.querySelectorAll('[data-edge]').forEach(row => {
      row.addEventListener('click', () => selectCorridor(row.dataset.edge));
    });
    sbBody.querySelectorAll('[data-focus-proj]').forEach(btn => {
      btn.addEventListener('click', () => selectProject(btn.dataset.focusProj, true));
    });

    {
      const slSpd = document.getElementById('lab-spd-sl');
      const slGrd = document.getElementById('lab-grd-sl');
      const syncLab = () => {
        const s = Number(slSpd.value);
        const g = Number(slGrd.value);
        const p = davisTelemetry(s, g);
        document.getElementById('lab-spd-val').textContent = `${s} km/h`;
        document.getElementById('lab-grd-val').textContent = `${g.toFixed(1)}%`;
        document.getElementById('lab-mw').textContent = `${p.elecMW} MW`;
        document.getElementById('lab-kwh').textContent = `${p.kwhPerKm} kWh/km`;
        document.getElementById('lab-note').textContent =
          `Davis physics (8-car 420t @ ${s} km/h, ${g.toFixed(1)}% grade): ~${p.whPerSeatKm} Wh/seat-km (regen recovers 60–80% downhill).`;
      };
      if (slSpd && slGrd) {
        slSpd.addEventListener('input', syncLab);
        slGrd.addEventListener('input', syncLab);
      }
    }
  }

  // Smooth Train Animation Loop
  let lastFrameTs = 0;
  function animateFrame(ts) {
    if (!lastFrameTs) lastFrameTs = ts;
    const dt = Math.min(0.05, (ts - lastFrameTs) / 1000);
    lastFrameTs = ts;

    if (state.animateTrains && trainSprites.length && !mapGesture) {
      for (const tr of trainSprites) {
        if (tr.broken) {
          // Pause dramatically at midpoint border transfer!
          if (tr.pauseTimer > 0) {
            tr.pauseTimer -= dt;
          } else {
            const prevT = tr.t;
            tr.t += tr.speed * tr.dir * dt;
            if ((prevT < 0.5 && tr.t >= 0.5) || (prevT > 0.5 && tr.t <= 0.5)) {
              tr.t = 0.5;
              tr.pauseTimer = 1.1;
            }
          }
        } else {
          tr.t += tr.speed * tr.dir * dt;
        }
        if (tr.t >= 1) { tr.t = 1; tr.dir = -1; }
        if (tr.t <= 0) { tr.t = 0; tr.dir = 1; }
        const [x, y] = pointAlongPolyline(tr.pts, tr.t);
        tr.dot.setAttribute('cx', x.toFixed(1));
        tr.dot.setAttribute('cy', y.toFixed(1));
      }
    }
    requestAnimationFrame(animateFrame);
  }

  // Timeline Sync & Playback
  function syncSliderVisual() {
    yearSlider.value = String(state.year);
    yearSlider.style.setProperty('--attr-min', yearSlider.min || 2026);
    yearSlider.style.setProperty('--attr-max', yearSlider.max || 2051);
    yearSlider.style.setProperty('--control-value', state.year);
    document.body.classList.toggle('past-year', state.year < YEAR_MIN);
    yearSlider.setAttribute('aria-valuetext', `${fmtYear(state.year)} (${state.scenario})`);
    yearNum.textContent = fmtYear(state.year);
    yearTag.textContent = state.year < YEAR_MIN
      ? 'Completed projects'
      : state.year === 2026
      ? '2026 baseline'
      : scenarioLabel(state.scenario);
    if (yearPrev) yearPrev.disabled = state.year <= yearFloor;
    if (yearNext) yearNext.disabled = state.year >= YEAR_MAX;
    for (const t of yearTicks) {
      const on = Number(t.dataset.year) === state.year;
      t.classList.toggle('active', on);
      t.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  // The one year-change path: slider, ‹ › steps, milestone chips, play and deep links all come through here.
  function setYear(yr) {
    state.year = clampYear(yr);
    if (state.year === 2026 && !state.playing) state.evolutionFocus = false;
    syncSliderVisual();
    renderMap();
  }

  function scheduleNextPlayStep() {
    if (!state.playing) return;
    if (state.year >= 2051) {
      togglePlay();
      return;
    }
    // Adaptive pacing: linger 1750ms on years where megaprojects unlock so the eye absorbs the new lines, breeze 580ms on quiet years!
    const effCur = state.year >= 2051 ? 2065 : state.year;
    const openedThisYr = PROJECTS.some(p => {
      const y = scenarioYear(p, state.scenario);
      return state.year > 2026 && (state.year >= 2051 ? y >= 2051 : y === effCur);
    }) || (!!hist && state.year < YEAR_MIN && hist.entries.some(e => e.openYear === state.year || e.fullYear === state.year));
    const delayMs = state.year === 2026 ? 700 : (openedThisYr ? 1750 : 580);
    state.playTimer = setTimeout(() => {
      if (!state.playing) return;
      setYear(state.year + 1);
      scheduleNextPlayStep();
    }, delayMs);
  }

  function togglePlay() {
    state.playing = !state.playing;
    playBtn.textContent = state.playing ? '❚❚' : '▶';
    playBtn.setAttribute('aria-label', state.playing ? 'Pause timeline' : 'Play timeline');
    clearTimeout(state.playTimer);
    if (state.playing) {
      // Auto-enable Evolution Focus so unchanged tracks softly recede while improvements build up vividly!
      state.evolutionFocus = true;
      if (state.year >= 2051) {
        setYear(state.pastMode ? getYearFloor() : 2026);
      } else {
        renderMap();
      }
      scheduleNextPlayStep();
    } else {
      updateClearFocusBar();
    }
  }

  // Pan, Smooth Delta-Normalized Zoom & Click-Out Background Clear on SVG Stage
  const stage = document.getElementById('map-stage');
  let downMovedPx = 0;
  let downOnEmptyMap = false;

  // Two-finger pinch on touch screens: the map point under the fingers' midpoint stays under it.
  const touches = new Map();
  let pinch = null;
  const meet = view => {
    const rect = svgBox();
    const scale = Math.min(rect.width / view.w, rect.height / view.h);
    return { scale, offX: rect.left + (rect.width - view.w * scale) / 2, offY: rect.top + (rect.height - view.h * scale) / 2 };
  };
  const pair = () => { const [a, b] = [...touches.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; };
  stage.addEventListener('pointerdown', ev => {
    if (ev.pointerType !== 'touch') return;
    touches.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (touches.size !== 2) return;
    const p = pair(), m = meet(state.view);
    pinch = { d0: p.d, w0: state.view.w, ax: state.view.x + (p.mx - m.offX) / m.scale, ay: state.view.y + (p.my - m.offY) / m.scale };
    setMapGesture(true);
    state.dragging = false;
    state.dragStart = null;
    downOnEmptyMap = false;
  }, true);
  window.addEventListener('pointermove', ev => {
    if (!touches.has(ev.pointerId)) return;
    touches.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (!pinch || touches.size < 2) return;
    const p = pair();
    const w = Math.max(190, Math.min(PROJ.W * 1.25, pinch.w0 * pinch.d0 / p.d));
    const view = { x: 0, y: 0, w, h: (w / PROJ.W) * PROJ.H };
    const m = meet(view);
    state.view = { ...view, x: pinch.ax - (p.mx - m.offX) / m.scale, y: pinch.ay - (p.my - m.offY) / m.scale };
    updateViewBox();
  });
  const endTouch = ev => {
    if (!touches.delete(ev.pointerId)) return;
    if (pinch && touches.size < 2) {
      // The remaining finger does not resume panning, so the map does not jump.
      pinch = null;
      setMapGesture(false);
      state.dragging = false;
      state.dragStart = null;
    }
  };
  window.addEventListener('pointerup', endTouch);
  window.addEventListener('pointercancel', endTouch);

  stage.addEventListener('pointerdown', ev => {
    if (ev.button !== 0 || pinch) return;
    if (ev.target.closest('.city-group, .time-pill-g, .proj-pin-g')) return;
    downOnEmptyMap = !ev.target.closest('.rail-hit');
    downMovedPx = 0;
    state.dragging = true;
    state.dragStart = { x: ev.clientX, y: ev.clientY, vx: state.view.x, vy: state.view.y };
  });
  window.addEventListener('pointermove', ev => {
    if (!state.dragging || !state.dragStart || pinch) return;
    const pxDx = ev.clientX - state.dragStart.x;
    const pxDy = ev.clientY - state.dragStart.y;
    downMovedPx = Math.max(downMovedPx, Math.hypot(pxDx, pxDy));
    if (downMovedPx >= 5) setMapGesture(true);
    // The map is drawn letterboxed (preserveAspectRatio meet): one screen pixel is 1/scale map units both ways.
    const { scale } = meet(state.view);
    const dx = pxDx / scale;
    const dy = pxDy / scale;
    state.view.x = state.dragStart.vx - dx;
    state.view.y = state.dragStart.vy - dy;
    updateViewBox();
  });
  window.addEventListener('pointerup', () => {
    if (state.dragging && downOnEmptyMap && downMovedPx < 5) {
      // Clean click on empty map background -> return to All Rail view, and the time card goes away
      dismissCard();
      clearSelection(false);
    }
    state.dragging = false;
    state.dragStart = null;
    downOnEmptyMap = false;
    if (!pinch) setMapGesture(false);
  });
  // A cancelled touch (the browser took it over) ends the drag too, so labels and trains never stay paused.
  window.addEventListener('pointercancel', () => {
    if (pinch) return;
    state.dragging = false;
    state.dragStart = null;
    downOnEmptyMap = false;
    setMapGesture(false);
  });

  // Smooth exponential zoom tuned for both macOS trackpads (tiny pixel deltas) & discrete mouse wheels
  stage.addEventListener('wheel', ev => {
    ev.preventDefault();
    let dy = ev.deltaY;
    if (ev.deltaMode === 1) dy *= 18;        // line mode (Firefox/mouse)
    else if (ev.deltaMode === 2) dy *= 120;  // page mode
    const clamped = Math.max(-75, Math.min(75, dy));
    // Trackpad pinch sets ctrlKey=true with smaller deltas; standard 2-finger scroll gets ultra-smooth gentle rate
    const sensitivity = ev.ctrlKey ? 0.005 : 0.0016;
    const factor = Math.exp(clamped * sensitivity);
    const rect = svgBox();
    const mx = (ev.clientX - rect.left) / rect.width;
    const my = (ev.clientY - rect.top) / rect.height;
    const newW = Math.max(190, Math.min(PROJ.W * 1.25, state.view.w * factor));
    const newH = (newW / PROJ.W) * PROJ.H;
    state.view.x += (state.view.w - newW) * mx;
    state.view.y += (state.view.h - newH) * my;
    state.view.w = newW;
    state.view.h = newH;
    updateViewBox();
  }, { passive: false });

  // "Explore past projects" / "Back to present" (shown once the history data has loaded)
  document.getElementById('btn-past')?.addEventListener('click', () => { if (state.pastMode) exitPastMode(); else enterPastMode(); });

  // Wire floating "Show All Rail" button + Escape key shortcut
  document.getElementById('btn-clear-focus').addEventListener('click', () => clearSelection(false));
  window.addEventListener('keydown', ev => {
    if (ev.key === 'Escape') {
      const dlg = document.getElementById('projects-dialog');
      if (dlg && dlg.open) return;
      // Esc clears a selection first; with nothing selected it leaves past mode.
      const hadSelection = !!(state.originId || state.destId || state.selectedProjectId || state.selectedHistoryId || state.projectsSpotlight);
      dismissCard();
      if (!hadSelection && state.pastMode) { exitPastMode(); return; }
      clearSelection(false);
    }
  });

  // Populate Dropdowns, Presets & Projects Modal
  function initControls() {
    const sortedCities = [...CITIES].sort((a, b) => a.name.localeCompare(b.name));
    for (const c of sortedCities) {
      selOrigin.add(new Option(`${c.name} (${c.country})`, c.id));
      selDest.add(new Option(`${c.name} (${c.country})`, c.id));
    }

    selOrigin.addEventListener('change', () => {
      backStack.length = 0;
      state.originId = selOrigin.value || null;
      state.selectedCorridorId = null;
      if (!state.originId) state.destId = null;
      syncDropdowns();
      renderMap();
    });
    selDest.addEventListener('change', () => {
      backStack.length = 0;
      state.destId = selDest.value || null;
      state.selectedCorridorId = null;
      if (state.originId && state.destId) selectPair(state.originId, state.destId, true);
      else renderMap();
    });
    document.getElementById('btn-swap').addEventListener('click', () => {
      [state.originId, state.destId] = [state.destId, state.originId];
      syncDropdowns();
      renderMap();
    });

    // Quick preset strip (Naples-Rome, Milan-Zurich, Zurich-Berlin, Munich-Verona, Madrid-Lisbon...)
    const strip = document.getElementById('preset-strip');
    for (const fp of FEATURED_PAIRS.slice(0, 7)) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'preset-chip';
      btn.dataset.from = fp.from;
      btn.dataset.to = fp.to;
      btn.textContent = `${CITY_BY_ID[fp.from].short || CITY_BY_ID[fp.from].name}–${CITY_BY_ID[fp.to].short || CITY_BY_ID[fp.to].name}`;
      btn.addEventListener('click', () => selectPair(fp.from, fp.to, true));
      strip.appendChild(btn);
    }

    // Scenario Toggle
    const scenBtns = document.querySelectorAll('[data-scenario]');
    scenBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        state.scenario = btn.dataset.scenario;
        scenBtns.forEach(b => b.classList.toggle('active', b === btn));
        syncSliderVisual();
        renderMap();
      });
    });

    // Map Theme Toggle (updates <meta name="color-scheme"> per Modern Web Guidance)
    const metaCS = document.querySelector('meta[name="color-scheme"]');
    const themeBtns = document.querySelectorAll('[data-theme]');
    themeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        state.theme = btn.dataset.theme;
        document.body.classList.remove('theme-light', 'theme-blueprint');
        if (state.theme === 'light') {
          document.body.classList.add('theme-light');
          if (metaCS) metaCS.content = 'light';
        } else {
          if (state.theme === 'blueprint') document.body.classList.add('theme-blueprint');
          if (metaCS) metaCS.content = 'dark';
        }
        themeBtns.forEach(b => b.classList.toggle('active', b === btn));
      });
    });

    // Display Popover Controls (Pill mode, Trains, Halos, Terrain)
    const pillBtns = document.querySelectorAll('[data-pillmode]');
    pillBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        state.pillMode = btn.dataset.pillmode;
        pillBtns.forEach(b => b.classList.toggle('active', b === btn));
        renderMap();
      });
    });
    document.getElementById('chk-trains').addEventListener('change', ev => {
      state.animateTrains = ev.target.checked;
      renderMap();
    });
    document.getElementById('chk-halos').addEventListener('change', ev => {
      state.showUpgradeHalos = ev.target.checked;
      renderMap();
    });
    document.getElementById('chk-terrain').addEventListener('change', ev => {
      state.showTerrain = ev.target.checked;
      layerTerrain.style.display = state.showTerrain ? '' : 'none';
    });
    window.addEventListener('resize', scheduleCollisionLayout);
    // Progressive fallback for popover attribute on older browsers
    if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
      const btnD = document.getElementById('btn-display');
      const popD = document.getElementById('display-popover');
      btnD.addEventListener('click', () => popD.classList.toggle(':popover-open'));
    }

    // Sidebar Collapse (re-run label/pill collision solver as the 352px left zone opens/closes)
    const setSidebarClosed = (closed) => {
      if (!closed) dismissCard();
      document.body.classList.toggle('sidebar-closed', closed);
      scheduleCollisionLayout();
      setTimeout(scheduleCollisionLayout, 280);
    };
    document.getElementById('btn-close-sb').addEventListener('click', () => setSidebarClosed(true));
    document.getElementById('sidebar-open-btn').addEventListener('click', () => setSidebarClosed(false));
    // The pinned time card opens the panel on its corridor (the corridor is already selected by the tap).
    const openFromCard = () => {
      if (!cardPinned || !tooltipSubject || tooltipSubject.kind !== 'corridor') return;
      const id = tooltipSubject.id;
      if (state.selectedCorridorId !== id) selectCorridor(id);
      setSidebarClosed(false);
      sbBody.scrollTop = 0;
      // Phones scroll the whole sheet (hubs.css, HUB17), so the panel opens at its top there too.
      document.getElementById('sidebar').scrollTop = 0;
    };
    tooltip.addEventListener('click', ev => { ev.stopPropagation(); openFromCard(); });
    tooltip.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openFromCard(); } });

    // Share current view link
    document.getElementById('btn-share')?.addEventListener('click', async () => {
      const url = new URL(window.location.href);
      url.search = buildShareParams(state, { embed: document.body.classList.contains('embed-mode') }).toString();
      const href = url.toString();
      try {
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
      } catch (_) {}
      try {
        await navigator.clipboard.writeText(href);
        showToast('View link copied');
      } catch (_) {
        showToast('View link updated in address bar');
      }
    });

    // Zoom Buttons
    document.getElementById('zoom-in').addEventListener('click', () => {
      const nw = Math.max(220, state.view.w * 0.78), nh = (nw / PROJ.W) * PROJ.H;
      state.view.x += (state.view.w - nw) / 2; state.view.y += (state.view.h - nh) / 2;
      state.view.w = nw; state.view.h = nh; updateViewBox();
    });
    document.getElementById('zoom-out').addEventListener('click', () => {
      const nw = Math.min(PROJ.W * 1.15, state.view.w * 1.28), nh = (nw / PROJ.W) * PROJ.H;
      state.view.x += (state.view.w - nw) / 2; state.view.y += (state.view.h - nh) / 2;
      state.view.w = nw; state.view.h = nh; updateViewBox();
    });
    document.getElementById('zoom-reset').addEventListener('click', resetView);

    // Timeline Scrubber & Play
    yearSlider.addEventListener('input', () => setYear(yearSlider.value));
    yearPrev?.addEventListener('click', () => setYear(state.year - 1));
    yearNext?.addEventListener('click', () => setYear(state.year + 1));
    for (const t of yearTicks) t.addEventListener('click', () => setYear(t.dataset.year));
    playBtn.addEventListener('click', togglePlay);

    // Map key on phones: the Key chip opens and closes the speed bands (the desktop key is always shown).
    const keyBtn = document.getElementById('map-key-btn');
    keyBtn?.addEventListener('click', () => {
      const open = !document.body.classList.contains('key-open');
      document.body.classList.toggle('key-open', open);
      keyBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      keyBtn.classList.toggle('active', open);
      scheduleCollisionLayout();
    });

    // The dock grows to two or three rows on phones: publish its height so the Key sits just above it.
    const dock = document.getElementById('timeline-dock');
    // The Key and past buttons move with it, and the map labels treat them as obstacles: lay the labels out again
    // when the height changes (past mode grows the dock after the map has been drawn).
    let dockH = null;
    const publishDockHeight = () => {
      if (!dock) return;
      const h = Math.ceil(dock.getBoundingClientRect().height);
      document.documentElement.style.setProperty('--dock-h', `${h}px`);
      if (dockH !== null && h !== dockH) scheduleCollisionLayout();
      dockH = h;
    };
    publishDockHeight();
    if (dock && typeof ResizeObserver !== 'undefined') new ResizeObserver(publishDockHeight).observe(dock);

    // Visual Timeline Roadmap & Sources Native <dialog> Modal
    const dlg = document.getElementById('projects-dialog');
    const tbody = document.getElementById('proj-tbody');
    const dlgSearch = document.getElementById('dlg-search');
    let activeProjFilter = 'all';

    renderProjectsDialog = function renderProjectsDialogImpl() {
      const q = (dlgSearch?.value || '').trim().toLowerCase();
      const filtered = [...PROJECTS]
        .sort((a, b) => compareYears(a.officialYear, b.officialYear) || compareYears(a.p50Year, b.p50Year))
        .filter(p => {
          if (activeProjFilter === 'near' && !isOpenBy(p.officialYear, 2030)) return false;
          if (activeProjFilter === 'mid' && !(Number.isFinite(p.officialYear) && p.officialYear >= 2031 && p.officialYear <= 2039)) return false;
          if (activeProjFilter === 'late' && !(Number.isFinite(p.officialYear) && p.officialYear >= 2040)) return false;
          if (activeProjFilter === 'north-uk' && !['North & Baltics', 'West & UK', 'Nordics & UK'].includes(p.region)) return false;
          if (!['all','near','mid','late','north-uk'].includes(activeProjFilter) && p.region !== activeProjFilter) return false;
          if (q && !(p.name + ' ' + countriesLabel(p.countries) + ' ' + p.region + ' ' + (p.summary || '') + ' ' + (p.status2026 || '')).toLowerCase().includes(q)) return false;
          return true;
        });

      tbody.innerHTML = filtered.length ? filtered.map(p => `
        <tr>
          <td>
            <strong style="font-size:12px">${projectDisplayName(p)}</strong>
            <div style="font-size:10px;color:var(--text-3);margin-top:1px">${joinParts(p.region, fmtProjectCost(p))}</div>
            ${renderLinksHtml(p)}
          </td>
          <td>
            <div class="mono" style="font-size:10px;display:flex;justify-content:space-between;color:var(--text-2)">
              ${estimateLineHtml(p, '')}
            </div>
            ${renderTimelineBar(p)}
          </td>
          <td style="font-size:10.5px;color:var(--text-2);line-height:1.4">
            ${hasText(p.status2026) ? p.status2026 : ''}
            <div style="font-size:9.5px;color:var(--text-3);margin-top:3px">${p.source}</div>
          </td>
          <td style="text-align:right;white-space:nowrap">
            <button type="button" class="chip-btn active" data-dlg-map="${p.id}" style="padding:5px 8px;font-size:10px">Show on Map</button>
          </td>
        </tr>
      `).join('') : '<tr><td colspan="4" style="text-align:center;color:var(--text-3);padding:20px">No matching projects.</td></tr>';

      tbody.querySelectorAll('[data-dlg-map]').forEach(btn => {
        btn.addEventListener('click', () => {
          dlg.close();
          selectProject(btn.dataset.dlgMap, true);
        });
      });
    };

    document.querySelectorAll('[data-pfilter]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeProjFilter = btn.dataset.pfilter;
        document.querySelectorAll('[data-pfilter]').forEach(b => b.classList.toggle('active', b === btn));
        renderProjectsDialog();
      });
    });
    dlgSearch.addEventListener('input', () => renderProjectsDialog());
    renderProjectsDialog();

    document.getElementById('btn-proj-spotlight').addEventListener('click', toggleProjectsSpotlight);
    document.getElementById('btn-sources').addEventListener('click', () => { renderProjectsDialog(); dlg.showModal(); });
    // Light-dismiss fallback for browsers lacking closedby="any" (Modern Web Guidance)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dlg.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dlg.addEventListener('pointerdown', e => { pressedOutside = outside(e); });
      dlg.addEventListener('pointerup', e => { if (pressedOutside && outside(e)) dlg.close(); });
    }
  }

  // Boot (plus optional deep-link query params: ?year=2045&pair=munich,verona&origin=paris&theme=light&embed=1)
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    state.animateTrains = false;
    const chkT = document.getElementById('chk-trains');
    if (chkT) chkT.checked = false;
  }
  const qp = new URLSearchParams(window.location.search);
  if (qp.get('embed') === '1') {
    document.body.classList.add('embed-mode');
  }
  const hasDeepFocus = Boolean(qp.get('pair') || qp.get('origin') || qp.get('project'));
  // Phones start with the map, framed on the core hubs (phoneHomeView).
  const phoneLayout = window.matchMedia ? window.matchMedia('(max-width: 720px), (max-height: 500px)').matches : window.innerWidth <= 720;
  if (!hasDeepFocus && phoneLayout) {
    document.body.classList.add('sidebar-closed');
  }
  renderBasemap();
  initControls();
  updateViewBox();
  if (qp.get('theme')) {
    const tb = document.querySelector(`[data-theme="${qp.get('theme')}"]`);
    if (tb) tb.click();
  }
  // ?mode=clean|balanced|deep (old share links) is ignored: Engineering Lab is the one view and holds every card.
  if (qp.get('scenario')) {
    const sb = document.querySelector(`[data-scenario="${qp.get('scenario')}"]`);
    if (sb) sb.click();
  }
  if (qp.get('evo') === '1') { state.evolutionFocus = true; }
  if (qp.get('year')) {
    const qy = Math.round(Number(qp.get('year')));
    // A year before 2026 needs the history data: it is applied once that has loaded (loadHistory).
    if (Number.isFinite(qy) && qy < YEAR_MIN) pendingDeepLink.year = qy;
    state.year = Math.max(2026, Math.min(2051, Number(qp.get('year')) || 2026));
  }
  if (qp.get('hproject')) pendingDeepLink.hproject = qp.get('hproject');
  if (qp.get('past') === '1') pendingDeepLink.past = true;
  syncSliderVisual();
  if (qp.get('pill') && ['time','speed','off'].includes(qp.get('pill'))) {
    state.pillMode = qp.get('pill');
    document.querySelectorAll('[data-pillmode]').forEach(b => b.classList.toggle('active', b.dataset.pillmode === state.pillMode));
  }
  if (qp.get('pair')) {
    const [f, t] = qp.get('pair').split(',');
    if (CITY_BY_ID[f] && CITY_BY_ID[t]) selectPair(f, t, true);
    else renderMap();
  } else if (qp.get('origin') && CITY_BY_ID[qp.get('origin')]) {
    state.originId = qp.get('origin');
    syncDropdowns();
    renderMap();
  } else if (qp.get('project') && PROJECT_BY_ID[qp.get('project')]) {
    selectProject(qp.get('project'), true);
  } else if (qp.get('projects') === '1') {
    toggleProjectsSpotlight();
  } else if (qp.get('zoom') === 'alps') {
    zoomToCoords([[43.2, -0.8], [48.3, 16.5]], 55);
    renderMap();
  } else {
    if (phoneLayout) resetView(); else updateViewBox();
    renderMap();
  }
  if (qp.get('dialog') === '1') {
    renderProjectsDialog();
    document.getElementById('projects-dialog').showModal();
  }
  requestAnimationFrame(animateFrame);
  loadSpeed(); // after the first draw, never before it
  scheduleHistoryLoad();
}

if (typeof document !== 'undefined' && document.getElementById('vector-map')) {
  bootHubsApp();
}
