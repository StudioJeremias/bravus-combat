// Bravus Combat. WhatsApp: "WhatsApp / Telefone" da página da academia no TotalPass, igual ao do Wellhub.
const ZAP="5519999270275",IG="https://www.instagram.com/ct.bravus/";
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,raiz=document.documentElement;
const link=(a,t)=>{a.href=ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(t)}`:IG;a.target="_blank";a.rel="noopener"};
$$("[data-zap]").forEach(a=>link(a,a.dataset.zap));
const hm=m=>String(m/60|0).padStart(2,"0")+":"+String(m%60).padStart(2,"0");

/* hora de Limeira (?t=2026-12-28T19:30 simula, para teste) */
const agora=()=>{const q=new URLSearchParams(location.search).get("t");if(q){const d=new Date(q+"Z");return{d:d.getUTCDay(),m:d.getUTCHours()*60+d.getUTCMinutes(),f:q.slice(5,10),a:+q.slice(0,4)}}
const p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",year:"numeric",weekday:"short",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
return{d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),m:+p.hour*60+ +p.minute,f:p.month+"-"+p.day,a:+p.year}};
const DIA=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const A=[[420,660],[1020,1260]],B=[[360,660],[1080,1260]],HORAS=[[],A,B,A,B,A,[[540,840]]];
const FERIADO=["01-01","04-21","05-01","09-07","10-12","11-02","11-15","11-20","12-25"];
const naO=d=>d%6?"na "+DIA[d]:"no "+DIA[d];
function situacao(){const{d,m,f}=agora(),e=$("#agora"),por=(b,s,on)=>{e.classList.toggle("sim",!!on);e.innerHTML=`<b>${b}</b><span>${s}</span>`};
if(FERIADO.includes(f))return por("Hoje é feriado","Confirme pelo WhatsApp se vai abrir");
const t=HORAS[d].find(([a,z])=>m>=a&&m<z);if(t)return por("Aberta agora","Até as "+hm(t[1]),1);
const p=HORAS[d].find(([a])=>a>m);if(p)return por("Fechada agora","Abre hoje às "+hm(p[0]));
for(let i=1;i<8;i++){const n=(d+i)%7;if(HORAS[n][0])return por("Fechada agora",`Abre ${i==1?"amanhã":naO(n)} às ${hm(HORAS[n][0][0])}`)}}
situacao();setInterval(situacao,30000);

/* grade divulgada pela academia (imagem no Wellhub, agosto de 2026) */
const M="Muay Thai",J="Jiu-jitsu",X="Boxe",K=" Kids",imp=[[7,J],[8,M],[17,M],[18,M+K],[19,M]],par=[[6,X],[7,M],0,[18,X],[19,J+K]];
const GRADE={1:imp,2:par,3:imp,4:par,5:imp,6:[[9,M+K],[10,M],[12,J+K],[13,J],0]};
const hoje=agora().d;
$("#dias").innerHTML=Object.entries(GRADE).map(([d,l],i)=>`<div class="dia" style="--n:${i}"><h3>${DIA[d]}${d==hoje?"<small>hoje</small>":""}</h3><ul>${l.map(a=>a?`<li data-a="${a[1]}"><a class="aula" data-m="${a[1]}, ${naO(+d)}, às ${hm(a[0]*60)}"><b>${hm(a[0]*60)}</b>${a[1]}</a></li>`:'<li class="vao" aria-hidden="true"></li>').join("")}</ul></div>`).join("");
$$(".aula").forEach(a=>link(a,`Olá! Vi a grade no site da Bravus Combat e quero ir na aula de ${a.dataset.m}. Tem vaga?`));
$$(".filtros button").forEach(b=>b.onclick=()=>{$$(".filtros button").forEach(x=>x.setAttribute("aria-pressed",x==b));const f=b.dataset.f;
$$(".dia li[data-a]").forEach(l=>{const a=l.dataset.a,ok=!f||(f=="Kids"?a.includes(K):a==f);l.classList.toggle("fora",!ok);$("a",l).tabIndex=ok?0:-1})});

/* entradas, barra e abertura */
$$(".t").forEach(t=>$$("i",t).forEach((w,i)=>w.style.setProperty("--n",i)));
const ob=new IntersectionObserver(l=>l.forEach(x=>{if(!x.isIntersecting)return;x.target.classList.add("v");ob.unobserve(x.target);}),{rootMargin:"0px 0px -18% 0px"});$$("[data-v]").forEach(e=>ob.observe(e));
const barra=$(".barra");new IntersectionObserver(([x])=>{barra.classList.toggle("on",!x.isIntersecting);barra.inert=x.isIntersecting},{rootMargin:"-40% 0px 0px 0px"}).observe($(".topo"));
const br=$(".logo .brasao"),am=$(".amarelo");
if(raiz.classList.contains("intro")){// brasão nasce grande no meio da tela; a parede amarela termina no contorno dele (medidas pelo viewBox, sem depender da animação)
const a=am.getBoundingClientRect(),q=$(".logo svg").getBoundingClientRect(),e=q.width/359,X=x=>q.left+(x-56)*e,Y=y=>q.top+(y-115)*e;
const v={x0:X(186.2)-a.left,x1:X(283.2)-a.left,xm:X(234.7)-a.left,y0:Y(117.3)-a.top,y1:Y(204)-a.top,y2:Y(236.3)-a.top};for(const k in v)am.style.setProperty("--"+k,v[k]+"px");
const s=Math.min(innerHeight*.56/(119*e),innerWidth*.62/(97*e));$(".junto").style.setProperty("--s",s);$(".junto").style.setProperty("--ty",(innerHeight/2-Y(176.8))/e+"px");
if(scrollY>innerHeight*.5)raiz.classList.remove("intro");else setTimeout(()=>raiz.classList.remove("intro"),3500)}
br.onclick=()=>{if(calmo||raiz.classList.contains("intro"))return;$$("polygon",br).forEach((p,i)=>p.animate([{transform:"scale(1.5)"},{transform:"none"}],{duration:120,delay:i*130,easing:"cubic-bezier(.7,0,1,.6)",fill:"backwards"}))};
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
/* barra do topo: logo pequena depois da logo grande e menu de tela cheia no celular */
;(()=>{const b=document.querySelector(".bx"),h=b.querySelector(".bx__h"),m=document.getElementById("bx-menu"),t=document.querySelector(".topo"),a=v=>{m.hidden=!v;h.setAttribute("aria-expanded",v);h.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";r()},r=()=>b.classList.toggle("on",!m.hidden||scrollY>t.offsetHeight*.6);h.addEventListener("click",()=>a(m.hidden));m.querySelectorAll("a").forEach(x=>x.addEventListener("click",()=>a(false)));addEventListener("keydown",e=>{if(e.key=="Escape"&&!m.hidden){a(false);h.focus()}});matchMedia("(min-width:901px)").addEventListener("change",e=>{if(e.matches&&!m.hidden)a(false)});addEventListener("scroll",r,{passive:true});r()})();
