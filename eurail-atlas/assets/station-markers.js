import{validMapLocation,isItaly,worldPoint,stationDisplayMode}from'./atlas-core.js?v=8af4db9c687b74df';
import{stationMemberIds,stationSourceSelected}from'./station-identity.js?v=850f89bd273fed61';
import{stationInScope}from'./project-scope.js?v=8c7b2615d6ad6c45';
import{countryMatches}from'./explorer-core.js?v=2a30b67e0d8f22cc';

export const STATION_ZOOM=9;
export const STATION_CANVAS_WARM_LEVELS=1;
function viewportSize(viewport){return{width:Number(viewport?.width??viewport?.x)||0,height:Number(viewport?.height??viewport?.y)||0};}
export function stationZoomForViewport(viewport){
  const{width,height}=viewportSize(viewport),area=width*height;
  return width>=1100&&area>=1100000?7:width>=700&&area>=500000?8:STATION_ZOOM;
}
function earlyStationDensity(rows,viewport,zoom,focus){
  const{width,height}=viewportSize(viewport);
  if(zoom>=STATION_ZOOM||!width||!height)return rows;
  const limit=Math.max(300,Math.min(2500,Math.floor(width*height/800))),cells=new Set(),result=[];
  const focused=station=>focus!==null&&stationMemberIds(station).some(id=>focus.has(id));
  const candidates=[...rows].sort((a,b)=>Number(focused(b))-Number(focused(a))||(b.weekly||0)-(a.weekly||0)||a.id.localeCompare(b.id));
  for(const station of candidates){
    const[x,y]=worldPoint(station.lon,station.lat),cell=Math.floor(x*2**zoom/14)+','+Math.floor(y*2**zoom/14),active=focused(station);
    // Earlier wide-screen dots use a stable world grid. Focused actual calls
    // bypass decluttering, preserving the complete highlighted stop pattern.
    if(!active&&(result.length>=limit||cells.has(cell)))continue;
    cells.add(cell);result.push(station);
  }
  return result;
}
export function visibleStations(stations,bounds,state,zoom,selected=null,viewport=null,focus=null,endpoints=null){
  const display=stationDisplayMode(state),normalZoom=zoom>=stationZoomForViewport(viewport),background=display!=='hidden'&&(display==='always'||normalZoom);
  const isEndpoint=s=>endpoints!==null&&stationMemberIds(s).some(id=>endpoints.has(id));
  const candidates=stations.filter(s=>(background||isEndpoint(s))&&stationInScope(s,state)&&stationSourceSelected(s,state)&&validMapLocation(s.lon,s.lat)&&s.lon>=bounds[0]&&s.lat>=bounds[1]&&s.lon<=bounds[2]&&s.lat<=bounds[3]&&(state.mode!=='italy'||isItaly(s.country))&&(state.mode!=='countries'||countryMatches(s.country,state.country)));
  // Endpoints remain legible at overview zoom and with background dots hidden.
  // Once automatic local dots begin, all actual focused calls keep priority.
  const rows=earlyStationDensity(candidates,viewport,zoom,normalZoom&&display!=='hidden'?focus:endpoints);
  if(stationInScope(selected,state)&&validMapLocation(selected.lon,selected.lat)&&!rows.some(s=>s.id===selected.id))rows.push(selected);
  return rows.sort((a,b)=>Number(a.id===selected?.id)-Number(b.id===selected?.id)||(a.weekly||0)-(b.weekly||0)||a.id.localeCompare(b.id));
}
const byLongitude=(a,b)=>a.lon-b.lon;
// The stations with a valid location in stable longitude order, built in time slices (TODO 16): runs sorted with the
// same comparator, then merged taking the earlier run on ties, which is exactly the stable sort candidates() makes.
export async function longitudeIndexSliced(stations,slicer,run=2048){
  const rows=[];for(const s of stations){if(validMapLocation(s.lon,s.lat))rows.push(s);if(slicer.due())await slicer.pause();}
  let runs=[];for(let i=0;i<rows.length;i+=run){runs.push(rows.slice(i,i+run).sort(byLongitude));if(slicer.due())await slicer.pause();}
  while(runs.length>1){
    const next=[];
    for(let r=0;r<runs.length;r+=2){
      const a=runs[r],b=runs[r+1];if(!b){next.push(a);continue;}
      const out=new Array(a.length+b.length);let i=0,j=0,k=0;
      while(i<a.length&&j<b.length){out[k++]=byLongitude(a[i],b[j])<=0?a[i++]:b[j++];if((k&1023)===0&&slicer.due())await slicer.pause();}
      while(i<a.length)out[k++]=a[i++];while(j<b.length)out[k++]=b[j++];next.push(out);
    }
    runs=next;
  }
  return runs[0]||[];
}

export class StationMarkers{
  constructor(map,{getStations,getState,getSelected,getFocus=()=>null,getFocusEndpoints=()=>null,onPick}){
    this.map=map;this.getStations=getStations;this.getState=getState;this.getSelected=getSelected;this.getFocus=getFocus;this.getFocusEndpoints=getFocusEndpoints;this.onPick=onPick;this.key='';
    // Rail canvases are siblings of Leaflet's transformed map pane. Put the
    // stops above those canvases and mirror the map pane's pan translation;
    // a higher z-index inside the original pane cannot escape its stacking
    // context. Leaflet still handles path layout and zoom transforms.
    const pane=map.createPane('stationNodes',map.getContainer());pane.style.zIndex=490;pane.style.pointerEvents='none';
    const sync=()=>{pane.style.transform=map.getPane('mapPane').style.transform;};map.on('move zoomanim zoomend resize',sync);sync();
    this.renderer=L.canvas({pane:'stationNodes',tolerance:5,padding:.15});this.layer=L.layerGroup().addTo(map);
    // Leaflet creates this canvas when the first stop is drawn, and its set-up (a context at the device pixel ratio)
    // was one 70-160 ms task on a phone's first zoom past station level (TODO 16). Create the empty canvas while the
    // page is idle once the map is within STATION_CANVAS_WARM_LEVELS of station level, or on the first zoom gesture;
    // a visit that never zooms never allocates it (about 9 MB on a phone, F0 2 Dec: phone memory crashed Traffic on
    // iOS before). Nothing is drawn on it until stops are, as before.
    const warm=()=>{if(this.map&&!map.hasLayer(this.renderer))map.addLayer(this.renderer);};
    const start=()=>{map.off('zoomend',approach);map.off('zoomstart',start);if(typeof requestIdleCallback==='function')requestIdleCallback(warm,{timeout:5000});else setTimeout(warm,2000);};
    const approach=()=>{if(map.getZoom()>=stationZoomForViewport(map.getSize())-STATION_CANVAS_WARM_LEVELS)start();};
    map.on('zoomend',approach);map.on('zoomstart',start);approach();
    // A transparent Canvas still intercepts DOM events across its entire
    // rectangle. Keep it out of DOM hit testing and forward only actual stop
    // hits into Leaflet's existing Canvas event dispatcher. This also covers
    // connection endpoints and train stops added to this renderer elsewhere.
    const container=map.getContainer(),eligible=event=>!map._animatingZoom&&!map._atlasWheelZooming&&!map.dragging?.moving?.()&&!event.target?.closest?.('.leaflet-control,.leaflet-popup,a,button,input,select,textarea');
    let lastTouch=null,pointerPinch=false,touchPinch=false;const touchPointers=new Set();
    const rememberTouch=(point,target)=>{lastTouch={clientX:point.clientX,clientY:point.clientY,target,at:performance.now()};};
    const pointer=event=>{
      if(event.type==='pointerdown'){
        lastTouch=null;if(event.pointerType!=='touch')return;
        touchPointers.add(event.pointerId);if(touchPointers.size>1)pointerPinch=true;
      }else if(event.pointerType==='touch'){
        if(event.type==='pointerup'&&touchPointers.size===1&&!pointerPinch)rememberTouch(event,event.target);else lastTouch=null;
        touchPointers.delete(event.pointerId);if(!touchPointers.size)pointerPinch=false;
      }
    };
    const touch=event=>{
      if(event.type==='touchstart'){lastTouch=null;if(event.touches.length>1)touchPinch=true;}
      else if(event.type==='touchend'){
        if(!event.touches.length&&!touchPinch&&event.changedTouches.length===1)rememberTouch(event.changedTouches[0],event.target);else lastTouch=null;
        if(!event.touches.length)touchPinch=false;
      }else{lastTouch=null;touchPinch=false;}
    };
    const hit=event=>{
      if(!eligible(event))return null;
      // Mobile browsers may shift a synthesized click toward a nearby SVG
      // stroke. Use the original tap for station priority, so that adjustment
      // cannot move an otherwise clear line tap inside a station dot.
      const rawTouch=event.type==='click'&&lastTouch&&performance.now()-lastTouch.at<1000&&(event.pointerType==='touch'||event.sourceCapabilities?.firesTouchEvents||!('pointerType'in event)&&!event.sourceCapabilities)?lastTouch:null;
      const point=map.mouseEventToLayerPoint(rawTouch||event),path=(rawTouch?.target||event.target)?.closest?.('path.leaflet-interactive');let found=null;
      for(let order=this.renderer._drawFirst;order;order=order.next){
        const layer=order.layer;if(!layer.options.interactive||!layer._containsPoint(point)||event.type==='click'&&map._draggableMoved(layer))continue;
        // A visible context stroke under an unpainted station tolerance halo
        // keeps its own click. Painted station pixels still take precedence.
        // Background taps retain Leaflet's larger station hit target.
        if(path&&Number.isFinite(layer._radius)&&layer._point){const radius=layer._radius+(layer.options.stroke===false?0:(Number(layer.options.weight)||0)/2);if(Math.hypot(point.x-layer._point.x,point.y-layer._point.y)>radius)continue;}
        found=layer;
      }
      return found;
    };
    const click=event=>{const layer=hit(event);lastTouch=null;if(!layer)return;event.stopImmediatePropagation();this.renderer._fireEvent([layer],event);};
    const move=event=>{
      if(hit(event)){event.stopImmediatePropagation();this.renderer._onMouseMove(event);container.style.cursor='pointer';this.stationHover=true;}
      else if(this.stationHover){this.renderer._handleMouseOut(event);container.style.cursor='';this.stationHover=false;}
    };
    const leave=event=>{if(this.stationHover){this.renderer._handleMouseOut(event);container.style.cursor='';this.stationHover=false;}};
    for(const type of['click','dblclick','contextmenu'])container.addEventListener(type,click,true);
    for(const type of['pointerdown','pointerup','pointercancel'])container.addEventListener(type,pointer,true);
    for(const type of['touchstart','touchend','touchcancel'])container.addEventListener(type,touch,true);
    container.addEventListener('mousemove',move,true);container.addEventListener('mouseleave',leave,true);
    map.on('unload',()=>{for(const type of['click','dblclick','contextmenu'])container.removeEventListener(type,click,true);for(const type of['pointerdown','pointerup','pointercancel'])container.removeEventListener(type,pointer,true);for(const type of['touchstart','touchend','touchcancel'])container.removeEventListener(type,touch,true);container.removeEventListener('mousemove',move,true);container.removeEventListener('mouseleave',leave,true);});
  }
  // Builds candidates()'s longitude index ahead, in time slices; adopted only if the station list is still the one
  // it was built from (otherwise candidates() rebuilds it at once, as before).
  async prepare(slicer){
    const stations=this.getStations(),count=stations.length;if(this.stationReference===stations&&this.stationCount===count)return;
    const index=await longitudeIndexSliced(stations,slicer);
    if(this.getStations()===stations&&stations.length===count){this.stationReference=stations;this.stationCount=stations.length;this.longitudeStations=index;}
  }
  candidates(bounds){
    const stations=this.getStations();
    if(this.stationReference!==stations||this.stationCount!==stations.length){
      this.stationReference=stations;this.stationCount=stations.length;
      this.longitudeStations=stations.filter(s=>validMapLocation(s.lon,s.lat)).sort(byLongitude);
    }
    const rows=this.longitudeStations,west=bounds.getWest(),east=bounds.getEast(),south=bounds.getSouth(),north=bounds.getNorth();
    let low=0,high=rows.length;while(low<high){const mid=(low+high)>>>1;if(rows[mid].lon<west)low=mid+1;else high=mid;}
    const result=[];for(let i=low;i<rows.length&&rows[i].lon<=east;i++)if(rows[i].lat>=south&&rows[i].lat<=north)result.push(rows[i]);return result;
  }
  render(){
    const bounds=this.map.getBounds().pad(.05),selected=this.getSelected(),focus=this.getFocus(),endpoints=this.getFocusEndpoints?.()||null,state=this.getState(),rows=visibleStations(this.candidates(bounds),[bounds.getWest(),bounds.getSouth(),bounds.getEast(),bounds.getNorth()],state,this.map.getZoom(),selected,this.map.getSize(),focus,endpoints);
    const diagnostics=this.map.getContainer().dataset;diagnostics.stationDotDisplay=stationDisplayMode(state);diagnostics.routeEndpointMarkers=String(endpoints?rows.filter(station=>stationMemberIds(station).some(id=>endpoints.has(id))).length:0);
    const key=(selected?.id||'')+'|'+(focus?[...focus].sort().join(','):'all')+'|'+rows.map(s=>[s.id,s.lon,s.lat].join(':')).join(',');if(key===this.key)return;this.key=key;
    if(!this.nodes)this.nodes=new Map();
    const ids=new Set(rows.map(s=>s.id));for(const[id,node]of this.nodes)if(!ids.has(id)){this.layer.removeLayer(node.marker);this.nodes.delete(id);}
    if(this.haloStation!==selected?.id){if(this.selectedHalo)this.layer.removeLayer(this.selectedHalo);this.selectedHalo=null;this.haloStation=selected?.id;}
    this.selectedMarker=null;
    for(const station of rows){const active=station.id===selected?.id,dimmed=!active&&focus!==null&&!stationMemberIds(station).some(id=>focus.has(id));
      if(active&&!this.selectedHalo)this.selectedHalo=L.circleMarker([station.lat,station.lon],{renderer:this.renderer,radius:9,weight:5,color:'#fbfaf6',fill:false,interactive:false}).addTo(this.layer);
      if(active)this.selectedHalo.setLatLng([station.lat,station.lon]);
      const signature=active?'selected':dimmed?'dimmed':'ordinary',style={radius:active?6.5:2.8,weight:active?3:1,color:active?'#006f92':dimmed?'#a6b0a9':'#3d615d',opacity:dimmed?.6:1,fillColor:dimmed?'#d3d9d3':'#fbfaf6',fillOpacity:dimmed?.7:1};
      let node=this.nodes.get(station.id);
      if(!node){node={station,signature,lon:station.lon,lat:station.lat,marker:L.circleMarker([station.lat,station.lon],{renderer:this.renderer,...style,interactive:true,bubblingMouseEvents:false}).addTo(this.layer)};node.marker.on('click',event=>this.onPick(node.station,{shift:!!event?.originalEvent?.shiftKey}));this.nodes.set(station.id,node);}
      else{if(node.lat!==station.lat||node.lon!==station.lon)node.marker.setLatLng([station.lat,station.lon]);if(node.signature!==signature)node.marker.setStyle(style);node.station=station;node.signature=signature;node.lon=station.lon;node.lat=station.lat;}
      node.marker.bringToFront();if(active)this.selectedMarker=node.marker;
    }
    this.bringSelectedToFront();
    this.map.getContainer().dataset.stationMarkers=String(rows.length);
  }
  bringSelectedToFront(){this.selectedHalo?.bringToFront();this.selectedMarker?.bringToFront();}
}
