// Rail data from the R2 Worker, with the Pages lite fallback and hash checks
// (docs/R2_MIGRATION_PLAN.md, sections 2a and 6a). Inactive unless the
// manifest names a rail pointer; then every rail object is
//   1. requested from the Worker by its SHA-256 (o/<sha>), at most 8 at a time;
//   2. on a refusal (1027, 1015, 429, 5xx, CORS or network failure, or a
//      20-second timeout) the Worker is marked refusing for 10 minutes, and an
//      object with a lite copy is read from Pages (assets/rail-lite/<site path>);
//   3. checked with WebCrypto SHA-256 against the inventory before use,
//      whichever copy answered. A mismatch counts as a refusal of that copy.
// An object with no lite copy while the Worker refuses raises
// DetailUnavailable, which the caller shows as a notice, never an empty panel.

export const REFUSAL_MS=10*60*1000;
export const TIMEOUT_MS=20000;
export const MAX_CONCURRENT=8;
// A static-host answer that never arrived (a dropped connection, a timeout) or a 429/5xx from the host is transient:
// it is retried quietly after these pauses. Then an object with a Pages lite copy reads that copy (never the Worker,
// so a host outage does not move the cold visit onto the Worker's daily cap); one without asks the data Worker once
// (planning, 4 Dec). A host failure never marks the Worker refusing (owner, 4 Dec: on an iPhone over LTE one dropped
// request stopped every detail read for 10 minutes).
export const HOST_RETRY_MS=[400,1500];
// The time to an answer's headers on the static host (the body is not timed: a slow LTE download is never cut). A
// host that hangs costs three of these plus the pauses (about 20 s) before the lite copy or the Worker, not three
// full TIMEOUT_MS (lane A on #1147: about 62 s per object). The Worker and Pages keep TIMEOUT_MS.
export const HOST_TIMEOUT_MS=6000;
const SHA=/^[0-9a-f]{64}$/;

// The notice text depends on why: a refusal the daily limit explains, or a copy
// that failed (integrity, network) where the limit would be the wrong claim.
export const NOTICES={
  worker_refusing:'Detailed data is temporarily unavailable (daily limit reached); it returns after 00:00 UTC. Trains still show on the map.',
  failed:'Detailed data could not be loaded right now. Trains still show on the map; try again in a few minutes.',
};
export function noticeFor(reason){return reason==='worker_refusing'?NOTICES.worker_refusing:NOTICES.failed;}
export class DetailUnavailable extends Error{constructor(path,reason){super(noticeFor(reason));this.name='DetailUnavailable';this.path=path;this.reason=reason;}}
export class HashMismatch extends Error{constructor(path,where){super('hash mismatch: '+path+' from '+where);this.name='HashMismatch';this.path=path;this.where=where;}}

// The static-assets host (launch readiness, F0 3 Dec): when the pointer names `assets`, every read
// goes there (same keys as the Worker: o/<sha>, m/rail/<sha>.json, d/rail/..., current.json) at no
// Worker invocation; an object above the per-file limit of static assets stays on the Worker.
export const HOST=/^https:\/\/[a-z0-9.-]+\.workers\.dev$/;
export const ASSET_MAX_BYTES=25*1024*1024;
const validAssets=pointer=>pointer.assets===undefined||(typeof pointer.assets==='string'&&HOST.test(pointer.assets));
export const readBase=pointer=>pointer.assets||pointer.worker;
// Site paths the static host also holds under the typed key o/<sha>.json (plain JSON; .json.gz is compressed already).
export const typedJSON=path=>path.endsWith('.json');

// The pointer as published beside the manifest: Worker base, the delivery's
// manifest hash, its inventory (site path -> {sha256, bytes}) and the lite list.
export function validPointer(pointer){
  if(!pointer||typeof pointer!=='object'||pointer.kind!=='rail_r2_pointer')return false;
  if(typeof pointer.worker!=='string'||!HOST.test(pointer.worker)||!validAssets(pointer))return false;
  if(!SHA.test(pointer.manifestSha256||''))return false;
  if(!pointer.objects||typeof pointer.objects!=='object')return false;
  for(const info of Object.values(pointer.objects))if(!info||!SHA.test(info.sha256||'')||!Number.isInteger(info.bytes))return false;
  if(!Array.isArray(pointer.fallback))return false;
  for(const row of pointer.fallback)if(!row||typeof row.path!=='string'||pointer.objects[row.path]?.sha256!==row.sha256)return false;
  if(pointer.decoded!==undefined&&!validDecoded(pointer.decoded))return false;
  for(const row of pointer.decoded||[])if(pointer.objects[row.path]?.sha256!==row.sha256)return false;
  return true;
}
// railPointer.decoded (rail_data/r2_site.py decoded_rows): stored-gzip products the static host also holds gunzipped
// under the typed key o/<decodedSha256>.json, which it sends compressed better than the stored gzip (planning, 4 Dec,
// item A). Optional: a page composed before it has none.
const validDecoded=rows=>Array.isArray(rows)&&rows.every(row=>row&&typeof row.path==='string'&&SHA.test(row.sha256||'')
  &&SHA.test(row.decodedSha256||'')&&Number.isInteger(row.decodedBytes)&&row.decodedBytes>0);


export async function sha256Hex(bytes,subtle=globalThis.crypto?.subtle){
  const digest=await subtle.digest('SHA-256',bytes);
  return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
}

export async function gunzip(bytes){
  const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

export function createLimiter(max=MAX_CONCURRENT){
  let active=0;const queue=[];
  const next=()=>{if(active>=max||!queue.length)return;active++;const{task,resolve,reject}=queue.shift();
    Promise.resolve().then(task).then(resolve,reject).finally(()=>{active--;next();});};
  const run=task=>new Promise((resolve,reject)=>{queue.push({task,resolve,reject});next();});
  run.active=()=>active;run.queued=()=>queue.length;
  return run;
}

// The viewer is degraded when an object was read from its lite copy instead of
// the Worker, or could not be read at all: the main view then shows less than
// the full delivery. Each first occurrence per object is reported once, to
// onDegraded() listeners and as a DEGRADED_EVENT on globalThis (detail:
// {kind:'lite'|'unavailable', path, reason}); isDegraded() and degradedState()
// answer at any time (also from the console: activeRailR2()?.degradedState()).
export const DEGRADED_EVENT='rail-r2-degraded';
export class RailR2{
  constructor(pointer,{pagesBase,fetchImpl=globalThis.fetch?.bind(globalThis),now=()=>Date.now(),subtle=globalThis.crypto?.subtle,limit=createLimiter(),hostRetryMs=HOST_RETRY_MS,hostTimeoutMs=HOST_TIMEOUT_MS}={}){
    if(!validPointer(pointer))throw new Error('invalid rail pointer');
    this.pointer=pointer;this.pagesBase=pagesBase;this.fetch=fetchImpl;this.now=now;this.subtle=subtle;this.limit=limit;this.hostRetryMs=hostRetryMs;this.hostTimeoutMs=hostTimeoutMs;
    this.lite=new Map(pointer.fallback.map(row=>[row.path,row]));
    this.decoded=new Map((pointer.decoded||[]).map(row=>[row.path,row]));
    this.refusingUntil=0;this.inflight=new Map();
    this.degraded={lite:new Map(),unavailable:new Map()};this.listeners=new Set();
  }
  onDegraded(listener){this.listeners.add(listener);return()=>this.listeners.delete(listener);}
  isDegraded(){return this.degraded.lite.size>0||this.degraded.unavailable.size>0;}
  degradedState(){return{degraded:this.isDegraded(),lite:[...this.degraded.lite.keys()],unavailable:[...this.degraded.unavailable.keys()]};}
  _degrade(kind,path,reason){
    if(this.degraded[kind].has(path))return;
    this.degraded[kind].set(path,reason);
    const detail={kind,path,reason};
    for(const listener of this.listeners){try{listener(detail);}catch(error){/* a listener never breaks a data read */}}
    try{if(typeof globalThis.dispatchEvent==='function'&&typeof CustomEvent==='function')globalThis.dispatchEvent(new CustomEvent(DEGRADED_EVENT,{detail}));}catch(error){/* no event target */}
  }
  _unavailable(path,reason){this._degrade('unavailable',path,reason);return new DetailUnavailable(path,reason);}
  // The refusing window gates the data Worker only; the static host is always tried.
  refusing(){return this.now()<this.refusingUntil;}
  onHost(url){return!!this.pointer.assets&&url.startsWith(this.pointer.assets+'/');}
  // A failure worth asking again: no answer at all, or a 429/5xx. Never a 404, a bad body or a refusal already decided.
  transient(error){return!(error instanceof HashMismatch)&&!(error instanceof DetailUnavailable)&&(error?.status===undefined||error.status===429||error.status>=500);}
  async _pause(ms,signal){
    if(signal?.aborted)throw signal.reason??new DOMException('Aborted','AbortError');
    await new Promise((resolve,reject)=>{const timer=setTimeout(()=>{signal?.removeEventListener?.('abort',stop);resolve();},ms);
      const stop=()=>{clearTimeout(timer);reject(signal.reason??new DOMException('Aborted','AbortError'));};signal?.addEventListener?.('abort',stop,{once:true});});
  }
  // ``run`` once, and again after each HOST_RETRY_MS pause while its failure is transient (static-host reads only).
  async _hostRetry(run,signal){
    for(let attempt=0;;attempt++){
      try{return await run();}
      catch(error){if(signal?.aborted||!this.transient(error)||attempt>=this.hostRetryMs.length)throw error;}
      await this._pause(this.hostRetryMs[attempt],signal);
    }
  }
  markRefusing(){this.refusingUntil=this.now()+REFUSAL_MS;}
  info(path){const info=this.pointer.objects[path];if(!info)throw new Error('not in the rail inventory: '+path);return info;}
  // The manifest is stored as m/rail/<sha>.json; every other object as o/<sha>.
  workerURL(path){const info=this.info(path);if(path==='data/manifest.json'&&info.sha256===this.pointer.manifestSha256)return this.manifestURL();return(info.bytes>ASSET_MAX_BYTES?this.pointer.worker:readBase(this.pointer))+'/o/'+info.sha256;}
  manifestURL(){return readBase(this.pointer)+'/m/rail/'+this.pointer.manifestSha256+'.json';}
  // A plain JSON object on the static host by its typed key o/<sha>.json: the host types a file by its extension and
  // compresses typed text, so this copy is sent compressed while the bare o/<sha> is not (rail_data/static_assets.py).
  typedURL(path){const url=this.workerURL(path);return typedJSON(path)&&this.pointer.assets&&url===this.pointer.assets+'/o/'+this.info(path).sha256?url+'.json':url;}
  // The decoded copy of a stored-gzip product the page names (railPointer.decoded) for exactly this object, on the
  // static host only: {url, sha256} or null. The bytes are the gunzipped JSON; every reader decodes by content
  // (data-codec.js decodeJSONBytes), so a plain body reads as the stored gzip did.
  decodedURL(path){const row=this.decoded.get(path);
    return row&&this.pointer.assets&&this.info(path).sha256===row.sha256&&row.decodedBytes<=ASSET_MAX_BYTES
      ?{url:this.pointer.assets+'/o/'+row.decodedSha256+'.json',sha256:row.decodedSha256}:null;}
  // The same object on the data Worker (the static host's backstop for an object it does not hold yet).
  workerFallbackURL(path){const info=this.info(path);return path==='data/manifest.json'&&info.sha256===this.pointer.manifestSha256
    ?this.pointer.worker+'/m/rail/'+this.pointer.manifestSha256+'.json':this.pointer.worker+'/o/'+info.sha256;}
  // The lite set sits under assets/rail-lite/ with each object's full site path
  // (rail_data/r2_site.py), outside data/, which stays the manifest inventory.
  liteURL(path){return new URL('assets/rail-lite/'+path,this.pagesBase).href;}
  hasLite(path){return this.lite.has(path);}

  async _get(url,{signal,headers}={}){
    const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),this.onHost(url)?this.hostTimeoutMs:TIMEOUT_MS);
    const abort=()=>controller.abort();signal?.addEventListener?.('abort',abort,{once:true});
    try{return await this.fetch(url,{signal:controller.signal,headers,mode:'cors',credentials:'omit'});}
    finally{clearTimeout(timer);signal?.removeEventListener?.('abort',abort);}
  }

  async _verified(url,expected,path,where,options){
    const response=await this._get(url,options);
    if(!response.ok){const error=new Error('status '+response.status);error.status=response.status;throw error;}
    const bytes=await response.arrayBuffer();
    if(await sha256Hex(bytes,this.subtle)!==expected)throw new HashMismatch(path,where);
    return bytes;
  }

  // The verified bytes of one rail object, as fetched (gzip stays compressed).
  // A start-up projection fetched by hash while the inventory loaded (railR2Live, /current.json
  // startup): adopted only when this week's inventory names exactly that path and hash.
  adoptPrefetch(prefetch){
    if(prefetch&&this.pointer.objects[prefetch.path]?.sha256===prefetch.sha256)this.prefetched=prefetch;
    return this;
  }
  // Concurrent reads of one object share one request (planning, 4 Dec: a degraded visit asked the Worker for the same
  // o/<sha> three times). The shared read is aborted only when every waiting caller has aborted; with more than one
  // caller each gets its own copy, so a buffer one caller transfers to a Worker never detaches another's.
  async bytes(path,{signal}={}){
    if(signal?.aborted)throw signal.reason??new DOMException('Aborted','AbortError');
    const key=path+'\n'+this.info(path).sha256;
    let entry=this.inflight.get(key);
    if(!entry){
      const controller=new AbortController();
      entry={controller,waiting:0,callers:0};
      entry.promise=this._bytes(path,{signal:controller.signal}).finally(()=>{if(this.inflight.get(key)===entry)this.inflight.delete(key);});
      entry.promise.catch(()=>{});
      this.inflight.set(key,entry);
    }
    entry.waiting++;entry.callers++;
    let onAbort=null;
    const aborted=signal?new Promise((_,reject)=>{onAbort=()=>reject(signal.reason??new DOMException('Aborted','AbortError'));signal.addEventListener?.('abort',onAbort,{once:true});}):null;
    try{
      const bytes=await(aborted?Promise.race([entry.promise,aborted]):entry.promise);
      return entry.callers>1?bytes.slice(0):bytes;
    }finally{
      if(onAbort)signal.removeEventListener?.('abort',onAbort);
      entry.waiting--;
      if(signal?.aborted&&entry.waiting===0){entry.controller.abort();if(this.inflight.get(key)===entry)this.inflight.delete(key);}
    }
  }
  async _bytes(path,{signal}={}){
    const info=this.info(path);
    if(this.prefetched?.path===path&&this.prefetched.sha256===info.sha256){
      const early=await this.prefetched.promise;
      if(early&&await sha256Hex(early,this.subtle)===info.sha256)return early;
    }
    // The decoded copy on the static host, verified by the hash the page names for it; any miss (a host staged
    // before decoded copies, a 404, a bad body) reads the stored object exactly as before, unreported.
    const decoded=this.decodedURL(path);
    if(decoded){
      try{return await this.limit(()=>this._verified(decoded.url,decoded.sha256,path,'worker',{signal}));}
      catch(error){if(signal?.aborted)throw error;}
    }
    let why=null;
    const url=this.typedURL(path),hosted=this.onHost(url);
    const read=target=>this.limit(()=>this._verified(target,info.sha256,path,'worker',{signal}));
    if(hosted||!this.refusing()){
      try{return await(hosted?this._hostRetry(()=>read(url),signal):read(url));}
      catch(error){
        if(signal?.aborted)throw error;
        // A host staged before typed keys answers 404 for o/<sha>.json: its bare key, before the Worker.
        if(error.status===404&&url!==this.workerURL(path)){
          try{return await this._hostRetry(()=>read(this.workerURL(path)),signal);}
          catch(again){if(signal?.aborted)throw again;error=again;}
        }
        let failed=error,fromWorker=!hosted;
        // On the static-assets host a 404 is an object not staged yet (a week released before a restage), and a host
        // still unreachable after its retries cannot serve an object that has no lite copy: the data Worker serves
        // every object of the served set, so it is asked once, unless it is refusing.
        const unreachable=hosted&&this.transient(error)&&!this.hasLite(path);
        if(hosted&&(error.status===404||unreachable)&&!this.refusing()){
          try{return await read(this.workerFallbackURL(path));}
          catch(again){if(signal?.aborted)throw again;if(unreachable){failed=again;fromWorker=true;}}
        }
        // A 404 is a missing object (an incomplete upload), not a refusal: the
        // Worker stays in use, but an object with a lite copy still loads.
        if(failed.status===404){if(!this.hasLite(path)){this._degrade('unavailable',path,'missing');throw failed;}why='missing';}
        // A bad body is a failure of that answer, as in range(): try the lite
        // copy, but do not stop asking the Worker for other objects.
        else if(failed instanceof HashMismatch)why='hash_mismatch';
        // Only the data Worker's own failure (a 429/5xx, or no answer: its daily-limit page carries no CORS header)
        // marks it refusing. A static host that stays unreachable after its retries marks nothing.
        else if(fromWorker){this.markRefusing();why='worker_refusing';}
        else why='host_unreachable';
      }
    }else why='worker_refusing';
    if(this.hasLite(path)){
      let bytes;
      try{bytes=await this._verified(this.liteURL(path),info.sha256,path,'pages',{signal});}
      catch(error){if(signal?.aborted)throw error;throw this._unavailable(path,'lite_failed');}
      this._degrade('lite',path,why);
      return bytes;
    }
    // A week product the Pages tree also carries at its own path (the route-finder timetable,
    // border links, the start-up projection; never data/, which a pointer site does not hold):
    // used only when its bytes have exactly the hash this week's inventory names, so the page's
    // copy serves while the Worker refuses and another week's copy is never mixed in
    // (docs/fast-release/DC_INTERFACE_CONTRACT.md, section 4).
    if(!path.startsWith('data/')){
      try{
        const bytes=await this._verified(new URL(path,this.pagesBase).href,info.sha256,path,'pages',{signal});
        this._degrade('lite',path,why);
        return bytes;
      }catch(error){if(signal?.aborted)throw error;}
    }
    throw this._unavailable(path,why==='worker_refusing'?'worker_refusing':why==='missing'?'missing':'failed');
  }

  // One raw byte range of an object, with the same host and Worker rules as bytes(): the static host is retried
  // quietly, then backed by the Worker once; only the Worker's own failure marks it refusing. Returns the
  // Response (any status below 500 other than 429) or raises DetailUnavailable.
  async _rangeGet(path,headers,signal){
    const url=this.workerURL(path),hosted=this.onHost(url);
    if(!hosted&&this.refusing())throw this._unavailable(path,'worker_refusing');
    const once=target=>this.limit(async()=>{const response=await this._get(target,{signal,headers});
      if(response.status>=500||response.status===429){const error=new Error('status '+response.status);error.status=response.status;throw error;}
      return response;});
    try{return await(hosted?this._hostRetry(()=>once(url),signal):once(url));}
    catch(error){
      if(signal?.aborted)throw error;
      // Ranges have no lite copy: a host still unreachable after its retries is backed by the Worker once.
      if(hosted&&this.transient(error)&&!this.refusing()){
        try{return await once(this.workerFallbackURL(path));}
        catch(again){if(signal?.aborted)throw again;this.markRefusing();throw this._unavailable(path,'worker_refusing');}
      }
      if(!hosted){this.markRefusing();throw this._unavailable(path,'worker_refusing');}
      throw this._unavailable(path,'range_failed');
    }
  }

  // One byte range of an object, decoded and checked against its per-chunk
  // hash. The station panel's chunkSha256 (rail_data/station_panel.py) is the
  // SHA-256 of the gunzipped chunk, from the index the caller hash-checked, so
  // the check runs after decode. Range reads have no lite copy, so a refusing
  // Worker raises DetailUnavailable. Returns the decoded bytes.
  async range(path,start,end,chunkSha256,{signal,decode=gunzip}={}){
    if(!SHA.test(chunkSha256||''))throw new Error('no chunk hash');
    try{
      const response=await this._rangeGet(path,{Range:`bytes=${start}-${end}`},signal);
      if(response.status!==206){const error=new Error('status '+response.status);error.status=response.status;throw error;}
      const bytes=await response.arrayBuffer();
      if(bytes.byteLength!==end-start+1)throw new HashMismatch(path+'#'+start,'worker');
      const decoded=await decode(bytes);
      if(await sha256Hex(decoded,this.subtle)!==chunkSha256)throw new HashMismatch(path+'#'+start,'worker');
      return decoded;
    }catch(error){
      if(signal?.aborted||error instanceof DetailUnavailable)throw error;
      // Aligned with bytes(): a 404 is a missing object, a bad chunk is an integrity failure of that answer; the
      // refusal rule lives in _rangeGet.
      throw this._unavailable(path,error.status===404?'missing':error instanceof HashMismatch?'hash_mismatch':'range_failed');
    }
  }
}

// ---------------------------------------------------------------------------
// Activation and the fetch seam (step 2b part 2).
//
// The composer puts the rail pointer in the inline start-up manifest
// (scripts/build_rail_atlas.py::bootstrap_manifest) as `railPointer`:
//   {kind:'rail_r2_bootstrap', worker, manifestSha256,
//    inventory:{sha256, bytes}, fallback:[{path, sha256, bytes}]}
// The inventory (d/rail/<manifest>/assets-<inventory sha>.json.gz, one key per
// composition of the delivery: site path -> sha256, bytes)
// is read from the Worker, or from its lite copy on Pages, hash-checked, and
// becomes the RailR2 object map. A site without `railPointer` is the in-tree
// layout (contract version 1) and nothing here runs.
//
// railFetch(url, init) is the one seam: every data fetch (the data worker,
// Traffic, station panels, the station-panel index) goes through
// fetchWithTransientRetry or station-panel's fetcher, whose default is
// railFetch. A Pages URL whose path is in the inventory is answered from the
// Worker or the lite copy, verified; data/manifest.json is the full manifest
// from the Worker; anything else goes to the network unchanged.

let active=null;
export function activeRailR2(){return active;}
export function uninstallRailR2(){active=null;}

export function validBootstrapPointer(pointer){
  return !!pointer&&pointer.kind==='rail_r2_bootstrap'&&typeof pointer.worker==='string'&&HOST.test(pointer.worker)&&validAssets(pointer)
    &&SHA.test(pointer.manifestSha256||'')&&SHA.test(pointer.inventory?.sha256||'')&&Number.isInteger(pointer.inventory?.bytes)
    &&Array.isArray(pointer.fallback)&&pointer.fallback.every(row=>row&&typeof row.path==='string'&&SHA.test(row.sha256||'')&&Number.isInteger(row.bytes))
    &&(pointer.decoded===undefined||validDecoded(pointer.decoded));
}

async function verifiedFrom(urls,expected,fetchImpl,subtle){
  let last;
  for(const url of urls){
    try{const response=await fetchImpl(url,{mode:'cors',credentials:'omit'});if(!response.ok)throw new Error('status '+response.status);
      const bytes=await response.arrayBuffer();if(await sha256Hex(bytes,subtle)!==expected)throw new HashMismatch(url,'bootstrap');return bytes;}
    catch(error){last=error;}
  }
  throw last||new Error('unavailable');
}

// Build the RailR2 source for a bootstrap pointer: inventory first from the
// Worker, then from Pages (assets/rail-lite/inventory.json.gz), both checked.
export async function railR2FromBootstrap(pointer,{pagesBase,fetchImpl=globalThis.fetch?.bind(globalThis),subtle=globalThis.crypto?.subtle,now,limit}={}){
  if(!validBootstrapPointer(pointer))throw new Error('invalid rail bootstrap pointer');
  const inventoryKey=`/d/rail/${pointer.manifestSha256}/assets-${pointer.inventory.sha256}.json.gz`;
  const liteInventory=new URL('assets/rail-lite/inventory.json.gz',pagesBase).href;
  const urls=[readBase(pointer)+inventoryKey,...(pointer.assets?[pointer.worker+inventoryKey]:[]),liteInventory];
  return sourceFromInventory(pointer,pointer.manifestSha256,pointer.inventory.sha256,urls,
    pointer.fallback,{pagesBase,fetchImpl,subtle,now,limit,decoded:pointer.decoded});
}

async function sourceFromInventory({worker,assets},manifestSha256,inventorySha256,urls,fallback,{pagesBase,fetchImpl,subtle,now,limit,keepLite=row=>true,decoded=[]}){
  const bytes=await verifiedFrom(urls,inventorySha256,fetchImpl,subtle);
  const inventory=JSON.parse(new TextDecoder().decode(await gunzip(bytes)));
  if(inventory?.kind!=='rail_r2_inventory'||inventory.manifestSha256!==manifestSha256||!Array.isArray(inventory.objects))throw new Error('invalid rail inventory');
  const objects={};
  for(const row of inventory.objects)objects[row.path]={sha256:row.sha256,bytes:row.bytes};
  if(objects['data/manifest.json']?.sha256!==manifestSha256)throw new Error('inventory names another manifest');
  return new RailR2({kind:'rail_r2_pointer',worker,...(assets?{assets}:{}),manifestSha256,objects,
    fallback:fallback.filter(row=>keepLite(row,objects)).map(row=>({path:row.path,sha256:row.sha256})),
    // Only rows for an object this inventory names with the same stored hash (another week's row is dropped).
    decoded:(decoded||[]).filter(row=>objects[row.path]?.sha256===row.sha256)},{pagesBase,fetchImpl,subtle,...(now?{now}:{}),...(limit?{limit}:{})});
}

// The live week from the Worker (fast-release plan, step 3): /current.json names
// the current rail manifest, its revision (the inventory SHA-256 of the live
// composition) and its data contract, read from the same served-set snapshot
// that gates objects. A data release then needs no Pages push.
export const SUPPORTED_CONTRACTS=[1];
export const CURRENT_TIMEOUT_MS=3000;

// The Worker's current week, or null: a refusal (503 while the served set is
// unreadable), a non-JSON or malformed answer, a timeout, or a contract this
// viewer cannot read. Null always means "keep the week this page names".
export async function liveCurrent(worker,{fetchImpl=globalThis.fetch?.bind(globalThis),timeout=CURRENT_TIMEOUT_MS}={}){
  const controller=typeof AbortController==='function'?new AbortController():null;
  const timer=controller?setTimeout(()=>controller.abort(),timeout):null;
  try{
    const response=await fetchImpl(`${worker}/current.json`,{mode:'cors',credentials:'omit',cache:'no-store',signal:controller?.signal});
    if(!response.ok)return null;
    const current=await response.json();
    if(current?.kind!=='rail_r2_current'||!SHA.test(current.railManifest||'')||!SHA.test(current.revision||''))return null;
    if(!SUPPORTED_CONTRACTS.includes(current.contract))return null;
    return current;
  }catch{return null;}
  finally{if(timer)clearTimeout(timer);}
}

// The static host's copy of the live week (planning, 3 Dec: a visit makes no Worker request). The stager writes
// the Worker's /current.json there with staticCopy.notAfter, derived from the week's own dates
// (rail_data/static_assets.py). Used only before notAfter, so a missed restage never holds a viewer past the
// week it names; after it, or on any miss, refusal or malformed copy, the viewer asks the Worker as before.
export async function staticCurrent(assets,{fetchImpl=globalThis.fetch?.bind(globalThis),timeout=CURRENT_TIMEOUT_MS,now=Date.now}={}){
  const controller=typeof AbortController==='function'?new AbortController():null;
  const timer=controller?setTimeout(()=>controller.abort(),timeout):null;
  try{
    const response=await fetchImpl(`${assets}/current.json`,{mode:'cors',credentials:'omit',cache:'no-cache',signal:controller?.signal});
    if(!response.ok)return null;
    const current=await response.json();
    if(current?.kind!=='rail_r2_current'||!SHA.test(current.railManifest||'')||!SHA.test(current.revision||''))return null;
    if(!SUPPORTED_CONTRACTS.includes(current.contract))return null;
    const notAfter=Date.parse(current.staticCopy?.notAfter||'');
    if(!Number.isFinite(notAfter)||now()>=notAfter)return null;
    return current;
  }catch{return null;}
  finally{if(timer)clearTimeout(timer);}
}

// The source to install: the Worker's live revision when it differs from the
// page's bootstrap pointer and its inventory loads and verifies, else the
// page's own week (fetched in parallel, so an unchanged week costs no extra
// round trip). The live inventory has no Pages copy; lite copies are kept only
// for objects whose hash the live inventory still names.
export const STARTUP_PATH='assets/startup/manifest.json';
// The start-up projection /current.json names (DC contract, section 3), fetched by hash at once,
// so first paint costs no round trip after the inventory. Null when absent or malformed; a
// failed read is null too, and the normal read then runs.
// From the static host (``typed``) it asks for the typed key, which is sent compressed; a 404 there is null too.
export function startupPrefetch(worker,startup,fetchImpl,{typed=false}={}){
  if(!startup||startup.path!==STARTUP_PATH||!SHA.test(startup.sha256||'')||!Number.isInteger(startup.bytes))return null;
  const promise=fetchImpl(`${worker}/o/${startup.sha256}${typed&&startup.bytes<=ASSET_MAX_BYTES?'.json':''}`,{mode:'cors',credentials:'omit'})
    .then(response=>response.ok?response.arrayBuffer():null).catch(()=>null);
  return{path:STARTUP_PATH,sha256:startup.sha256,promise};
}

export async function railR2Live(pointer,options={}){
  if(!validBootstrapPointer(pointer))throw new Error('invalid rail bootstrap pointer');
  const fetchImpl=options.fetchImpl||globalThis.fetch?.bind(globalThis);
  const own=railR2FromBootstrap(pointer,{...options,fetchImpl});own.catch(()=>{});
  // The live week from the static host's bounded copy when it has a valid one (no Worker request), else from the
  // data Worker (one request). Objects, by hash, come from the read base either way.
  const timing=options.currentTimeout?{timeout:options.currentTimeout}:{};
  const live=(pointer.assets&&await staticCurrent(pointer.assets,{fetchImpl,...timing,...(options.clock?{now:options.clock}:{})}))
    ||await liveCurrent(pointer.worker,{fetchImpl,...timing});
  const prefetch=live?startupPrefetch(readBase(pointer),live.startup,fetchImpl,{typed:Boolean(pointer.assets)}):null;
  if(live&&(live.railManifest!==pointer.manifestSha256||live.revision!==pointer.inventory.sha256)){
    try{
      return (await sourceFromInventory(pointer,live.railManifest,live.revision,
        [`${readBase(pointer)}/d/rail/${live.railManifest}/assets-${live.revision}.json.gz`,
          ...(pointer.assets?[`${pointer.worker}/d/rail/${live.railManifest}/assets-${live.revision}.json.gz`]:[])],pointer.fallback,
        {...options,fetchImpl,subtle:options.subtle||globalThis.crypto?.subtle,keepLite:(row,objects)=>objects[row.path]?.sha256===row.sha256,
          decoded:pointer.decoded}))
        .adoptPrefetch(prefetch);
    }catch{/* keep the page's week */}
  }
  return (await own).adoptPrefetch(prefetch);
}

let installed;const installedPromise=new Promise(resolve=>{installed=resolve;});
export function installRailR2(source){active=source;installed(source);return source;}
// Resolves with the first installed source (a page that names a rail pointer reads its week objects through it).
export function railR2Installed(){return active?Promise.resolve(active):installedPromise;}

// A cache key that names the week: decoded caches are keyed by the installed
// delivery's manifest SHA-256 plus the URL, because some paths (the station-panel
// blob, the Traffic index) are the same in every week (plan section 9c). On an
// in-tree site, with no source installed, the key is the URL as before.
export function weekCacheKey(url,source=active){return source?source.pointer.manifestSha256+'|'+url:url;}

// The site path a Pages URL names, or null (another origin, or outside the site).
export function sitePath(url,pagesBase){
  let target;try{target=new URL(url,pagesBase);}catch{return null;}
  const base=new URL(pagesBase);
  if(target.origin!==base.origin||!target.pathname.startsWith(base.pathname))return null;
  return decodeURIComponent(target.pathname.slice(base.pathname.length));
}

function rangeOf(init){
  const headers=init?.headers;const value=headers instanceof Headers?headers.get('Range'):headers?.Range||headers?.range;
  const match=/^bytes=(\d+)-(\d+)$/.exec(value||'');return match?{start:Number(match[1]),end:Number(match[2])}:null;
}

export async function railFetch(url,init={},{source=active,network=globalThis.fetch?.bind(globalThis)}={}){
  const href=typeof url==='string'?url:url?.url||String(url);
  if(!source)return network(url,init);
  const path=sitePath(href,source.pagesBase);
  if(path===null||!(path in source.pointer.objects))return network(url,init);
  const range=rangeOf(init);
  if(range){
    // Station-panel ranges: the caller checks each gzip member against its
    // chunk hash after decoding (station-panel.js), so the raw run is passed on.
    return source._rangeGet(path,{Range:`bytes=${range.start}-${range.end}`},init.signal);
  }
  const bytes=await source.bytes(path,{signal:init.signal});
  return new Response(bytes,{status:200,headers:{'Content-Type':path.endsWith('.json')?'application/json':'application/octet-stream'}});
}
