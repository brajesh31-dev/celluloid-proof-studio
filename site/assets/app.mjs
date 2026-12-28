import {FRAMES,initial,sequence,select,add,remove,shift,duration,seek} from './model.mjs?v=23a6a1de88c84141c95c9a8cbf62e4b658f309178b5ed8fba71d31a5f68686d8';
const $=s=>document.querySelector(s),menu=$('[data-menu]'),nav=$('[data-nav]');menu.hidden=false;menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.dataset.open=String(open)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.dataset.open==='true'){menu.setAttribute('aria-expanded','false');nav.dataset.open='false';menu.focus()}});
const bench=$('[data-bench]');
if(bench){
 let state=initial();const chosen=new URLSearchParams(location.search).get('frame');if(chosen)state=select(state,chosen);
 const input=$('#frame'),time=$('#duration'),scrub=$('#scrub'),addButton=$('[data-add]'),removeButton=$('[data-remove]'),earlier=$('[data-earlier]'),later=$('[data-later]'),status=$('[data-status]'),rows=[...document.querySelectorAll('[data-row]')],groups=[...document.querySelectorAll('[data-segment]')],list=$('[data-list]'),preview=$('[data-preview]'),empty=$('[data-empty]');
 const title=id=>FRAMES.find(f=>f.id===id).title,seconds=t=>String(t/4)+' s';
 function render(){
  const m=sequence(state),index=state.order.indexOf(state.selected),scale=600/Math.max(1,m.total);
  input.value=state.selected;time.value=String(state.durations[state.selected]);$('[data-duration-value]').textContent=seconds(state.durations[state.selected]);scrub.max=String(m.total);scrub.value=String(m.scrub);scrub.disabled=m.total===0;$('[data-scrub-value]').textContent=seconds(m.scrub);
  addButton.disabled=index>=0;removeButton.disabled=index<0;earlier.disabled=index<=0;later.disabled=index<0||index===state.order.length-1;
  for(const [i,group] of groups.entries()){const f=FRAMES[i],item=m.items.find(x=>x.id===f.id);group.dataset.active=String(!!item);group.dataset.current=String(m.current?.id===f.id);if(item){group.setAttribute('transform','translate('+(20+item.start*scale)+' 0)');group.querySelector('rect').setAttribute('width',String(item.duration*scale));group.querySelector('text').setAttribute('x',String(item.duration*scale/2));group.querySelector('text').textContent=String(state.order.indexOf(f.id)+1)}}
  const cursor=20+m.scrub*scale;$('[data-cursor]').setAttribute('x1',String(cursor));$('[data-cursor]').setAttribute('x2',String(cursor));
  for(const [i,row] of rows.entries()){const f=FRAMES[i],item=m.items.find(x=>x.id===f.id);row.hidden=!item;row.dataset.current=String(m.current?.id===f.id);if(item){row.querySelector('[data-number]').textContent=String(state.order.indexOf(f.id)+1).padStart(2,'0');row.querySelector('[data-interval]').textContent=seconds(item.start)+' – '+seconds(item.end)}}
  for(const id of state.order)list.append(rows[FRAMES.findIndex(f=>f.id===id)]);
  for(const [key,value] of Object.entries({total:seconds(m.total),count:m.count,cursor:seconds(m.scrub),current:m.current?title(m.current.id):'None',interval:m.current?seconds(m.current.start)+' – '+seconds(m.current.end):'—'}))$('.receipts strong[data-metric-'+key+']').textContent=String(value);
  preview.hidden=!m.current;empty.hidden=!!m.current;if(m.current){const src=preview.dataset.base+m.current.id+'.svg';if(preview.getAttribute('src')!==src)preview.setAttribute('src',src);preview.alt='Original still frame: '+title(m.current.id)}
  $('[data-summary]').textContent=m.current?'Current still: '+title(m.current.id)+'. '+(m.scrub===m.total?'End of sequence.':'Manual scrub; no autoplay.'):'Empty sequence. Select a frame and add it.';
 }
 function update(next,message){state=next;render();status.textContent=message}
 input.addEventListener('input',()=>update(select(state,input.value),'Frame selected.'));time.addEventListener('input',()=>update(duration(state,Number(time.value)),'Selected frame duration changed.'));scrub.addEventListener('input',()=>update(seek(state,Number(scrub.value)),'Manual position changed.'));
 addButton.addEventListener('click',()=>update(add(state),'Selected frame added.'));removeButton.addEventListener('click',()=>update(remove(state),'Selected frame removed.'));
 earlier.addEventListener('click',()=>update(shift(state,-1),'Frame shifted earlier.'));later.addEventListener('click',()=>update(shift(state,1),'Frame shifted later.'));
 $('[data-reset]').addEventListener('click',()=>update(initial(),'Original sequence restored.'));
 render();bench.hidden=false;
}
