const $=s=>document.querySelector(s), money=n=>'$ '+n.toLocaleString('es-AR');
const C=CONFIG, wa=(t)=>`https://wa.me/${C.contacto.whatsapp}?text=${encodeURIComponent(t)}`;
['waHero','waLoc','waFloat'].forEach(i=>$('#'+i).href=wa(C.contacto.mensajeWhatsapp));
$('#ig').href=C.contacto.instagram; $('#yr').textContent=new Date().getFullYear();
// speed lines
$('#speed').innerHTML=Array.from({length:9},(_,i)=>`<i style="top:${8+i*10}%;width:${120+(i*47)%220}px;animation-delay:${-(i*.9)}s;animation-duration:${2.4+(i%4)*.7}s"></i>`).join('');
// marquee
const words=['Cera Carnauba','Silicona','Revividor de interior','Shampoo','Desengrasante','Microfibras','Guantes de lavado','Aplicadores','Perfumes'];
$('#mq').innerHTML=[...words,...words].map(w=>`<span>${w} ✦</span>`).join('');
// nav
$('#burger').onclick=()=>$('#menu').classList.toggle('o');
$('#menu').onclick=e=>e.target.tagName==='A'&&$('#menu').classList.remove('o');
addEventListener('scroll',()=>$('#hd').classList.toggle('s',scrollY>30),{passive:true});
// tilt 3D
const t=$('#tilt');
const mv=(x,y)=>{const r=t.getBoundingClientRect(),px=(x-r.left)/r.width-.5,py=(y-r.top)/r.height-.5;t.style.transform=`rotateY(${px*26}deg) rotateX(${-py*26}deg)`};
t.parentElement.addEventListener('pointermove',e=>mv(e.clientX,e.clientY));
t.parentElement.addEventListener('pointerleave',()=>t.style.transform='');
// products
let cat='Todo',sel={};
const pic=p=>p.foto?`<img src="${p.foto}" alt="${p.nombre} FD Shine" loading="lazy" width="400" height="400">`:`<div class="bottle" style="background:linear-gradient(90deg,${p.color}cc,${p.color},${p.color}99)"></div>`;
const price=p=>p.variantes?p.variantes[sel[p.id]??0][1]:p.precio;
function render(){
  $('#chips').innerHTML=C.categorias.map(c=>`<button class="chip ${c===cat?'on':''}" data-c="${c}">${c}</button>`).join('');
  $('#grid').innerHTML=C.productos.filter(p=>cat==='Todo'||p.cat===cat).map(p=>`
  <article class="card rv in">${p.tag?`<span class="tag">${p.tag}</span>`:''}<div class="pic">${pic(p)}</div>
  <div class="info"><h3>${p.nombre}</h3><p>${p.detalle}</p>
  ${p.variantes?`<div class="vars">${p.variantes.map((v,i)=>`<button data-v="${p.id}:${i}" class="${(sel[p.id]??0)===i?'on':''}">${v[0]}</button>`).join('')}</div>`:''}
  <div class="buy"><span class="price">${money(price(p))}</span><button class="add" data-a="${p.id}" aria-label="Agregar ${p.nombre}">+</button></div></div></article>`).join('');
}
$('#chips').onclick=e=>{const c=e.target.dataset.c;if(c){cat=c;render()}};
$('#grid').onclick=e=>{
  const v=e.target.dataset.v; if(v){const[i,n]=v.split(':');sel[i]=+n;render();return}
  const a=e.target.dataset.a; if(a){add(a);const b=e.target;b.textContent='✓';setTimeout(()=>b.textContent='+',700)}
};
// promos carousel
const pr=[
 {s:'Combo llantas',b:'$ 15.500',p:'Alumaf + Removef de 1 litro. Ahorrás $ 1.500.',id:'combo-llantas'},
 {s:'Perfumes Full Car',b:'3 x $ 10.000',p:'Llevando 3 aromatizadores, el precio baja de $ 10.500.',id:'perfume',n:3},
 {s:'Armá tu kit',b:'Lavado pro',p:'Shampoo + guante + microfibra: pedinos el combo a medida por WhatsApp.',w:1},
];
$('#car').innerHTML=pr.map((x,i)=>`<div class="slide"><small>${x.s}</small><div class="big chrome">${x.b}</div><p>${x.p}</p>
 ${x.w?`<a class="btn btn-red" target="_blank" rel="noopener" href="${wa('¡Hola FD Shine! Quiero armar un kit de lavado (shampoo + guante + microfibra).')}"><span>Consultar</span></a>`:`<button class="btn btn-red" data-p="${i}"><span>Agregar</span></button>`}</div>`).join('');
$('#car').onclick=e=>{const b=e.target.closest('[data-p]');if(b){const x=pr[b.dataset.p];add(x.id,x.n||1);openCart()}};
// cart
let cart=JSON.parse(localStorage.getItem('fd-cart')||'{}');
const key=(id,v)=>id+(v!=null?'|'+v:'');
function add(id,n=1){const p=C.productos.find(x=>x.id===id),k=key(id,p.variantes?(sel[id]??0):null);cart[k]=(cart[k]||0)+n;save()}
const line=k=>{const[id,v]=k.split('|'),p=C.productos.find(x=>x.id===id),q=cart[k];
  const unit=v!=null?p.variantes[v][1]:p.precio;let sub=unit*q;
  if(p.promo){const g=Math.floor(q/p.promo.cant);sub=g*p.promo.total+(q%p.promo.cant)*unit}
  return{p,q,sub,name:p.nombre+(v!=null?' '+p.variantes[v][0]:'')}};
function save(){try{localStorage.setItem('fd-cart',JSON.stringify(cart))}catch(e){}paint()}
function paint(){
  const ks=Object.keys(cart).filter(k=>cart[k]>0),ls=ks.map(line);
  $('#cnt').textContent=ls.reduce((a,l)=>a+l.q,0);
  $('#tot').textContent=money(ls.reduce((a,l)=>a+l.sub,0));
  $('#items').innerHTML=ls.length?ks.map((k,i)=>`<div class="it"><div>${ls[i].name}<small>${money(ls[i].sub)}</small></div><div class="qty"><button data-m="${k}" aria-label="Quitar uno">−</button><b>${ls[i].q}</b><button data-pl="${k}" aria-label="Sumar uno">+</button></div></div>`).join(''):'<p class="empty">Todavía no sumaste nada 🛒</p>';
}
$('#items').onclick=e=>{const m=e.target.dataset.m,p=e.target.dataset.pl;if(m){cart[m]--;if(cart[m]<=0)delete cart[m];save()}if(p){cart[p]++;save()}};
const openCart=()=>{$('#drawer').classList.add('o');$('#ov').classList.add('o')};
const closeCart=()=>{$('#drawer').classList.remove('o');$('#ov').classList.remove('o')};
$('#openCart').onclick=openCart;$('#closeCart').onclick=closeCart;$('#ov').onclick=closeCart;
$('#send').onclick=()=>{
  const ks=Object.keys(cart).filter(k=>cart[k]>0);if(!ks.length)return;
  const ls=ks.map(line),tot=ls.reduce((a,l)=>a+l.sub,0),ent=$('#ent').value;
  let m='¡Hola FD Shine! Quiero hacer este pedido:\n'+ls.map(l=>`• ${l.q}x ${l.name} — ${money(l.sub)}`).join('\n')+`\nTotal: ${money(tot)}\nEntrega: ${ent}`;
  if($('#dir').value)m+=`\nDirección: ${$('#dir').value}`;if($('#nom').value)m+=`\nNombre: ${$('#nom').value}`;
  open(wa(m),'_blank');
};
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('in'),io.unobserve(e.target))),{threshold:.15});
document.querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el));
render();paint();
