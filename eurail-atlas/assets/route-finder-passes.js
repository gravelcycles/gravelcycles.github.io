// The day passes of a forward answer: what the panel (route-finder.js
// fillDay) asks the worker to sweep after the first answer, in order. Pure,
// so the Node tests bound its cost.
//
// 1. The whole day with every corridor open: from the requested time to the
//    end of the day, then the earlier part (greyed in the list).
// 2. Corridors (owner, 1 Dec 2026: Simplon and Ticino routes both): each
//    other corridor's day with the rest left out, so its trains are not
//    hidden by later and faster ones over the quickest corridor.
// 3. Fewest trains (audit 2026-12, bug 1): each sweep step keeps the fastest
//    journey only, so a direct train could be hidden by a later, faster one
//    with a change; one pass limited to the fewest trains of the first answer.
// Cost (UI review, 1 Dec 2026: the whole day for every corridor took 3.3
// times as long, about a minute of worker time on a phone): passes 2 and 3
// cover only CORRIDOR_WINDOW minutes (Earlier and Later search beyond it):
// a corridor's from its first departure in the answer, the fewest trains'
// from the requested time. A corridor gets a pass only when its quickest
// journey of the first answer takes at most COMPARABLE times the quickest of
// all, and at least two corridors do (a twelve-hour detour over another
// border still shows in the first answer, but its day is not swept).
export const CORRIDOR_WINDOW=90,COMPARABLE=1.25;

// q: the answer's query (q.depart on the shared clock, q.corridors: the
// answer's corridor crossings or absent); journeys: the first answer's;
// start, end: the date's day on the shared clock. Returns [{query, from, until}].
export function dayPasses(q,journeys,start,end){
  const passes=[{query:q,from:Math.max(start,q.depart),until:end},{query:q,from:start,until:Math.min(end,q.depart)}];
  const from=Math.max(start,q.depart),until=Math.min(end,q.depart+CORRIDOR_WINDOW);
  if(until<=from)return passes.filter(p=>p.until>p.from);
  const corridors=q.corridors||[];
  const quickest=Math.min(...journeys.map(j=>j.arr-j.dep));
  const comparable=corridors.map((_,i)=>journeys.some(j=>j.corridor===i&&j.arr-j.dep<=COMPARABLE*quickest)).flatMap((ok,i)=>ok?[i]:[]);
  // The quickest journey's corridor is what the whole-day pass already lists.
  const first=journeys.find(j=>j.arr-j.dep===quickest)?.corridor;
  // Each from that corridor's first departure in the answer, where its trains are.
  if(comparable.length>1)for(const own of comparable)if(own!==first){
    const at=Math.max(from,Math.min(...journeys.filter(j=>j.corridor===own).map(j=>j.dep))),to=Math.min(end,at+CORRIDOR_WINDOW);
    passes.push({query:{...q,avoid:corridors.map((_,i)=>i).filter(i=>i!==own)},from:at,until:to});}
  const trains=journeys.map(j=>j.trains),fewest=Math.min(...trains);
  if(trains.length&&fewest<Math.max(...trains))passes.push({query:{...q,maxChanges:fewest-1},from,until});
  return passes.filter(p=>p.until>p.from);
}

// Early starts (owner, 24 Dec 2026: "I say start finding routes from 6 a.m.
// multi-day from like, say, Rome to Spain, and it starts showing me routes
// from like noon, even though there are routes that start at 8 a.m.").
// Refining (tightenAll) moves each journey of the first answer to the latest
// departure with the same arrival, so a morning start that arrives the next
// day became a noon start. For a journey that arrives on a later day than it
// leaves, the first answer's own start is kept as well, marked earlyStart,
// when it leaves at least EARLY_GAP minutes earlier than its refined twin:
// a day of travel and a night stop rather than a noon start. Same-day
// journeys keep only the refined one (an earlier start there only waits).
// first: the first answer's journeys; refined: tightenAll's, in the same order.
export const EARLY_GAP=60;
export function withEarlyStarts(first,refined){
  const out=[...refined],id=j=>j.dep+'|'+j.arr+'|'+j.trains,seen=new Set(refined.map(id));
  first.forEach((j,i)=>{const r=refined[i];
    if(!r||r.dep-j.dep<EARLY_GAP||!(j.arrLocal?.dayOffset>j.depLocal?.dayOffset)||seen.has(id(j)))return;
    seen.add(id(j));out.push({...j,earlyStart:true});});
  return out;
}
