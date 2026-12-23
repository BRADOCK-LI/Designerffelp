(()=>{
const $=s=>document.querySelector(s);
const track=event=>(window.dataLayer ||= []).push({event,page:location.pathname});
track('portfolio_view');
document.addEventListener('click',e=>{
 const link=e.target.closest('a');
 if(link?.hostname==='wa.me')track(link.closest('#depoimento')?'feedback_click':link.id==='sendBrief'?'brief_whatsapp_click':'whatsapp_click');
});
const motion=matchMedia('(prefers-reduced-motion:no-preference) and (hover:hover) and (pointer:fine)');
const chip=document.createElement('span');
chip.className='fd-pointer';chip.hidden=true;chip.setAttribute('aria-hidden','true');
chip.textContent='Ver projeto ↗';document.body.append(chip);
document.querySelectorAll('.case-link,.model').forEach(el=>{
 const clear=()=>{chip.hidden=true;el.style.removeProperty('--rx');el.style.removeProperty('--ry')};
 el.addEventListener('pointermove',e=>{
  if(!motion.matches||e.pointerType!=='mouse')return clear();
  const b=el.getBoundingClientRect();
  el.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*12+'deg');
  el.style.setProperty('--rx',(.5-(e.clientY-b.top)/b.height)*10+'deg');
  if(el.matches('.case-link')){
   chip.hidden=false;chip.style.transform='translate('+Math.min(e.clientX+16,innerWidth-135)+'px,'+Math.min(e.clientY+15,innerHeight-48)+'px)';
  }
 },{passive:true});
 ['pointerleave','pointercancel','click','blur'].forEach(type=>el.addEventListener(type,clear));
 window.addEventListener('scroll',clear,{passive:true});
});
const f=$('#brief');
if(!f)return;
const fitBackground=()=>document.documentElement.style.setProperty("--fd-screen",document.documentElement.clientWidth+"px");
fitBackground();window.addEventListener("resize",fitBackground,{passive:true});
const pages=[...f.querySelectorAll('section')],back=$('#backBrief'),next=$('#nextBrief'),send=$('#sendBrief');
let index=0;
function render(i,focus=true){
 index=i;
 pages.forEach((p,k)=>{p.hidden=k!==i;p.querySelectorAll('input,textarea').forEach(a=>a.disabled=k!==i)});
 back.hidden=i===0;next.hidden=i===3;send.hidden=i!==3;
 next.textContent=i===2?'Revisar pedido →':'Continuar →';
 $('#briefCount').textContent='Etapa '+(i+1)+' de 4';
 $('#brief progress').value=i+1;
 if(i===3){
  const answers=[...f.querySelectorAll('input:checked')].map(x=>x.value);
  const note=f.querySelector('textarea').value.trim();
  const message=['Olá, Felipe! Gostaria de pedir um orçamento.','Projeto: '+answers[0],'Investimento: '+answers[1],'Prazo: '+answers[2],note&&'Ideia: '+note].filter(Boolean).join('\n');
  f.querySelector('output').textContent=message;
  send.href='https://wa.me/5548920023095?text='+encodeURIComponent(message);
  track('brief_review');
 }else send.removeAttribute('href');
 if(focus){const heading=pages[i].querySelector('h3');heading.focus({preventScroll:true});pages[i].scrollIntoView({block:'start',behavior:'instant'})}
}
back.onclick=()=>render(index-1);
f.onsubmit=e=>{e.preventDefault();if(index<3){if(!index)track('brief_start');render(index+1)}};
f.hidden=false;render(0,false);
})();
