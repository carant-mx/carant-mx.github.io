/* CARANT · código de las guías: barra de lectura e índice activo */
(()=>{
const bar=document.getElementById('bar'),art=document.querySelector('article');
if(bar&&art){const f=()=>{const r=art.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight*.3-r.top)/(r.height-innerHeight*.5)));bar.style.transform='scaleX('+p.toFixed(3)+')'};addEventListener('scroll',f,{passive:true});f()}
const links=[...document.querySelectorAll('.toc a')];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-30% 0px -60% 0px'});
links.forEach(l=>{const t=document.querySelector(l.getAttribute('href'));t&&io.observe(t)});
})();
