/* One canvas-memory budget for the map (docs/design/traffic-phone-europe.md). WebKit on iOS caps the total canvas
 * memory a page may hold and leaves a canvas blank beyond it; a removed canvas keeps its backing store until its
 * size is set to zero. On a touch device the map's drawing surfaces stay within PHONE_SURFACE_PIXELS each (2048²,
 * 16 MB), lowering the pixel ratio to fit; a pointer device keeps the existing 6 MP worker cap and a ratio of 2. */
export const PHONE_SURFACE_PIXELS=2048*2048,DESKTOP_SURFACE_PIXELS=6000000;
export function touchDevice(){try{return!!globalThis.matchMedia?.('(pointer:coarse)').matches;}catch{return false;}}
export function surfacePixelCap(touch=touchDevice()){return touch?PHONE_SURFACE_PIXELS:DESKTOP_SURFACE_PIXELS;}
// The pixel ratio for a surface of width × height CSS pixels: at most 2, at most the device's, within the cap.
export function cappedPixelRatio(width,height,ratio=globalThis.devicePixelRatio||1,cap=surfacePixelCap()){
  const area=Math.max(1,width*height);return Math.max(.25,Math.min(2,ratio,Math.sqrt(cap/area),8192/Math.max(1,width),8192/Math.max(1,height)));
}
// Frees a canvas's backing store (WebKit keeps it while the element lives) and removes it.
export function releaseCanvas(canvas){if(!canvas)return;try{canvas.width=0;canvas.height=0;}catch{}canvas.remove?.();}
// Canvas megapixels held by the document's canvases (the debug panel; 4 bytes a pixel).
export function documentCanvasPixels(root=globalThis.document){let pixels=0;for(const c of root?.querySelectorAll?.('canvas')||[])pixels+=(c.width||0)*(c.height||0);return pixels;}
