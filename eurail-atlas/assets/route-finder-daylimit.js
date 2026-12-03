// Route finder: earliest arrival with a limit on travel per day, as a search
// constraint (audit 2026-12, bug 3; docs/RAIL_ROUTE_FINDER_DAY_TRIPS.md).
// Pure functions, no DOM, shared by the worker and the Node tests.
//
// A travel day is measured as trip-days.js splitDays() measures it: from the
// day's first departure to its last arrival, less the time spent at a via of
// the visitor's own choosing (up to its stay). A new day starts after a night:
// a wait at a station that the caller's `nightFrom` rule calls a night (the
// same rule splitDays applies: a travel window closing during the wait, or a
// long wait across local midnight). The rule is passed in as a threshold:
// nightFrom(station, arrival) is the earliest departure from that station that
// counts as "after a night" when the passenger got there at `arrival`. It must
// not decrease when the arrival is later (an earlier arrival can only add a
// night), which holds for both splitDays rules.
//
// The connection scan of route-finder-engine.js earliest() keeps one arrival
// per (phase, trains, station). Here a station keeps every label that is not
// dominated on (ready time, arrival, night threshold, deadline): the deadline
// is the latest arrival today's limit allows. A boarded trip keeps the best
// deadline per number of trains. A passenger may leave a train only by the
// deadline of the day they boarded it in, so every journey returned keeps
// every day within the limit, and no journey that keeps it is missed (the
// exhaustive reference in tests/route-finder-daylimit.test.mjs checks both).
//
// Supported as in earliest(): via (with and without stopover), tripAllowed,
// usable (hop masks: travel windows, avoided corridors), minChange,
// maxChanges, horizon, slack, reviewed footpaths, stay-on-board links,
// keepState and carry (multi-date searches). Not supported: arriveFrom.

import{MAX_TRAINS,INF,checkedMask,segment,finish,firstCallAfter,legTree}from'./route-finder-engine.js?v=d0597b453af4235e';

const NONE=-1,NEG=-INF;
// Node kinds: the origin, a train arrival, a train arrival that reached a via
// (its node is in the next phase), a walk, and a node carried from an earlier search.
const ORIGIN=0,RIDE=1,VIA=2,WALK=3,CARRIED=4;

// query: as earliest(), plus
//   maxDay: minutes of travel allowed per day (required),
//   nightFrom(station, arrival): see above (times on C's clock),
//   stays: Map station -> stay minutes left out of the day's travel (the visitor's vias).
export function earliestWithinDays(week,C,query){
  const N=week.N,K=Math.min(MAX_TRAINS,(query.maxChanges??5)+1),change=Math.max(1,query.minChange??5);
  const via=query.via||[],P=via.length+1,viaSet=via.map(v=>new Set(v.stations)),stopover=via.map(v=>Math.max(0,v.stopover||0));
  const target=new Set(query.to),isTarget=new Uint8Array(N);for(const s of target)isTarget[s]=1;
  const allowed=query.tripAllowed||null,usable=checkedMask(C,query.usable);
  const maxDay=query.maxDay,nightFrom=query.nightFrom,stays=query.stays&&query.stays.size?query.stays:null;
  if(!(maxDay>0)||typeof nightFrom!=='function')throw new Error('route_finder_day_limit_needs_max_day_and_night_rule');
  if(query.arriveFrom!==undefined&&query.arriveFrom!==null)throw new Error('route_finder_day_limit_has_no_arrive_from');
  const cell=(p,k,s)=>(p*(K+1)+k)*N+s,T=C.T;
  // ---- nodes (struct of arrays, grown by doubling) ----
  let count=0,cap=4096;
  let nT=new Int32Array(cap),nA=new Int32Array(cap),nN=new Int32Array(cap),nD=new Int32Array(cap),nW=new Int32Array(cap),
    nKind=new Uint8Array(cap),nCell=new Int32Array(cap),nConn=new Int32Array(cap),nEnter=new Int32Array(cap),nFrom=new Int32Array(cap),nWalk=new Int32Array(cap);
  const grow=()=>{cap*=2;const g=(a,C2)=>{const b=new C2(cap);b.set(a);return b;};
    nT=g(nT,Int32Array);nA=g(nA,Int32Array);nN=g(nN,Int32Array);nD=g(nD,Int32Array);nW=g(nW,Int32Array);
    nKind=g(nKind,Uint8Array);nCell=g(nCell,Int32Array);nConn=g(nConn,Int32Array);nEnter=g(nEnter,Int32Array);nFrom=g(nFrom,Int32Array);nWalk=g(nWalk,Int32Array);};
  // t: ready time (as earliest(): a change is added before boarding when k > 0),
  // a: arrival at the station, n: night threshold, d: deadline, w: minutes walked
  // from the origin before the first train (the day starts with the walk).
  const node=(kind,c,t,a,n,d,w,conn,enter,from,walk)=>{if(count===cap)grow();const x=count++;
    nKind[x]=kind;nCell[x]=c;nT[x]=t;nA[x]=a;nN[x]=n;nD[x]=d;nW[x]=w;nConn[x]=conn;nEnter[x]=enter;nFrom[x]=from;nWalk[x]=walk;return x;};
  // Labels per (phase, trains, station). Departures from a station are scanned
  // in time order and every label is ready later than the scan time it was
  // made at, so a cell keeps labels not yet ready in `pend` and, of the ready
  // ones, only what a boarding can use: the latest deadline (dV, node dX), the
  // earliest night threshold of a label without an origin walk (nV, nX) and the
  // shortest origin walk (wV, wX; those labels start the day at any boarding).
  // A boarding at minute b then gets b + maxDay if nV <= b (a night, the most
  // any label can give: a deadline set within a day is at most b + maxDay),
  // else the larger of dV and b - wV + maxDay. At a station with a via stay the
  // stay credit depends on each label's arrival: those cells keep every label (all).
  const cells=new Array(P*(K+1)*N);
  // occ[p * N + s]: bit k set when cell (p, k, s) holds a label.
  const occ=new Uint32Array(P*N);
  const cellOf=c=>{let o=cells[c];if(!o){o=cells[c]={pend:[],dV:NEG,dX:NONE,nV:INF,nX:NONE,wV:INF,wX:NONE,all:stays&&stays.has(c%N)?[]:null};
    const s=c%N,pk=(c-s)/N,k=pk%(K+1),p=(pk-k)/(K+1);occ[p*N+s]|=1<<k;}return o;};
  // (An origin walk label has no deadline of its own: it always starts the day.)
  const absorb=(o,x)=>{if(nW[x]===0){if(nD[x]>o.dV){o.dV=nD[x];o.dX=x;}if(nN[x]<o.nV){o.nV=nN[x];o.nX=x;}}else if(nW[x]<o.wV){o.wV=nW[x];o.wX=x;}};
  const covers=(x,a,n,d,w)=>x!==NONE&&nA[x]<=a&&nN[x]<=n&&nD[x]>=d&&nW[x]<=w;
  // Is a label with these values dominated in cell c? If not, drop the waiting ones it dominates.
  // Labels with fewer trains (one at least) count too: a journey with fewer
  // trains is as good. Not the origin's own labels: they board only up to the horizon.
  const fits=(c,t,a,n,d,w)=>{
    const s=c%N,pk=(c-s)/N,k=pk%(K+1),base=c-k*N;
    for(let kk=1;kk<k;kk++){const o=cells[base+kk*N];if(o&&(covers(o.dX,a,n,d,w)||covers(o.nX,a,n,d,w)||covers(o.wX,a,n,d,w)))return false;}
    const o=cells[c];if(!o)return true;
    // A ready label (ready no later than this one) with no worse arrival, night, deadline and walk.
    if(covers(o.dX,a,n,d,w)||covers(o.nX,a,n,d,w)||covers(o.wX,a,n,d,w))return false;
    const pend=o.pend;for(const x of pend)if(nT[x]<=t&&covers(x,a,n,d,w))return false;
    let keep=0;for(let i=0;i<pend.length;i++){const x=pend[i];if(!(t<=nT[x]&&a<=nA[x]&&n<=nN[x]&&d>=nD[x]&&w<=nW[x]))pend[keep++]=x;}
    pend.length=keep;return true;};
  const put=(c,x)=>{const o=cellOf(c);o.pend.push(x);if(o.all)o.all.push(x);};
  // Every label a later boarding may use: for a carried search.
  const kept=o=>{const out=new Set(o.all||o.pend);if(!o.all)for(const x of[o.dX,o.nX,o.wX])if(x!==NONE)out.add(x);return out;};
  // The destination in the last phase: arrivals only, the earliest per number of trains (and fewer).
  const bestAt=new Int32Array(K+1).fill(INF),bestNode=new Int32Array(K+1).fill(NONE);
  const finalBest=new Int32Array(K+1).fill(INF),finalNode=new Int32Array(K+1).fill(NONE),finalTo=new Int32Array(K+1).fill(NONE),finalMinutes=new Uint16Array(K+1);
  const foot=query.footpaths===false?null:week.footpaths||null;
  let walkIn=null;if(foot)for(const[s,list]of foot)for(const[b,w]of list)if(target.has(b)){walkIn??=new Map();if(!walkIn.has(s))walkIn.set(s,[]);walkIn.get(s).push([b,w]);}
  // ---- start: the origin, or the labels of an earlier search ----
  const carry=query.carry||null;let top=0;
  if(carry){const prev=carry.state;if(prev.P!==P||prev.K!==K||prev.N!==N||!prev.withinDays)throw new Error('route_finder_carry_does_not_match');
    const sh=carry.shift,minus=v=>v>=INF?INF:v<=NEG?NEG:v-sh;
    if(prev.detached){for(const r of prev.rows){const x=node(CARRIED,r.cell,minus(r.t),minus(r.a),minus(r.n),minus(r.d),r.w,NONE,NONE,r.ref,NONE);put(r.cell,x);}
      for(let k=0;k<=K;k++){const r=prev.best[k];if(r){const x=node(CARRIED,r.cell,minus(r.t),minus(r.t),NEG,NEG,0,NONE,NONE,r.ref,NONE);bestAt[k]=nT[x];bestNode[k]=x;}}}
    else{
    for(let c=0;c<prev.cells.length;c++){const o=prev.cells[c];if(!o)continue;
      for(const y of prev.kept(o)){const x=node(CARRIED,c,minus(prev.nT[y]),minus(prev.nA[y]),minus(prev.nN[y]),minus(prev.nD[y]),prev.nW[y],NONE,NONE,y,NONE);put(c,x);}}
    for(let k=0;k<=K;k++)if(prev.bestNode[k]!==NONE){const y=prev.bestNode[k],x=node(CARRIED,prev.nCell[y],minus(prev.nT[y]),minus(prev.nA[y]),NEG,NEG,0,NONE,NONE,y,NONE);bestAt[k]=nT[x];bestNode[k]=x;}}
    top=prev.top;}
  else for(const o of query.from){
    // The day starts at the first train (or the walk to it): any first boarding opens a day.
    const x=node(ORIGIN,cell(0,0,o),query.depart,query.depart,NEG,INF,0,NONE,NONE,NONE,NONE);put(cell(0,0,o),x);
    if(foot)for(const[b,w]of foot.get(o)||[]){const c=cell(0,0,b),t=query.depart+w;if(fits(c,t,t,NEG,INF,w))put(c,node(WALK,c,t,t,NEG,INF,w,NONE,NONE,x,o));}}
  // The deadline of a passenger boarding at minute b from node x at station s.
  const boardDeadline=(x,s,b)=>{
    if(b>=nN[x])return b-nW[x]+maxDay;
    if(stays){const stay=stays.get(s);if(stay)return nD[x]+Math.max(0,Math.min(stay,b-nA[x]));}
    return nD[x];};
  // ---- boarded trips: per (phase, trip), the best deadline per number of trains ----
  // A slot: K + 1 entries of deadline (sD), boarding connection or record (sE)
  // and boarding node (sB), in pooled arrays; tripSlot[phase * T + trip] is its
  // index (NONE: not boarded). Stay-on-board hand-offs wait in `pending` slots.
  const W=K+1,tripSlot=new Int32Array(P*T).fill(NONE),pending=new Map(),hasPending=new Uint8Array(T),records=[];
  let slots=0,slotCap=1024,sD=new Int32Array(slotCap*W),sE=new Int32Array(slotCap*W),sB=new Int32Array(slotCap*W);
  const slot=()=>{if(slots===slotCap){slotCap*=2;const g=a=>{const b=new Int32Array(slotCap*W);b.set(a);return b;};sD=g(sD);sE=g(sE);sB=g(sB);}
    const i=slots++,o=i*W;sD.fill(NEG,o,o+W);sE.fill(NONE,o,o+W);sB.fill(NONE,o,o+W);return o;};
  const firstBound=query.depart+(query.horizon??1440),slack=query.slack??360;let bound=INF;
  let lo=0,hi=C.count;while(lo<hi){const m=lo+hi>>1;if(C.dep[m]<query.depart)lo=m+1;else hi=m;}
  for(let c=lo;c<C.count;c++){
    if(C.dep[c]>bound)break;
    const t=C.trip[c];if(allowed&&!allowed(t))continue;
    const s=C.from[c],a=C.to[c],dep=C.dep[c],arr=C.arr[c];
    if(usable&&!usable[c]){for(let p=0;p<P;p++){const j=p*T+t;tripSlot[j]=NONE;if(hasPending[t])pending.delete(j*65536+s);}continue;}
    const board=(C.flags[c]&1)!==0,alight=(C.flags[c]&2)!==0;
    for(let p=0;p<=top;p++){
      const j=p*T+t;let st=tripSlot[j];
      if(hasPending[t]){const w=pending.get(j*65536+s);if(w!==undefined){if(st===NONE)st=tripSlot[j]=slot();for(let k=1;k<=K;k++)if(sD[w+k]>sD[st+k]){sD[st+k]=sD[w+k];sE[st+k]=sE[w+k];sB[st+k]=sB[w+k];}}}
      const here=occ[p*N+s];
      if(here&&board&&!(p===P-1&&isTarget[s]))for(let k=dep>firstBound?1:0;k<K;k++){if(!(here>>>k&1))continue;const o=cells[cell(p,k,s)];
        let bestD=NEG,from=NONE;const need=dep-(k?change:0);
        if(o.pend.length){const pend=o.pend;let keep=0;for(let i=0;i<pend.length;i++){const x=pend[i];if(nT[x]<=need)absorb(o,x);else pend[keep++]=x;}pend.length=keep;}
        if(o.all){for(const x of o.all)if(nT[x]<=need){const d=boardDeadline(x,s,dep);if(d>bestD){bestD=d;from=x;}}}
        else if(o.nV<=dep){bestD=dep+maxDay;from=o.nX;}
        else{if(o.dX!==NONE){bestD=o.dV;from=o.dX;}if(o.wX!==NONE&&dep-o.wV+maxDay>bestD){bestD=dep-o.wV+maxDay;from=o.wX;}}
        if(from!==NONE){if(st===NONE)st=tripSlot[j]=slot();if(bestD>sD[st+k+1]){sD[st+k+1]=bestD;sE[st+k+1]=c;sB[st+k+1]=from;}}}
      if(st===NONE)continue;
      if(alight){
        // A slot with more trains and no later deadline than one with fewer gives nothing new.
        let lead=NEG;
        for(let k=1;k<=K;k++){const d=sD[st+k];if(d<=lead||arr>d)continue;lead=d;
          let lazy=NONE;const arrival=()=>lazy!==NONE?lazy:(lazy=node(RIDE,cell(p,k,a),arr,arr,NEG,d,0,c,sE[st+k],sB[st+k],NONE));
          if(p===P-1&&isTarget[a]){if(arr<bestAt[k]){const x=arrival();for(let kk=k;kk<=K&&arr<bestAt[kk];kk++){bestAt[kk]=arr;bestNode[kk]=x;}}}
          else{const ce=cell(p,k,a),n=nightFrom(a,arr);if(fits(ce,arr,arr,n,d,0)){const x=arrival();nN[x]=n;put(ce,x);}}
          // Reaching a via station: the next phase starts there after the stopover.
          if(p+1<P&&viaSet[p].has(a)){const cv=cell(p+1,k,a),tv=arr+Math.max(0,stopover[p]-change),n=nightFrom(a,arr);
            if(fits(cv,tv,arr,n,d,0)){const x=node(VIA,cv,tv,arr,n,d,0,c,sE[st+k],sB[st+k],NONE);put(cv,x);if(p+1>top)top=p+1;}}
          // Reviewed footpaths straight after the train; the walk ends within the day.
          if(foot){const list=foot.get(a);if(list)for(const[b,w]of list){const end=arr+w;if(end>d||(p===P-1&&isTarget[b]))continue;
            const cw=cell(p,k,b),ready=arr+Math.max(w,change)-change,n=nightFrom(b,end);
            if(fits(cw,ready,end,n,d,0))put(cw,node(WALK,cw,ready,end,n,d,0,NONE,NONE,arrival(),a));}}
          if(walkIn&&p===P-1){const into=walkIn.get(a);if(into)for(const[b,w]of into){const end=arr+w;if(end>d)continue;
            for(let kk=k;kk<=K&&end<finalBest[kk];kk++){finalBest[kk]=end;finalNode[kk]=arrival();finalTo[kk]=b;finalMinutes[kk]=w;}}}
        }
        if(p===P-1){bound=Math.min(bound,bestAt[1],bestAt[K]+slack);if(finalBest[K]<INF)bound=Math.min(bound,finalBest[1],finalBest[K]+slack);}
      }
      // Riding through a via station without a stopover moves to the next phase on the same train.
      if(p+1<P&&!stopover[p]&&viaSet[p].has(a)){const q=(p+1)*T+t;let sq=tripSlot[q];
        for(let k=1;k<=K;k++)if(sD[st+k]>NEG&&(sq===NONE||sD[st+k]>sD[sq+k])){if(sq===NONE)sq=tripSlot[q]=slot();records.push([t,c,sE[st+k]]);sD[sq+k]=sD[st+k];sE[sq+k]=-(2+records.length-1);sB[sq+k]=sB[st+k];}
        if(sq!==NONE&&p+1>top)top=p+1;}
      // A reviewed stay-on-board link continues on another trip with no change.
      const next=C.hasStay[t]?C.stay.get(t*65536+a):undefined;
      if(next)for(const t2 of next){const key=(p*T+t2)*65536+a;let w=pending.get(key)??NONE;
        for(let k=1;k<=K;k++)if(sD[st+k]>NEG&&(w===NONE||sD[st+k]>sD[w+k])){if(w===NONE)w=slot();records.push([t,c,sE[st+k]]);sD[w+k]=sD[st+k];sE[w+k]=-(2+records.length-1);sB[w+k]=sB[st+k];}
        if(w!==NONE){pending.set(key,w);hasPending[t2]=1;}}
    }
  }
  const state={withinDays:true,P,K,N,top,C,records,cells,kept,bestNode,nT,nA,nN,nD,nW,nKind,nCell,nConn,nEnter,nFrom,nWalk,
    offset:carry?carry.state.offset+carry.shift:0,carry:carry?carry.state:null};
  const results=[];let previous=INF;
  for(let k=1;k<=K;k++){const walk=finalBest[k]<bestAt[k],time=walk?finalBest[k]:bestAt[k];
    if(time<previous){
      const groups=walk?[...legsTo(week,state,finalNode[k]),[{walk:true,from:C.to[nConn[finalNode[k]]],to:finalTo[k],minutes:finalMinutes[k]}]]:legsTo(week,state,bestNode[k]);
      results.push(finish(groups));previous=time;}}
  return query.keepState?{journeys:results,state}:results;
}

// The legs (groups of segments of one ride) that reach node x, in travel order.
function legsTo(week,state,x){
  const out=[];let guard=0;
  for(;;){
    if(++guard>256)throw new Error('route_finder_reconstruction_loop');
    const kind=state.nKind[x];
    if(kind===ORIGIN)return out;
    if(kind===CARRIED)return[...(state.carry.detached?state.carry.legsOf(state.nFrom[x]):legsTo(week,state.carry,state.nFrom[x])),...out];
    const s=state.nCell[x]%state.N;
    if(kind===WALK){out.unshift([{walk:true,from:state.nWalk[x],to:s,minutes:state.nA[x]-state.nA[state.nFrom[x]]}]);x=state.nFrom[x];continue;}
    // RIDE or VIA: the ride from its boarding (through via ride-throughs and stay-on-board hand-offs).
    const C=state.C,ride=[];let c=state.nConn[x],e=state.nEnter[x],t=C.trip[c];
    for(;;){
      if(e>=0){ride.unshift(segment(week,C,t,e,c,false,state.offset));break;}
      const[t1,cs,before]=state.records[-e-2];
      if(t1!==t){ride.unshift(segment(week,C,t,firstCallAfter(C,t,cs),c,true,state.offset));c=cs;t=t1;}
      e=before;
    }
    for(let n=ride.length-1;n>0;n--)if(ride[n].trip===ride[n-1].trip&&!ride[n].stayOnBoard){ride[n-1].alight=ride[n].alight;ride[n-1].to=ride[n].to;ride[n-1].arr=ride[n].arr;ride.splice(n,1);}
    out.unshift(ride);x=state.nFrom[x];
  }
}

// One step back from node x: its leg groups (travel order) and the node before
// them. -> {groups, up} | {end: true} | {carry: node of the earlier search}.
function stepNode(week,state,x){
  const kind=state.nKind[x];
  if(kind===ORIGIN)return{end:true};
  if(kind===CARRIED)return{carry:state.nFrom[x]};
  const s=state.nCell[x]%state.N;
  if(kind===WALK)return{groups:[[{walk:true,from:state.nWalk[x],to:s,minutes:state.nA[x]-state.nA[state.nFrom[x]]}]],up:state.nFrom[x]};
  const C=state.C,ride=[];let c=state.nConn[x],e=state.nEnter[x],t=C.trip[c];
  for(;;){
    if(e>=0){ride.unshift(segment(week,C,t,e,c,false,state.offset));break;}
    const[t1,cs,before]=state.records[-e-2];
    if(t1!==t){ride.unshift(segment(week,C,t,firstCallAfter(C,t,cs),c,true,state.offset));c=cs;t=t1;}
    e=before;
  }
  for(let n=ride.length-1;n>0;n--)if(ride[n].trip===ride[n-1].trip&&!ride[n].stayOnBoard){ride[n-1].alight=ride[n].alight;ride[n-1].to=ride[n].to;ride[n-1].arr=ride[n].arr;ride.splice(n,1);}
  return{groups:[ride],up:state.nFrom[x]};
}

// A detached copy of an earliestWithinDays() state (keepState): the labels a
// later search carries on from (route-finder-engine.js detach(), same idea),
// each with the legs reaching it, without the connection sets.
export function detachWithinDays(week,state){
  if(state.detached)return state;
  const tree=legTree(),memos=new Map();
  const treeOf=(st,x)=>{const pending=[];let id=-1,link=null;
    for(;;){let memo=memos.get(st);if(!memo){memo=new Map();memos.set(st,memo);}
      if(memo.has(x)){id=memo.get(x);break;}
      const r=stepNode(week,st,x);
      if(r.carry!==undefined){const prev=st.carry;
        if(prev.detached){link=[prev,r.carry];pending.push([st,x,[]]);break;}
        pending.push([st,x,null]);st=prev;x=r.carry;continue;}
      if(r.end){pending.push([st,x,[]]);break;}
      pending.push([st,x,r.groups]);x=r.up;}
    for(let n=pending.length-1;n>=0;n--){const[stn,xn,groups]=pending[n];
      if(groups===null){memos.get(stn).set(xn,id);continue;}
      id=tree.add(groups,id,n===pending.length-1?link:null);memos.get(stn).set(xn,id);}
    return id;};
  const row=(x,cell)=>({cell,t:state.nT[x],a:state.nA[x],n:state.nN[x],d:state.nD[x],w:state.nW[x],ref:treeOf(state,x)});
  const rows=[];
  for(let c=0;c<state.cells.length;c++){const o=state.cells[c];if(!o)continue;for(const x of state.kept(o))rows.push(row(x,c));}
  const best=Array.from({length:state.K+1},(_,k)=>state.bestNode[k]===NONE?null:row(state.bestNode[k],state.nCell[state.bestNode[k]]));
  return{withinDays:true,detached:true,P:state.P,K:state.K,N:state.N,top:state.top,offset:state.offset,rows,best,tree,legsOf:id=>tree.legs(id)};
}
