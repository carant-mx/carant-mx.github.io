/* CARANT · código de la página de inicio: red de nodos, galería, fichas, formulario y proceso */
(()=>{
const {WA,MAIL,reduce}=window.CARANT;
{
const $=id=>document.getElementById(id);

/* ---------- red de nodos ---------- */
const cv=$('net'),cx=cv.getContext('2d');let G={x:0,y:0,r:1},N=[],E=[],mouse={x:-999,y:-999},W=0,H=0;
function build(){
  const r=cv.getBoundingClientRect();W=r.width;H=r.height;const d=devicePixelRatio||1;
  cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
  const mob=W<600,Cx=mob?W*.85:W*.76,Cy=mob?H*.9:H*.46,Rr=mob?W*.45:Math.min(W*.3,H*.62);
  N=[];E=[];const sx=W<600?62:78,sy=W<600?58:70;let s=7;const rnd=()=>(s=(s*9301+49297)%233280)/233280;
  for(let j=0;j*sy<H+sy;j++)for(let i=0;i*sx<W+sx;i++){const x=i*sx+(j%2?sx/2:0)+(rnd()-.5)*16,y=j*sy+30+(rnd()-.5)*16;const d=Math.hypot(x-Cx,y-Cy),h=Math.max(0,1-d/Rr),f=mob?Math.min(1,y/H):Math.min(1,Math.max(0,(x-W*.12)/(W*.5)));
    N.push({x,y,ox:x,oy:y,h:h*h*(3-2*h),f})}
  G={x:Cx,y:Cy,r:Rr};
  for(let a=0;a<N.length;a++)for(let b=a+1;b<N.length;b++){const dx=N[a].x-N[b].x,dy=N[a].y-N[b].y;if(Math.hypot(dx,dy)<sx*1.22)E.push([a,b])}
}
let mx=-999,my=-999,I=0,In=0,left=0;
const HOLD=1500,FADE=3800;
const mixC=(g,r,k)=>`rgba(${Math.round(g[0]+(184-g[0])*k)},${Math.round(g[1]+(0-g[1])*k)},${Math.round(g[2]+(46-g[2])*k)},${(g[3]+(r-g[3])*k).toFixed(3)})`;
function draw(t){
  cx.clearRect(0,0,W,H);const T=t/1000,now=performance.now();
  if(mouse.x>-900){if(mx<-900){mx=mouse.x;my=mouse.y}mx+=(mouse.x-mx)*.08;my+=(mouse.y-my)*.08}
  /* intensidad del efecto: sube al mover el mouse; al salir se sostiene y luego se desvanece */
  const tgtI=left?Math.max(0,1-Math.max(0,now-left-HOLD)/FADE):(mx>-900?1:0);
  I+=(tgtI-I)*(left?1:.06);if(left&&I<=0){mx=my=-999;mouse.x=mouse.y=-999;left=0;I=0}
  const e=I*I*(3-2*I);
  for(const n of N){const dx=n.ox-mx,dy=n.oy-my,d=Math.hypot(dx,dy),f=d<180?Math.pow(1-d/180,2)*14*e:0;
    const w=reduce?0:Math.sin(T*.45+n.ox*.012+n.oy*.018)*1.6;
    n.x+=((n.ox+(d?dx/d*f:0)+w)-n.x)*.045;n.y+=((n.oy+(d?dy/d*f:0)-w*.6)-n.y)*.045;n.nw=d<150?Math.min(1,(1-d/150)*2.2)*e:0}
  const gr=cx.createRadialGradient(G.x,G.y,0,G.x,G.y,G.r*1.1);gr.addColorStop(0,'rgba(184,0,46,.07)');gr.addColorStop(1,'rgba(184,0,46,0)');cx.fillStyle=gr;cx.fillRect(0,0,W,H);
  for(const[a,b]of E){const A=N[a],B=N[b],hv=Math.min(A.h,B.h),nw=Math.min(A.nw,B.nw);
    let base,w0;
    if(hv>.02){base=[184,0,46,.12+.62*hv];w0=1+.9*hv}else{base=[140,140,144,.08+.16*Math.min(A.f,B.f)];w0=1}
    cx.strokeStyle=nw>0?mixC(base,Math.max(.6,base[3]),nw):`rgba(${base[0]},${base[1]},${base[2]},${base[3].toFixed(3)})`;
    cx.lineWidth=w0+(1.5-w0)*Math.max(0,nw);
    cx.beginPath();cx.moveTo(A.x,A.y);cx.lineTo(B.x,B.y);cx.stroke()}
  for(const n of N){let base,r0;
    if(n.h>.02){base=[184,0,46,.25+.75*n.h];r0=2.2+3*n.h}else{base=[130,130,134,.18+.32*n.f];r0=2.2}
    cx.fillStyle=n.nw>0?mixC(base,Math.max(.9,base[3]),n.nw):`rgba(${base[0]},${base[1]},${base[2]},${base[3].toFixed(3)})`;
    cx.beginPath();cx.arc(n.x,n.y,r0+(Math.max(4,r0)-r0)*n.nw,0,7);cx.fill()}
  if(!reduce)requestAnimationFrame(draw);
}
const hero=document.querySelector('.hero');
hero.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;left=0;if(reduce)draw(0)});
hero.addEventListener('pointerleave',()=>{left=performance.now()});
new ResizeObserver(()=>{build();if(reduce)draw(0)}).observe(cv);
build();requestAnimationFrame(draw);

/* ---------- galería de modelos ---------- */
const gal=$('gal'),GD=JSON.parse(gal.dataset.g),SL=[...gal.querySelectorAll('.sl')],TH=[...gal.querySelectorAll('.th')];
let gi=0,gt;
function go(i){gi=(i+SL.length)%SL.length;
  SL.forEach((x,k)=>x.classList.toggle('on',k===gi));TH.forEach((x,k)=>x.classList.toggle('on',k===gi));
  $('gt').textContent=GD[gi][0];$('gk').textContent=GD[gi][1];$('gn').textContent=String(gi+1).padStart(2,'0')+' / '+String(SL.length).padStart(2,'0');
  run()}
function run(){clearTimeout(gt);const m=$('mt');m.classList.remove('run');void m.offsetWidth;if(reduce)return;m.classList.add('run');gt=setTimeout(()=>go(gi+1),6000)}
function stop(){clearTimeout(gt);$('mt').classList.remove('run')}
TH.forEach((b,k)=>b.addEventListener('click',()=>go(k)));
gal.addEventListener('mouseenter',stop);gal.addEventListener('mouseleave',run);
gal.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(gi+1);if(e.key==='ArrowLeft')go(gi-1)});
const io3=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?run():stop()),{threshold:.3});io3.observe(gal);

/* ---------- fichas ---------- */
const F=[
 {n:'Cálculo y Diseño Estructural',h:'CDE · CUADRO DE DATOS',r:[['Alcance','Proyecto de Ingeniería Estructural de obra nueva o ampliación: estructuración, análisis y diseño de elementos, desde la cimentación.'],['Normativa','NTC 2023 y Reglamentos locales de construcción.'],['Entregables','Memoria de Cálculo y Planos Estructurales.'],['Tiempo típico','15 días hábiles, según tamaño del proyecto.']]},
 {n:'Dictamen de Seguridad Estructural (DSE)',h:'DSE · CUADRO DE DATOS',r:[['Alcance','Revisión del inmueble existente: inspección, levantamiento, modelado y dictaminación del factor de riesgo.'],['Normativa','Reglamento municipal, NTC 2023 y NMX-R-079-SCFI-2015 de INIFED (escuelas).'],['Entregables','Dictamen firmado: reporte fotográfico con memoria de revisión, recomendaciones y, en su caso, los reforzamientos necesarios.'],['Tiempo típico','15 días hábiles, según tamaño del proyecto.']]},
 {n:'Revisión de Estructuras',h:'REV · CUADRO DE DATOS',r:[['Alcance','Revisión de daños, cambios de uso, cargas nuevas o proyectos de terceros.'],['Normativa','NTC 2023 y Reglamentos locales de construcción.'],['Entregables','Reporte de revisión, con conclusiones y recomendaciones.'],['Tiempo típico','7 días hábiles, según tamaño del proyecto.']]},
 {n:'Reforzamiento con Fibra de Carbono (CFRP)',h:'CFRP · CUADRO DE DATOS',r:[['Alcance','Análisis y diseño del refuerzo en los elementos implicados (trabes, losas o columnas) con sistemas de fibra de carbono.'],['Normativa','NTC 2023 y guías de diseño de refuerzo con fibras.'],['Entregables','Memoria de reforzamiento, planos estructurales de instalación y especificaciones técnicas.'],['Tiempo típico','15 días hábiles, según tamaño del proyecto.']]}];
const tabs=$('tabs');
tabs.innerHTML=F.map((f,i)=>`<button role="tab" id="tb${i}" aria-selected="false">${f.n}<span aria-hidden="true">→</span></button>`).join('');
$('srv').innerHTML=F.map(f=>`<option>${f.n}</option>`).join('')+'<option>Otro</option>';
function pick(i){
  [...tabs.children].forEach((b,k)=>b.setAttribute('aria-selected',k===i));
  const rows=$('rows');rows.classList.add('fade');
  setTimeout(()=>{$('fhd').textContent=F[i].h;rows.innerHTML=F[i].r.map(([a,b])=>`<div class="row"><span class="mono">${a}</span><span>${b}</span></div>`).join('');rows.classList.remove('fade')},reduce?0:200);
}
[...tabs.children].forEach((b,i)=>b.addEventListener('click',()=>pick(i)));
tabs.addEventListener('keydown',e=>{const c=[...tabs.children],i=c.findIndex(b=>b.getAttribute('aria-selected')==='true');
  if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();pick((i+1)%4);c[(i+1)%4].focus()}
  if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();pick((i+3)%4);c[(i+3)%4].focus()}});
pick(1);
document.querySelectorAll('.seg').forEach(b=>b.addEventListener('click',()=>{
  const s=+b.dataset.s;pick(s);$('srv').selectedIndex=s;$('tip').value=b.dataset.t;
  document.getElementById('servicios').scrollIntoView({behavior:reduce?'auto':'smooth'})}));

/* ---------- formulario ---------- */
$('f').addEventListener('submit',e=>{e.preventDefault();const v=k=>$(k).value.trim();
  if(!v('nom')||!v('des')){$('err').textContent='Escriba su nombre y una breve descripción.';return}
  $('err').textContent='';
  const txt=['Hola, me interesa una cotización con CARANT.','Nombre: '+v('nom'),v('tel')&&'Teléfono: '+v('tel'),'Servicio: '+v('srv'),'Inmueble: '+v('tip'),v('mun')&&'Municipio: '+v('mun'),v('niv')&&'Niveles: '+v('niv'),'Descripción: '+v('des')].filter(Boolean).join('\n');
  $('msg').textContent=txt;$('goWa').href='https://wa.me/'+WA+'?text='+encodeURIComponent(txt);
  $('goMail').href='mailto:'+MAIL+'?subject='+encodeURIComponent('Solicitud de cotización – '+v('srv'))+'&body='+encodeURIComponent(txt);
  $('out').classList.add('on');$('out').scrollIntoView({block:'nearest'})});
$('cp').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('msg').textContent);$('cp').textContent='Copiado'}catch(_){$('cp').textContent='Seleccione y copie el texto'}setTimeout(()=>$('cp').textContent='Copiar',2000)});

/* ---------- entradas, encabezado, botón flotante ---------- */
document.querySelectorAll('.segs .seg,.ficha>.rv').forEach((c,i)=>c.style.setProperty('--d',(i%4*.1)+'s'));

/* ---------- proceso ligado al scroll ---------- */
{const pr=$('proc'),ax=pr.querySelector('.ax'),LI=[...pr.querySelectorAll('.steps li')];let cur=0,tgt=0,run=false;
 const fr=()=>{const P=pr.getBoundingClientRect(),w=ax.offsetWidth,h=ax.offsetHeight,v=h>w,x0=P.left+ax.offsetLeft,y0=P.top+ax.offsetTop;return LI.map(li=>{const k=li.querySelector('.k').getBoundingClientRect();return v?(k.top-y0)/h:(k.left-x0)/w})};
 const calc=()=>{const r=pr.getBoundingClientRect(),vh=innerHeight;tgt=Math.max(0,Math.min(1,(vh*.88-r.top)/(vh*.62)));if(!run){run=true;requestAnimationFrame(step)}};
 const step=()=>{cur+=(tgt-cur)*.06;if(Math.abs(tgt-cur)<.001)cur=tgt;pr.style.setProperty('--p',cur.toFixed(4));const F=fr();LI.forEach((li,i)=>li.classList.toggle('on',i===0?cur>0:cur>=F[i]));if(cur!==tgt)requestAnimationFrame(step);else run=false};
 if(reduce){pr.style.setProperty('--p',1);LI.forEach(li=>li.classList.add('on'))}else{addEventListener('scroll',calc,{passive:true});addEventListener('resize',calc);calc()}}
}
})();

/* encabezado: ocultar Cotizar/WhatsApp mientras se ven los botones del inicio */
{const acts=document.querySelector('.hero .acts');
 if(acts&&'IntersectionObserver' in window){document.body.classList.add('atop');
  const heroObs=new IntersectionObserver(e=>document.body.classList.toggle('atop',e[0].isIntersecting),{rootMargin:'-70px 0px 0px 0px'});
  heroObs.observe(acts)}}
