// One country table for the Hubs page: completed projects (hubs-history.js) and present and future projects
// (hubs-app.js, PROJECTS countries[]) use the same names. A code missing here is refused by the history checks and
// by the Hubs tests, never shown raw. Names follow the rest of the atlas (Great Britain, Czechia).
export const COUNTRY_NAMES = {
  AL: 'Albania', AT: 'Austria', BA: 'Bosnia and Herzegovina', BE: 'Belgium', BG: 'Bulgaria', BY: 'Belarus',
  CH: 'Switzerland', CZ: 'Czechia', DE: 'Germany', DK: 'Denmark', EE: 'Estonia', ES: 'Spain', FI: 'Finland',
  FR: 'France', GB: 'Great Britain', GR: 'Greece', HR: 'Croatia', HU: 'Hungary', IE: 'Ireland', IT: 'Italy',
  LI: 'Liechtenstein', LT: 'Lithuania', LU: 'Luxembourg', LV: 'Latvia', MD: 'Moldova', ME: 'Montenegro',
  MK: 'North Macedonia', NL: 'Netherlands', NO: 'Norway', PL: 'Poland', PT: 'Portugal', RO: 'Romania', RS: 'Serbia',
  SE: 'Sweden', SI: 'Slovenia', SK: 'Slovakia', TR: 'Turkey', UA: 'Ukraine', XK: 'Kosovo'
};

// "France / Spain": the record's countries in its own order. '' when it names none.
export function countriesLabel(codes) {
  return (Array.isArray(codes) ? codes : []).map(c => COUNTRY_NAMES[c]).filter(Boolean).join(' / ');
}

// "FR/ES": the short form for map labels when space is tight. Only known codes.
export function countryCodesLabel(codes) {
  return (Array.isArray(codes) ? codes : []).filter(c => COUNTRY_NAMES[c]).join('/');
}

// The name shown everywhere a project appears: "Italy · Naples–Bari AV/AC".
export function displayName(e) {
  const c = countriesLabel(e && e.countries);
  return c ? `${c} · ${e.name}` : String((e && e.name) ?? '');
}
