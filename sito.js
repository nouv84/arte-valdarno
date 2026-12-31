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
 $('#conta').textContent=c+(en?' places':' tappe')});
// Mette ogni mostra al suo posto secondo la data di oggi
if($('#in-corso')){
 const q=new Date(),oggi=[q.getFullYear(),q.getMonth()+1,q.getDate()].map(x=>String(x).padStart(2,'0')).join('-');
 for(const m of [...document.querySelectorAll('.mostra')]){const {da,a}=m.dataset,resta=Math.round((Date.parse(a)-Date.parse(oggi))/864e5);
  m.classList.toggle('passata',a<oggi);$(a<oggi?'#finite .esposte':da>oggi?'#in-arrivo':'#in-corso').append(m);
  if(resta>=0&&resta<=7&&da<=oggi)m.querySelector('.fine').insertAdjacentHTML('beforeend',`<span class="presto">${en?(resta?'Last days':'Last day'):(resta?'Ultimi giorni':'Ultimo giorno')}</span>`)}
 for(const k of ['#finite','#in-arrivo'])$(k).hidden=!$(k+' .mostra');
 $('#in-corso .vuota').hidden=!!$('#in-corso .mostra')}
}
