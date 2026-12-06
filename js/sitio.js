/* CARANT · código compartido por todas las páginas */
(()=>{
const WA='523313392834';
const wa=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
window.CARANT={WA,MAIL:'contacto@carant.com.mx',wa,reduce};
/* enlaces de WhatsApp: mensaje propio con data-wa, o el mensaje general */
document.querySelectorAll('.waLink,[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa||'Hola, me interesa una cotización con CARANT.');a.target='_blank';a.rel='noopener'});
/* año del pie */
document.querySelectorAll('.yr').forEach(e=>e.textContent=new Date().getFullYear());
/* entradas al hacer scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
/* sombra del encabezado y botón flotante */
const hd=document.getElementById('hd'),fab=document.getElementById('fab');
let footIn=false;
const ft=document.querySelector('footer');
if(ft&&fab){new IntersectionObserver(es=>{footIn=es[0].isIntersecting;sc()}).observe(ft)}
const sc=()=>{hd&&hd.classList.toggle('sc',scrollY>10);fab&&fab.classList.toggle('on',scrollY>450&&!footIn)};
addEventListener('scroll',sc,{passive:true});sc();
})();
