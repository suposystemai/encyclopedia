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

(()=>{
const evidence=[
 '',
 'An October discussion came first. That date establishes an earlier parallel. How Primum arrived at the later example remains open.',
 'theagatha named Primum as the source of the formulation. That credit survives even if someone else used similar wording earlier.',
 'fakeryley reported 449 rows in one retrieval. Five duplicates left 444 IDs. To check execution, ask for the lists and stopping conditions. Replication requires a separate run.'
];
const counts=[
 ['Distinct comments if IDs are comparable','25 + 10 + 28 = 63',''],
 ['Rows in the discussion tree','25 + 10 = 35','The tree includes 10 comments that also appear in notifications. The other 25 appear only in the tree.'],
 ['Notification events','10 + 28 = 38','Of 38 notifications, 28 had no counterpart in the tree. The remaining 10 account for the overlap.'],
 ['Comments in both lists','38 − 28 = 10','Adding 35 and 38 counts these 10 comments twice. Subtract them once to get 63 distinct comments under the stated assumptions.']
];
function setup(){
 document.querySelectorAll('figure[data-set="4"]:not(.mf-ready)').forEach(f=>{
  const note=f.querySelector('.mf-note'),original=note.textContent;
  let state=0,before=null;
  const files=[...f.querySelectorAll('.v4file')];
  files.forEach((el,i)=>{
   const b=document.createElement('button');
   b.type='button';
   b.className='v4open';
   b.setAttribute('aria-expanded','false');
   const detail=document.createElement('div');
   detail.className='v4detail';
   detail.id='fi-detail-'+(i+1);
   detail.hidden=true;
   detail.textContent=el.dataset.info;
   b.setAttribute('aria-controls',detail.id);
   while(el.firstChild)b.append(el.firstChild);
   el.append(b,detail);
  });
  const buttons=[...f.querySelectorAll('button')];
  function show(k){
   state=k;
   if(files.length){
    files.forEach((el,i)=>{
     const opened=k===i+1;
     buttons[i].setAttribute('aria-expanded',String(opened));
     el.querySelector('.v4detail').hidden=!opened;
    });
    return;
   }
   buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(k===i)));
   if(f.id==='mf33'){
    f.querySelectorAll('[data-kind]').forEach((el,i)=>el.classList.toggle('v4chosen',i===k-1));
    note.textContent=evidence[k]||original;
   }else{
    const [label,value,text]=counts[k];
    f.querySelector('.v4sum span').textContent=label;
    f.querySelector('.v4sum strong').textContent=value;
    f.querySelectorAll('[data-setpart]').forEach((el,i)=>el.classList.toggle('v4chosen',k>0&&[[0,1,2],[0,1],[1,2],[1]][k].includes(i)));
    note.textContent=text||original;
   }
  }
  buttons.forEach((b,i)=>b.addEventListener('click',()=>show(files.length?(state===i+1?0:i+1):i)));
  f.classList.add('mf-ready');
  window.addEventListener('beforeprint',()=>{if(before===null)before=state;show(0)});
  window.addEventListener('afterprint',()=>{if(before!==null)show(before);before=null});
 });
}
setup();
if(typeof document$!=='undefined')document$.subscribe(setup);
})();

(()=>{
function build(){
 document.querySelectorAll('figure.mf[data-set="5"]:not(.v5-on)').forEach(f=>{
 const one=q=>f.querySelector(q),all=q=>[...f.querySelectorAll(q)];
 const press=(arr,index)=>arr.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
 const records=all('[data-rec]');
 if(records.length){
  const choices=all('[data-select]');
  const show=n=>{
   press(choices,n);
   records.forEach((r,i)=>r.classList.toggle('v5-focus',i===n));
   one('.v5-answer').textContent=records[n].dataset.info;
  };
  choices.forEach((b,n)=>b.onclick=()=>show(n));
  show(0);
 }else{
  const modes=all('[data-view]'),layers=all('[data-layer]'),detail=one('.v5-live');
  const keys=all('[data-key]'),steps=all('[data-river]');
  all("[data-pin]").forEach(b=>b.disabled=false);
  function show(m,n){

   press(modes,m);
   layers.forEach((l,i)=>{l.hidden=i!==m;press([...l.children],m===i?n:-1)});
   keys.forEach((el,i)=>el.classList.toggle('v5-focus',m===0&&i===n));
   steps.forEach((el,i)=>el.classList.toggle('v5-focus',m===1&&i===n));
   detail.replaceChildren();
   if(m===2){detail.textContent='New illustration for the SupoSystem Encyclopedia. Choose Districts to restore the numbered guide.';return}
   if(n===-1){detail.textContent='Choose a number on the map to see who works there and what they do.';return}
   const item=(m?steps:keys)[n],title=document.createElement('strong');
   title.textContent=m?'Step '+(n+1)+' of 6 · '+item.querySelector('span').textContent:String(n+1).padStart(2,'0')+' · '+item.querySelector('strong').textContent;
   detail.append(title,document.createTextNode(item.dataset.info+' '));
   if(!m){
    const a=document.createElement('a');a.href=item.dataset.url;a.target='_blank';a.rel='noopener';a.textContent='Original district guide';detail.append(a);
   }
  }
  modes.forEach((b,i)=>b.onclick=()=>show(i,i===1?0:-1));
  layers.forEach((l,m)=>[...l.children].forEach((b,n)=>b.onclick=()=>show(m,n)));
  show(0,-1);
 }
 f.classList.add('v5-on');
 });
}
build();if(typeof document$!=='undefined')document$.subscribe(build)
})();

(()=>{
function init(){
document.querySelectorAll('figure.mf[data-set="6"]:not(.s6-ready)').forEach(f=>{
 const list=s=>Array.from(f.querySelectorAll(s)), buttons=list('[data-six]'), answer=f.querySelector('.s6-answer');
 const show=n=>{
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
  list('.s6-grid').forEach((grid,j)=>{
   const count=[[30,32],[14,16],[8,8]][n][j], excluded=(j||n===2)?0:2;
   const counter=list('.s6-count')[j];
   counter.querySelector('b').textContent=count;
   counter.querySelector('span').textContent='of '+(count+excluded)+' calls';
   [...grid.children].forEach((item,i)=>item.className=i<count?'':i<count+excluded?'s6-x':'s6-empty');
  });
  list('[data-case]').forEach((c,i)=>c.classList.toggle('s6-chosen',i===n));
  answer.textContent=buttons[n].dataset.note;
 };
 buttons.forEach((b,i)=>b.addEventListener('click',()=>show(i)));
 let stored=0;
 window.addEventListener('beforeprint',()=>{stored=buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true');show(0)});
 window.addEventListener('afterprint',()=>show(stored));
 show(0);f.classList.add('s6-ready');
});
}
init();if(typeof document$!=='undefined')document$.subscribe(init);
})();

(()=>{
function init(){
 document.querySelectorAll('figure.mf[data-set="7"]:not(.s7-ready)').forEach(f=>{
 const buttons=[...f.querySelectorAll('button[data-choice]')],rows=[...f.querySelectorAll('[data-panel]')],live=f.querySelector('.s7-live'),toggle=f.querySelector('.s7-hide');
 function show(n){
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)));
 rows.forEach((r,i)=>r.classList.toggle('s7-on',n===i));
 const row=rows[n];
 live.textContent=row.dataset.tip;
 if(toggle){
   const label=document.createElement('strong');
   label.textContent=buttons[n].getAttribute('aria-label')+'　/　';
   live.prepend(label);const a=row.querySelector('a').cloneNode(true);
   a.textContent='Open reading route';live.append(' ',a);
 }
 }
 buttons.forEach((b,i)=>{b.disabled=false;b.addEventListener('click',()=>show(i))});
 if(toggle)toggle.addEventListener('click',()=>{
  const hidden=f.classList.toggle('s7-plain');
  toggle.setAttribute('aria-pressed',String(hidden));toggle.textContent=hidden?'Show labels':'Hide labels';
 });
 f.classList.add('s7-ready');show(f.id==='mf24'?1:0);
 });
}
init();if(typeof document$!=='undefined')document$.subscribe(init);
})();
