/* Bounded caches for the map page (audit 2026-12, 04: the JSON response cache and the connection details grew for
 * the whole session). */

// Promises by key, most recently used last. A pending promise is never dropped (callers share it); beyond `max`
// the least recently used settled ones are. A rejected promise leaves the cache, so the next call retries.
export function createPromiseCache(max,load){
  const entries=new Map(),settled=new Set();
  function get(key,...args){
    let promise=entries.get(key);
    if(promise){entries.delete(key);entries.set(key,promise);return promise;}
    promise=load(key,...args).then(value=>{if(entries.get(key)===promise)settled.add(key);return value;},error=>{if(entries.get(key)===promise){entries.delete(key);settled.delete(key);}throw error;});
    entries.set(key,promise);settled.delete(key);
    if(entries.size>max)for(const old of entries.keys()){if(entries.size<=max)break;if(old!==key&&settled.has(old)){entries.delete(old);settled.delete(old);}}
    return promise;
  }
  return{get,has:key=>entries.has(key),delete(key){settled.delete(key);return entries.delete(key);},get size(){return entries.size;}};
}

// Rows kept per chunk for the last `max` chunks read. When a chunk falls out, drop(id) is called for each of its
// rows unless keep(id) says otherwise (the selected connection's).
export function createChunkRows(max,{drop,keep=()=>false}){
  const chunks=new Map();
  return{
    add(chunk,ids){
      chunks.delete(chunk);chunks.set(chunk,ids);
      while(chunks.size>max){const[oldest,rows]=chunks.entries().next().value;chunks.delete(oldest);for(const id of rows)if(!keep(id))drop(id);}
    },
    get size(){return chunks.size;},
  };
}
