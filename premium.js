(()=>{
Object.assign(T.ar,{ordernow:"اطلب الآن",inst:"متوفر",best:"منتجات مختارة",new:"وصل حديثاً",offersT:"عروض خاصة",upto:"خصم يصل إلى",
tr1:"الدفع عند الاستلام",tr2:"اختر ولايتك عند الطلب",tr3:"طلب عبر واتساب",tr4:"طلب سريع وسهل",wq:"مرحباً، أريد الاستفسار عن:",pb3:"تواصل معنا على واتساب",pb3d:"اسأل عن أي منتج"});
Object.assign(T.fr,{ordernow:"Commander",inst:"Disponible",best:"Produits sélectionnés",new:"Nouveautés",offersT:"Offres spéciales",upto:"Jusqu’à",
tr1:"Paiement à la livraison",tr2:"Choisissez votre wilaya à la commande",tr3:"Commande via WhatsApp",tr4:"Commande rapide et simple",wq:"Bonjour, je souhaite des informations sur :",pb3:"Écrivez-nous sur WhatsApp",pb3d:"Posez vos questions sur un produit"});
const wal=p=>S.cfg.wa?"https://wa.me/"+S.cfg.wa.replace(/\D/g,"")+"?text="+encodeURIComponent(t("wq")+" "+(p?nm(p):"")):"#cart";
window.buy=id=>{const p=S.products.find(x=>x.id==id);if(!p||p.stock<1)return;if(p.opts){location.hash="p-"+id;return}add(id);location.hash="cart"};
window.card=p=>{const d=p.old>p.price?Math.round(100-p.price/p.old*100):0;
return`<article class="pc"><a href="#p-${p.id}" class="pimg">${d?`<span class="tag">-${d}%</span>`:""}${p.photo?`<img loading="lazy" decoding="async" src="${p.photo}" alt="${esc(nm(p))}">`:`<span class="ph">${CATS[p.cat]||"📦"}</span>`}</a><div class="pinfo"><div class="pbrand">${esc(p.brand||"")}</div><a href="#p-${p.id}" class="pname">${esc(nm(p))}</a><div class="pcat">${t(p.cat)}</div><div class="pp"><span class="price">${money(p.price)}</span>${d?`<span class="old">${money(p.old)}</span>`:""}</div><div class="${p.stock>0?"ok":"no"} mut">${p.stock>0?t("inst"):t("out")}</div><div class="prow"><button class="btn buy" ${p.stock>0?"":"disabled"} onclick="buy(${p.id})">${p.stock>0?t("ordernow"):t("out")}</button><a class="wab" target="_blank" rel="noopener" href="${wal(p)}" aria-label="WhatsApp">💬</a></div></div></article>`};
const fp=(x,w,h,s)=>`M${x-w} 300C${x-w} ${300-h*.4} ${x-w*.2+s} ${300-h*.7} ${x+s} ${300-h}C${x+w*.2+s} ${300-h*.7} ${x+w} ${300-h*.4} ${x+w} 300Z`;
function flames(){let s="";const L=[["#a30000",1,1],["#ff2a00",.78,.8],["#ff8a00",.55,.6],["#ffd24a",.32,.4]];
for(let i=0;i<11;i++){const x=10+i*38,h=80+40*Math.abs(Math.sin(i*1.7));L.forEach(([c,k,wk],j)=>{s+=`<path class="fl" style="animation-delay:-${(i*.13+j*.07).toFixed(2)}s;animation-duration:${(.8+((i+j)%3)*.15).toFixed(2)}s" fill="${c}" d="${fp(x,24*wk,h*k,i%2?5:-5)}"/>`})}
for(let i=0;i<14;i++)s+=`<circle class="sp" cx="${20+(i*53)%360}" cy="292" r="2" fill="#ffb347" style="animation-delay:-${((i*.37)%2.2).toFixed(2)}s;animation-duration:${(1.8+(i%3)*.5).toFixed(1)}s"/>`;return s}
const dk='fill="#26262c"',rm='stroke="#ff2a1f" stroke-linecap="round" stroke-linejoin="round"';
const heroSVG=()=>`<svg id="lift" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Bodybuilding"><defs><radialGradient id="gl" cx="50%" cy="85%" r="70%"><stop offset="0" stop-color="#e10600" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs><rect width="400" height="300" fill="#060607"/><rect width="400" height="300" fill="url(#gl)"/>${flames()}
<path d="M182 215L168 285M218 215L232 285" ${rm} stroke-width="41" fill="none"/><path d="M182 215L168 285M218 215L232 285" stroke="#26262c" stroke-linecap="round" stroke-width="34" fill="none"/>
<polygon ${dk} ${rm} stroke-width="3.5" points="128,114 272,114 262,150 236,212 164,212 138,150"/><polygon ${dk} ${rm} stroke-width="3" points="176,104 224,104 236,116 164,116"/>
<circle ${dk} ${rm} stroke-width="3" cx="200" cy="80" r="21"/><circle ${dk} ${rm} stroke-width="3" cx="140" cy="122" r="21"/><circle ${dk} ${rm} stroke-width="3" cx="260" cy="122" r="21"/>
<g stroke="#50505a" stroke-width="2" fill="none"><path d="M186 150h28M186 168h28M186 186h28M200 140v65M152 140l44 8M248 140l-44 8"/></g>
<polyline id="a1r" ${rm} stroke-width="32" fill="none" points="0,0 0,0 0,0"/><polyline id="a2r" ${rm} stroke-width="32" fill="none" points="0,0 0,0 0,0"/>
<polyline id="a1d" stroke="#26262c" stroke-linecap="round" stroke-linejoin="round" stroke-width="25" fill="none" points="0,0 0,0 0,0"/><polyline id="a2d" stroke="#26262c" stroke-linecap="round" stroke-linejoin="round" stroke-width="25" fill="none" points="0,0 0,0 0,0"/>
<g id="bar"><line x1="30" x2="370" y1="0" y2="0" stroke="#cdcdd4" stroke-width="7"/><g fill="#26262c" stroke="#ff2a1f" stroke-width="2"><rect x="40" y="-38" width="12" height="76"/><rect x="56" y="-28" width="8" height="56"/><rect x="336" y="-28" width="8" height="56"/><rect x="348" y="-38" width="12" height="76"/></g></g></svg>`;
function arm(sx,sy,hx,hy){const L=56,dx=hx-sx,dy=hy-sy,d=Math.min(Math.max(Math.hypot(dx,dy),1e-6),2*L-.01),h=Math.sqrt(L*L-d*d/4),px=-dy/d,py=dx/d,mx=sx+dx/2,my=sy+dy/2,a=[mx+px*h,my+py*h],b=[mx-px*h,my-py*h];return a[1]>b[1]?a:b}
let raf=0;
function startHero(){const s=document.getElementById("lift");if(!s||s.dataset.on)return;s.dataset.on=1;const q=i=>s.querySelector("#"+i);
const sh=[[148,122],[252,122]],hx=[112,288],still=matchMedia("(prefers-reduced-motion:reduce)").matches;let vis=true;
function fr(now){const e=still?.5:.5+.5*Math.cos(2*Math.PI*((now%2400)/2400)),y=62+66*e;q("bar").setAttribute("transform","translate(0,"+y+")");
for(let i=0;i<2;i++){const el=arm(sh[i][0],sh[i][1],hx[i],y),pts=sh[i]+" "+el+" "+hx[i]+","+y;q("a"+(i+1)+"r").setAttribute("points",pts);q("a"+(i+1)+"d").setAttribute("points",pts)}
if(!still&&vis&&document.contains(s))raf=requestAnimationFrame(fr)}
fr(performance.now());
if(!still&&"IntersectionObserver"in window)new IntersectionObserver(en=>{const v=en[0].isIntersecting;if(v&&!vis){vis=true;cancelAnimationFrame(raf);raf=requestAnimationFrame(fr)}vis=v}).observe(s);
const g=new Image();g.onload=()=>{const st=document.getElementById("stage");if(st&&s.isConnected){g.alt="";g.decoding="async";st.innerHTML="";st.appendChild(g)}};g.src="hero.gif"}
window.home=()=>{const o=S.products.filter(p=>p.old>p.price),nw=[...S.products].sort((a,b)=>b.id-a.id).slice(0,4),mx=o.length?Math.max(...o.map(p=>Math.round(100-p.price/p.old*100))):0;
return`<section class="hero2"><h1>FUEL YOUR PERFORMANCE</h1><p>${t("hp")}</p><a class="btn" href="#shop">${t("shopnow")}</a><div class="stage" id="stage">${heroSVG()}</div></section>
<div class="trust"><div><i>💵</i>${t("tr1")}</div><div><i>📍</i>${t("tr2")}</div><div><i>💬</i>${t("tr3")}</div><div><i>⚡</i>${t("tr4")}</div></div>
<h2>${t("cats")}</h2><div class="cats">${Object.keys(CATS).map(c=>`<a class="cat" href="#shop-${c}"><i>${CATS[c]}</i>${t(c)}</a>`).join("")}</div>
<div class="promo">${mx?`<a class="pb" href="#shop"><span>${t("upto")}</span><b>-${mx}%</b><span>${t("offersT")}</span></a>`:""}<a class="pb" href="#shop"><b>${t("new")}</b><span>${t("shopnow")}</span></a><a class="pb wa2" target="_blank" rel="noopener" href="${wal()}"><b>${t("pb3")}</b><span>${t("pb3d")}</span></a></div>
${o.length?`<h2>${t("offersT")}</h2><div class="grid">${o.map(card).join("")}</div>`:""}
<h2>${t("new")}</h2><div class="grid">${nw.map(card).join("")||`<p class="mut">${t("none")}</p>`}</div>${extra()}`};
new MutationObserver(startHero).observe(document.getElementById("app"),{childList:true});
route();startHero();
})();
