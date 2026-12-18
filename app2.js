/* Graphiques, pages dynamiques, formulaire, hors-ligne. */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const C={a:'#1f4b6e',t:'#b5561f',ok:'#2f7d5c',m:'#8a8f9a'};
const done={};
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
if(window.Chart){Chart.defaults.font.family="Inter,sans-serif";Chart.defaults.color='#5c6472'}

function renderMatrix(f='all'){
 const rows=REAL.filter(r=>f==='all'||r.c===f);
 $('#synth-body').innerHTML=rows.map(r=>`<tr class="${r.c}"><td class="competence-cell">${esc(r.t)}<small>${r.c==='stage'?'Stage':'Formation'}</small></td>${BLOCS.map((_,i)=>`<td class="check-cell ${r.b.includes(i+1)?'on':''}" data-b="${i}">${r.b.includes(i+1)?'✓':''}</td>`).join('')}</tr>`).join('');
 if(window.gsap)gsap.fromTo('#synth-body tr',{opacity:0,y:10},{opacity:1,y:0,stagger:.04,duration:.35,clearProps:'all'});
 drawCharts(rows);
}
let ch={};
function drawCharts(rows){
 const n=BLOCS.map((_,i)=>rows.filter(r=>r.b.includes(i+1)).length);
 ch.r&&ch.r.destroy();ch.d&&ch.d.destroy();
 ch.r=new Chart($('#chart-radar'),{type:'radar',data:{labels:BLOCS,datasets:[{label:'Réalisations',data:n,backgroundColor:'rgba(31,75,110,.18)',borderColor:C.a,pointBackgroundColor:C.a}]},options:{scales:{r:{beginAtZero:true,ticks:{precision:0,stepSize:1}}},plugins:{legend:{display:false}}}});
 const st=rows.filter(r=>r.c==='stage').length;
 ch.d=new Chart($('#chart-ctx'),{type:'doughnut',data:{labels:['Formation','Stage'],datasets:[{data:[rows.length-st,st],backgroundColor:[C.a,C.t],borderWidth:0}]},options:{cutout:'62%',plugins:{legend:{position:'bottom'}}}});
 $('#synth-count').textContent=rows.length+' réalisations · '+n.filter(x=>x>0).length+'/6 blocs couverts';
}
function initTableau(){
 if(done.tab)return;done.tab=1;
 $('#synth-head').innerHTML='<th style="min-width:260px">Réalisation</th>'+BLOCS.map((b,i)=>`<th data-b="${i}">${b}</th>`).join('');
 $$('.chip').forEach(c=>c.onclick=()=>{$$('.chip').forEach(x=>x.classList.remove('on'));c.classList.add('on');renderMatrix(c.dataset.f)});
 $('#synth-table').addEventListener('mouseover',e=>{const b=e.target.dataset.b;$$('#synth-table [data-b]').forEach(x=>x.classList.toggle('hl',b!==undefined&&x.dataset.b===b))});
 renderMatrix();
}
const ST={fait:'Fait',cours:'En cours',avenir:'À venir'};
function initProxmox(){
 if(done.px)return;done.px=1;
 $('#tp1').innerHTML=TP1.map((s,i)=>`<li class="px-step ${s[2]}"><span class="px-n">${i+1}</span><div><strong>${s[0]}</strong><p>${s[1]}</p></div><em>${ST[s[2]]}</em></li>`).join('');
 const k=TP1.filter(s=>s[2]==='fait').length;
 $('#tp1-bar').style.width=Math.round(k/TP1.length*100)+'%';$('#tp1-pct').textContent=k+' / '+TP1.length+' étapes';
 $('#tp2').innerHTML=TP2.map((s,i)=>`<details class="def"><summary><span class="px-n">${i+1}</span>${s[0]}</summary>${s[2]?`<pre>${esc(s[1])}</pre>`:`<p class="clic">${esc(s[1])}</p>`}<p>${s[3]}</p></details>`).join('');
 runMermaid('#page-proxmox');
}
function initStage(){
 if(done.st)return;done.st=1;
 $('#tools').innerHTML=STAGEOUTILS.map(o=>`<details class="def"><summary>${o[0]}</summary><p><strong>À quoi ça sert.</strong> ${o[1]}</p><p><strong>Ce que j'en ai fait.</strong> ${o[2]}</p></details>`).join('');
 runMermaid('#page-stage');
}
function initVeille(){
 if(done.v)return;done.v=1;
 ch.v1=new Chart($('#chart-v1'),{type:'bar',data:{labels:['2024','2025'],datasets:[{data:[141,128],backgroundColor:[C.m,C.a],borderRadius:4}]},options:{plugins:{legend:{display:false},title:{display:true,text:'Attaques par ransomware connues de l\'ANSSI en France'}},scales:{y:{beginAtZero:true}}}});
 ch.v2=new Chart($('#chart-v2'),{type:'doughnut',data:{labels:['Qilin','Akira','LockBit 3.0','Autres'],datasets:[{data:[21,9,5,65],backgroundColor:[C.t,C.a,C.ok,'#d5d9e0'],borderWidth:0}]},options:{cutout:'58%',plugins:{legend:{position:'bottom'},title:{display:true,text:'Familles les plus observées en 2025 (%)'}}}});
 $('#actus').innerHTML=VEILLE.map(a=>`<a class="actu" href="${a[3]}" target="_blank" rel="noopener"><time>${a[0]}</time><strong>${a[1]}</strong><span>${a[2]}</span></a>`).join('');
}
let mm=0;
async function runMermaid(sc){
 if(!window.mermaid)return;
 if(!mm){mermaid.initialize({startOnLoad:false,theme:'neutral',securityLevel:'strict',fontFamily:'Inter'});mm=1}
 try{await mermaid.run({nodes:$$(sc+' .mermaid')})}catch(e){console.warn(e)}
}
const PAGES={tableau:initTableau,proxmox:initProxmox,stage:initStage,veille:initVeille};
const _nav=window.navigateTo;
window.navigateTo=function(p){_nav(p);setTimeout(()=>{PAGES[p]&&PAGES[p]()},60)};

/* Formulaire de contact : Formspree si FORMSPREE_ID est renseigné, sinon e-mail préparé. */
const FORMSPREE_ID='';
const MAIL=atob('bWVoZGkuZW5uYXJAZ21haWwuY29t');
document.addEventListener('submit',async e=>{
 if(e.target.id!=='contact-form')return;e.preventDefault();
 const f=new FormData(e.target),out=$('#form-msg');
 if(FORMSPREE_ID){
  try{const r=await fetch('https://formspree.io/f/'+FORMSPREE_ID,{method:'POST',body:f,headers:{Accept:'application/json'}});
   out.textContent=r.ok?'Message envoyé, merci !':'Échec de l\'envoi, réessaie plus tard.';if(r.ok)e.target.reset();return}catch(_){out.textContent='Pas de connexion.';return}
 }
 location.href=`mailto:${MAIL}?subject=${encodeURIComponent('Contact portfolio : '+f.get('nom'))}&body=${encodeURIComponent(f.get('message')+'\n\n'+f.get('email'))}`;
 out.textContent='Ton application de messagerie s\'ouvre avec le message prêt.';
});
if('serviceWorker'in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js');
