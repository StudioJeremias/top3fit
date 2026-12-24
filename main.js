{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wa=t=>"https://wa.me/5511917445099?text="+encodeURIComponent(t),abre=(a,t)=>{a.href=wa(t);a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>abre(a,"Olá! Vi o site da Top3fit e quero saber como começar a treinar."));$("[data-year]").textContent=new Date().getFullYear();
// títulos em palavras
$$("h2").forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const o=document.createElement("span"),n=document.createElement("span");o.className="w";o.style.setProperty("--i",i);n.textContent=x;o.append(n);return i?[" ",o]:[o]}))});
// menu
const nav=$(".nav"),bg=$(".nav__burger"),menu=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};bg.onclick=()=>menu(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>menu(false));
// horário de Mairiporã, com a pausa das 12h às 13h
const U=[[5,12],[13,21]],H={1:U,2:U,3:U,4:U,5:U,6:[[7,12]],0:[]},D=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h=+p.hour+p.minute/60,at=H[d].find(j=>h>=j[0]&&h<j[1]),px=H[d].find(j=>h<j[0]),on=!!at;let e,s;
if(on){e="Aberta agora";s=`até as ${at[1]}h`}else if(px){const pausa=h>=12;e=pausa?"Em pausa agora":"Fechada agora";s=pausa?`volta às ${px[0]}h`:`abre hoje às ${px[0]}h`}else{let k=1;while(!H[(d+k)%7].length)k++;const q=(d+k)%7;e="Fechada agora";s=`abre ${k==1?"amanhã":D[q]} às ${H[q][0][0]}h`}
document.body.classList.toggle("on",on);$("[data-est]").textContent=e;$("[data-status]").textContent=s;$("[data-status2]").textContent=e+", "+s;
$$(".cal li").forEach(l=>{const t=+l.dataset.d==d;l.classList.toggle("hoje",t);l.querySelector(".agora")?.remove();if(t&&H[d].length&&h>=H[d][0][0]&&h<H[d].at(-1)[1]){const a=document.createElement("i");a.className="agora"+(on?"":" pausa")+(h-(at?at[0]:0)<1.5?" alto":"");a.style.cssText=`top:${(h-5)/16*100}%;height:4px`;l.querySelector(".col").append(a)}})};hora();setInterval(hora,6e4);
// pódio
const bs=$$(".podio button"),J={manha:["Manhã, das 5h às 12h","de manhã, entre 5h e 12h"],noite:["Tarde e noite, das 13h às 21h","à tarde ou à noite, entre 13h e 21h"],sabado:["Sábado, das 7h às 12h","no sábado, entre 7h e 12h"]};
const ouro=b=>{const o=[b,...bs.filter(x=>x!=b).sort((x,y)=>x.dataset.pos-y.dataset.pos)];o.forEach((x,i)=>{x.dataset.pos=i+1;x.setAttribute("aria-pressed",!i)});const[a,t]=J[b.dataset.k],c=$("[data-esc]");c.textContent=a;c.classList.remove("muda");void c.offsetWidth;c.classList.add("muda");abre($("[data-pod]"),`Olá! Vi o site da Top3fit e quero treinar ${t}. Como faço para começar?`)};bs.forEach(b=>b.onclick=()=>ouro(b));ouro(bs[0]);
// menu e WhatsApp aparecem quando a logo grande sai da tela
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-70px 0px 0px"}).observe($(".topo__l"));
// cada bloco entra uma vez
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,conta=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(!calmo)e.querySelectorAll("[data-n]").forEach(conta)}),{threshold:.12});$$("[data-v],[data-w]").forEach(e=>olho.observe(e));}
