export const FRAMES=Object.freeze([{id:'entry',title:'A field enters',ticks:4},{id:'split',title:'The split field',ticks:6},{id:'orbit',title:'Orbit of a mark',ticks:8},{id:'exit',title:'Quiet exit',ticks:5},{id:'drift',title:'Offset drift',ticks:7},{id:'cut',title:'Last cut',ticks:3}].map(Object.freeze));
const valid=id=>FRAMES.some(f=>f.id===id),limit=(v,min,max,fallback)=>Number.isFinite(v)?Math.max(min,Math.min(max,Math.round(v))):fallback;
export function initial(){return {order:['entry','split','orbit'],selected:'entry',durations:Object.fromEntries(FRAMES.map(f=>[f.id,f.ticks])),scrub:0}}
export function sequence(s){let total=0;const items=s.order.map(id=>{const start=total;total+=s.durations[id];return {id,start,end:total,duration:s.durations[id]}});const scrub=limit(s.scrub,0,total,0);const current=items.find(i=>scrub>=i.start&&scrub<i.end)||(scrub===total?items.at(-1):undefined);return {items,total,scrub,count:items.length,current:current||null}}
const bounded=s=>({...s,scrub:sequence(s).scrub});
export function select(s,id){return valid(id)?{...s,selected:id}:s}
export function add(s){return valid(s.selected)&&!s.order.includes(s.selected)?bounded({...s,order:[...s.order,s.selected]}):s}
export function remove(s){return s.order.includes(s.selected)?bounded({...s,order:s.order.filter(id=>id!==s.selected)}):s}
export function shift(s,d){const i=s.order.indexOf(s.selected),j=i+d;if(i<0||![-1,1].includes(d)||j<0||j>=s.order.length)return s;const order=[...s.order];[order[i],order[j]]=[order[j],order[i]];return {...s,order}}
export function duration(s,v){return bounded({...s,durations:{...s.durations,[s.selected]:limit(v,1,12,FRAMES.find(f=>f.id===s.selected).ticks)}})}
export function seek(s,v){return {...s,scrub:limit(v,0,sequence(s).total,0)}}
