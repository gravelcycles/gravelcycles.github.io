import{RailR2,installRailR2,weekCacheKey}from'./rail-r2.js?v=970e2e82b6bc93a9';
import{decodeJSONResponse,decodeJSONBytes}from'./data-codec.js?v=190f1ebfe7c130e8';
import{fetchWithTransientRetry}from'./transient-fetch.js?v=9d23a925010a53c8';
import{setMeterSink}from'./net-meter.js?v=bc343f345420ac87';
export{fetchWithTransientRetry};
import{queryStationPanelJourneys}from'./station-panel.js?v=89ff574697bc0598';
import{setUiAssetMap}from'./ui-assets.js?v=0df7139e1d582466';
import{decodeDisplay}from'./display-codec.js?v=48c851b8b14c840c';
import{prepareEdge,normalize,journeyMatchesEdge,worldPoint}from'./atlas-core.js?v=8af4db9c687b74df';
import{PHYSICAL_HEAT_FORMAT,decodePhysicalHeat}from'./physical-heat.js?v=8af4db9c687b74df';
import{packPhysicalTransfer,isPhysicalTransfer}from'./physical-transfer.js?v=6fb8cdb72e48d964';
import{fetchPhysicalDisplay}from'./physical-heat-display.js?v=0a4c488bd22ae83c';

// Keep geometry as transferable numeric buffers. Sending the original nested
// coordinate arrays as well would make structured cloning stall the UI thread.
// A large document's edge rows go back in several messages (load-audit follow-up, December 2026): the main
// thread deserializes a structured-clone message in one task, and the through-continuation geometry alone took
// 240-460 ms there at 4x CPU. Each part carries only its own rows' geometry buffers; the last message carries the
// rest of the document with `parts` naming the list it completes (data-loader.js reassembles it in order).
export const LOAD_PART_ROWS=1000;
// Plain row lists that also travel in parts (TODO 16 / item 7): the full station list (about 36,000 stations and
// canonical stations) was one 420-540 ms structured-clone task at 4x CPU on a phone's first zoom past detail.
export const LOAD_PART_LISTS=['stations','canonicalStations'];
export function loadReplyMessages(id,{data,transfer},rows=LOAD_PART_ROWS){
  if(!data||typeof data!=='object'||Array.isArray(data)||isPhysicalTransfer(data))return[{message:{id,result:data},transfer}];
  const messages=[],parts={},result={...data},owned=new Set(transfer);
  const edges=Array.isArray(data.edges)&&data.edges.length>rows?data.edges:null;
  // Only rows that each own their geometry buffer can travel apart. A compact display shares one buffer between
  // all its rows (display-codec.js): moving it with the first part would detach it under every later part, and
  // copying it per part would multiply it, so such an edge list stays in the last message.
  let splitEdges=!!edges;
  if(edges){const seen=new Set();for(const edge of edges){const buffer=edge?._world?.buffer;if(!buffer)continue;if(seen.has(buffer)){splitEdges=false;break;}seen.add(buffer);}}
  if(splitEdges){
    for(let start=0;start<edges.length;start+=rows){
      const slice=edges.slice(start,start+rows),buffers=[];
      for(const edge of slice){const buffer=edge?._world?.buffer;if(buffer&&owned.has(buffer)){owned.delete(buffer);buffers.push(buffer);}}
      messages.push({message:{id,part:{key:'edges',rows:slice}},transfer:buffers});
    }
    parts.edges=edges.length;result.edges=[];
  }
  // Plain rows (no buffers) split freely.
  for(const key of LOAD_PART_LISTS){
    const list=data[key];
    if(!Array.isArray(list)||list.length<=rows)continue;
    for(let start=0;start<list.length;start+=rows)messages.push({message:{id,part:{key,rows:list.slice(start,start+rows)}},transfer:[]});
    parts[key]=list.length;result[key]=[];
  }
  if(!messages.length)return[{message:{id,result:data},transfer}];
  messages.push({message:{id,result,parts},transfer:[...owned]});
  return messages;
}

export function prepareLoadedData(data){
  const physical=data?.format===PHYSICAL_HEAT_FORMAT;
  if(physical)data=decodePhysicalHeat(data);
  data=decodeDisplay(data);
  const transfer=[],transferred=new Set();
  const prepare=rows=>rows.map(row=>{
    const edge=prepareEdge(row);if(!edge)return null;
    edge._pointCount=edge._world.length/2;
    edge.coords=[edge.coords[0],edge.coords[edge.coords.length-1]];
    if(!transferred.has(edge._world.buffer)){transferred.add(edge._world.buffer);transfer.push(edge._world.buffer);}return edge;
  }).filter(Boolean);
  if(physical){
    // Continent-scale sections must not allocate and transfer hundreds of
    // thousands of independent ArrayBuffers. Share one projected buffer,
    // as the compact station-pair display already does.
    if(data.edges.every(row=>row._world instanceof Float64Array)){
      // The lossless packed decoder already projected the complete geometry.
      // Reprojecting its endpoint-only coords would erase intermediate bends.
      for(const row of data.edges)if(!transferred.has(row._world.buffer)){transferred.add(row._world.buffer);transfer.push(row._world.buffer);}
    }else{
    const projected=new Float64Array(data.edges.reduce((n,row)=>n+row.coords.length*2,0));let offset=0;
    data.edges=data.edges.map(row=>{
      const start=offset;let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
      for(const[lon,lat]of row.coords){const[x,y]=worldPoint(lon,lat);projected[offset++]=x;projected[offset++]=y;minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);}
      return{...row,_world:projected.subarray(start,offset),_pointCount:row.coords.length,_bbox:[minX,minY,maxX,maxY],coords:[row.coords[0],row.coords.at(-1)]};
    });
    if(projected.length)transfer.push(projected.buffer);
    }
  }
  else if(Array.isArray(data?.edges))data.edges=prepare(data.edges);
  else if(Array.isArray(data)&&data[0]?.coords)data=prepare(data);
  // Keep one prepared collection: retaining the original section coordinates
  // as well would copy the large nested geometry back to the UI thread.
  if(data?.format===PHYSICAL_HEAT_FORMAT){
    // Preserve the renderer's existing weekly paint order, while moving its
    // expensive continent-sized sort off the interaction thread. Filtering a
    // globally sorted list preserves the same stable subset order.
    data.edges.sort((a,b)=>(a.weekly||0)-(b.weekly||0));data.sections=data.edges;
  }
  for(const rows of[data?.stations,data?.hubs])if(Array.isArray(rows))for(const row of rows)if(row&&typeof row==='object'&&typeof row.name==='string')row._name=normalize(row.name);
  return{data,transfer};
}

// This is the same direct-ride test as the UI: exact ordered passenger calls,
// source pickup/drop-off permissions, and no inferred connecting itinerary.
export function findMatchingJourneys(parts,fromValues,toValues){
  const from=new Set(fromValues),to=new Set(toValues),unique=new Map(),matches=[];
  for(const part of parts)for(const journey of part.journeys||[])unique.set(journey.id,journey);
  for(const journey of unique.values()){
    if(!Array.isArray(journey.stops))continue;let match=null;
    for(let i=0;i<journey.stops.length&&!match;i++){
      const call=journey.stops[i],id=Array.isArray(call)?call[0]:call.id;
      if(!from.has(id))continue;
      const pickup=Array.isArray(call)?String(call[1]??'0'):String(call.pickup??'0');
      if(pickup==='1')continue;
      for(let k=i+1;k<journey.stops.length;k++){
        const end=journey.stops[k],id=Array.isArray(end)?end[0]:end.id;
        const drop=Array.isArray(end)?String(end[2]??'0'):String(end.dropoff??'0');
        if(to.has(id)&&drop!=='1'){match={from:i,to:k,conditional:['2','3'].includes(pickup)||['2','3'].includes(drop)};break;}
      }
    }
    if(match)matches.push({...journey,_match:match});
  }
  return{matches,loaded:unique.size};
}

const journeyParts=new Map(),decodedSizes=new WeakMap();
const JOURNEY_CACHE_BYTES=64*1024*1024;let journeyCacheBytes=0;
let fetching=0;const fetchQueue=[];
function pump(){while(fetching<3&&fetchQueue.length){const task=fetchQueue.shift();if(task.signal?.aborted){task.reject(abortError());continue;}fetching++;task.run().then(task.resolve,task.reject).finally(()=>{fetching--;pump();});}}
function abortError(){return new DOMException('Data request cancelled','AbortError');}
// Static hosting occasionally answers a packet with a transient 5xx or drops
// the connection. Retry those a bounded number of times before reporting a
// failure; 4xx answers and cancellations are final.
export function readJSON(url,{fresh=false,signal}={}){
  return new Promise((resolve,reject)=>{
    if(signal?.aborted){reject(abortError());return;}
    const task={signal,resolve,reject,run:async()=>{
      const response=await fetchWithTransientRetry(url,{cache:fresh?'no-cache':'default',signal});
      if(!response.ok)throw new Error('HTTP '+response.status+' for '+new URL(url).pathname);
      let decoded=0;const data=await decodeJSONResponse(response,size=>{decoded=size;});
      if(data&&typeof data==='object')decodedSizes.set(data,decoded);return data;
    }};
    const abort=()=>{const i=fetchQueue.indexOf(task);if(i>=0){fetchQueue.splice(i,1);reject(abortError());}};
    signal?.addEventListener('abort',abort,{once:true});
    task.resolve=value=>{signal?.removeEventListener('abort',abort);resolve(value);};
    task.reject=error=>{signal?.removeEventListener('abort',abort);reject(error);};
    fetchQueue.push(task);pump();
  });
}
async function journeyPart(url,signal){
  if(signal?.aborted)throw abortError();
  const key=weekCacheKey(url);
  if(journeyParts.has(key)){const cached=journeyParts.get(key);journeyParts.delete(key);journeyParts.set(key,cached);return shareJourneyPart(key,cached,signal);}
  // A station/edge change may cancel one lookup while another is reading the
  // same country part. Give the shared download its own lifetime; one caller
  // must not abort another caller's request or poison its cached promise.
  const cached={cost:0,promise:null,controller:new AbortController(),readers:0,settled:false};
  cached.promise=readJSON(url,{signal:cached.controller.signal}).then(data=>{
    cached.settled=true;
    // A conservative estimate covers text plus parsed arrays/objects. Large
    // parts still answer this lookup but are not retained after it completes.
    cached.cost=(decodedSizes.get(data)||0)*3;
    if(journeyParts.get(key)===cached){journeyCacheBytes+=cached.cost;trimJourneyCache();}
    return data;
  }).catch(error=>{cached.settled=true;removeJourneyPart(key,cached);throw error;});
  journeyParts.set(key,cached);
  // Two decoded country parts are enough for an ordinary cross-border lookup.
  // Other files can be fetched again; visited regions must not accumulate forever.
  trimJourneyCache();return shareJourneyPart(key,cached,signal);
}
function shareJourneyPart(url,cached,signal){
  return new Promise((resolve,reject)=>{
    let finished=false;cached.readers++;
    const finish=(settle,value)=>{
      if(finished)return;finished=true;signal?.removeEventListener('abort',cancel);cached.readers--;
      if(!cached.readers&&!cached.settled){removeJourneyPart(url,cached);cached.controller.abort();}
      settle(value);
    };
    const cancel=()=>finish(reject,abortError());
    signal?.addEventListener('abort',cancel,{once:true});
    cached.promise.then(value=>finish(resolve,value),error=>finish(reject,error));
    if(signal?.aborted)cancel();
  });
}
function removeJourneyPart(url,expected){const found=journeyParts.get(url);if(found&&(!expected||found===expected)){journeyParts.delete(url);journeyCacheBytes-=found.cost;}}
function trimJourneyCache(){
  // Pending parts occupy the bounded fetch queue, not the decoded cache. Do
  // not evict them just because a cross-border lookup needs >2 files: that
  // would start duplicate requests while the original files are still loading.
  const completed=[...journeyParts].filter(([,part])=>part.settled);
  while(completed.length>2||journeyCacheBytes>JOURNEY_CACHE_BYTES){const oldest=completed.shift();if(!oldest)break;removeJourneyPart(oldest[0],oldest[1]);}
}
export async function queryJourneys(urls,from,to,{signal}={}){
  const parts=await Promise.all(urls.map(url=>journeyPart(url,signal)));
  if(signal?.aborted)throw abortError();
  return findMatchingJourneys(parts,from,to);
}
export function findEdgeJourneys(parts,directions){
  const matches=new Map();
  for(const part of parts)for(const journey of part.journeys||[]){
    if(directions.some(edge=>journeyMatchesEdge(journey,edge)))matches.set(JSON.stringify([journey.source,journey.snapshot,journey.id,journey.agencyPrimary!==false]),journey);
  }
  return[...matches.values()];
}
export async function queryEdgeJourneys(urls,directions,{signal,onProgress}={}){
  let done=0;onProgress?.(0,urls.length);
  const parts=await Promise.all(urls.map(url=>journeyPart(url,signal).then(part=>{onProgress?.(++done,urls.length);return part;})));
  if(signal?.aborted)throw abortError();
  return findEdgeJourneys(parts,directions);
}
function collectStationJourneys(part,ids,matches){
  for(const journey of part.journeys||[]){
    if((journey.stops||[]).some(call=>ids.has(Array.isArray(call)?call[0]:call.id)))matches.set(JSON.stringify([journey.source,journey.snapshot,journey.id,journey.agencyPrimary!==false]),journey);
  }
}
export function findStationJourneys(parts,stationIds){
  const ids=new Set(stationIds),matches=new Map();
  for(const part of parts)collectStationJourneys(part,ids,matches);
  return[...matches.values()];
}
export async function queryStationJourneys(urls,stationIds,{signal,onProgress}={}){
  const ids=new Set(stationIds),matches=new Map();
  // A city can span many parts. Keep only matching journeys after each batch,
  // allowing the bounded part cache to release old unmatched decoded rows.
  if(signal?.aborted)throw abortError();
  onProgress?.(0,urls.length);
  for(let start=0;start<urls.length;start+=3){
    const parts=await Promise.all(urls.slice(start,start+3).map(url=>journeyPart(url,signal)));
    if(signal?.aborted)throw abortError();
    for(const part of parts)collectStationJourneys(part,ids,matches);
    onProgress?.(Math.min(start+3,urls.length),urls.length);
  }
  return[...matches.values()];
}

if(typeof WorkerGlobalScope!=='undefined'&&globalThis instanceof WorkerGlobalScope){
  setMeterSink(list=>globalThis.postMessage({netMeter:list}));
  const controllers=new Map();
  globalThis.addEventListener('message',async event=>{
    const message=event.data;
    if(message?.op==='cancel'){controllers.get(message.id)?.abort();return;}
    // The page's version map (ui-assets.js), sent before the first request.
    if(message?.op==='uiAssets'){setUiAssetMap(message.map);return;}
    // The main thread installs the rail pointer before its first data request;
    // messages are ordered, so every later fetch in this worker goes through it.
    if(message?.op==='railR2'){
      const source=new RailR2(message.pointer,{pagesBase:message.pagesBase});
      // This source's events stay in the worker: report a lite read to the page.
      source.onDegraded(detail=>{if(detail.kind==='lite')globalThis.postMessage({railDegraded:detail});});
      installRailR2(source);return;
    }
    if(!Number.isInteger(message?.id))return;
    const controller=new AbortController();controllers.set(message.id,controller);
    const progress=(done,total)=>{if(!controller.signal.aborted)globalThis.postMessage({id:message.id,progress:{done,total}});};
    try{
      if(message.op==='physicalDisplay'){
        // Already the transport: typed columns and the shared profiles.
        const transport=await fetchPhysicalDisplay(message.url,{signal:controller.signal});
        if(!controller.signal.aborted)globalThis.postMessage({id:message.id,result:transport.data},transport.transfer);
      }else if(message.op==='load'||message.op==='decode'){
        const result=prepareLoadedData(message.op==='decode'?await decodeJSONBytes(message.bytes):await readJSON(message.url,{fresh:message.fresh,signal:controller.signal}));
        if(!controller.signal.aborted){const packed=packPhysicalTransfer(result.data);if(packed)globalThis.postMessage({id:message.id,result:packed.data},packed.transfer);else for(const part of loadReplyMessages(message.id,result))globalThis.postMessage(part.message,part.transfer);}
      }else if(message.op==='journeys'){
        const result=await queryJourneys(message.urls,message.from,message.to,{signal:controller.signal});
        if(!controller.signal.aborted)globalThis.postMessage({id:message.id,result});
      }else if(message.op==='edgeJourneys'){
        const result=await queryEdgeJourneys(message.urls,message.directions,{signal:controller.signal,onProgress:progress});
        if(!controller.signal.aborted)globalThis.postMessage({id:message.id,result});
      }else if(message.op==='stationJourneys'){
        const result=await queryStationJourneys(message.urls,message.stationIds,{signal:controller.signal,onProgress:progress});
        if(!controller.signal.aborted)globalThis.postMessage({id:message.id,result});
      }else if(message.op==='stationPanelJourneys'){
        const result=await queryStationPanelJourneys(message.url,message.runs,message.stationIds,{signal:controller.signal,onProgress:progress});
        if(!controller.signal.aborted)globalThis.postMessage({id:message.id,result});
      }else throw new Error('Unsupported data-worker request');
    }catch(error){globalThis.postMessage({id:message.id,error:{name:error.name,message:error.message}});}
    finally{controllers.delete(message.id);}
  });
}
