import{normalize}from'./atlas-core.js?v=937c7c3642f46010';
import{latinSpellings}from'./transliterate.js?v=5357c340306338b6';

// Canonical places are a display/lookup layer. Journey calls and rail geometry
// continue to use the original source station IDs and boarding locations.
export function stationMemberIds(station){return station?.memberIds?.length?[...new Set(station.memberIds)]:station?.id?[station.id]:[];}
export function stationSources(station){return station?.sources?.length?[...new Set(station.sources)]:station?.source?[station.source]:[];}
export function stationSourceSelected(station,state={}){return !state.sources||stationSources(station).some(source=>state.sources.has(source));}
export function stationSourceLabel(station,sourceName){return stationSources(station).map(sourceName).join(' · ');}
// Built on first search, not for all 44,000 stations while the map is loading.
// Names in Cyrillic or Greek also carry their Latin spellings (transliterate.js).
export function stationSearchText(station){
  if(station._search)return station._search;
  const names=[station._name||normalize(station.name),...(station.aliases||[]).map(normalize)];
  return station._search=[...names,...names.flatMap(latinSpellings),normalize(station.country)].join(' ');
}

// Boarding modes come from explicit source evidence. Identical stop names can
// still describe different places to board, especially a replacement bus.
export function stationBoardingAreas(station){
  const categories={rail:'Rail platforms',temporary_replacement_bus:'Replacement bus stops'},seen=new Set(),areas=[];
  for(const area of station?.boardingAreas||[]){
    const name=typeof area==='string'?area.trim():typeof area?.name==='string'?area.name.trim():'';
    if(!name)continue;
    const category=Object.hasOwn(categories,area?.serviceMode)?categories[area.serviceMode]:'',key=JSON.stringify([name,category]);
    if(seen.has(key))continue;seen.add(key);areas.push({name,category});
  }
  return areas;
}

export class StationCatalog{
  constructor(){this.version=0;this.sourceStations=new Map();this.canonicalStations=new Map();this.memberStations=new Map();this.displayPositions=new Map();this.originalPositions=new Map();}
  restorePosition(row){
    const original=this.originalPositions.get(row);if(!original)return;
    row.lon=original.lon;row.lat=original.lat;
    if(original.hadSourcePoint)row.sourceOriginalPosition=original.sourcePoint;else delete row.sourceOriginalPosition;
    this.originalPositions.delete(row);
  }
  displayPosition(row,mapping){
    if(!mapping||row.lon!==mapping.sourceOriginalPosition[0]||row.lat!==mapping.sourceOriginalPosition[1])return;
    this.originalPositions.set(row,{lon:row.lon,lat:row.lat,hadSourcePoint:Object.hasOwn(row,'sourceOriginalPosition'),sourcePoint:row.sourceOriginalPosition});
    row.sourceOriginalPosition=[...mapping.sourceOriginalPosition];[row.lon,row.lat]=mapping.displayPosition;
  }
  sourcePosition(station){
    const mapping=this.displayPositions.get(station.id),identity=station.sourceNativeIdentity;
    if(mapping&&station.source===mapping.source&&(!identity||['source','snapshotId','sourceStationId'].every(key=>identity[key]===mapping.nativeIdentity[key])))this.displayPosition(station,mapping);
  }
  canonicalPosition(station){
    const members=station.memberIds;if(!Array.isArray(members)||members.length!==1)return;
    const source=this.sourceStations.get(members[0]);if(!source||!this.originalPositions.has(source))return;
    this.displayPosition(station,this.displayPositions.get(source.id));
  }
  setDisplayPositions(positions){
    const changed=this.originalPositions.size>0;
    for(const row of this.originalPositions.keys())this.restorePosition(row);
    this.displayPositions=new Map(positions.map(row=>[row.id,row]));
    for(const row of this.sourceStations.values())this.sourcePosition(row);
    for(const row of this.canonicalStations.values())this.canonicalPosition(row);
    return changed||this.originalPositions.size>0;
  }
  addSource(station){
    // A spatial packet may arrive after the complete index. Preserve fields
    // omitted by that smaller packet, including its canonical correspondence.
    // Keep selected/search objects alive when reviewed positions or late rows
    // arrive; the immutable packet's source point remains separately retained.
    this.version++;const row=this.sourceStations.get(station.id)||{};this.restorePosition(row);Object.assign(row,station);if(typeof station._name!=='string')row._name=normalize(row.name);delete row._search;this.sourceStations.set(row.id,row);this.sourcePosition(row);
    const canonical=this.canonicalStations.get(this.memberStations.get(row.id));if(canonical){this.restorePosition(canonical);this.canonicalPosition(canonical);}return row;
  }
  addCanonical(station){this.version++;const row=this.canonicalStations.get(station.id)||{};this.restorePosition(row);const previous=stationMemberIds(row);Object.assign(row,station);if(typeof station._name!=='string')row._name=normalize(row.name);delete row._search;this.canonicalStations.set(row.id,row);for(const id of previous)if(this.memberStations.get(id)===row.id)this.memberStations.delete(id);for(const id of stationMemberIds(row))this.memberStations.set(id,row.id);this.canonicalPosition(row);return row;}
  resolve(id){const row=this.sourceStations.get(id);return this.canonicalStations.get(id)||this.canonicalStations.get(row?.canonicalId)||this.canonicalStations.get(this.memberStations.get(id))||row;}
  values(){return[...this.canonicalStations.values(),...[...this.sourceStations.values()].filter(row=>!this.canonicalStations.has(row.canonicalId)&&!this.canonicalStations.has(row.id))];}
  // values(), built in time slices (TODO 16: the first detail load on a phone). The same rows in the same order; if a
  // station arrives while it yields, the list is rebuilt at once, so the result always equals values() at return.
  async valuesSliced(slicer){
    const version=this.version,canonical=[...this.canonicalStations.values()],sources=[...this.sourceStations.values()],rest=[];
    for(const row of sources){if(!this.canonicalStations.has(row.canonicalId)&&!this.canonicalStations.has(row.id))rest.push(row);if(slicer.due())await slicer.pause();}
    return version===this.version?[...canonical,...rest]:this.values();
  }
}
