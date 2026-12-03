(function(){var D=window.DATA,lang="ar",reg="all",sel=null;
var X={inf:{ar:"ربط الطائرة بالشخص استنتاج من تقارير عامة (غالباً مسجلة باسم شركة)، وليس معلومة مؤكدة.",en:"Linking this aircraft to the person is an inference from public reporting (usually registered to a company), not a confirmed fact.",fr:"Le lien avion-personne est une déduction issue de sources publiques (souvent immatriculé au nom d'une société), pas un fait confirmé.",es:"Vincular el avión con la persona es una deducción de fuentes públicas (suele estar a nombre de una empresa), no un hecho confirmado.",hi:"विमान को व्यक्ति से जोड़ना सार्वजनिक रिपोर्टों पर आधारित अनुमान है (अक्सर कंपनी के नाम पर), पुष्ट तथ्य नहीं।"},
notrack:{ar:"لا توجد بيانات تتبع عامة لهذه الفترة.",en:"No public ADS-B track available for this period.",fr:"Aucune trace ADS-B publique pour cette période.",es:"Sin trazas ADS-B públicas para este período.",hi:"इस अवधि के लिए कोई सार्वजनिक ADS-B ट्रैक नहीं।"},
noac:{ar:"لا طائرة مؤكدة في السجلات العامة.",en:"No aircraft verified in public registries.",fr:"Aucun avion vérifié dans les registres publics.",es:"Sin avión verificado en registros públicos.",hi:"सार्वजनिक रजिस्ट्री में कोई विमान सत्यापित नहीं।"},
latest:{ar:"آخر الأخبار",en:"Latest news",fr:"Dernières actualités",es:"Últimas noticias",hi:"ताज़ा समाचार"},
foot:{ar:"المصادر: adsb.lol (ODbL)، سجل FAA، Google News RSS، خرائط © OpenStreetMap. بيانات عامة فقط، بتأخير 5 ساعات.",en:"Sources: adsb.lol (ODbL), FAA registry, Google News RSS, map © OpenStreetMap. Public data only, 5-hour delay.",fr:"Sources : adsb.lol (ODbL), registre FAA, Google News RSS, carte © OpenStreetMap. Données publiques, délai de 5 h.",es:"Fuentes: adsb.lol (ODbL), registro FAA, Google News RSS, mapa © OpenStreetMap. Datos públicos, retraso de 5 h.",hi:"स्रोत: adsb.lol (ODbL), FAA रजिस्ट्री, Google News RSS, मानचित्र © OpenStreetMap। केवल सार्वजनिक डेटा, 5 घंटे की देरी।"}};
var map=L.map("map",{worldCopyJump:true}).setView([25,20],2);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:8,attribution:"© OpenStreetMap contributors"}).addTo(map);
var layer=L.layerGroup().addTo(map);
function t(o){return o[lang]||o.en}
function el(tag,txt,cls){var e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e}
function panel(p){var d=document.getElementById("detail");d.innerHTML="";if(!p)return;
d.appendChild(el("h2",t(p.n)));d.appendChild(el("div",t(D.ui.base)+": "+p.hqn));
d.appendChild(el("h3",t(D.ui.jet)));
if(!p.aircraft.length)d.appendChild(el("div",t(X.noac),"dim"));
p.aircraft.forEach(function(a){d.appendChild(el("div",a.reg+" · "+a.type));d.appendChild(el("div",a.src,"dim"))});
if(p.aircraft.length){d.appendChild(el("div",t(X.inf),"warn"));if(!p.tracks.length)d.appendChild(el("div",t(X.notrack),"dim"))}
d.appendChild(el("h3",t(X.latest)));
p.news.forEach(function(n){var a=el("a",n.t);a.href=n.u;a.target="_blank";a.rel="noopener noreferrer";var w=el("div",null,"news");w.appendChild(a);w.appendChild(el("span"," "+n.s+" · "+n.d,"dim"));d.appendChild(w)})}
function render(){document.documentElement.lang=lang;document.documentElement.dir=(lang==="ar")?"rtl":"ltr";
document.getElementById("title").textContent=t(D.ui.title);document.getElementById("note").textContent=t(D.ui.note);document.getElementById("badge").textContent="⏱ "+t(D.ui.delay);document.getElementById("foot").textContent=t(X.foot);
var rg=document.getElementById("regions");rg.innerHTML="";Object.keys(D.regions).forEach(function(k){var b=document.createElement("button");b.textContent=t(D.regions[k]);if(k===reg)b.className="on";b.onclick=function(){reg=k;sel=null;render()};rg.appendChild(b)});
var ls=document.getElementById("list");ls.innerHTML="";layer.clearLayers();var bounds=[],cur=null;
D.people.filter(function(p){return reg==="all"||p.r===reg}).forEach(function(p){
var li=document.createElement("li");li.textContent=t(p.n)+" · "+p.c;if(sel===p.id)li.className="on";li.onclick=function(){sel=p.id;render()};ls.appendChild(li);
var m=L.circleMarker(p.hq,{radius:7,color:"#f5b342",fillColor:"#f5b342",fillOpacity:.8}).addTo(layer);
m.bindTooltip(t(p.n));m.on("click",function(){sel=p.id;render()});bounds.push(p.hq);
if(sel===p.id){cur=p;p.tracks.forEach(function(tr){L.polyline(tr.pts,{color:"#e5484d",weight:2}).addTo(layer)});map.flyTo(p.hq,3)}});
panel(cur);
if(!sel&&bounds.length)map.fitBounds(bounds,{padding:[30,30],maxZoom:4});}
var sw=document.getElementById("lang");["ar","en","fr","es","hi"].forEach(function(l){var o=document.createElement("option");o.value=l;o.textContent=l.toUpperCase();sw.appendChild(o)});
if(location.hash.length>1){sel=location.hash.slice(1);var q=D.people.filter(function(x){return x.id===sel})[0];if(q)reg=q.r}render();sw.onchange=function(){lang=sw.value;render()};render();})();
