(()=>{
Object.assign(T.ar,{ordernow:"اطلب الآن",inst:"متوفر",best:"منتجات مختارة",new:"وصل حديثاً",offersT:"عروض خاصة",upto:"خصم يصل إلى",
tr1:"الدفع عند الاستلام",tr2:"اختر ولايتك عند الطلب",tr3:"طلب عبر واتساب",tr4:"طلب سريع وسهل",wq:"مرحباً، أريد الاستفسار عن:",pb3:"تواصل معنا على واتساب",pb3d:"اسأل عن أي منتج",seeall:"عرض الكل"});
Object.assign(T.fr,{ordernow:"Commander",inst:"Disponible",best:"Produits sélectionnés",new:"Nouveautés",offersT:"Offres spéciales",upto:"Jusqu’à",
tr1:"Paiement à la livraison",tr2:"Choisissez votre wilaya à la commande",tr3:"Commande via WhatsApp",tr4:"Commande rapide et simple",wq:"Bonjour, je souhaite des informations sur :",pb3:"Écrivez-nous sur WhatsApp",pb3d:"Posez vos questions sur un produit",seeall:"Voir tout"});
const wal=p=>S.cfg.wa?"https://wa.me/"+S.cfg.wa.replace(/\D/g,"")+"?text="+encodeURIComponent(t("wq")+" "+(p?nm(p):"")):"#cart";
window.buy=id=>{const p=S.products.find(x=>x.id==id);if(!p||p.stock<1)return;if(p.opts){location.hash="p-"+id;return}add(id);location.hash="cart"};
window.card=p=>{const d=p.old>p.price?Math.round(100-p.price/p.old*100):0;
return`<article class="pc"><a href="#p-${p.id}" class="pimg">${d?`<span class="tag">-${d}%</span>`:""}<span class="cp">${t(p.cat)}</span>${p.photo?`<img loading="lazy" decoding="async" src="${p.photo}" alt="${esc(nm(p))}">`:`<span class="ph">${CATS[p.cat]||"📦"}</span>`}</a><div class="pinfo"><div class="pbrand">${esc(p.brand||"")}</div><a href="#p-${p.id}" class="pname">${esc(nm(p))}</a><div class="pp"><span class="price">${money(p.price)}</span>${d?`<span class="old">${money(p.old)}</span>`:""}</div><div class="${p.stock>0?"ok":"no"} mut">${p.stock>0?t("inst"):t("out")}</div><div class="prow"><button class="btn buy" ${p.stock>0?"":"disabled"} onclick="buy(${p.id})">${p.stock>0?t("ordernow"):t("out")}</button><a class="wab" target="_blank" rel="noopener" href="${wal(p)}" aria-label="WhatsApp">💬</a></div></div></article>`};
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
const b=new Image();b.onload=()=>{const h=document.querySelector(".hero2");if(h)h.style.setProperty("--hb","url(hero.jpg)")};b.src="hero.jpg";
const g=new Image();g.onload=()=>{const st=document.getElementById("stage");if(st&&s.isConnected){g.alt="";g.decoding="async";st.innerHTML="";st.appendChild(g)}};g.src="hero.gif"}
const TUB='<rect x="32" y="34" width="56" height="72" rx="9" fill="#2b2b31" stroke="#ff2a1f" stroke-width="2"/><rect x="28" y="24" width="64" height="16" rx="7" fill="#e10600"/><rect x="40" y="56" width="40" height="30" rx="5" fill="#ff2a22"/><circle cx="60" cy="71" r="7" fill="#fff"/>';
const ART={whey:TUB,gainer:'<g transform="translate(-9 -8) scale(1.15)">'+TUB+'</g>',
creatine:'<rect x="24" y="52" width="72" height="52" rx="11" fill="#2b2b31" stroke="#ff2a1f" stroke-width="2"/><rect x="22" y="40" width="76" height="16" rx="7" fill="#e10600"/><rect x="36" y="64" width="48" height="26" rx="5" fill="#ff2a22"/>',
amino:'<rect x="40" y="40" width="40" height="66" rx="12" fill="#2b2b31" stroke="#ff2a1f" stroke-width="2"/><rect x="49" y="24" width="22" height="18" rx="4" fill="#e10600"/><rect x="45" y="62" width="30" height="26" rx="4" fill="#ff2a22"/>',
vitamins:'<rect x="40" y="46" width="40" height="60" rx="10" fill="#2b2b31" stroke="#ff2a1f" stroke-width="2"/><rect x="44" y="30" width="32" height="18" rx="5" fill="#e10600"/><rect x="45" y="66" width="30" height="22" rx="4" fill="#fff"/><circle cx="95" cy="96" r="7" fill="#ff8a00"/><circle cx="24" cy="100" r="6" fill="#ffd24a"/>',
preworkout:'<rect x="38" y="30" width="44" height="78" rx="10" fill="#2b2b31" stroke="#ff2a1f" stroke-width="2"/><rect x="38" y="30" width="44" height="12" rx="6" fill="#e10600"/><path d="M60 52c10 12 8 20 0 28-8-8-10-16 0-28z" fill="#ff8a00"/>',
accessories:'<rect x="14" y="44" width="14" height="36" rx="4" fill="#e10600"/><rect x="30" y="52" width="10" height="20" fill="#2b2b31" stroke="#ff2a1f"/><rect x="40" y="58" width="40" height="8" fill="#cdcdd4"/><rect x="80" y="52" width="10" height="20" fill="#2b2b31" stroke="#ff2a1f"/><rect x="92" y="44" width="14" height="36" rx="4" fill="#e10600"/>'};
const ctile=c=>{const ph=S.products.find(p=>p.cat==c&&p.photo);return`<a class="ct" href="#shop-${c}">${ph?`<img loading="lazy" decoding="async" alt="" src="${ph.photo}">`:`<svg viewBox="0 0 120 120" aria-hidden="true">${ART[c]||""}</svg>`}<b>${t(c)}</b><i>${L=="ar"?"‹":"›"}</i></a>`};
window.shop=c=>{curc=c||"";return`<div class="sh"><h2>${c?t(c):t("all")}</h2></div><div class="chips"><a class="chip ${c?"":"on"}" href="#shop">${t("all")}</a>${Object.keys(CATS).map(k=>`<a class="chip ${c==k?"on":""}" href="#shop-${k}">${t(k)}</a>`).join("")}</div><div class="sbar"><span>🔍</span><input placeholder="${t("search")}" value="${esc(qs)}" oninput="qs=this.value;rg()"><select onchange="srt=this.value;rg()">${[["n","sn"],["a","sa"],["d","sd"]].map(([v,k])=>`<option value="${v}" ${srt==v?"selected":""}>${t(k)}</option>`).join("")}</select></div><div class="grid" id="gr">${gr()}</div>`};
window.home=()=>{const o=S.products.filter(p=>p.old>p.price),nw=[...S.products].sort((a,b)=>b.id-a.id).slice(0,4),mx=o.length?Math.max(...o.map(p=>Math.round(100-p.price/p.old*100))):0,ar=L=="ar"?"‹":"›";
const sh=k=>`<div class="sh"><h2>${t(k)}</h2><a href="#shop">${t("seeall")} ${ar}</a></div>`;
return`<section class="hero2"><h1>FUEL YOUR PERFORMANCE</h1><p>${t("hp")}</p><form class="sbar" onsubmit="qs=this.q.value;location.hash='shop';return false"><span>🔍</span><input name="q" placeholder="${t("search")}"><button class="btn">${t("shopnow")}</button></form><div class="stage" id="stage">${heroSVG()}</div></section>
<div class="trust"><div><i>💵</i>${t("tr1")}</div><div><i>📍</i>${t("tr2")}</div><div><i>💬</i>${t("tr3")}</div><div><i>⚡</i>${t("tr4")}</div></div>
<div class="sh"><h2>${t("cats")}</h2></div><div class="hs">${Object.keys(CATS).map(ctile).join("")}</div>
<div class="promo">${mx?`<a class="pb" href="#shop"><span>${t("upto")}</span><b>-${mx}%</b><span>${t("offersT")}</span></a>`:""}<a class="pb" href="#shop"><b>${t("new")}</b><span>${t("shopnow")}</span></a><a class="pb wa2" target="_blank" rel="noopener" href="${wal()}"><b>${t("pb3")}</b><span>${t("pb3d")}</span></a></div>
${o.length?sh("offersT")+`<div class="grid">${o.map(card).join("")}</div>`:""}
${sh("new")}<div class="grid">${nw.map(card).join("")||`<p class="mut">${t("none")}</p>`}</div>${extra()}`};
new MutationObserver(startHero).observe(document.getElementById("app"),{childList:true});
route();startHero();
})();
Object.assign(T.ar,{send:"تأكيد الطلب",off:"الطلبات متوقفة مؤقتاً. تواصل معنا عبر واتساب.",okT:"تم استلام طلبك ✓",okP:"سنتصل بك على هاتفك لتأكيد الطلب والتوصيل. الدفع عند الاستلام."});
Object.assign(T.fr,{send:"Confirmer la commande",off:"Commandes momentanément indisponibles. Contactez-nous via WhatsApp.",okT:"Commande reçue ✓",okP:"Nous vous appellerons pour confirmer la commande et la livraison. Paiement à la réception."});
window.order=async()=>{const n=$("#fn").value.trim(),p=$("#fp").value.trim(),w=$("#fw").value,cm=$("#fc").value.trim(),a=$("#fa").value.trim();if(!(n&&p&&w&&cm&&a)){toast(t("fill"));return}
const wi=WIL.find(x=>x.n==w),items=Object.keys(cart).map(i=>{const q=S.products.find(x=>x.id==i);return{id:+i,name:q.fr+(opt[i]?" ("+opt[i]+")":""),qty:cart[i]}});
const b=$("#ob");b.disabled=true;b.textContent="…";
try{const tot=await API("/rest/v1/rpc/place_order",{method:"POST",body:JSON.stringify({p_name:n,p_phone:p,p_wilaya:wi.n+" "+wi.fr,p_commune:cm,p_address:a,p_items:items})});
cart={};opt={};sv("pln_o",opt);save();upd();await load();
app.innerHTML=`<div class="panel" style="text-align:center;padding:36px 18px;margin:24px 0"><h2 style="border:0;padding:0">${t("okT")}</h2><p>${t("okP")}</p><p class="price" style="font-size:22px">${money(tot)}</p><a class="btn" href="#shop">${t("shop")}</a></div>`}
catch(e){toast("⚠ "+e.message);b.disabled=false;b.textContent=t("send")}};
route();
window.extra=()=>`<div class="sh"><h2>${t("why")}</h2></div><div class="promo">${[1,2,3].map(i=>`<div class="pb"><b>${t("w"+i)}</b><span>${t("w"+i+"d")}</span></div>`).join("")}</div><div class="sh"><h2>${t("news")}</h2></div><div class="sbar"><input id="ne" type="email" placeholder="${t("email")}"><button class="btn" onclick="sub()">${t("subscribe")}</button></div>`;
route();
