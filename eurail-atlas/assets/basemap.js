// The street basemap (owner, 3 Dec 2026: "open free map let's do it"). OpenFreeMap's public vector tiles, drawn by
// MapLibre GL inside the Leaflet map, with OpenFreeMap's required credit. MapLibre is loaded only after the rail
// network has painted, from the static-assets host when the page names one, so it never delays the first paint and
// adds nothing to the Pages bytes of a visit.
//
// If OpenFreeMap fails (style or tiles time out or error), the map switches to a minimal background of land, water
// and borders from our own low-zoom tiles. If MapLibre itself cannot load, the caller's country outline fallback
// is used. The map never falls back to openstreetmap.org.
export const OPENFREEMAP_STYLE='https://tiles.openfreemap.org/styles/liberty';
const link=(href,text)=>`<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;
// Exactly as OpenFreeMap shows it (openfreemap.org, 3 Dec 2026).
export const OPENFREEMAP_CREDIT=`${link('https://openfreemap.org','OpenFreeMap')} ${link('https://www.openmaptiles.org/','© OpenMapTiles')} Data from ${link('https://www.openstreetmap.org/copyright','OpenStreetMap')}`;
export const FALLBACK_CREDIT=`${link('https://protomaps.com','Protomaps')} ${link('https://www.openstreetmap.org/copyright','© OpenStreetMap')}`;
export const STYLE_TIMEOUT_MS=8000;
export const BASEMAP_PIXEL_RATIO=2;
export const MAPLIBRE_FILES={module:'maplibre-gl.mjs',binding:'leaflet-maplibre-gl.js',css:'maplibre-gl.css'};
// The static-assets host's MapLibre and fallback tiles (static-host/), one place for every page that draws a basemap.
export const MAPLIBRE_VENDOR_DIR='vendor/maplibre-6.18.0';
export const STATIC_HOST=/^https:\/\/[a-z0-9.-]+\.workers\.dev$/;
export function staticBasemapOptions(assets){
  return STATIC_HOST.test(assets||'')?{vendorBase:assets+'/'+MAPLIBRE_VENDOR_DIR,fallbackTiles:assets+'/basemap'}:null;
}
// A page without the rail bootstrap (the Bus atlas) names the static host in <meta name="atlas-static-assets">,
// checked against config public.staticAssetsUrl by tests/test_public_tile_hosts.py.
export function metaStaticAssets(doc=document){return doc.querySelector('meta[name="atlas-static-assets"]')?.content||null;}

// The minimal background: our z0-6 land, water and border tiles, overzoomed above z6. No labels, so no glyphs.
// Its bounds are the committed extent (static-host/README.md), so no tile outside it is asked for (each was a 404).
export const FALLBACK_BOUNDS=[-32,27,48,72];
export function fallbackStyle(tilesBase){
  return{version:8,sources:{base:{type:'vector',tiles:[tilesBase.replace(/\/$/,'')+'/{z}/{x}/{y}.mvt'],minzoom:0,maxzoom:6,bounds:FALLBACK_BOUNDS}},
    layers:[
      {id:'background',type:'background',paint:{'background-color':'#dfe6ec'}},
      {id:'earth',type:'fill',source:'base','source-layer':'earth',paint:{'fill-color':'#f4f2ee'}},
      {id:'water',type:'fill',source:'base','source-layer':'water',paint:{'fill-color':'#dfe6ec'}},
      {id:'borders',type:'line',source:'base','source-layer':'boundaries',filter:['<=',['get','kind_detail'],2],
        paint:{'line-color':'#a8a39b','line-width':['interpolate',['linear'],['zoom'],3,0.6,8,1.2]}}]};
}

function loadScript(doc,src){
  return new Promise((resolve,reject)=>{const script=doc.createElement('script');script.src=src;script.async=true;script.crossOrigin='anonymous';
    script.onload=()=>resolve();script.onerror=()=>reject(new Error('script failed: '+src));doc.head.appendChild(script);});
}

function loadCss(doc,href){
  if(doc.querySelector(`link[data-basemap-css]`))return;
  const css=doc.createElement('link');css.rel='stylesheet';css.href=href;css.crossOrigin='anonymous';css.dataset.basemapCss='';doc.head.appendChild(css);
}

// MapLibre and its Leaflet binding, once per window. The binding reads the globals L and maplibregl.
export function loadMaplibre(vendorBase,{doc=document,win=window,importModule=url=>import(url)}={}){
  if(!win.__atlasMaplibre){
    const base=vendorBase.replace(/\/$/,'')+'/';
    const loading=(async()=>{
      loadCss(doc,base+MAPLIBRE_FILES.css);
      const maplibre=await importModule(base+MAPLIBRE_FILES.module);
      win.maplibregl=maplibre;
      if(!win.L?.maplibreGL)await loadScript(doc,base+MAPLIBRE_FILES.binding);
      if(!win.L?.maplibreGL)throw new Error('maplibre leaflet binding missing');
      return win.L;
    })();
    win.__atlasMaplibre=loading;
    loading.catch(()=>{if(win.__atlasMaplibre===loading)win.__atlasMaplibre=null;});
  }
  return win.__atlasMaplibre;
}

// At the start of a gesture the binding's view is brought up to date and recorded (pixel origin and zoom); while the
// gesture zooms, its canvas gets a CSS transform from that view to the current one:
// translate = (origin + recorded position) * scale - newOrigin - current position.
// At its end the view is updated first, with the canvas kept where it shows (the transform recomputed for the moved
// container), and the transform is dropped only in the render of MapLibre's first frame at the new view. The binding
// instead dropped it at once, showing the old frame at the old zoom for a frame: the "out and back in" flash the owner
// saw on an iPhone (3 Dec).
export const SETTLE_TIMEOUT_MS=500;
export function transformDuringPinch(L,layer,{schedule=(fn,ms)=>setTimeout(fn,ms),cancel=id=>clearTimeout(id)}={}){
  const update=layer._update,start=layer._zoomStart,end=layer._zoomEnd,pinch=layer._pinchZoom,animate=layer._animateZoom;
  // From the recorded view to the view at (center, zoom), as Leaflet places its own tile levels (_setZoomTransform).
  const transform=(self,position,center=self._map.getCenter(),zoom=self._map.getZoom())=>{
    const map=self._map,scale=map.getZoomScale(zoom,self.__zoom);
    return{translate:self.__origin.add(self.__position).multiplyBy(scale).subtract(map._getNewPixelOrigin(center,zoom)).subtract(position),scale};
  };
  layer._zoomStart=function(event){
    if(this.__settling){cancel(this.__settling.timer);this.__settling=null;}  // a gesture during the settle: keep its view
    else if(this._map){update.call(this);this.__origin=this._map.getPixelOrigin();this.__zoom=this._map.getZoom();this.__position=L.DomUtil.getPosition(this._container);}
    return start.call(this,event);
  };
  layer._pinchZoom=function(event){
    const canvas=this._glMap?._actualCanvas;
    if(!this._map||!this._zooming||!this.__origin||!canvas)return pinch.call(this,event);
    const{translate,scale}=transform(this,L.DomUtil.getPosition(this._container));
    L.DomUtil.setTransform(canvas,translate,scale);
  };
  // An animated zoom (the snap after a pinch, a double tap, the buttons) targets its view from the recorded one: the
  // binding's own transform assumed a canvas drawn at the current zoom, which a frozen gesture canvas is not.
  layer._animateZoom=function(event){
    const canvas=this._glMap?._actualCanvas;
    if(!this._map||!this.__origin||!canvas||!event?.center)return animate.call(this,event);
    const{translate,scale}=transform(this,L.DomUtil.getPosition(this._container),event.center,event.zoom);
    L.DomUtil.setTransform(canvas,translate,scale);
  };
  layer._zoomEnd=function(event){
    const gl=this._glMap,canvas=gl?._actualCanvas;
    if(!this._map||!this.__origin||!canvas||typeof gl.once!=='function')return end.call(this,event);
    this._zooming=false;
    update.call(this);  // moves the container and gives MapLibre the new view (drawn on its next frame)
    const{translate,scale}=transform(this,L.DomUtil.getPosition(this._container));
    L.DomUtil.setTransform(canvas,translate,scale);
    // Settled only by a render: dropping the transform before MapLibre has drawn would show the old frame at the new
    // view (the flash). If no frame has come by SETTLE_TIMEOUT_MS, a repaint is asked for and the scaled frame stays
    // (A2, 3 Dec: the first frame after zoomend takes 400-620 ms). An unchanged view computes an identity transform,
    // so a frame that never comes leaves nothing displaced.
    const settle=()=>{
      if(this.__settling!==state)return;
      cancel(state.timer);this.__settling=null;
      if(this._map&&!this._zooming){L.DomUtil.setTransform(canvas,null,1);this.__origin=null;}
    };
    const nudge=()=>{if(this.__settling!==state)return;state.timer=null;try{gl.triggerRepaint?.();}catch{}};
    const state={timer:schedule(nudge,SETTLE_TIMEOUT_MS)};
    this.__settling=state;
    gl.once('render',settle);
  };
}

// Start the basemap on a Leaflet map. onState(state) receives 'openfreemap', 'fallback' or 'unavailable';
// setCredit(html) sets the visible credit. Returns a handle with the Leaflet layer once it exists.
export async function startBasemap(map,{vendorBase,fallbackTiles,onState,setCredit,timeoutMs=STYLE_TIMEOUT_MS,
  doc=document,win=window,importModule,schedule=(fn,ms)=>setTimeout(fn,ms),cancel=id=>clearTimeout(id)}={}){
  let L;
  try{L=await loadMaplibre(vendorBase,{doc,win,importModule});}
  catch{onState('unavailable');return null;}
  // Phone cost (HL3 measurement, 3 Dec): during a pinch the basemap is not re-rendered on every frame (the binding's
  // default, which drops frames on a throttled phone); its canvas is CSS-scaled and moved like Leaflet's own tile
  // levels and the rail layer, and rendered once when the gesture ends (the binding's zoomend). Pixel ratio is capped.
  const tune=win.__basemapTune||{};
  const pixelRatio=Math.min(win.devicePixelRatio||1,tune.pixelRatio??BASEMAP_PIXEL_RATIO);
  const layer=L.maplibreGL({style:OPENFREEMAP_STYLE,interactive:false,attributionControl:false,pixelRatio,fadeDuration:0});
  if(tune.pinchTransform!==false)transformDuringPinch(L,layer);
  layer.addTo(map);
  const gl=layer.getMaplibreMap();
  let state='loading',tiles=0;
  const settle=next=>{if(state===next)return;state=next;onState(next);if(next==='openfreemap')setCredit(OPENFREEMAP_CREDIT);else if(next==='fallback')setCredit(FALLBACK_CREDIT);};
  const toFallback=()=>{
    if(state==='fallback'||state==='unavailable')return;
    cancel(timer);
    if(!fallbackTiles){map.removeLayer(layer);settle('unavailable');return;}
    settle('fallback');
    try{gl.setStyle(fallbackStyle(fallbackTiles));}catch{map.removeLayer(layer);settle('unavailable');}
  };
  // Until a first OpenFreeMap tile arrives, any style or tile error, or the timeout, means the fallback.
  const timer=schedule(()=>{if(state==='loading')toFallback();},timeoutMs);
  gl.on('data',event=>{if(state==='loading'&&event.dataType==='source'&&event.tile){tiles++;cancel(timer);settle('openfreemap');}});
  gl.on('error',()=>{if(state==='loading')toFallback();else if(state==='fallback'&&!tiles){map.removeLayer(layer);settle('unavailable');}});
  return{layer,gl,state:()=>state};
}
