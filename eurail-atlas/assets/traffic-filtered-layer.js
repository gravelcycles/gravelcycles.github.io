/* Traffic at Europe zoom on a phone, for any filter or focus
 * (docs/design/traffic-phone-europe.md). The view's tiles are styled one at a
 * time with the viewer's own styling (map-renderer.js renderStyles), each
 * visible section is simplified at the zoom bucket (rail-lod.js renderWorld)
 * and quantized to the bucket's quarter-pixel grid, exactly as
 * rail-primitives.js quantizedRailPrimitives does for the worker, and the
 * segments are de-duplicated per style group. Only the groups are kept: the
 * result has the size of an overview packet, not of the section objects, and
 * it is a static layer in the renderer's format (RailRenderer.setStaticLayer). */
import{renderWorld}from'./rail-lod.js?v=b649573e6cbe7052';

// An open-addressing set of integer pairs (each below 2^40), in typed arrays:
// a string key per segment would cost several times the memory on a phone.
export class PairSet{
  constructor(capacity=1024){this.size=0;this.allocate(capacity);}
  allocate(capacity){this.capacity=capacity;this.a=new Float64Array(capacity).fill(-1);this.b=new Float64Array(capacity);}
  slot(a,b){
    const mask=this.capacity-1;
    let h=Math.imul((a%4294967296)|0,0x9e3779b1)^Math.imul((b%4294967296)|0,0x85ebca77)^Math.imul(Math.floor(a/4294967296)+Math.floor(b/4294967296)*31,0xc2b2ae3d);
    h=(h^(h>>>15))>>>0;let i=h&mask;
    while(this.a[i]!==-1&&(this.a[i]!==a||this.b[i]!==b))i=(i+1)&mask;
    return i;
  }
  // Adds the pair; true when it was not there yet.
  add(a,b){
    if((this.size+1)*2>this.capacity){const oldA=this.a,oldB=this.b;this.allocate(this.capacity*2);for(let i=0;i<oldA.length;i++)if(oldA[i]!==-1){const j=this.slot(oldA[i],oldB[i]);this.a[j]=oldA[i];this.b[j]=oldB[i];}}
    const i=this.slot(a,b);if(this.a[i]!==-1)return false;
    this.a[i]=a;this.b[i]=b;this.size++;return true;
  }
  has(a,b){return this.a[this.slot(a,b)]!==-1;}
  get bytes(){return this.a.byteLength+this.b.byteLength;}
}

// A growable Float64 list.
class Floats{
  constructor(){this.data=new Float64Array(256);this.length=0;}
  push(...values){if(this.length+values.length>this.data.length){const next=new Float64Array(Math.max(this.data.length*2,this.length+values.length));next.set(this.data.subarray(0,this.length));this.data=next;}for(const v of values)this.data[this.length++]=v;}
  array(){return this.data.slice(0,this.length);}
}

// Quarter-pixel grid points are non-negative integers below 2^20 times the
// bucket's scale; a point's key packs x and y into one safe integer.
const OFFSET=2**19;
const pointKey=(x,y)=>(x+OFFSET)*2**21+(y+OFFSET);

export function createFilteredLayer({key,bucket,zoom=bucket}){
  if(!Number.isInteger(bucket))throw new Error('Invalid Traffic layer bucket');
  const step=.25/2**bucket,groups=new Map();let sections=0,inputSegments=0,dashed=0;
  const groupFor=(pixels,offset,pass,weekly)=>{
    const color=`rgb(${pixels[offset]},${pixels[offset+1]},${pixels[offset+2]})`,width=Math.round(pixels[offset+3]/255*16*4)/4,style=pass+':'+color+':'+width;
    let group=groups.get(style);
    if(!group){group={color,width,pass,priority:pixels[offset+7],weekly,segments:new PairSet(),endpoints:new PairSet(),dots:new PairSet(),lines:new Floats(),points:new Floats()};groups.set(style,group);}
    if(weekly<group.weekly)group.weekly=weekly;
    return group;
  };
  const addSection=(group,world)=>{
    const coordinates=renderWorld(world,zoom);
    for(let p=2;p<coordinates.length;p+=2){
      inputSegments++;
      let ax=Math.round(coordinates[p-2]/step),ay=Math.round(coordinates[p-1]/step),bx=Math.round(coordinates[p]/step),by=Math.round(coordinates[p+1]/step);
      if(ax===bx&&ay===by){if(group.dots.add(ax,ay))group.points.push(ax,ay);continue;}
      if(ax>bx||ax===bx&&ay>by){[ax,bx]=[bx,ax];[ay,by]=[by,ay];}
      const a=pointKey(ax,ay),b=pointKey(bx,by);
      if(!group.segments.add(a,b))continue;
      group.endpoints.add(ax,ay);group.endpoints.add(bx,by);group.lines.push(ax*step,ay*step,bx*step,by*step);
    }
  };
  return{
    key,bucket,
    // One tile: its sections and the styling bytes renderStyles returned for them (16 per section: the normal
    // stroke at 0, the review stroke at 8, alpha flag at +4). A dashed stroke is never quantized (the worker draws it dashed): it is left out and counted; the viewer keeps
    // such sections as real sections.
    add(edges,pixels){
      for(let i=0;i<edges.length;i++){
        const world=edges[i]._world;if(!world||world.length<2)continue;let drawn=false;
        for(const pass of[0,1]){const offset=i*16+pass*8;if(!pixels[offset+4])continue;if(pixels[offset+5]){dashed++;continue;}addSection(groupFor(pixels,offset,pass,edges[i].weekly||0),world);drawn=true;}
        if(drawn)sections++;
      }
    },
    // The renderer's static layer so far (a copy: building may go on).
    layer(){
      const ordered=[...groups.values()].sort((a,b)=>a.pass-b.pass||a.priority-b.priority||a.weekly-b.weekly);
      return{key,bucket,pass:false,filtered:true,sections,groups:ordered.map(group=>{
        const points=group.points.array(),dots=new Floats();
        for(let i=0;i<points.length;i+=2)if(!group.endpoints.has(points[i],points[i+1]))dots.push(points[i]*step,points[i+1]*step);
        return{color:group.color,width:group.width,lines:group.lines.array(),dots:dots.array()};
      })};
    },
    stats(){let bytes=0,lines=0;for(const g of groups.values()){bytes+=g.segments.bytes+g.endpoints.bytes+g.dots.bytes+g.lines.data.byteLength+g.points.data.byteLength;lines+=g.lines.length/4;}return{sections,inputSegments,lines,groups:groups.size,bytes,dashed};},
  };
}
