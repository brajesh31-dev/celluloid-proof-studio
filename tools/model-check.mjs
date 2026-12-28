import assert from 'node:assert/strict';import {FRAMES,initial,select,sequence,add,remove,shift,duration,seek} from '../src/model.mjs';
const ids=['entry','split','orbit','exit','drift','cut'],defaultTicks={entry:4,split:6,orbit:8,exit:5,drift:7,cut:3};
function* sequences(order=[]){yield order;for(const id of ids)if(!order.includes(id))yield* sequences([...order,id])}
let cases=0,transitions=0;
for(const order of sequences()){
 for(const profile of [defaultTicks,Object.fromEntries(ids.map(id=>[id,1])),Object.fromEntries(ids.map(id=>[id,12]))]){
  const total=order.reduce((sum,id)=>sum+profile[id],0),timeline=order.flatMap(id=>Array(profile[id]).fill(id));
  for(let cursor=0;cursor<=total;cursor++){const s={order,selected:'entry',durations:profile,scrub:cursor},m=sequence(s);assert.equal(m.total,total);assert.equal(m.count,order.length);assert.equal(m.current?.id,timeline[Math.min(cursor,total-1)]);let offset=0;for(const item of m.items){assert.equal(item.start,offset);offset+=profile[item.id];assert.equal(item.end,offset);assert.equal(item.duration,profile[item.id])}cases++}
 }
 for(const selected of ids){const s={order,selected,durations:defaultTicks,scrub:999};assert.deepEqual(add(s).order,order.includes(selected)?order:[...order,selected]);assert.deepEqual(remove(s).order,order.filter(x=>x!==selected));for(const d of [-1,1]){const i=order.indexOf(selected),j=i+d,expected=[...order];if(i>=0&&j>=0&&j<order.length)[expected[i],expected[j]]=[expected[j],expected[i]];assert.deepEqual(shift(s,d).order,expected)}for(let value=1;value<=12;value++){const n=duration(s,value);assert.equal(n.durations[selected],value);for(const id of ids)if(id!==selected)assert.equal(n.durations[id],defaultTicks[id]);assert.ok(n.scrub<=sequence(n).total);transitions++}}
}
assert.equal(select(initial(),'bad').selected,'entry');assert.equal(duration(initial(),0).durations.entry,1);assert.equal(duration(initial(),99).durations.entry,12);assert.equal(seek(initial(),900).scrub,18);assert.equal(seek(initial(),-2).scrub,0);assert.equal(FRAMES.length,6);
console.log('PASS '+cases+' independent expanded-tick oracle cases, '+transitions+' duration-clamp transitions, all ordered subset add/remove/shift.');
