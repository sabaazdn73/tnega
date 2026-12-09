{
const M=[{id:'haiku',fam:'Claude',name:'Haiku 5.5',n:2},{id:'sonnet',fam:'Claude',name:'Sonnet 5.5',n:2},{id:'flash',fam:'Gemini',name:'3.8 Flash',n:2},{id:'argon',fam:'Gemini',name:'4 Argon',n:1}];
const T=[
 {k:'t5',name:'Special shear walls (Utah)',pass:11,max:14,brief:'A permit resubmittal of six special shear walls: drawings, lateral calculation and analysis output, with an addendum and an email thread.'},
 {k:'t1',name:'Precast screen panel connections',pass:10,max:13,brief:'A precast supplier’s connection calculation submittal, with a junior engineer’s draft review.'},
 {k:'t2',name:'Skybridge sliding bearing',pass:9,max:12,brief:'A deferred submittal on the bearing movement of a pedestrian bridge between two buildings, with the draft review.',url:'https://github.com/sabaazdn73/expert-eval-harness/tree/main/tasks/m1-t2-skybridge-sliding-bearing'},
 {k:'t3',name:'Concrete mixture submittals',pass:11,max:14,brief:'Three concrete mixture submittals and the cost of the decision, with the draft review.'},
 {k:'t4',name:'Core wall joint RFI',pass:8,max:10,brief:'A contractor’s RFI on the dowels at a deck-to-core-wall joint, with the draft response.'},
 {k:'t6',name:'Egress stair sliding seat',pass:9,max:12,brief:'A precast stair supplier’s calculation for a sliding seat, with the draft review.'}];
const N=null;
const S={
 closed:{t5:[[2,0],[7,7],[N,N],[8]],t1:[[3,3],[3,4],[4,4],[6]],t2:[[5,4],[5,4],[2,2],[3]],t3:[[7,7],[7,8],[6,6],[7]],t4:[[4,5],[7,7],[6,6],[5]],t6:[[4,3],[1,3],[2,0],[N]]},
 open:{t5:[[8,6],[N,N],[N,N],[N]],t1:[[7,4],[9,11],[N,N],[10]],t2:[[3,11],[11,11],[N,11],[12]],t3:[[7,8],[6,8],[13,12],[14]],t4:[[4,7],[6,6],[6,6],[5]],t6:[[10,7],[12,12],[N,3],[N]]}};
const RUN={closed:'Run of 4 November 2026. The models had the project documents and a sandbox to run code, but not the code text.',open:'Run of 5 November 2026. Same tasks and sandbox, plus the code text the tasks cite as look-up tools.'};
const NOTES={
 closed:['0 of 42 attempts were approved, and 3 ended with no answer.','The arithmetic held: all 70 computation items on a given method were right.','What failed was choosing the rule that governs and the code edition in force.'],
 open:['13 of 42 attempts were approved once the code text the tasks cite was in reach as look-up tools.','Look-ups spend the same 40-turn budget, so attempts with no answer rose from 3 to 10.','Two tasks still had no approved attempt, although the code book held exactly the sources they cite.']};
const WORD={ok:'APPROVED',no:'REJECTED',na:'NO ANSWER'},SAY={ok:'approved',no:'rejected',na:'no answer'},GATE={ok:'cleared',no:'rejected',na:'no answer'};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s);
let mode='closed',focus=null,timers=[],bib=0;
$('#rounds').innerHTML=T.map((t,ti)=>{
 const cs=M.map((m,mi)=>Array.from({length:m.n},(x,k)=>{bib++;return `<div class="card" role="img" data-t="${ti}" data-mi="${mi}" data-k="${k}" data-m="${m.id}"><div class="body"><div class="top"><span class="bib">No.&nbsp;${String(bib).padStart(2,'0')}</span></div><div class="fam">${m.fam}, T${k+1}</div><div class="mod">${m.name}</div><div class="sbar"><i></i><b style="left:${t.pass/t.max*100}%"></b></div><div class="pts"></div></div><b class="st"></b></div>`}).join('')).join('');
 return `<section class="round"><div class="rh"><div class="rn">Round ${ti+1}</div><h3>${t.name}</h3><p>${t.brief}${t.url?` <a href="${t.url}">Open this public task</a>`:''}</p><p class="tally"><span>Pass line ${t.pass} of ${t.max}</span><span class="ap" id="ap${ti}"></span></p></div><div class="cards">${cs}</div></section>`}).join('');
const cards=[...document.querySelectorAll('.card')].map((el,i)=>({el,i,ti:+el.dataset.t,mi:+el.dataset.mi,k:+el.dataset.k}));
function verdict(c){const t=T[c.ti],v=S[mode][t.k][c.mi][c.k];return {v,r:v===N?'na':v>=t.pass?'ok':'no'}}
function setCount(n){$('#alive').textContent=n;$('#mini').textContent=`${n} of 42 standing`}
function paint(animate){
 timers.forEach(clearTimeout);timers=[];
 const total=cards.filter(c=>verdict(c).r==='ok').length;let alive=0,last=0;
 setCount(animate?0:total);
 cards.forEach(c=>{
  const t=T[c.ti],m=M[c.mi],{v,r}=verdict(c),st=c.el.querySelector('.st');
  c.el.querySelector('.sbar i').style.width=v===N?'0':(v/t.max*100)+'%';
  c.el.querySelector('.pts').textContent=v===N?'No answer':`${v}/${t.max}`;
  c.el.setAttribute('aria-label',`No. ${c.i+1}, ${m.fam} ${m.name}, attempt ${c.k+1}: ${v===N?'no answer':v+' of '+t.max+', pass line '+t.pass}, ${SAY[r]}`);
  const show=()=>{st.textContent=WORD[r];st.className='st '+r+(animate?' go':'');c.el.classList.toggle('ok',r==='ok');c.el.classList.toggle('out',r!=='ok');if(animate&&r==='ok')setCount(++alive)};
  if(animate){st.textContent='';st.className='st';c.el.classList.remove('ok','out');last=c.i*38+c.ti*150;timers.push(setTimeout(show,last))}else show();
 });
 if(animate)timers.push(setTimeout(()=>setCount(total),last+220));
 T.forEach((t,ti)=>{$('#ap'+ti).textContent=`${cards.filter(c=>c.ti===ti&&verdict(c).r==='ok').length} of 7 approved`});
 $('#runnote').textContent=RUN[mode];
 $('#live').textContent=`${total} of 42 attempts approved with the code book ${mode}.`;
 document.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
 $('#notes').innerHTML=NOTES[mode].map(s=>`<li>${s}</li>`).join('');
 gates();
}
function gates(){
 const rows=M.map((m,mi)=>{let cl=0;const g=T.map((t,ti)=>{const rs=cards.filter(c=>c.ti===ti&&c.mi===mi).map(c=>verdict(c).r);const r=rs.includes('ok')?'ok':rs.every(x=>x==='na')?'na':'no';if(r==='ok')cl++;return `<span class="gate ${r}" title="Round ${ti+1}, ${t.name}: ${GATE[r]}" aria-label="Round ${ti+1}: ${GATE[r]}">${r==='ok'?'✓':r==='no'?'✕':'–'}</span>`}).join('');
  return `<div class="grow"><button class="gname" data-m="${m.id}" aria-pressed="${focus===m.id}">${m.fam} ${m.name}</button>${g}<span class="clr">${cl} of 6</span></div>`}).join('');
 $('#gates').innerHTML=`<div class="grow ghead" aria-hidden="true"><span class="gn"></span>${T.map((t,ti)=>`<span title="${t.name}">${ti+1}</span>`).join('')}<span class="clr">Cleared</span></div>`+rows;
 $('#gh').textContent=mode==='closed'?'No model cleared a single round with the code book closed.':'No model cleared all six rounds, even with the code book open.';
}
function applyFocus(){cards.forEach(c=>c.el.classList.toggle('dim',!!focus&&M[c.mi].id!==focus));document.querySelectorAll('.gname').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.m===focus)))}
document.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>{if(mode!==b.dataset.mode){mode=b.dataset.mode;paint(!reduce);applyFocus()}}));
$('#again').addEventListener('click',()=>paint(!reduce));
$('#gates').addEventListener('click',e=>{const b=e.target.closest('.gname');if(!b)return;focus=focus===b.dataset.m?null:b.dataset.m;applyFocus()});
const io=new IntersectionObserver(es=>{$('#mini').hidden=es[0].isIntersecting});
io.observe($('#countbox'));
paint(false);
}
