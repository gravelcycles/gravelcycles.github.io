// Route finder service: loads the delivery's route-finder timetable on demand
// and answers the panel's questions. Runs in route-finder-worker.js; Node
// tests drive it directly with a file reader. Every answer says what was not
// searched (held week, sources without times, replacement buses without
// times) so the panel never presents a partial answer as complete.
import{decodeWeek,decodeDay,buildConnections,earliest,arriveBy,tighten,daySweep,reach,crossings,detach,MAX_TRAINS}from'./route-finder-engine.js?v=d0597b453af4235e';
import{latinSpellings}from'./transliterate.js?v=5357c340306338b6';
import{fixedWindow,hopMask}from'./route-finder-window.js?v=6cc65e7aed38939b';
import{daylightWindow}from'./route-finder-sun.js?v=d66fb4335e9a5663';
import{splitDays,NIGHT_WAIT}from'./trip-days.js?v=61e8863009f37e09';
import{earliestWithinDays,detachWithinDays}from'./route-finder-daylimit.js?v=d1ab49e65683781a';

export const KIND='route_finder_timetable';
const INF_MINUTES=0x3fffffff;
// Extra searches one query may add for travel hours and a daily limit (AR3 I7).
export const SEARCH_BUDGET={searches:8,ms:8000};
// Corridors (owner, 1 Dec 2026: "mestre -> bern doesn't figure out routes via
// lugano for some reason. sbb can figure these out"): a forward search also
// looks for the fastest journey over each other border crossing, up to this
// many corridors in all. Two crossings within CORRIDOR_KM of each other (the
// midpoints of their hops) are one corridor: Domodossola – Brig and Iselle –
// Brig are both the Simplon, Como – Chiasso and Varese – Stabio both Ticino.
export const MAX_CORRIDORS=3,CORRIDOR_KM=25;
// Nights (owner, 1 Dec 2026: "when we have the Day 1 etc there's more than 1
// place it makes sense to spend the night. i'm curious if the algo finds all
// of those"): up to NIGHT_CANDIDATES other cities per night, each tried with
// two searches (to the city that evening, on from it the next morning, from
// NIGHT_MORNING local time or the start of the travel hours), within
// NIGHT_BUDGET. A daily limit plans nights the same way (audit 2026-12, bug
// 3), at most NIGHT_DEPTH nights deep.
export const NIGHT_CANDIDATES=4,NIGHT_BUDGET={searches:8,ms:6000},NIGHT_MORNING=300,NIGHT_DEPTH=6;
// A whole day-by-day plan (all its nights, both searches of each, and the
// extra travel-hour searches of those searches) shares one budget (UI review,
// 1 Dec 2026): on top of the normal search, never more than this.
export const PLAN_BUDGET={searches:12,ms:8000};
// The country of a source id's two-letter prefix (source ids start with the
// country code, as in config/rail-sources), in the names stations.json uses;
// only to say which sources without times touch a gap.
const SOURCE_COUNTRY={al:'Albania',at:'Austria',ba:'Bosnia-Herzegovina',be:'Belgium',bg:'Bulgaria',by:'Belarus',ch:'Switzerland',cz:'Czechia',de:'Germany',dk:'Denmark',
  ee:'Estonia',es:'Spain',fi:'Finland',fr:'France',gb:'Great Britain',uk:'Great Britain',gr:'Greece',hr:'Croatia',hu:'Hungary',ie:'Ireland',it:'Italy',li:'Liechtenstein',
  lt:'Lithuania',lu:'Luxembourg',lv:'Latvia',mc:'Monaco',md:'Moldova',me:'Montenegro',mk:'North Macedonia',nl:'Netherlands',no:'Norway',pl:'Poland',pt:'Portugal',
  ro:'Romania',rs:'Serbia',se:'Sweden',si:'Slovenia',sk:'Slovakia',tr:'Türkiye',ua:'Ukraine',xk:'Kosovo'};
// The week files every search reads, in the order open() decodes them.
const SEARCH=['stations.json.gz','journeys.json.gz','patterns.bin.gz','profiles.bin.gz','links.bin.gz','footpaths.json.gz'];
// Letters of every script are kept: Bulgarian, Serbian and Greek stations are
// often published only in Cyrillic or Greek (27 Nov: 1,168 of them could not be
// found when only a-z was kept).
const fold=text=>String(text||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
// How well a folded station name matches a folded query, best first, or -1:
// the whole name, its start, a word start, anywhere, and last each word typed
// starting a word of the name ("paris est" finds "paris gare de l est").
export function stationScore(name,q){
  if(name===q)return 0;if(name.startsWith(q))return 1;if(name.includes(' '+q))return 2;if(name.includes(q))return 3;
  const words=q.split(' ').filter(Boolean);if(words.length<2)return -1;
  const parts=name.split(' ');
  return words.every(w=>parts.some(p=>p.startsWith(w)))?4:-1;
}
export const foldStationName=text=>fold(text);

// fetchBytes(name, tag) -> Promise<Uint8Array> of the published file (gzip
// as published); `tag` is absent for index.json (always revalidated) and the
// delivery's manifest hash prefix for every other file.
// gunzip(bytes) -> Promise<ArrayBuffer>.
// sha256(bytes) -> Promise<hex>, optional: each file is then checked against index.json by hash too.
export function createService({fetchBytes,gunzip,onTotal,sha256}){
  let index=null,week=null,stations=null,folded=null,calls=null,days=[],connections=new Map(),lazy=new Map();
  const file=async name=>{const entry=index.files[name];if(!entry)throw new Error('route_finder_file_not_listed:'+name);
    // Tagged with the delivery's manifest hash: the file names repeat every week.
    const bytes=await fetchBytes(name,index.binding.manifestSha256.slice(0,16));if(bytes.byteLength!==entry.bytes)throw new Error('route_finder_file_size_differs:'+name);
    if(sha256&&await sha256(bytes)!==entry.sha256)throw new Error('route_finder_file_hash_differs:'+name);return gunzip(bytes);};
  const json=async name=>JSON.parse(new TextDecoder().decode(await file(name)));
  const once=(name,load)=>{if(!lazy.has(name))lazy.set(name,load().catch(error=>{lazy.delete(name);throw error;}));return lazy.get(name);};

  async function open(){
    if(index)return summary();
    const raw=await fetchBytes('index.json');
    const parsed=JSON.parse(new TextDecoder().decode(raw));
    if(parsed.kind!==KIND||parsed.schemaVersion!==1)throw new Error('route_finder_index_not_recognised');
    index=parsed;
    if(index.state!=='built')return summary();
    onTotal?.(raw.byteLength+SEARCH.reduce((n,name)=>n+(index.files[name]?.bytes||0),0));
    // footpaths.json is absent from a packet built before reviewed footpaths existed.
    const[st,jo,pa,pr,li,fo]=await Promise.all(SEARCH.map((n,i)=>i===5?(index.files[n]?json(n):Promise.resolve({pairs:[]})):i<2?json(n):file(n)));
    stations=st;week=decodeWeek({stations:st,journeys:jo,patterns:pa,profiles:pr,links:li,footpaths:fo.pairs});
    // Each name with its Latin spellings (transliterate.js: letters, never place
    // names), so "Sofia" finds София and "Београд" finds Beograd. Search only.
    folded=st.names.map(name=>{const f=fold(name),latin=latinSpellings(f);return latin.length?[f,...latin]:f;});
    // How many timetable patterns call at each station: ranks bigger stations first in the search.
    calls=new Uint32Array(st.names.length);for(let i=0;i<week.patternStation.length;i++)calls[week.patternStation[i]]++;
    return summary();
  }
  function summary(){
    const n=index.notices||{};
    return{state:index.state,reason:index.reason||null,releaseId:index.binding.releaseId,dates:index.binding.dates,
      clock:index.clock?{label:index.clock.label,offsetMinutes:index.clock.offsetMinutes,countryOffsets:index.clock.countryOffsets||{}}:null,
      stations:stations?stations.names.length:0,sourcesWithoutTimes:n.sourcesWithoutTimes||[],
      replacementBuses:(n.replacementBuses||[]).length,replacementBusesWithTimes:(n.replacementBusesWithTimes||[]).length,
      stayOnBoard:index.stayOnBoard||null};
  }
  function requireBuilt(){if(!index)throw new Error('route_finder_not_open');if(index.state!=='built')throw new Error('route_finder_held:'+(index.reason||''));}

  // Station names by folded prefix (then word prefix, then substring).
  function searchStations(query,limit=8){
    requireBuilt();const q=fold(query);if(!q)return[];const qs=[q,...latinSpellings(q)];
    const scored=[];
    for(let i=0;i<folded.length;i++){
      // No country: no known local clock, so no boarding there (rail_data/route_finder.py).
      if(!stations.countries[stations.country[i]])continue;
      const names=folded[i];let score=-1;
      for(const name of typeof names==='string'?[names]:names)for(const v of qs){const x=stationScore(name,v);if(x>=0&&(score<0||x<score))score=x;}
      if(score>=0)scored.push([score,calls[i],i]);}
    scored.sort((a,b)=>a[0]-b[0]||b[1]-a[1]||a[2]-b[2]);
    return scored.slice(0,limit).map(([,,i])=>station(i));
  }
  const station=i=>({index:i,name:stations.names[i],country:stations.countries[stations.country[i]]||''});

  // Cities of the delivery's Hubs projection (cities.json, on demand): a city is
  // the set of its stations, searched together; nothing is merged, and each
  // journey names its actual station. Absent from packets built before 27 Nov.
  const cityList=()=>once('cities',()=>index.files['cities.json.gz']?json('cities.json.gz').then(d=>(d.cities||[]).map(c=>{
    const names=[c.name,...(c.aliases||[]),...(c.localNames||[])].map(fold).filter(Boolean);
    return{...c,keys:[...new Set([...names,...names.flatMap(latinSpellings)])]};})):Promise.resolve([]));
  const cityPlace=c=>({city:true,id:c.id,name:c.name,localName:(c.localNames||[])[0]||'',country:c.country,stations:c.stations.slice(),count:c.stations.length});
  // Places for a typed name: up to two cities whose name or alias is, or starts
  // with, what was typed (the bigger first), then the stations.
  async function searchPlaces(query,limit=8){
    requireBuilt();const q=fold(query);if(!q)return[];const qs=[q,...latinSpellings(q)];
    const cities=(await cityList()).map(c=>{let best=-1;for(const k of c.keys)for(const v of qs){const x=k===v?0:k.startsWith(v)?1:-1;if(x>=0&&(best<0||x<best))best=x;}return[best,c];})
      .filter(([x])=>x>=0).sort((a,b)=>a[0]-b[0]||b[1].population-a[1].population||a[1].id.localeCompare(b[1].id)).slice(0,2).map(([,c])=>cityPlace(c));
    return[...cities,...searchStations(query,limit-cities.length)];
  }
  async function stationIds(){return once('station-ids',()=>json('station-ids.json.gz').then(d=>d.ids));}
  // Canonical station ids, or city ids of cities.json (share links).
  async function resolveIds(ids){requireBuilt();const all=await stationIds(),where=new Map(all.map((id,i)=>[id,i]));
    const cities=ids.some(id=>String(id).startsWith('city:'))?new Map((await cityList()).map(c=>[c.id,c])):new Map();
    return ids.map(id=>where.has(id)?station(where.get(id)):cities.has(id)?cityPlace(cities.get(id)):null);}

  async function day(d){
    if(d<0||d>=index.binding.dates.length)return null;
    if(!days[d])days[d]=once('day-'+d,()=>file('day-'+d+'.bin.gz').then(decodeDay));
    return days[d];
  }
  // The connections of a search on date d (dates d and d + 1, about 80 MB on a
  // full week): the two used last are kept, so a multi-day search (d and d + 2)
  // or going back and forth between two dates does not rebuild them.
  async function connectionsFor(d){
    if(!connections.has(d))connections.set(d,(async()=>{const list=[];list[d]=await day(d);const next=await day(d+1);if(next)list[d+1]=next;return buildConnections(week,list,d);})());
    const C=connections.get(d);connections.delete(d);connections.set(d,C);
    while(connections.size>2)connections.delete(connections.keys().next().value);
    return C;
  }

  // A search carried on, date pair by date pair, to the end of the week (owner,
  // 27 Nov: across Europe "even if it takes like 50 hours"; the d + 3 cap is
  // lifted, AR3 B1): from `first` (the search of dates d and d + 1, with its
  // state), on through d + 2 and d + 3, d + 4 and d + 5, and so on.
  // run(Cx, D, carry) searches the pair starting at date D, carrying on from
  // `carry`. Before the next pair, the state is detached (its legs kept, its
  // connections released) and its connection set leaves the cache, so at most
  // two sets are alive: date d's (the rest of the answer reads it) and the
  // pair being searched. Stops at the first pair with journeys, unless `all`
  // (then every pair's journeys are returned), or when `more()` says no (the
  // query's budget). -> {journeys, lastDate} (the last date searched).
  async function carryOn(d,first,run,detachState,{all=false,more=()=>true}={}){
    const dates=index.binding.dates.length,found=all?[...first.journeys]:[];
    let prev={state:first.state,C:first.C},lastDate=Math.min(d+1,dates-1);
    for(let D=d+2;D<dates;D+=2){
      if(!all&&found.length||!more())break;
      const CD=await connectionsFor(D),r=run(CD,D,{state:prev.state,C:prev.C,shift:2880});lastDate=Math.min(D+1,dates-1);
      found.push(...r.journeys);
      if(!all&&r.journeys.length)break;
      if(D+2<dates){const detached=detachState(week,r.state);if(prev.C&&prev.C.d!==d)connections.delete(prev.C.d);if(D!==d)connections.delete(D);prev={state:detached,C:null};}
    }
    return{journeys:found,lastDate};
  }

  // Everything a search on date d reads, loaded ahead while the visitor fills
  // in the form: the two dates' trips, their connections and the run labels.
  async function prepare(d){
    requireBuilt();
    await Promise.all([connectionsFor(d),dayLabels(d),dayLabels(d+1),once('labels',()=>json('labels.json.gz').then(x=>x.labels))]);
    return true;
  }
  function dayLabels(d){
    if(d<0||d>=index.binding.dates.length)return Promise.resolve(null);
    return once('day-labels-'+d,()=>file('day-'+d+'-labels.bin.gz').then(buf=>{const v=new DataView(buf),n=v.getUint32(4,true),out=new Uint32Array(n);for(let i=0;i<n;i++)out[i]=v.getUint32(8+4*i,true);return out;}));
  }

  // Pass filters: unknown is not included. Returns the predicate on patterns
  // and its description.
  function patternFilter(filters={}){
    const J=week.journeys,inc=J.inclusion,res=J.reservation,sup=J.supplement;
    const tests=[];
    if(filters.eurailOnly)tests.push(row=>inc[row[4]]==='included');
    if(filters.noReservation)tests.push(row=>['none','optional','recommended'].includes(res[row[5]]));
    if(filters.noSupplement)tests.push(row=>sup[row[6]]==='no_listed_additional_train_supplement');
    if(!tests.length)return null;
    const allowed=new Uint8Array(J.rows.length);J.rows.forEach((row,p)=>{allowed[p]=tests.every(test=>test(row))?1:0;});
    return allowed;
  }

  // ---- Corridors (distinct border crossings) ----
  const geoData=()=>once('geo',()=>json('station-geo.json.gz'));
  // The midpoint of a crossing hop [from, to], and an equirectangular distance in km.
  const midpoint=(geo,[a,b])=>[(geo.lat[a]+geo.lat[b])/2e5,(geo.lon[a]+geo.lon[b])/2e5];
  const kmApart=([la1,lo1],[la2,lo2])=>111.195*Math.hypot((lo2-lo1)*Math.cos((la1+la2)*Math.PI/360),la2-la1);
  // Two lists of crossing midpoints are one corridor when each point of one has one of the other within CORRIDOR_KM.
  const covers=(a,b)=>a.every(p=>b.some(r=>kmApart(p,r)<=CORRIDOR_KM));
  const sameCorridor=(a,b)=>a.length>0&&b.length>0&&covers(a,b)&&covers(b,a);
  // q.corridors: [[from, to] crossings] per corridor (as a route() answer lists
  // them), q.avoid: indices of corridors whose crossings may not be used.
  const corridorPoints=(geo,list)=>(list||[]).map(c=>c.map(pair=>midpoint(geo,pair)));
  // The hop mask of connection set C without the crossings near `points`
  // (and, with a travel window, only inside it). Cached on C.
  function avoidMask(C,geo,points,win){
    const id='avoid:'+points.map(p=>p[0].toFixed(4)+','+p[1].toFixed(4)).join(';')+'|'+(win?win.id:'');
    C.usable??=new Map();if(C.usable.has(id))return C.usable.get(id);
    const base=win?hopMask(C,win,offsetOf):null,m=base?base.slice():new Uint8Array(C.count).fill(1),country=stations.country,known=s=>!!stations.countries[country[s]];
    for(let c=0;c<C.count;c++){const a=C.from[c],b=C.to[c];
      if(!m[c]||country[a]===country[b]||!known(a)||!known(b))continue;
      const mid=midpoint(geo,[a,b]);if(points.some(p=>kmApart(mid,p)<=CORRIDOR_KM))m[c]=0;}
    C.usable.set(id,m);return m;
  }
  // The search mask for a query that avoids corridors (null when it avoids none).
  async function avoidUsable(C,q,avoid,win){
    if(!avoid||!avoid.length||!q.corridors)return null;
    const geo=await geoData(),all=corridorPoints(geo,q.corridors);
    return avoidMask(C,geo,avoid.flatMap(i=>all[i]||[]),win);
  }
  // Each described journey's corridor: the index in `list` (crossings per
  // corridor) of the one it uses, or null (no crossing, or one not listed).
  async function tagCorridors(journeys,list){
    if(!list||!list.length)return;
    const geo=await geoData(),all=corridorPoints(geo,list);
    for(const j of journeys){const mine=crossings(week,{legs:j.legs.filter(l=>!l.walk).map(l=>({pattern:l.pattern,board:l.board,alight:l.alight}))}).map(pair=>midpoint(geo,pair));
      const i=all.findIndex(c=>sameCorridor(c,mine));j.corridor=i>=0?i:null;}
  }

  // ---- Nights ----
  const budgetOf=({searches,ms})=>{const b={n:0,stopped:false,until:Date.now()+ms};b.spend=()=>{if(b.n>=searches||Date.now()>b.until){b.stopped=true;return false;}b.n++;return true;};return b;};
  // Station -> its most populous Hubs city ({id, name, population, stations}).
  const cityOfStation=()=>once('cityOfStation',async()=>{const m=new Map();for(const c of await cityList())for(const s of c.stations){const o=m.get(s);if(!o||c.population>o.population)m.set(s,c);}return m;});
  // A described journey from its legs (search date d).
  function joined(legs){
    const first=legs[0],last=legs[legs.length-1],trains=legs.filter(l=>!l.walk&&!l.stayOnBoard).length;
    return{dep:first.dep,arr:last.arr,trains,changes:Math.max(0,trains-1),minutes:last.arr-first.dep,depLocal:first.depLocal,arrLocal:last.arrLocal,legs};
  }
  // The legs of a journey described on date D, on the clock of date d (D >= d).
  const rebased=(j,D,d)=>D===d?j.legs:j.legs.map(l=>{const dep=l.dep+(D-d)*1440,arr=l.arr+(D-d)*1440;
    return{...l,dep,arr,base:d,depLocal:local(l.from.index,dep,d),arrLocal:local(l.to.index,arr,d)};});
  // Journey j (described on q.date, with days) with the night after day n spent
  // at one of `targets`: day n's legs become the fastest journey from day n's
  // first station and departure to a target that arrives the same local day,
  // then the fastest from there the next morning to q.to (same filters, change
  // time, travel hours and daily limit). Earlier days are kept. Null when there
  // is none (or the budget is spent). Only dated trains of the week are used.
  async function nightAt(q,j,n,targets,budget){
    const d=q.date,day=j.days&&j.days[n];if(!day)return null;
    const start=j.legs[day.first],D=d+Math.floor(start.dep/1440),last=index.binding.dates.length-1;
    if(D>=last||!budget.spend())return null;
    const sub={...q,via:[],arriveBy:null,corridors:undefined,avoid:undefined,direct:false,_depth:(q._depth||0)+1,_planBudget:budget};
    const a=await route({...sub,maxDay:null,date:D,from:[start.from.index],to:targets,depart:start.dep-(D-d)*1440});
    const evening=a.longer?null:a.journeys.filter(x=>x.arrLocal.dayOffset===x.depLocal.dayOffset).sort((x,y)=>x.arr-y.arr)[0];
    if(!evening)return null;
    const at=evening.legs[evening.legs.length-1].to.index,D2=D+evening.arrLocal.dayOffset+1;
    if(D2>last||!budget.spend())return null;
    const win=await travelWindow(q),morning=win?win.start(at,D2):NIGHT_MORNING;
    const b=await route({...sub,date:D2,from:[at],depart:morning-offsetOf(at,D2)});
    const rest=b.journeys.slice().sort((x,y)=>x.arr-y.arr||x.trains-y.trains)[0];if(!rest)return null;
    const out=joined([...j.legs.slice(0,day.first),...rebased(evening,D,d),...rebased(rest,D2,d)]);
    await attachDays([out],d,win,viaStays(q));
    const night=out.days[n]&&out.days[n].night;
    return night&&night.station.index===at?out:null;
  }
  // Other places to spend night n of journey j (described on q.date, with
  // days): the cities of the stations its trains call at on day n and day
  // n + 1, biggest first, NIGHT_CANDIDATES at most, each tried with nightAt().
  // Returns {options: [{journey, place, labels, current}], stoppedEarly}: the
  // current night and the alternatives that are best on something (labels:
  // fastest, fewest_changes, fewest_days, balanced_days, bigger_city).
  async function nightOptions(q,j,n){
    requireBuilt();const day=j.days&&j.days[n];
    if(!day||!day.night||(q.via||[]).some(v=>v.stations&&v.stations.length)||q.arriveBy!=null)return{options:[],stoppedEarly:false};
    const cities=await cityOfStation(),budget=budgetOf(NIGHT_BUDGET);
    const here=cities.get(day.night.station.index),skip=new Set([...q.from,...q.to].map(s=>cities.get(s)?.id).filter(Boolean));
    if(here)skip.add(here.id);
    const found=new Map(),next=j.days[n+1];
    for(const leg of j.legs.slice(day.first,(next?next.last:day.last)+1)){if(leg.walk)continue;
      for(const c of await legStops(leg)){const city=cities.get(c.station.index);if(city&&!skip.has(city.id)&&!found.has(city.id))found.set(city.id,city);}}
    const candidates=[...found.values()].sort((a,b)=>b.population-a.population||a.id.localeCompare(b.id)).slice(0,NIGHT_CANDIDATES);
    const place=(city,station)=>({name:city?city.name:station.name,population:city?city.population:0,station});
    const options=[{journey:j,place:place(here,day.night.station),current:true}];
    for(const city of candidates){
      const alt=await nightAt(q,j,n,city.stations.filter(s=>stations.countries[stations.country[s]]),budget);
      if(alt)options.push({journey:alt,place:place(city,alt.days[n].night.station),current:false});
      if(budget.stopped)break;}
    const metric={fastest:o=>o.journey.arr,fewest_changes:o=>o.journey.trains,fewest_days:o=>o.journey.days.at(-1).dayOffset-o.journey.days[0].dayOffset,
      balanced_days:o=>Math.max(...o.journey.days.map(x=>x.minutes)),bigger_city:o=>-o.place.population};
    // A label goes to the options best at it, unless all are equal; options best
    // at nothing are dropped and the labels computed again on those left.
    const label=list=>{for(const o of list)o.labels=[];
      for(const[name,f]of Object.entries(metric)){const values=list.map(f),best=Math.min(...values);
        if(values.some(v=>v!==best))list.forEach((o,i)=>{if(values[i]===best)o.labels.push(name);});}
      return list.filter(o=>o.current||o.labels.length);};
    let kept=label(options);if(kept.length<options.length)kept=label(kept);
    return{options:kept,stoppedEarly:budget.stopped};
  }
  // Ideas (owner, 1 Dec 2026: "it's ok if not all routes are the most
  // efficient but just to give some more ideas"): for a multi-day answer, the
  // whole journeys that are fastest, need the fewest changes and have the most
  // even days, among the answer's journeys leaving at or after the requested
  // time and the other places to spend the first night of its fastest
  // multi-day journey (nightOptions, same budget). -> {ideas: [{labels, journey}],
  // stoppedEarly}; one entry per journey, with every label it wins.
  async function ideas(q,journeys){
    requireBuilt();const from=journeys.filter(j=>q.arriveBy!=null||j.dep>=q.depart),multi=from.filter(j=>(j.days||[]).length>1);
    if(!multi.length)return{ideas:[],stoppedEarly:false};
    const base=multi.reduce((a,b)=>b.arr<a.arr?b:a),night=await nightOptions(q,base,0);
    const pool=[...from,...night.options.filter(o=>!o.current).map(o=>o.journey)],longest=j=>Math.max(...(j.days||[{minutes:j.minutes}]).map(x=>x.minutes));
    const best=(f,g)=>pool.reduce((a,b)=>f(b)<f(a)||f(b)===f(a)&&g(b)<g(a)?b:a);
    const out=[];
    for(const[label,j]of[['fastest',best(j=>j.arr,j=>j.trains)],['fewest_changes',best(j=>j.trains,j=>j.arr)],['balanced_days',best(longest,j=>j.arr)]]){
      const same=out.find(x=>x.journey===j);if(same)same.labels.push(label);else out.push({labels:[label],journey:j});}
    return{ideas:out,stoppedEarly:night.stoppedEarly};
  }
  // A daily limit (audit 2026-12, bug 3): the travel days of journey j end
  // where each day's limit runs out. The first day over the limit ends at the
  // last stop its trains reach within the limit from that day's first
  // departure; the night is spent there and the rest is searched again from
  // the next morning, with the same limit (so later days are planned the same
  // way, NIGHT_DEPTH deep). Each day starts at its own time: no window is
  // shared between days. Null when no such plan keeps every day within it.
  async function planWithinLimit(q,j,budget){
    const n=j.days.findIndex(x=>x.minutes>q.maxDay);if(n<0)return j;
    const day=j.days[n],from=j.legs[day.first].dep;let stop=null;
    for(const leg of j.legs.slice(day.first,day.last+1)){if(leg.walk)continue;
      for(const c of await legStops(leg))if(c.arr!==null&&c.dropOff&&c.arr>from&&c.arr-from<=q.maxDay&&c.station.index!==j.legs[day.first].from.index)stop=c.station.index;}
    if(stop===null)return null;
    const alt=await nightAt(q,j,n,[stop],budget);
    return alt&&alt.days.every(x=>x.minutes<=q.maxDay)?alt:null;
  }

  // The corridors of an answer: their crossings (passed back in q.corridors)
  // and a label naming the stations of each crossing, never a line or pass name.
  async function corridorList(list){
    return list.map(c=>({crossings:c,label:c.map(([a,b])=>stations.names[a]+' – '+stations.names[b]).join(', ')}));
  }

  // An engine journey found on the connections of date d - 1, on date d's clock.
  const onDate=j=>({...j,dep:j.dep-1440,arr:j.arr-1440,legs:j.legs.map(l=>({...l,dep:l.dep-1440,arr:l.arr-1440}))});

  // q: {date (index), from:[station], to:[station], via:[{stations,stopover}],
  //     depart | arriveBy (minutes after 00:00 of the date on the shared clock),
  //     maxChanges, minChange, direct, filters, tighten}
  //     maxChanges (null or absent: 5, raised for a long journey that needs more), minChange, direct, filters, tighten,
  //     travelWindow: {start, end} local minutes, a daily travel window (docs/RAIL_ROUTE_FINDER_DAY_TRIPS.md):
  //       only hops departing and arriving inside it on each station's local clock are ridden}
  // A forward search that finds nothing on dates d and d + 1 looks further
  // (owner, 27 Nov: "pick a start point, say Brasov, and we'll figure out how
  // to get you there to Palermo, even if it takes like 50 hours"): with more
  // trains when the week's timetable needs them, then on through the later
  // dates of the week, two at a time (carryOn). If there is still nothing,
  // `noJourney` says why. Only the week's dated trains are used.
  async function route(q){
    requireBuilt();
    const d=q.date,C=await connectionsFor(d),forward=q.arriveBy===undefined||q.arriveBy===null;
    const allowedPatterns=patternFilter(q.filters),win=await travelWindow(q),queryFor=(C,maxChanges,w=win)=>({from:q.from,to:q.to,via:(q.via||[]).filter(v=>v.stations&&v.stations.length),maxChanges,minChange:q.minChange??5,
      ...(allowedPatterns?{tripAllowed:t=>allowedPatterns[week.profilePattern[C.tripProfile[t]]]===1}:{}),
      // Each connection set gets the mask on its own date base (a carried set too).
      // With a window, fewer-change journeys are kept up to a window's length after
      // the fastest (AR3 M3): the fastest arrives inside a window, so the rest of
      // that day's window is covered.
      ...(w?{usable:hopMask(C,w,offsetOf),slack:w.slack}:{})});
    const auto=!q.direct&&(q.maxChanges===undefined||q.maxChanges===null);
    const query=queryFor(C,q.direct?0:(q.maxChanges??5));
    let journeys,longer=null,noJourney=null,state=null,dailyLimit=null,overLimit=[],moreTrains=null;
    // A per-query budget for the extra searches a window or a daily limit adds
    // (AR3 I7): when it is spent they stop and the answer says so.
    const budget={searches:0,max:SEARCH_BUDGET.searches,until:Date.now()+SEARCH_BUDGET.ms,stopped:false};
    const spend=()=>{if(q._planBudget&&!q._planBudget.spend()){budget.stopped=true;return false;}
      if(budget.searches>=budget.max||Date.now()>budget.until){budget.stopped=true;return false;}budget.searches++;return true;};
    const last=index.binding.dates.length-1,vias=query.via;
    // No travel hours at all at the origin, the destination or a via on every
    // searched date (polar night under Daylight, AR3 I5): say so before searching.
    if(win){for(const[side,stations]of[['from',q.from],['to',q.to],...vias.map((v,n)=>['via'+n,v.stations])])
      if(emptyEverywhere(win,stations,d,last))return{date:d,dateIso:index.binding.dates[d],journeys:[],leftOut:null,notices:await notices([],q),lastDate:d===index.binding.dates.length-1,longer:null,
        noJourney:{reason:'no_travel_hours',side,station:station(stations[0]),daylight:!!q.travelWindow.daylight,lastSearchedDate:index.binding.dates[last]}};}
    // Arrive by (audit 2026-12, bug 2): the date and the day before, as the
    // panel says. The connections of date d - 1 cover d - 1 and d; the arrival
    // time moves onto their clock and the journeys come back onto date d's
    // (a departure the day before reads -1). The first date of the week has no
    // day before: d and d + 1 as until now.
    const back=!forward&&d>0?await connectionsFor(d-1):null;
    // open: without the pass filters (the "left out" comparison only).
    const arriveByOn=(q2,{open=false}={})=>{const lift=open?{tripAllowed:undefined}:{};
      return back?arriveBy(week,back,{...queryFor(back,q2.maxChanges),...lift,arriveBy:q.arriveBy+1440}).map(onDate):arriveBy(week,C,{...q2,...lift,arriveBy:q.arriveBy});};
    if(!forward)journeys=arriveByOn(query);
    // The search state is kept so a long search can carry on from it without scanning date d again.
    else{({journeys,state}=earliest(week,C,{...query,depart:q.depart,keepState:true}));if(q.tighten===true)journeys=journeys.map(j=>tighten(week,C,{...query,depart:j.dep},j));}
    // Dates d and d + 1, then on to the end of the week (carried state), with up to maxChanges + 1 trains.
    // `always` carries on even when dates d and d + 1 found journeys: a claimed
    // minimum must cover every searched date (a later train may need fewer changes).
    let lastSearched=Math.min(d+1,index.binding.dates.length-1);
    const longSearch=async(maxChanges,slack,always=false,w=win)=>{
      const first=maxChanges===query.maxChanges&&slack===undefined&&w===win?{journeys,state}:earliest(week,C,{...queryFor(C,maxChanges,w),depart:q.depart,keepState:true,...(slack!==undefined?{slack}:{})});
      if(first.journeys.length&&!always)return first.journeys;
      // A walk into the destination found on an earlier pair is not part of the
      // carried state, so with `always` every pair's journeys are returned.
      const r=await carryOn(d,{...first,C},(Cx,D,carry)=>earliest(week,Cx,{...queryFor(Cx,maxChanges,w),depart:q.depart-(D-d)*1440,carry,keepState:true,...(slack!==undefined?{slack}:{})}),detach,{all:always});
      lastSearched=Math.max(lastSearched,r.lastDate);
      return r.journeys;
    };
    if(!journeys.length){
      const why=await explain(q,query.via,allowedPatterns);
      if(why.reason!=='connected')noJourney=why;
      else if(forward){
        // More trains only when the visitor set no limit. reach()'s count is
        // only a guide here (a train through a via counts twice, stay-on-board
        // links are not followed), so it never stops a search and is never shown.
        const maxChanges=auto?Math.max(query.maxChanges,Math.min(MAX_TRAINS-1,why.fewestTrains+1)):query.maxChanges;
        journeys=await longSearch(maxChanges);
        if(journeys.length)longer={maxChanges,days:journeys.some(j=>j.arr>=2880||j.legs.some(l=>l.day>d+1))?'multi':'two'};
        else{
          const lastSearchedDate=index.binding.dates[lastSearched];
          // A limit set too low: the same search with the most trains, every
          // trade-off kept (no slack), gives the real fewest trains of a journey
          // leaving from this time on these dates. With travel hours it waits:
          // the search without them (below) decides the reason first, with its
          // own check, so a week is not searched twice for nothing.
          noJourney={reason:'not_in_dates',lastSearchedDate};
          moreTrains=maxChanges<MAX_TRAINS-1?async()=>{const open=await longSearch(MAX_TRAINS-1,Infinity,true);
            if(open.length)noJourney={reason:'more_changes',fewestTrains:Math.min(...open.map(j=>j.trains)),lastSearchedDate};}:null;
          if(!win&&moreTrains){await moreTrains();moreTrains=null;}
        }
      }
    }
    // Nothing within the travel hours: the same search without them (its
    // connection sets are cached) says whether hours are the reason (AR3 I5).
    if(win&&!journeys.length&&noJourney?.reason!=='no_travel_hours'&&spend()){
      const open=await route({...q,travelWindow:null,maxDay:null});
      noJourney=open.journeys.length?{reason:'outside_travel_hours',withoutHours:open.journeys.length,firstWithoutHours:{depLocal:open.journeys[0].depLocal,arrLocal:open.journeys[0].arrLocal,trains:open.journeys[0].trains},
        arriveBy:!forward,lastSearchedDate:index.binding.dates[forward?last:back?d:Math.min(d+1,index.binding.dates.length-1)]}:(open.noJourney||noJourney);moreTrains=null;}
    if(moreTrains)await moreTrains();
    // The daily limit (audit 2026-12, bug 3) is a search constraint: every
    // journey shown has no day longer than it, and none that keeps it on the
    // searched dates is missed. The plain search's journeys over the limit are
    // counted (the panel says how many the limit hid); when there are any, the
    // exact search (route-finder-daylimit.js: each day measured from its own
    // first departure, nights by the rule of trip-days.js) runs on dates d and
    // d + 1, carried on to the end of the week when those find nothing. Each
    // journey is checked again with the panel's own day split; one that fails
    // it is never shown (and counted in dailyLimit.mismatch). Arrive-by
    // searches keep the check alone (dates d - 1 and d).
    if(q.maxDay&&journeys.length){
      const viaStops=viaStays(q),longest=j=>Math.max(...rawDays(j,d,win,viaStops).map(x=>x.minutes));
      const fits=j=>longest(j)<=q.maxDay,hidden=journeys.filter(j=>!fits(j));overLimit=hidden;
      const kept=journeys.filter(fits);let mismatch=0;
      if(hidden.length&&forward){
        const within=(Cx,maxChanges)=>({...queryFor(Cx,maxChanges),maxDay:q.maxDay,stays:viaStops,nightFrom:nightThreshold(d,Cx,win)});
        const exact=async maxChanges=>{
          const first=earliestWithinDays(week,C,{...within(C,maxChanges),depart:q.depart,keepState:true});
          if(first.journeys.length)return first.journeys;
          // Each further date pair is one search of the query's budget.
          return(await carryOn(d,{...first,C},(Cx,D,carry)=>earliestWithinDays(week,Cx,{...within(Cx,maxChanges),depart:q.depart-(D-d)*1440,carry,keepState:true}),detachWithinDays,{more:spend})).journeys;};
        // With no limit on changes, the most trains: shorter days often need
        // more of them (Narvik → Napoli at 10 h a day takes eleven).
        let found=spend()?await exact(auto?MAX_TRAINS-1:query.maxChanges):[];
        const seen=new Set(kept.map(rawKey));
        for(const j of found){if(!fits(j)){mismatch++;continue;}if(!seen.has(rawKey(j))){seen.add(rawKey(j));kept.push(j);}}
        kept.sort((a,b)=>a.arr-b.arr||a.trains-b.trains);}
      dailyLimit={limit:q.maxDay,hidden:hidden.length,shortestHiddenLongestDay:hidden.length?Math.min(...hidden.map(longest)):null,...(mismatch?{mismatch}:{})};
      journeys=kept;}
    // Corridors: the fastest journey over each other border crossing (owner,
    // 1 Dec 2026), each found by the same exact search with the crossings
    // already listed left out. A journey found so is shown beside the others
    // (alternative, with the corridors it avoided) even when a faster one
    // leaves at the same time: the visitor sees Simplon and Ticino routes.
    // A search that already has its corridors (q.corridors: earlier or later
    // journeys of the same answer) keeps them, so each journey's corridor
    // index means the same in the whole list.
    let corridors=q.corridors&&q.corridors.length?q.corridors:null;
    if(!corridors&&forward&&!q.direct&&!q.maxDay&&!longer&&journeys.length){
      const geo=await geoData(),found=[],extra=[];
      const add=j=>{const x=crossings(week,j);if(!x.length)return false;const points=x.map(pair=>midpoint(geo,pair));
        if(found.some(c=>sameCorridor(c.points,points)))return false;found.push({crossings:x,points});return true;};
      if(add(journeys[journeys.length-1]))
        while(found.length<MAX_CORRIDORS){
          const usable=avoidMask(C,geo,found.flatMap(c=>c.points),win),r=earliest(week,C,{...query,depart:q.depart,usable});
          if(!r.length)break;const f=r[r.length-1],avoided=found.map((_,i)=>i);
          if(!add(f))break;f.avoid=avoided;
          // Already in the list (the fewer-change journey of the first answer): kept once.
          if(!journeys.some(j=>rawKey(j)===rawKey(f)))extra.push(f);
        }
      if(found.length>1){corridors=found.map(c=>c.crossings);journeys=[...journeys,...extra];}
    }
    // With a pass filter, say whether trains the filter leaves out (unknown or
    // excluded) would give an earlier or simpler journey.
    let leftOut=null;
    if(allowedPatterns){const open=q.arriveBy!=null?arriveByOn(query,{open:true}):earliest(week,C,{...query,tripAllowed:undefined,depart:q.depart});
      const better=open.filter(o=>!journeys.some(j=>j.trains<=o.trains&&(q.arriveBy!=null?j.dep>=o.dep:j.arr<=o.arr)));
      leftOut={betterJourneysWithoutFilter:better.length,patternsLeftOut:allowedPatterns.length-allowedPatterns.reduce((a,b)=>a+b,0)};}
    // Each journey's travel days and nights (docs/RAIL_ROUTE_FINDER_DAY_TRIPS.md, section 3).
    const described=await Promise.all(journeys.map(j=>describe(j,d)));
    await attachDays(described,d,win,viaStays(q));
    await tagCorridors(described,corridors);
    // A daily limit that left no journey: the fastest one it hid, planned day
    // by day (each day from its own start, nights where the limit runs out).
    // One budget for the whole plan: made here at the top, passed down to every level.
    const planBudget=q._planBudget||null;let planCut=false;
    if(overLimit.length&&!journeys.length&&forward&&(q._depth||0)>=NIGHT_DEPTH&&planBudget)planBudget.stopped=true;
    if(overLimit.length&&!journeys.length&&forward&&(q._depth||0)<NIGHT_DEPTH&&!(q.via||[]).some(v=>v.stations&&v.stations.length)){
      const fastest=overLimit.reduce((a,b)=>b.arr<a.arr?b:a),j=await describe(fastest,d);await attachDays([j],d,win,viaStays(q));
      const shared=planBudget||budgetOf(PLAN_BUDGET),plan=await planWithinLimit(q,j,shared);
      if(!planBudget&&shared.stopped){planCut=true;dailyLimit.planCutShort=true;}
      if(plan&&plan!==j&&!described.some(x=>x.dep===plan.dep&&x.arr===plan.arr&&x.trains===plan.trains)){plan.plannedForDailyLimit=true;described.push(plan);dailyLimit.planned=1;}
      if(!journeys.length&&described.length)noJourney=null;}
    return{date:d,dateIso:index.binding.dates[d],journeys:described,leftOut,notices:await notices(journeys,q),lastDate:d===index.binding.dates.length-1,longer,noJourney,
      corridors:corridors?await corridorList(corridors):null,
      travelHours:win?{daylight:!!q.travelWindow.daylight,nightTrainsExcluded:true}:null,dailyLimit,stoppedEarly:budget.stopped||planCut};
  }

  // The missing stretch (owner, 27 Nov: "if a route is missing tell which chunk
  // of track is missing"): of the stations reachable from one side (`out`) and
  // those from which the other side is reachable (`back`), the closest pair by
  // distance. It is a gap in this week's timetable, never a service or a
  // confirmed railway: nothing is inferred about the track. With what is known
  // about it: replacement buses without times at either end on the date (or the
  // next), timetable sources without times in either end's country, and when
  // the two are a few hundred metres apart, that they are listed as separate
  // stations with no reviewed walk or shared record between them.
  async function gapBetween(out,back,date){
    const geo=await once('geo',()=>json('station-geo.json.gz'));
    const side=trains=>{const list=[];for(let s=0;s<trains.length;s++)if(trains[s]!==255&&stations.countries[stations.country[s]])list.push(s);return list;};
    let a=side(out),b=side(back);const swap=a.length>b.length;if(swap)[a,b]=[b,a];
    if(!a.length||!b.length)return null;
    // Equirectangular distance in km (good to a fraction of a percent at these ranges).
    const lat=i=>geo.lat[i]/1e5,lon=i=>geo.lon[i]/1e5,km=(i,j)=>{const x=(lon(j)-lon(i))*Math.cos((lat(i)+lat(j))*Math.PI/360),y=lat(j)-lat(i);return 111.195*Math.hypot(x,y);};
    // The larger side in one-degree cells, searched in rings around each station of the smaller side.
    const cell=(la,lo)=>Math.floor(la)*1000+Math.floor(lo),grid=new Map();for(const j of b){const k=cell(lat(j),lon(j));if(!grid.has(k))grid.set(k,[]);grid.get(k).push(j);}
    let best=Infinity,pair=null;
    for(const i of a){const la=Math.floor(lat(i)),lo=Math.floor(lon(i));
      for(let r=0;r<=40;r++){
        // A ring r cells out is at least (r - 1) cells away: (r - 1) * 111 km north
        // or south, and east or west at least that times the cosine of the
        // highest latitude the ring reaches (no cap, so it stays a lower bound
        // in the far north: Narvik, Abisko, Kiruna).
        if((r-1)*111.195*Math.cos(Math.min(89.9,Math.abs(lat(i))+r)*Math.PI/180)>best)break;
        for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;
          for(const j of grid.get((la+dy)*1000+lo+dx)||[]){const d=km(i,j);if(d<best){best=d;pair=[i,j];}}}
      }}
    if(!pair)return null;
    const[from,to]=swap?[pair[1],pair[0]]:pair,countries=new Set([from,to].map(s=>stations.countries[stations.country[s]]));
    const buses=(index.notices?.replacementBuses||[]).length?await busesAt([from,to],date,true):[];
    return{from:station(from),to:station(to),km:Math.round(best*10)/10,points:[[lat(from),lon(from)],[lat(to),lon(to)]],
      separateStations:best<1,replacementBuses:buses.map(b=>b.line||b.operator).filter(Boolean),
      sourcesWithoutTimes:(index.notices?.sourcesWithoutTimes||[]).filter(id=>countries.has(SOURCE_COUNTRY[String(id).slice(0,2)]))};
  }

  // Why no journey was found, from the week's timetable whatever the times
  // (engine reach()): {reason, fewestTrains, ...}. reason: 'not_connected'
  // (no chain of timed trains links them: the countries each side reaches, so
  // the panel can name the gap), 'via_not_connected' (a via breaks the chain),
  // 'filter' (only without the pass filters), or 'connected'.
  async function explain(q,via,allowedPatterns){
    const allow=allowedPatterns?p=>allowedPatterns[p]===1:null,legs=[q.from,...via.map(v=>v.stations),q.to];
    const countriesOf=trains=>{const seen=new Map();for(let s=0;s<trains.length;s++)if(trains[s]!==255){const c=stations.countries[stations.country[s]];if(c)seen.set(c,(seen.get(c)||0)+1);}
      return[...seen].sort((a,b)=>b[1]-a[1]).map(([c])=>c);};
    let fewest=0;
    for(let i=0;i+1<legs.length;i++){
      const out=reach(week,legs[i],{allow}),n=Math.min(...legs[i+1].map(s=>out[s]));
      if(n===255){
        if(allow&&Math.min(...legs[i+1].map(s=>reach(week,legs[i])[s]))!==255)return{reason:'filter',fewestTrains:null};
        const back=reach(week,legs[i+1],{allow,reverse:true});
        return{reason:i===0&&i+2===legs.length?'not_connected':'via_not_connected',fewestTrains:null,part:i,
          fromCountries:countriesOf(out),toCountries:countriesOf(back),fromStations:out.reduce((a,v)=>a+(v!==255),0),toStations:back.reduce((a,v)=>a+(v!==255),0),
          gap:await gapBetween(out,back,q.date)};
      }
      fewest+=n;
    }
    return{reason:'connected',fewestTrains:fewest};
  }

  // The same arrival with the latest departure, for each journey of a
  // forward search, asked for after its first answer is shown.
  async function tightenAll(q,journeys){
    requireBuilt();const C=await connectionsFor(q.date),allowedPatterns=patternFilter(q.filters),tripPattern=t=>week.profilePattern[C.tripProfile[t]];
    const win=await travelWindow(q),query={from:q.from,to:q.to,via:(q.via||[]).filter(v=>v.stations&&v.stations.length),maxChanges:q.direct?0:(q.maxChanges??5),minChange:q.minChange??5,
      ...(allowedPatterns?{tripAllowed:t=>allowedPatterns[tripPattern(t)]===1}:{}),...(win?{usable:hopMask(C,win,offsetOf)}:{})};
    const out=[];
    // With a daily limit, a refined journey must keep it: refining rebuilds the
    // onward trains as the earliest ones, which can move a day's start earlier
    // and lengthen that day. Otherwise the journey stays as it was.
    const viaStops=viaStays(q),fits=t=>!q.maxDay||Math.max(...rawDays(t,q.date,win,viaStops).map(x=>x.minutes))<=q.maxDay;
    for(const j of journeys){const raw={dep:j.dep,arr:j.arr,trains:j.trains};
      // A corridor alternative is refined without the corridors it avoided, so it stays on its own.
      const avoid=await avoidUsable(C,q,j.avoid,win),t=tighten(week,C,{...query,depart:j.dep,...(avoid?{usable:avoid}:{})},{...raw,legs:[]});
      if(avoid)t.avoid=j.avoid;
      out.push(t.legs&&t.legs.length&&fits(t)?await describe(t,q.date):j);}
    await attachDays(out,q.date,win,viaStays(q));
    await tagCorridors(out,q.corridors);
    return out;
  }
  // The journeys of a day's window (daySweep), a few per call so the panel can
  // show them as they come: {journeys, next, done}.
  let sweepPending=null;
  async function sweep(q,from,until,max=1){
    requireBuilt();const C=await connectionsFor(q.date),allowedPatterns=patternFilter(q.filters),tripPattern=t=>week.profilePattern[C.tripProfile[t]];
    const win=await travelWindow(q),query={from:q.from,to:q.to,via:(q.via||[]).filter(v=>v.stations&&v.stations.length),maxChanges:q.direct?0:(q.maxChanges??5),minChange:q.minChange??5,
      ...(allowedPatterns?{tripAllowed:t=>allowedPatterns[tripPattern(t)]===1}:{}),...(win?{usable:hopMask(C,win,offsetOf)}:{})};
    // A search answer not yet tightened waits here for the next call of the same window.
    // q.avoid (with q.corridors): the day of one corridor, the others left out.
    const avoid=await avoidUsable(C,q,q.avoid,win);if(avoid)query.usable=avoid;
    const at=JSON.stringify([q.date,q.from,q.to,q.via||[],q.direct,q.maxChanges,q.minChange,q.filters||{},q.travelWindow||null,q.maxDay||null,q.corridors||null,q.avoid||null,from,until]);
    // A daily limit: each departure's journey comes from the exact search
    // (route-finder-daylimit.js), and a refined one is kept only if it still
    // keeps the limit (refining can move a day's start).
    const viaStops=viaStays(q),fit=j=>!q.maxDay||Math.max(...rawDays(j,q.date,win,viaStops).map(x=>x.minutes))<=q.maxDay;
    const limited=q.maxDay&&(q.arriveBy===undefined||q.arriveBy===null)?{search:(week,C,x)=>earliestWithinDays(week,C,{...x,maxDay:q.maxDay,stays:viaStops,nightFrom:nightThreshold(q.date,C,win)}),keep:fit}:null;
    const part=daySweep(week,C,query,from,until,max,sweepPending&&sweepPending.at===at?sweepPending.pending:null,limited);
    sweepPending=part.pending?{at:JSON.stringify([q.date,q.from,q.to,q.via||[],q.direct,q.maxChanges,q.minChange,q.filters||{},q.travelWindow||null,q.maxDay||null,q.corridors||null,q.avoid||null,part.next,until]),pending:part.pending}:null;
    // The daily limit applies to swept journeys too (hidden, and counted).
    const fitting=q.maxDay?part.journeys.filter(fit):part.journeys;
    const described=await Promise.all(fitting.map(j=>describe(avoid?{...j,avoid:q.avoid}:j,q.date)));await attachDays(described,q.date,win,viaStops);
    await tagCorridors(described,q.corridors);
    return{journeys:described,hiddenByDailyLimit:part.journeys.length-fitting.length,next:part.next,done:part.next>=until&&!part.pending};
  }
  // Every call of a described leg, boarding to alighting (owner, 27 Nov:
  // "intermediate stops for each leg"): station, local arrival and departure,
  // and whether passengers may board or alight there. Times come from the
  // trip's own profile, on the same clock as the leg.
  async function legStops(leg){
    requireBuilt();const D=await day(leg.day);if(!D)throw new Error('route_finder_leg_date_not_found');
    const f=D.profile[leg.trip],p=week.profilePattern[f];
    if(p!==leg.pattern)throw new Error('route_finder_leg_does_not_match_its_trip');
    const k0=week.profileCall[f],ps=week.patternStart[p];
    // The leg's departure fixes the trip's start on the leg's clock (its date may be the next one).
    const start=leg.dep-week.departure[k0+leg.board];
    // The leg's clock is that of its search date (describe() sets it).
    if(!Number.isInteger(leg.base))throw new Error('route_finder_leg_without_search_date');
    // The leg's own stations and arrival must come out of its trip (cheap; a mismatch is refused).
    if(week.patternStation[ps+leg.board]!==leg.from.index||week.patternStation[ps+leg.alight]!==leg.to.index||start+week.arrival[k0+leg.alight]!==leg.arr)
      throw new Error('route_finder_leg_does_not_match_its_trip');
    const out=[];
    for(let x=leg.board;x<=leg.alight;x++){const s=week.patternStation[ps+x],c=week.code[ps+x];
      out.push({station:station(s),arr:x>leg.board?start+week.arrival[k0+x]:null,arrLocal:x>leg.board?local(s,start+week.arrival[k0+x],leg.base):null,depLocal:x<leg.alight?local(s,start+week.departure[k0+x],leg.base):null,
        pickup:(c&3)!==1,dropOff:(c>>2&3)!==1,request:(c&3)>=2||(c>>2&3)>=2});}
    return out;
  }
  // d: the search date index, whose 00:00 starts the journey's clock.
  async function describe(j,d){
    if(!Number.isInteger(d))throw new Error('route_finder_describe_without_search_date');
    const labels=await once('labels',()=>json('labels.json.gz').then(x=>x.labels));
    const J=week.journeys,legs=[];
    for(const seg of j.legs){
      if(seg.walk){legs.push({walk:true,from:station(seg.from),to:station(seg.to),minutes:seg.minutes,dep:seg.dep,arr:seg.arr,base:d,depLocal:local(seg.from,seg.dep,d),arrLocal:local(seg.to,seg.arr,d),stops:[seg.from,seg.to]});continue;}
      const labelsOfDay=await dayLabels(seg.day);
      const row=J.rows[seg.pattern],label=labelsOfDay[seg.index],ps=week.patternStart[seg.pattern];
      const codeAt=i=>week.code[ps+i];
      legs.push({from:station(seg.from),to:station(seg.to),dep:seg.dep,arr:seg.arr,stayOnBoard:seg.stayOnBoard,base:d,
        depLocal:local(seg.from,seg.dep,d),arrLocal:local(seg.to,seg.arr,d),
        line:row[0],operator:J.operators[row[1]]||'',source:J.sources[row[2]]||'',category:J.categories[row[3]]||'',
        inclusion:J.inclusion[row[4]],reservation:J.reservation[row[5]],supplement:J.supplement[row[6]],
        label:label===0xFFFFFFFF?'':labels[label]||'',pattern:seg.pattern,day:seg.day,trip:seg.index,board:seg.board,alight:seg.alight,
        stops:Array.from({length:seg.alight-seg.board+1},(_,k)=>week.patternStation[ps+seg.board+k]),
        boardingNote:(codeAt(seg.board)&3)===2||(codeAt(seg.board)&3)===3?'request':'',alightingNote:(codeAt(seg.alight)>>2&3)===2||(codeAt(seg.alight)>>2&3)===3?'request':''});
    }
    return{dep:j.dep,arr:j.arr,trains:j.trains,changes:j.changes,minutes:j.arr-j.dep,depLocal:local(j.from,j.dep,d),arrLocal:local(j.to,j.arr,d),legs,
      ...(j.avoid?{alternative:true,avoid:j.avoid.slice()}:{})};
  }
  // The minutes to add to the shared clock for station s's local clock on
  // delivery date `date` (countryOffsets is indexed by delivery date).
  function offsetOf(s,date){
    const country=stations.countries[stations.country[s]],offsets=(index.clock.countryOffsets||{})[country];
    return offsets?offsets[Math.max(0,Math.min(offsets.length-1,date))]:0;
  }
  // A search's daily travel window, or null (refused when malformed):
  // {start, end} local minutes, or {daylight: true, margin} (sunrise - margin
  // to sunset + margin at each station on each date; route-finder-sun.js).
  // `slack` (AR3 M3): fewer-change journeys are kept up to this long after the
  // fastest, which arrives inside a window, so that day's window is covered.
  async function travelWindow(q){
    const w=q.travelWindow;if(!w)return null;
    if(w.daylight){const margin=w.margin??0;if(![-60,-30,0,30,60].includes(margin))throw new Error('route_finder_bad_travel_window');return daylight(margin);}
    const f=fixedWindow(w.start,w.end);return{...f,slack:w.end-w.start};
  }
  // Daylight windows, per station and delivery date, computed when first asked
  // for. A station on a date where the sun does not rise has an empty window
  // (no travel there that day): never a made-up fallback.
  const daylight=margin=>once('daylight:'+margin,async()=>{
    const geo=await once('geo',()=>json('station-geo.json.gz'));
    const D=index.binding.dates.length+2,N=week.N,lo=new Int16Array(N*D).fill(-32768),hi=new Int16Array(N*D);
    // ISO date of delivery date index `date` (one past the week is the next calendar day).
    const isoOf=date=>{const t=new Date(index.binding.dates[0]+'T12:00:00Z');t.setUTCDate(t.getUTCDate()+date);return t.toISOString().slice(0,10);};
    const at=(s,date)=>{const x=Math.max(-1,Math.min(D-2,date)),k=s*D+x+1;
      if(lo[k]===-32768){const lat=geo.lat[s]/1e5,lon=geo.lon[s]/1e5;
        const w=Number.isFinite(lat)&&Number.isFinite(lon)?daylightWindow(isoOf(x),lat,lon,(index.clock.offsetMinutes||0)+offsetOf(s,x),margin):{start:1,end:0};
        lo[k]=w.start;hi[k]=w.end;}
      return k;};
    return{id:'daylight:'+margin,start:(s,date)=>lo[at(s,date)],end:(s,date)=>hi[at(s,date)],slack:1440};
  });
  // Is the window empty at all of `stations` on every date from d to last?
  const emptyEverywhere=(win,stations,d,last)=>stations.every(s=>{for(let x=d;x<=last;x++)if(win.start(s,x)<=win.end(s,x))return false;return true;});
  // Day split on an engine journey (raw station indices), for the daily limit.
  function rawDays(j,d,win,viaStops){
    const legs=j.legs.flat().map(seg=>({from:{index:seg.from},to:{index:seg.to},dep:seg.dep,arr:seg.arr,stayOnBoard:!!seg.stayOnBoard,depLocal:local(seg.from,seg.dep,d),arrLocal:local(seg.to,seg.arr,d)}));
    return splitDays({legs},{windowEnd:win?(s,k)=>win.end(s,d+k):null,viaStops});
  }
  const rawKey=j=>j.dep+'|'+j.arr+'|'+j.legs.flat().map(l=>l.walk?'w':l.day+':'+l.index).join(',');
  // Stays at the visitor's vias (station -> minutes), left out of daily travel time.
  const viaStays=q=>{const m=new Map();for(const v of q.via||[])if(v.stopover>0)for(const s of v.stations||[])m.set(s,Math.max(m.get(s)||0,v.stopover));return m;};
  // The night rule of trip-days.js splitDays() as a threshold, for the daily
  // limit search (route-finder-daylimit.js): for a passenger at station s from
  // minute a (on the clock of connection set C, date C.d; search date d), the
  // earliest departure from s that follows a night. With travel hours: the
  // first window end at or after the arrival has passed (the window closed
  // during the wait). Without: a wait of NIGHT_WAIT or more across local
  // midnight. Weeks with a clock change have no finder, so the station's
  // offset is the same at both ends of the wait.
  function nightThreshold(d,C,win){
    const shift=(C.d-d)*1440,byDate=new Map();
    // Station offsets per delivery date, as local() reads them, computed once per date.
    const offsets=date=>{let o=byDate.get(date);if(!o){o=new Int32Array(week.N);for(let s=0;s<week.N;s++)o[s]=offsetOf(s,date);byDate.set(date,o);}return o;};
    return(s,a)=>{const A=a+shift,off=offsets(d+Math.floor(A/1440))[s],L=A+off;let b;
      // Days without a window end at the station (null) are skipped, as splitDays skips them, up to the
      // week's end (A2, #1079 review: a fixed few days could miss a later end).
      if(win){b=INF_MINUTES;const lastK=index.binding.dates.length+1-d;
        for(let k=Math.floor(L/1440)-1;k<=lastK&&!(b<INF_MINUTES&&(k-1)*1440>b);k++){const end=win.end(s,d+k);if(end===null||end===undefined)continue;const t=k*1440+end;if(t>=L&&t+1<b)b=t+1;}
        if(b>=INF_MINUTES)return INF_MINUTES;}
      else b=Math.max(L+NIGHT_WAIT,(Math.floor(L/1440)+1)*1440);
      return b-off-shift;};
  }
  // Travel days on described journeys: the legs of each day (first and last
  // index), its travel time, and the night after it: the station where the
  // overnight wait is, named by its Hubs city when it belongs to one (never a
  // hotel or an inferred place).
  async function attachDays(journeys,d,win,viaStops){
    let cityOf=null;
    for(const j of journeys){
      const days=splitDays(j,{windowEnd:win?(s,k)=>win.end(s,d+k):null,viaStops});
      if(days.length>1&&!cityOf)cityOf=await stationCities();
      j.days=days.map(x=>({first:j.legs.indexOf(x.legs[0]),last:j.legs.indexOf(x.legs[x.legs.length-1]),dayOffset:x.dayOffset,minutes:x.minutes,depLocal:x.depLocal,arrLocal:x.arrLocal,overnightLegs:x.overnightLegs,
        night:x.night?{station:x.night.station,city:cityOf?.get(x.night.station.index)||null,arrLocal:x.night.arrLocal,depLocal:x.night.depLocal,minutes:x.night.minutes}:null}));
    }
  }
  // Station -> its Hubs city name (the most populous city whose catchment holds it).
  const stationCities=()=>once('stationCities',async()=>{const m=new Map(),pop=new Map();
    for(const c of await cityList())for(const s of c.stations)if(!m.has(s)||c.population>pop.get(s)){m.set(s,c.name);pop.set(s,c.population);}
    return m;});
  // Minutes on the station's local clock, and the day offset from the search
  // date d (minutes are on d's clock). The offset is that of the delivery date
  // d + day, not of the day relative to the search (AR3 I2).
  function local(s,minutes,d){
    const value=minutes+offsetOf(s,d+Math.floor(minutes/1440));
    return{minutes:value,dayOffset:Math.floor(value/1440),clock:String(Math.floor((value%1440+1440)%1440/60)).padStart(2,'0')+':'+String((value%60+60)%60).padStart(2,'0')};
  }
  // Replacement buses without times that touch the journey's stations, the
  // origin or the destination on the search date (or the next one), and the
  // published sources the search could not use.
  async function notices(journeys,q){
    const n=index.notices||{},touched=[...new Set([...q.from,...q.to,...journeys.flatMap(j=>j.legs.flatMap(l=>[l.from,l.to]))])];
    const buses=(n.replacementBuses||[]).length?await busesAt(touched,q.date,true):[];
    return{replacementBuses:buses,sourcesWithoutTimes:n.sourcesWithoutTimes||[],stayOnBoardUnresolved:(index.stayOnBoard||{}).unresolved||{}};
  }
  // The replacement buses of the date that call at any of these stations (canonical ids, loaded on demand).
  // `nextDate` also counts buses of the following date (overnight journeys).
  async function busesAt(stationIndices,date,nextDate=false){
    requireBuilt();const ids=await stationIds(),wanted=new Set(stationIndices.map(i=>ids[i])),mask=nextDate?3:1;
    return(index.notices.replacementBuses||[]).filter(b=>(b.dateMask>>date&mask)&&b.stations.some(s=>wanted.has(s)))
      .map(b=>({id:b.id,line:b.line,operator:b.operator,source:b.source,stations:b.stations.map(s=>ids.indexOf(s)).filter(i=>i>=0)}));
  }
  async function geometry(stationIndices){requireBuilt();const geo=await once('geo',()=>json('station-geo.json.gz'));return stationIndices.map(i=>[geo.lat[i]/1e5,geo.lon[i]/1e5]);}
  // What the map needs to draw described legs on the atlas's own geometry:
  // the source journey and the canonical stations of each leg (loaded on demand).
  // Coordinates of each leg's stops, for the instant preview (station-geo only).
  async function legPoints(legs){requireBuilt();const geo=await once('geo',()=>json('station-geo.json.gz'));return legs.map(l=>(l.walk?[l.from.index,l.to.index]:l.stops).map(i=>[geo.lat[i]/1e5,geo.lon[i]/1e5]));}
  // Loaded once results are shown, so choosing one draws at once.
  async function warmDrawing(){requireBuilt();await Promise.all([once('geo',()=>json('station-geo.json.gz')),once('journey-ids',()=>json('journey-ids.json.gz'))]);return true;}
  // (Station-panel lookup stop and stop coordinates; no station index needed.)
  async function legIdentities(legs){
    requireBuilt();const[journeys,geo]=await Promise.all([once('journey-ids',()=>json('journey-ids.json.gz')),once('geo',()=>json('station-geo.json.gz'))]);
    const point=i=>[geo.lat[i]/1e5,geo.lon[i]/1e5];
    return legs.map(l=>l.walk?{walk:true,minutes:l.minutes,points:[point(l.from.index),point(l.to.index)]}:
      {source:l.source,journeyId:journeys.ids[l.pattern],lookupStop:journeys.lookupStops[l.pattern],board:l.board,alight:l.alight,points:l.stops.map(point)});
  }
  async function stationIdsOf(indices){requireBuilt();const ids=await stationIds();return indices.map(i=>ids[i]);}
  async function journeyIds(patterns){requireBuilt();const ids=(await once('journey-ids',()=>json('journey-ids.json.gz'))).ids;return patterns.map(p=>ids[p]);}

  return{open,prepare,searchStations,searchPlaces,resolveIds,route,sweep,legStops,nightOptions,ideas,tightenAll,busesAt,geometry,journeyIds,legIdentities,legPoints,warmDrawing,stationIdsOf,station:i=>{requireBuilt();return station(i);}};
}

