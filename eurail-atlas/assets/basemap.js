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
// Gesture refreshes (owner, iPhone, 4 Dec: "zoom out doesn't show surrounding map as you zoom out even if it's already
// been loaded. same on zoom in." and "some lag/slowness when zooming and panning"). The frozen gesture canvas covers
// the viewport plus BASEMAP_PADDING on each side, so a pinch-out uncovered up to 91% of the screen until the gesture
// ended (HL11, emulated iPhone at 4x CPU). The binding also re-rendered MapLibre on every move of a drag (about 65 full
// renders per pan sequence). Now, during any gesture, the canvas keeps its last frame (CSS-transformed in a pinch,
// carried by the map pane in a drag) and MapLibre renders at the current view only when part of the viewport is
// uncovered or about to be (a drag: less than half the padding left; a pinch-out: any gap), at most every
// REFRESH_MS, with one render in flight. Each new frame replaces the old in the render that draws it, so nothing is
// shown out of place (the 3 Dec flash fix). A pinch-in uncovers nothing and is not rendered until it ends: its renders
// cost 50-100 ms frames for detail alone (HL12, 4 Dec). ZOOM_IN_REFRESH_MS > 0 would refresh it at that interval once
// the frame is stretched ZOOM_IN_STRETCH or more.
export const BASEMAP_PADDING=0.2;
export const REFRESH_MS=150;
export const ZOOM_IN_REFRESH_MS=0;
export const ZOOM_IN_STRETCH=2;
// Phone frame time (planning, 4 Dec: the refreshes above took pinch p95 frame time from 33 to 117 ms, emulated iPhone
// at 4x CPU, trading the blank map for the "lag" the owner also reported). A render during a gesture is drawn at
// GESTURE_PIXEL_RATIO, a quarter of the pixels at the usual ratio 2; the frame is scaled and moving, so the lower
// resolution is hardly seen, and the full ratio comes back in the render that ends the gesture. Changing the ratio
// resizes the canvas, which clears it, so that render is drawn at once (MapLibre's synchronous redraw) and no cleared
// canvas is ever shown.
export const GESTURE_PIXEL_RATIO=1;
// A pinch-out's render is drawn PINCH_OUT_LOOKAHEAD zoom levels further out than the view, so one render covers the
// rest of most pinches (each render is a long frame on a slow phone); it is coarse at first and sharpens as the pinch
// goes on, and the render at the gesture's end is at the full detail. HL12, 4 Dec, emulated iPhone 13 at 4x CPU, our
// fallback tiles, pinch-out to 1/4: pinch p95 frame 33-50 ms with blank share 0 (lookahead 1.5), against 67-117 ms
// and blank mean 0.03-0.08, peak 0.37-0.51 for a render at the view every 150-300 ms at either pixel ratio 1 or 0.5.
export const PINCH_OUT_LOOKAHEAD=1.5;
// The canvas rectangle in layer pixels (its container's position, plus its CSS transform from the top-left corner) and
// whether it leaves part of the viewport bare, or within `margin` pixels of being bare.
export function canvasLeavesGap(map,position,size,translate,scale,margin=0){
  const view=map.containerPointToLayerPoint([0,0]),viewSize=map.getSize(),tx=translate?translate.x:0,ty=translate?translate.y:0;
  const left=position.x+tx,top=position.y+ty,right=left+size.x*scale,bottom=top+size.y*scale,eps=0.5;
  return left>view.x-margin+eps||top>view.y-margin+eps||right<view.x+viewSize.x+margin-eps||bottom<view.y+viewSize.y+margin-eps;
}
export function transformDuringPinch(L,layer,{schedule=(fn,ms)=>setTimeout(fn,ms),cancel=id=>clearTimeout(id),
  refreshMs=REFRESH_MS,zoomInRefreshMs=ZOOM_IN_REFRESH_MS,gesturePixelRatio=GESTURE_PIXEL_RATIO,lookahead=PINCH_OUT_LOOKAHEAD,now=()=>performance.now(),fullPixelRatio=null}={}){
  const update=layer._update,start=layer._zoomStart,end=layer._zoomEnd,pinch=layer._pinchZoom,animate=layer._animateZoom;
  const canRefresh=self=>refreshMs>0&&typeof self._glMap?.once==='function'&&typeof self._glMap.jumpTo==='function'&&
    typeof self._map?.containerPointToLayerPoint==='function'&&typeof self.getSize==='function';
  // The pixel ratio for a render: gesturePixelRatio during a gesture, else the layer's own. Returns whether it changed
  // (the canvas was resized, so cleared, and must be drawn before it is shown).
  const setRatio=(self,gesture)=>{
    const gl=self._glMap;
    if(!(gesturePixelRatio>0)||typeof gl.setPixelRatio!=='function'||typeof gl.redraw!=='function')return false;
    // The full ratio follows devicePixelRatio when the page gives fullPixelRatio (a browser zoom or a move to another
    // screen changes it mid-session; lane A, batch 14c); otherwise the ratio first seen is kept.
    if(typeof fullPixelRatio==='function'){const full=fullPixelRatio();if(full>0)self.__fullRatio=full;}
    if(self.__fullRatio==null)self.__fullRatio=gl.getPixelRatio?.()??self.options?.pixelRatio??1;
    const target=gesture?Math.min(gesturePixelRatio,self.__fullRatio):self.__fullRatio;
    if((gl.getPixelRatio?.()??self.__fullRatio)===target)return false;
    gl.setPixelRatio(target);return true;
  };
  // Render MapLibre at the current view and, in the render that draws it, move the container to that view's place and
  // (in a pinch) restart the transform from it. A newer refresh, a zoom start or a zoom end supersedes a pending one.
  // `gesture`: a refresh during a gesture, drawn at gesturePixelRatio.
  // `zoomOut`: render that many zoom levels further out than the current view (a pinch-out's lookahead). The frame is
  // then shown magnified 2^zoomOut, as the view of a map at that zoom with the same centre and container place.
  const refresh=(self,gesture,zoomOut=0)=>{
    const map=self._map,gl=self._glMap,canvas=gl._actualCanvas,center=map.getCenter(),zoom=map.getZoom()-zoomOut;
    const topLeft=map.containerPointToLayerPoint([0,0]).subtract(map.getSize().multiplyBy(self.options?.padding??0));
    const position=self._roundPoint?L.point(self._roundPoint(topLeft)):topLeft.round();
    const state={origin:zoomOut?map._getNewPixelOrigin(center,zoom):map.getPixelOrigin(),zoom,position};
    self.__refreshing=state;self.__refreshedAt=now();
    const resized=setRatio(self,gesture);
    gl.jumpTo({center:[center.lng,center.lat],zoom:zoom-1});
    gl.once('render',()=>{
      if(self.__refreshing!==state||!self._map)return;
      self.__refreshing=null;
      L.DomUtil.setPosition(self._container,position);
      self._offset=self._map.containerPointToLayerPoint([0,0]);
      if(self._zooming&&self.__origin){
        self.__origin=state.origin;self.__zoom=state.zoom;self.__position=position;
        const{translate,scale}=transform(self,position);
        L.DomUtil.setTransform(canvas,translate,scale);
      }
    });
    if(resized)gl.redraw();
  };
  // From the recorded view to the view at (center, zoom), as Leaflet places its own tile levels (_setZoomTransform).
  const transform=(self,position,center=self._map.getCenter(),zoom=self._map.getZoom())=>{
    const map=self._map,scale=map.getZoomScale(zoom,self.__zoom);
    return{translate:self.__origin.add(self.__position).multiplyBy(scale).subtract(map._getNewPixelOrigin(center,zoom)).subtract(position),scale};
  };
  layer._zoomStart=function(event){
    this.__refreshing=null;
    if(this.__settling){cancel(this.__settling.timer);this.__settling=null;}  // a gesture during the settle: keep its view
    else if(this._map){update.call(this);this.__origin=this._map.getPixelOrigin();this.__zoom=this._map.getZoom();this.__position=L.DomUtil.getPosition(this._container);}
    return start.call(this,event);
  };
  layer._pinchZoom=function(event){
    const canvas=this._glMap?._actualCanvas;
    if(!this._map||!this._zooming||!this.__origin||!canvas)return pinch.call(this,event);
    const position=L.DomUtil.getPosition(this._container),{translate,scale}=transform(this,position);
    L.DomUtil.setTransform(canvas,translate,scale);
    if(this.__refreshing||!canRefresh(this))return;
    const since=now()-(this.__refreshedAt||0);
    if(since>=refreshMs&&canvasLeavesGap(this._map,position,this.getSize(),translate,scale))refresh(this,true,scale<1?lookahead:0);
    else if(zoomInRefreshMs>0&&since>=zoomInRefreshMs&&scale>=ZOOM_IN_STRETCH)refresh(this,true);
  };
  // A drag (or an animated pan): the container rides in the map pane with its frame, so nothing is rendered until the
  // viewport comes within half the padding of its edge. Replaces the binding's render on every move (32 ms throttle).
  const binding=layer._throttledUpdate;
  layer._throttledUpdate=function(event){
    if(!canRefresh(this))return binding?.call(this,event);
    if(!this._map||this._zooming||this.__settling||this.__refreshing)return;
    const margin=this._map.getSize().multiplyBy((this.options?.padding??0)/2);
    if(now()-(this.__refreshedAt||0)>=refreshMs&&canvasLeavesGap(this._map,L.DomUtil.getPosition(this._container),this.getSize(),null,1,Math.min(margin.x,margin.y)))refresh(this,true);
  };
  // The end of a drag: one render at the final view, unless the frame already shows it.
  layer._moveEnd=function(){
    if(!this._map||this._zooming||this.__settling||!canRefresh(this))return;
    const center=this._map.getCenter(),shown=this._glMap.getCenter?.();
    if(shown&&!this.__refreshing&&Math.abs(shown.lng-center.lng)<1e-9&&Math.abs(shown.lat-center.lat)<1e-9&&
      Math.abs(this._glMap.getZoom()-(this._map.getZoom()-1))<1e-9&&this._glMap.getPixelRatio?.()===((typeof fullPixelRatio==='function'?fullPixelRatio():null)||this.__fullRatio||this._glMap.getPixelRatio?.()))return;
    refresh(this,false);
  };
  const events=layer.getEvents;
  layer.getEvents=function(){const list=events?events.call(this):{};return{...list,move:this._throttledUpdate,moveend:this._moveEnd};};
  // An animated zoom (the snap after a pinch, a double tap, the buttons) targets its view from the recorded one: the
  // binding's own transform assumed a canvas drawn at the current zoom, which a frozen gesture canvas is not.
  layer._animateZoom=function(event){
    const canvas=this._glMap?._actualCanvas;
    if(!this._map||!this.__origin||!canvas||!event?.center)return animate.call(this,event);
    const{translate,scale}=transform(this,L.DomUtil.getPosition(this._container),event.center,event.zoom);
    L.DomUtil.setTransform(canvas,translate,scale);
  };
  layer._zoomEnd=function(event){
    this.__refreshing=null;
    const gl=this._glMap,canvas=gl?._actualCanvas;
    if(!this._map||!this.__origin||!canvas||typeof gl.once!=='function')return end.call(this,event);
    this._zooming=false;
    const resized=setRatio(this,false);  // back to the full ratio: drawn below, at once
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
    if(resized)gl.redraw();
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
  const layer=L.maplibreGL({style:OPENFREEMAP_STYLE,interactive:false,attributionControl:false,pixelRatio,fadeDuration:0,
    padding:tune.padding??BASEMAP_PADDING});
  if(tune.pinchTransform!==false)transformDuringPinch(L,layer,{refreshMs:tune.refreshMs??REFRESH_MS,zoomInRefreshMs:tune.zoomInRefreshMs??ZOOM_IN_REFRESH_MS,
    gesturePixelRatio:tune.gesturePixelRatio??GESTURE_PIXEL_RATIO,lookahead:tune.lookahead??PINCH_OUT_LOOKAHEAD,
    fullPixelRatio:()=>Math.min(win.devicePixelRatio||1,tune.pixelRatio??BASEMAP_PIXEL_RATIO)});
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
