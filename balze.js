// Animazione «Come sono nate le Balze»: una sezione della valle, da Chianti a Pratomagno
(()=>{
const box=document.querySelector('#balze');if(!box)return;
const q=s=>box.querySelector(s),passi=[...box.querySelectorAll('.fasi>li')],vai=q('.avvia'),W=960;
const X=[];for(let x=0;x<=W;x+=1.5)X.push(x);
// curva morbida che passa per i punti, senza gobbe in più
const curva=P=>{const n=P.length,h=[],s=[],m=[];for(let i=0;i<n-1;i++){h[i]=P[i+1][0]-P[i][0];s[i]=(P[i+1][1]-P[i][1])/h[i]}
 m[0]=s[0];m[n-1]=s[n-2];for(let i=1;i<n-1;i++)m[i]=s[i-1]*s[i]<=0?0:2*s[i-1]*s[i]/(s[i-1]+s[i]);
 return X.map(x=>{let i=0;while(i<n-2&&P[i+1][0]<x)i++;const t=(x-P[i][0])/h[i],u=t*t,v=u*t;return (2*v-3*u+1)*P[i][1]+(v-2*u+t)*h[i]*m[i]+(3*u-2*v)*P[i+1][1]+(v-u)*h[i]*m[i+1]})};
const TETTO=236,ACQUA=226;
const PRIMA=curva([[0,150],[150,214],[330,262],[480,268],[640,256],[800,190],[960,70]]);
const CONCA=curva([[0,150],[110,206],[250,350],[370,416],[490,428],[610,412],[740,322],[850,178],[960,70]]);
// dopo lo scavo dell'Arno, e poi con le Balze
const VALLE=curva([[0,386],[385,386],[425,374],[462,352],[482,300],[494,250],[502,TETTO],[960,TETTO]]);
const BALZE=curva([[0,386],[380,386],[415,372],[438,365],[455,370],[486,359],[508,362],[520,338],[531,296],[540,278],[547,288],[556,318],[566,350],[576,355],[584,322],[590,268],[595,241],[606,238],[618,240],[622,262],[628,318],[637,349],[645,352],[650,312],[653,262],[656,240],[668,237],[677,241],[680,276],[688,306],[697,344],[706,346],[716,318],[722,272],[726,243],[732,TETTO],[960,TETTO]]);
const mischia=(a,b,k)=>a+(b-a)*k,dolce=k=>k<.5?2*k*k:1-2*(1-k)*(1-k),fra=(t,a,b)=>dolce(Math.min(1,Math.max(0,(t-a)/(b-a))));
const linea=f=>X.map((x,i)=>(i?'L':'M')+x+' '+f(i).toFixed(1)).join('');
// l'erba cresce solo dove il terreno non è a picco
const erba=f=>{let d='',su=1;for(let i=1;i<X.length;i++){const a=f(i-1),b=f(i);if(Math.abs(b-a)>2.6){su=1;continue}d+=(su?'M'+X[i-1]+' '+a.toFixed(1):'')+'L'+X[i]+' '+b.toFixed(1);su=0}return d};
const ruvido=x=>Math.sin(x*.9)*.8+Math.sin(x*.37+2)*1.1;
function disegna(T){
 const giu=fra(T,0,1),acqua=mischia(430,ACQUA,fra(T,1,2)),riempi=Math.min(1,Math.max(0,(T-2)/.94)),livello=mischia(430,TETTO,riempi),via=fra(T,2.9,3.05),scavo=fra(T,3,4),balze=fra(T,4,5);
 const roccia=i=>mischia(PRIMA[i],CONCA[i],giu);
 const terra=i=>{let y=livello;if(scavo>0){y=mischia(TETTO,mischia(VALLE[i],BALZE[i],balze),scavo);if(y>TETTO+6&&X[i]>415)y+=ruvido(X[i])*scavo}return y};
 const cima=i=>Math.min(roccia(i),T>2?terra(i):999);
 q('#b-roccia').setAttribute('d',linea(roccia)+'L960 480L0 480Z');
 q('#b-taglio path').setAttribute('d',T>2?linea(terra)+'L960 480L0 480Z':'M0 0');
 q('#b-acqua').setAttribute('d',`M0 ${acqua}L960 ${acqua}L960 480L0 480Z`);q('#b-acqua').style.opacity=T>1?1-via:0;
 q('#b-prato').setAttribute('d',erba(cima));q('#b-prato').style.opacity=T<1?1-T:T>3?fra(T,3,3.3):0;
 q('#b-arno').style.opacity=fra(T,3.5,4);q('#b-misura').style.opacity=fra(T,3.7,4);q('#b-alberi').style.opacity=fra(T,4.7,5);
 [[574,4.3],[640,4.45],[704,4.6]].forEach(([x,da],i)=>{const k=Math.min(1,Math.max(0,(T-da)/.24)),p=q('#b-crolli').children[i];p.setAttribute('transform',`translate(${x} ${250+96*k*k}) rotate(${k*140})`);p.style.opacity=T<da||T>=5?0:1-fra(T,da+.26,da+.4)})}
let T=5,corre=0,fine=5,prima=0,ferma=0;const DUR=[2600,2800,5200,4200,4800],calma=matchMedia('(prefers-reduced-motion:reduce)');
function segna(i){passi.forEach((l,k)=>{l.classList.toggle('ora',k===i);l.firstElementChild.setAttribute('aria-expanded',k===i)})}
function scritta(){vai.textContent=corre?vai.dataset.pausa:T>=5?vai.dataset.avvia:vai.dataset.riprendi}
function giro(ora){if(!corre)return;const dt=Math.min(60,ora-(prima||ora));prima=ora;
 if(ferma>0)ferma-=dt;else{const i=Math.min(4,Math.floor(T+1e-6)),n=T+dt/DUR[i];if(n>=i+1){T=i+1;ferma=900}else T=n;segna(Math.min(4,i));disegna(T);if(T>=fine){corre=0;scritta();return}}
 corre=requestAnimationFrame(giro)}
function parti(a){cancelAnimationFrame(corre);prima=0;ferma=0;fine=a;corre=requestAnimationFrame(giro);scritta()}
function stop(){cancelAnimationFrame(corre);corre=0;scritta()}
vai.addEventListener('click',()=>{if(corre)return stop();if(T>=5)T=0;parti(5)});
passi.forEach((l,i)=>l.firstElementChild.addEventListener('click',()=>{stop();segna(i);if(calma.matches){T=i+1;disegna(T);scritta()}else{T=i;parti(i+1)}}));
const adatta=()=>{vai.hidden=calma.matches;if(calma.matches)stop()};calma.addEventListener('change',adatta);
box.classList.add('viva');segna(4);disegna(5);scritta();adatta();
box.disegna=t=>{stop();T=t;disegna(t);segna(Math.min(4,Math.max(0,Math.ceil(t)-1)));scritta()};
})();
