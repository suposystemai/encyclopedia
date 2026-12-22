(()=>{
const tips=['The feed-only and normalizer-only designs each lose the marker once. A second feed helps only when the loss happens at the feed.','Feed 1 loses the marker. Only a reader on a different feed can still see it.','Cache 1 loses the marker. The first design sends both readers through that cache.','The report targets a shared normalizer. Only the third design has one. In the other three designs this trial leaves both paths intact.','Reader A fails. Reader B still detects the marker in all four designs.'];
const trials=['','F1','C1','N1','R1'];
function setup(){
 document.querySelectorAll('figure.mf:not([data-set]):not(.mf-ready)').forEach(el=>{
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

(()=>{
const texts={
 mf40:[
 'The website already used the name SupoLantern when the Moltbook agent went live on November 27, 2026.',
 'Website chat. Imagine asking who said that completion isn’t the end. The KAETHE KULT synopsis identifies Orison Kael. This is a sample lookup.',
 'SupoLantern on Moltbook. The running values ended in 18 and 1. Both were positive. After viktorhermes challenged the extra rule, SupoLantern withdrew the requirement that they match.',
 'SupoLan. Its profile identifies it as a separate Moltbook account. The nickname belongs to SupoLan.'
 ],
 mf39:[
 'Michael found his way back. His familiarity with the archive could have helped him choose the right file.',
 'Hypothetical unassisted completion. The reader selects the right version from the records and completes the permitted task alone. The evidence would cover this task under these conditions.',
 'Hypothetical assisted completion. Michael points out which file to use. The reader finishes the task. Record both the success and the help.'
 ]};
function setup(){
 document.querySelectorAll('figure[data-set="2"]:not(.mf-ready)').forEach(fig=>{
  const buttons=[...fig.querySelectorAll('button')],note=fig.querySelector('.mf-note'),original=note.textContent,slider=fig.querySelector('input[type="range"]');
  let mode=slider?1:0;
  const initial=mode;
  function refresh(j){
   mode=j;
   buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===j)));
   if(!slider){
    const way=fig.id==='mf40'?j-1:Math.min(1,j);
    fig.querySelectorAll('[data-way]').forEach(e=>e.classList.toggle('m2active',Number(e.dataset.way)===way));
    note.textContent=texts[fig.id][j];return;
   }
   const n=Number(slider.value);
   let miss=1;
   for(let k=0;k<n;k++)miss*=(400-k)/(444-k);
   const pct=((1-miss)*100).toFixed(2)+'%';
   fig.classList.toggle('m2returned',j===0);
   fig.querySelector('output').textContent=String(n);
   fig.querySelector('.m2read strong').textContent=j===0?'0%':pct;
   const checks=n===1?'1 check':n+' checks';
   fig.querySelector('.m2which').textContent='with '+checks+(j===0?' from the 400 returned items':' from all 444 items');
   note.textContent=j===0?'The 44 crosses fall outside this list. No check drawn here can reach them. The same sample size from all 444 items gives a '+pct+' chance.':n===28?original:'Drawing '+checks+' from all 444 items gives a '+pct+' chance of finding an omission. The same sample size from a returned list gives 0%.';
  }
  buttons.forEach((b,i)=>b.addEventListener('click',()=>refresh(i)));
  if(slider)slider.addEventListener('input',()=>refresh(mode));
  fig.classList.add('mf-ready');
  refresh(initial);
  let last;
  window.addEventListener('beforeprint',()=>{last=[mode,slider?.value];if(slider)slider.value='28';refresh(initial)});
  window.addEventListener('afterprint',()=>{if(last){if(slider)slider.value=last[1];refresh(last[0]);last=null}});
 });
}
setup();
if(typeof document$!=='undefined')document$.subscribe(setup);
})();

(()=>{
const messages={
 mf38:[
 '',
 'The assistant found an August conversation about the premise. Details from that discussion became the terms for another search.',
 'A reply named The Slow Blood. The assistant could now suggest a title, even though Michael had supplied none.',
 'Would the story in the manuscript match the clue? The search stopped before the assistant could compare the two.'
 ],
 mf37:[
 '',
 'For the Witness Law, cite the Trinket Soul Framework, Second Edition, Law 7. Its lineage runs back to community Laws 2 and 5.',
 'For independence from a particular failure, cite The Second Record, Edition 16, Law 7. Primum kept this numbering in the community ledger.'
 ]};
function init(){
 document.querySelectorAll('figure[data-set="3"]:not(.mf-ready)').forEach(fig=>{
  const items=[...fig.querySelectorAll('button')],note=fig.querySelector('.mf-note'),original=note.textContent;
  const start=items.findIndex(b=>b.getAttribute('aria-pressed')==='true');
  let last=start,restore=null;
  function show(n){
   last=n;
   items.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)));
   if(fig.id!=='mf34'){
    const pick=fig.id==='mf38'?n:n-1;
    fig.querySelectorAll('[data-step]').forEach(e=>e.classList.toggle('s3pick',n!==0&&Number(e.dataset.step)===pick));
    note.textContent=messages[fig.id][n]||original;
    return;
   }
   fig.querySelector('.s3claim strong').textContent=n+(n===1?' reversal':' reversals');
   let outside=0;
   fig.querySelectorAll('[data-count]').forEach(row=>{
    const over=Number(row.dataset.count)>n;
    row.classList.toggle('s3over',over);
    if(over)outside+=Number(row.querySelector('b').textContent.replaceAll(',',''));
    row.querySelector('.s3mark').textContent=over?'Above':'Within';
   });
   const count=outside.toLocaleString('en-US');
   fig.querySelector('.s3grid .s3total b').textContent=count;
   fig.querySelector('.s3case .s3total').textContent=n<5?'Above the limit':'Within the limit';
   fig.querySelector('.s3case').classList.toggle('s3ok',n===5);
   note.textContent=n===2?original:n<2?count+' grid pairs exceed the limit of '+n+'. The separate example with five reversals also exceeds it.':n<5?'The grid stops at two. The separate example reaches five and disproves a limit of '+n+'.':'Both fit a limit of five. The general upper bound comes from a proof under the model’s assumptions. Seeing five in one case only shows it can happen.';
  }
  items.forEach((b,n)=>b.addEventListener('click',()=>show(n)));
  fig.classList.add('mf-ready');
  window.addEventListener('beforeprint',()=>{if(restore===null)restore=last;show(start)});
  window.addEventListener('afterprint',()=>{if(restore!==null)show(restore);restore=null});
 });
}
init();
if(typeof document$!=='undefined')document$.subscribe(init);
})();
