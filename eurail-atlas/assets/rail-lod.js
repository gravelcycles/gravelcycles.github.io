import{segmentDistanceSquared}from'./atlas-core.js?v=937c7c3642f46010';

// The display lines of a world, per zoom bucket, are kept on the world itself under a non-enumerable symbol (never
// enumerated, compared or cloned); a WeakMap holds them only for a world that cannot take one. A re-mesh looks up
// every meshed edge (~41k after a pinch-out), and the WeakMap lookup plus Map has+get were ~45 ms of it on a 4x CPU
// iPhone 13 (HL17).
const worlds=new WeakMap(),LOD=Symbol('lod');

// Display-only Douglas–Peucker in projected world coordinates. At every zoom
// the retained line stays within half a CSS pixel of the original vertices.
// The original transferred Float64Array remains untouched for exact picking.
export function renderWorld(world,zoom){
  if(world.length<=4)return world;
  const bucket=Math.ceil(zoom);let cached=world[LOD]||worlds.get(world);
  if(cached){const hit=cached.get(bucket);if(hit!==undefined)return hit;}
  else{cached=new Map();if(Object.isExtensible(world))Object.defineProperty(world,LOD,{value:cached});else worlds.set(world,cached);}
  const tolerance=.5/2**bucket;
  const last=world.length-2,keep=new Uint8Array(world.length/2),stack=[];keep[0]=keep[last/2]=1;
  if(world[0]===world[last]&&world[1]===world[last+1]){
    let far=-1,distance=0;
    for(let i=2;i<last;i+=2){const d=(world[i]-world[0])**2+(world[i+1]-world[1])**2;if(d>distance){distance=d;far=i;}}
    if(far>0){keep[far/2]=1;stack.push(0,far,far,last);}
  }else stack.push(0,last);
  while(stack.length){
    const end=stack.pop(),start=stack.pop();let far=-1,best=tolerance*tolerance;
    for(let i=start+2;i<end;i+=2){const d=segmentDistanceSquared(world[i],world[i+1],world[start],world[start+1],world[end],world[end+1]);if(d>best){best=d;far=i;}}
    if(far>=0){keep[far/2]=1;stack.push(start,far,far,end);}
  }
  let count=0;for(const selected of keep)count+=selected;
  let result=world;
  if(count*2<world.length){result=new Float64Array(count*2);let offset=0;for(let i=0;i<world.length;i+=2)if(keep[i/2]){result[offset++]=world[i];result[offset++]=world[i+1];}}
  cached.set(bucket,result);if(cached.size>4)cached.delete(cached.keys().next().value);return result;
}
