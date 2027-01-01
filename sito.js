/* Opere da vicino, filtro dei luoghi, mostre in ordine di data */
{
const $=s=>document.querySelector(s),en=document.documentElement.lang==='en';
const d=$('#avvicina');
if(d){const q=d.querySelector('.vista'),x=d.querySelector('.testo');
 document.addEventListener('click',e=>{const b=e.target.closest('.quadro button');if(!b)return;
  q.classList.remove('grande');q.innerHTML=b.innerHTML.replace(' loading="lazy"','');x.innerHTML=b.nextElementSibling.innerHTML;d.showModal();d.scrollTop=0});
 q.addEventListener('click',()=>q.classList.toggle('grande'));
 d.addEventListener('click',e=>{if(e.target===d||e.target.closest('a[href*="#"]'))d.close()})}
const filtri=$('#filtri-luoghi');
if(filtri)filtri.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;let c=0;
 for(const x of filtri.children)x.setAttribute('aria-pressed',x===b);
 for(const l of document.querySelectorAll('#elenco .luogo')){let n=0;for(const p of l.querySelectorAll('p[data-k]')){p.hidden=k!=='tutte'&&p.dataset.k!==k;if(!p.hidden)n++}l.hidden=!n;c+=n}
 $('#conta').textContent=c+(en?' stops':' tappe')});
// Mette ogni mostra al suo posto secondo la data di oggi
if($('#in-corso')){
 const q=new Date(),oggi=[q.getFullYear(),q.getMonth()+1,q.getDate()].map(x=>String(x).padStart(2,'0')).join('-');
 for(const m of [...document.querySelectorAll('.mostra')]){const {da,a}=m.dataset,resta=Math.round((Date.parse(a)-Date.parse(oggi))/864e5);
  m.classList.toggle('passata',a<oggi);$(a<oggi?'#finite .esposte':da>oggi?'#in-arrivo':'#in-corso').append(m);
  if(resta>=0&&resta<=7&&da<=oggi)m.querySelector('.fine').insertAdjacentHTML('beforeend',`<span class="presto">${en?(resta?'Last days':'Last day'):(resta?'Ultimi giorni':'Ultimo giorno')}</span>`)}
 for(const k of ['#finite','#in-arrivo'])$(k).hidden=!$(k+' .mostra');
 $('#in-corso .vuota').hidden=!!$('#in-corso .mostra')}
}
// Archivio: aggiunge da sole le mostre della pagina «Mostre» che nel frattempo sono finite
if(document.querySelector('#archivio'))(async()=>{try{
 const $=s=>document.querySelector(s);
 const q=new Date(),oggi=[q.getFullYear(),q.getMonth()+1,q.getDate()].map(x=>String(x).padStart(2,'0')).join('-');
 const r=await fetch($('#archivio').dataset.da);if(!r.ok)return;const d=new DOMParser().parseFromString(await r.text(),'text/html');
 const nome=m=>m.querySelector('h3').textContent.trim(),gia=new Set([...document.querySelectorAll('#archivio .mostra')].map(nome));
 for(const m of [...d.querySelectorAll('.mostra')].filter(m=>m.dataset.a<oggi&&!gia.has(nome(m))).sort((x,y)=>x.dataset.a<y.dataset.a?-1:1)){
  const n=document.importNode(m,true),anno=m.dataset.a.slice(0,4);let s=$('#a'+anno);
  // orari e avvisi non servono più
  n.querySelectorAll('.pratiche p').forEach((p,i)=>{if(i&&!p.querySelector('a:not([href^="tel:"])'))p.remove()});
  if(!s){s=document.createElement('section');s.className='anno';s.id='a'+anno;s.innerHTML='<h2>'+anno+'</h2><div class="esposte"></div>';
   const dopo=[...document.querySelectorAll('.anno')].find(x=>x.id<s.id);dopo?dopo.before(s):$('.avviso').before(s)}
  const box=s.querySelector('.esposte'),prima=[...box.children].find(x=>x.dataset.a<m.dataset.a);box.insertBefore(n,prima||null)}
}catch(e){}})();
