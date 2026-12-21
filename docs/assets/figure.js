(()=>{
const tips=['The feed-only and normalizer-only designs each lose the marker once. A second feed helps only when the loss happens at the feed.','Feed 1 loses the marker. Only a reader on a different feed can still see it.','Cache 1 loses the marker. The first design sends both readers through that cache.','The report targets a shared normalizer. Only the third design has one. In the other three designs this trial leaves both paths intact.','Reader A fails. Reader B still detects the marker in all four designs.'];
const trials=['','F1','C1','N1','R1'];
function setup(){
 document.querySelectorAll('figure.mf:not(.mf-ready)').forEach(el=>{
 if(el.id==='mf41'){
  const zoom=el.querySelector('.mf-zoom'),spread=el.querySelector('.mf-spread');
  function expand(value){
   spread.classList.toggle('mf-expanded',value);
   zoom.setAttribute('aria-expanded',String(value));
   zoom.textContent=value?'Fit page to column':'Enlarge page 65';
  }
  zoom.addEventListener('click',()=>{expand(zoom.getAttribute('aria-expanded')!=='true');el.querySelector('.mf-page').scrollIntoView({block:'start'})});
  window.addEventListener('beforeprint',()=>expand(false));
  el.classList.add('mf-ready');return;
 }
 const btn=[...el.querySelectorAll('button')],callout=el.querySelector('.mf-note'),summary=callout.textContent;
 const cards=[...el.querySelectorAll('.mf-card')],base=cards.map(c=>c.querySelector('.mf-result').textContent);
 function pick(j){
 btn.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===j)));
 el.querySelectorAll('.mf-on').forEach(n=>n.classList.remove('mf-on'));
 if(el.id==='mf42'){
 cards.forEach((c,i)=>{
 const target=j===3&&i!==2?'':trials[j];
 const hit=c.querySelector('[data-node="'+target+'"]');
 if(hit)hit.classList.add('mf-on');
 const both=hit&&hit.querySelector('path')!==null;
 c.classList.toggle('mf-both',Boolean(both));
 c.querySelector('.mf-result').textContent=!j?base[i]:both?'A misses · B misses':hit?'A misses · B detects':'A detects · B detects';
 });
 callout.textContent=tips[j];
 }else if(el.id==='mf35'){
 const x=13-2*j;
 if(j)el.querySelectorAll('[data-sample="'+(j-1)+'"]').forEach(s=>s.classList.add('mf-on'));
 callout.textContent=!j?summary:'At '+x+'/12, the scaled gap is '+(j%2?'+1. A':'−1. B')+' leads. '+['','This is the first reading.','The first switch occurs across the tie at 10/12.','The second switch occurs across 8/12.','The third switch occurs across 6/12.','The fourth switch occurs across 4/12.','The fifth switch occurs across 2/12.'][j];
 }}
 btn.forEach((button,index)=>button.addEventListener('click',()=>pick(index)));
 if(btn.length){el.classList.add('mf-ready');window.addEventListener('beforeprint',()=>pick(0));}
 });
}
setup();
if(typeof document$!=='undefined')document$.subscribe(setup);
})();
