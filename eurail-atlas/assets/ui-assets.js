/* URLs of the UI's own files, each with its own content hash (load-audit item 10, December 2026). The composer
 * writes the page's map of site paths to hashes into <script id="atlasUiAssets" type="application/json">
 * ({"format":"rail-atlas-ui-assets-v1","files":{"assets/x.js":"<16 hex>",…}}). A loader asks for a sibling file
 * (a worker, a JSON packet) by its path relative to the asking module, and gets that file's own hash.
 * - With a map, a file that is not in it is an error: never a silent unversioned or stale URL.
 * - Without a map (a page composed before per-file hashes), the asking module's own query is copied, as every
 *   loader did before: such a page carries one revision for all its files, so that is still right. */
export const UI_ASSETS_FORMAT='rail-atlas-ui-assets-v1';
const SITE_ROOT=new URL('../',import.meta.url).href;
let cached;

const checked=value=>{
  if(value!==null&&(value?.format!==UI_ASSETS_FORMAT||!value.files||typeof value.files!=='object'))throw new Error('Invalid UI asset map');
  return value;
};
// A worker has no document: the page passes its map (or null for a page without one) with setUiAssetMap.
const inWorker=()=>typeof globalThis.WorkerGlobalScope==='function'&&globalThis instanceof globalThis.WorkerGlobalScope;
export function uiAssetMap(doc=globalThis.document){
  if(cached!==undefined)return cached;
  if(!doc&&inWorker())throw new Error('UI asset map not passed to this worker');
  const element=doc?.getElementById?.('atlasUiAssets');
  if(!element)return cached=null;
  return cached=checked(JSON.parse(element.textContent));
}
export function setUiAssetMap(value){cached=checked(value??null);}
export function resetUiAssetMap(){cached=undefined;}

// The site path ("assets/x.json") of a URL under the site root, without its query.
export function sitePath(url,root=SITE_ROOT){
  const href=new URL(url).href.split(/[?#]/)[0];
  if(!href.startsWith(root))throw new Error('UI asset outside the site: '+href);
  return decodeURIComponent(href.slice(root.length));
}

// A packet the composer may legitimately leave out (a held duplicate-train packet, no What's new
// list, ...): with a map that does not name it, it is absent (null), never an unversioned URL.
// Without a map (a page composed before maps) it is asked for as before.
export function uiAssetURLIfPresent(relative,moduleURL,{map=uiAssetMap(),root=SITE_ROOT}={}){
  if(map&&!Object.hasOwn(map.files,sitePath(new URL(relative,moduleURL),root)))return null;
  return uiAssetURL(relative,moduleURL,{map,root});
}

export function uiAssetURL(relative,moduleURL,{map=uiAssetMap(),root=SITE_ROOT}={}){
  const url=new URL(relative,moduleURL);
  if(!map){url.search=new URL(moduleURL).search;return url.href;}
  const path=sitePath(url,root),hash=map.files[path];
  if(typeof hash!=='string'||!/^[0-9a-f]{16}$/.test(hash))throw new Error('UI asset not in the page map: '+path);
  url.search='?v='+hash;return url.href;
}
