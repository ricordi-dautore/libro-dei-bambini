// menu.js : la riga in alto, uguale in tutte le pagine del sito. Per aggiungere una voce basta una riga in VOCI
(()=>{const me=document.currentScript,B=me.dataset.base||'',pag=me.dataset.pagina||'';
const VOCI=[['Libro','libro/','libro'],['Video','#video'],['Prima e dopo','#prima-dopo'],['Da stampare',pag=='stampa'?'stampa/':'#stampa','stampa'],['Frasi','#frasi'],['Nonni','#nonni'],['Icona','#guida'],['Contatti','#contatto']];
const st=document.createElement('style');st.textContent=`
html{scroll-behavior:smooth;scroll-padding-top:60px}@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
#menu{position:sticky;top:0;z-index:10;height:60px;background:#17293a;color:#fdf3dc;display:flex;align-items:center;gap:0 14px;padding:0 10px 0 16px;font:600 15px/1.2 Testo,system-ui,sans-serif;box-shadow:0 2px 10px #0003;user-select:none;-webkit-user-select:none}
#menu a{display:inline-flex;align-items:center;min-height:44px;text-decoration:none;color:inherit;white-space:nowrap}
#menu .casa{flex:none;gap:8px;margin-right:auto;font:400 14.5px/1.45 Corsivo,cursive}#menu .casa svg{flex:none}
#voci{display:flex;gap:18px;min-width:0;overflow-x:auto;overscroll-behavior-x:none;scrollbar-width:none}#voci::-webkit-scrollbar{display:none}
#voci a{flex:none;border-bottom:3px solid transparent;border-top:3px solid transparent}#voci a.qui{border-bottom-color:#f3c23c}
#altre{flex:none;width:34px;height:44px;margin-left:-8px;border:0;border-radius:10px;background:none;color:#f3c23c;font:800 30px/1 Testo,sans-serif;padding:0 0 5px;cursor:pointer}#altre[hidden]{display:none}
#menu a:focus-visible,#altre:focus-visible{outline:3px solid #f3c23c;outline-offset:-2px}
@media(min-width:760px){#menu{padding:0 28px;gap:0 28px}#voci{gap:28px}#menu .casa{font-size:18px}#menu .casa br{display:none}}`;document.head.append(st);
const casa=pag?B||'./':'#su',dove=u=>u[0]=='#'?(pag?B+u:u):B+u;
me.insertAdjacentHTML('beforebegin',`<nav id="menu" aria-label="Sezioni del sito"><a class="casa" href="${casa}" aria-label="Il libro dei bambini, torna all’inizio"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#f3c23c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5M6 9.5V20h12V9.5"/></svg><span>Il libro <br>dei bambini</span></a><div id="voci">${VOCI.map(v=>`<a href="${dove(v[1])}" data-k="${v[2]||''}">${v[0]}</a>`).join('')}</div><button id="altre" aria-label="Altre voci del menu" hidden>›</button></nav>`);
const M=document.getElementById('voci'),Z=document.getElementById('altre'),voci=[...M.children],moto=matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
const centro=(a,b)=>M.scrollTo({left:a.offsetLeft-M.offsetLeft-(M.clientWidth-a.offsetWidth)/2,behavior:b});
let x0=0,y0=0;M.addEventListener('touchstart',t=>{x0=t.touches[0].clientX;y0=t.touches[0].clientY},{passive:true});M.addEventListener('touchmove',t=>{const x=t.touches[0].clientX-x0,y=t.touches[0].clientY-y0,m=M.scrollWidth-M.clientWidth;if(t.cancelable&&Math.abs(x)>Math.abs(y)&&((x<0&&M.scrollLeft>=m-2)||(x>0&&M.scrollLeft<=1)))t.preventDefault()},{passive:false});
const freccia=()=>{const m=M.scrollWidth-M.clientWidth;Z.hidden=m<=4;const f=M.scrollLeft>m-6;Z.textContent=f?'‹':'›';M.style.maskImage=M.style.webkitMaskImage=m>4?`linear-gradient(90deg,${M.scrollLeft>6?'transparent,#000 24px':'#000,#000'},${f?'#000':'#000 calc(100% - 26px),transparent'})`:''};
Z.onclick=()=>M.scrollTo({left:Z.textContent==='›'?M.scrollWidth:0,behavior:moto});M.addEventListener('scroll',freccia,{passive:true});addEventListener('resize',freccia);
const mostra=()=>{freccia();if(pag){const a=voci.find(a=>a.dataset.k==pag);if(a){a.classList.add('qui');a.setAttribute('aria-current','page');centro(a,'auto')}}freccia()};mostra();document.fonts?.ready.then(mostra);
if(!pag)addEventListener('DOMContentLoaded',()=>{const sez=voci.map(a=>{const h=a.getAttribute('href');return h[0]=='#'?document.querySelector(h):null});let att=-2;
 document.querySelector('#menu .casa').addEventListener('click',e=>{e.preventDefault();history.replaceState(null,'',location.pathname);scrollTo({top:0,behavior:moto})});
 const spia=()=>{let k=-1;sez.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<innerHeight*.4)k=i});const f=document.querySelector('[data-fuori]');if(f){const a=f.getBoundingClientRect().top;if(a<innerHeight*.4&&(k<0||sez[k].getBoundingClientRect().top<a))k=-1}if(scrollY+innerHeight>document.documentElement.scrollHeight-4)k=sez.length-1;if(k===att)return;att=k;voci.forEach((a,i)=>a.classList.toggle('qui',i===k));if(k>=0||scrollY<innerHeight)centro(voci[Math.max(k,0)],moto)};
 addEventListener('scroll',spia,{passive:true});spia()});
})();
