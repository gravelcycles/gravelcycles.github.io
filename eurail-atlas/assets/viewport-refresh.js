// Leaflet emits both zoomend and moveend for one settled zoom. Share one latest
// camera update across them; continent-scale data/context work belongs after
// the gesture, while the renderers handle the intermediate camera frames.
export function setupViewportRefresh(map,refresh,{requestFrame=callback=>requestAnimationFrame(callback),cancelFrame=id=>cancelAnimationFrame(id)}={}){
  let frame=null,previous='';
  function update(){
    frame=null;if(map._atlasWheelZooming)return;
    const center=map.getCenter(),size=map.getSize(),camera=[center.lat,center.lng,map.getZoom(),size.x,size.y].join(',');
    if(camera===previous)return;previous=camera;refresh();
  }
  function schedule(){if(frame===null)frame=requestFrame(update);}
  map.on('moveend zoomend resize',schedule);
  return{schedule,remove(){map.off('moveend zoomend resize',schedule);if(frame!==null)cancelFrame(frame);frame=null;}};
}
// Sliced background work (detail merges, through-line stitching) awaits gestureHold.pending() between slices. While a
// drag or pinch moves it is a promise that settles at moveend/zoomend, or `quietMs` after the last move (a missing end
// event never stalls loading); otherwise null, and the caller yields as usual. 4x CPU iPhone 13 (HL13, 8 Dec): that
// work was landing inside drags as 50-170 ms long tasks.
export function createGestureHold({schedule=(fn,ms)=>setTimeout(fn,ms),cancel=id=>clearTimeout(id),quietMs=500}={}){
  let hold=null,release=null,timer=null;
  const end=()=>{if(timer!==null)cancel(timer);timer=null;const done=release;hold=release=null;done?.();};
  const move=()=>{if(!hold)hold=new Promise(resolve=>{release=resolve;});if(timer!==null)cancel(timer);timer=schedule(end,quietMs);};
  return{move,end,pending:()=>hold,attach(map){map.on('movestart zoomstart move',move);map.on('moveend zoomend',end);return this;}};
}
