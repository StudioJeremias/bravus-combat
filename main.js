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

/* três golpes: cada um acende uma peça do brasão e carimba na parede um pedaço da próxima aula */
const LUTAS={[M]:{t:"Socos, chutes, joelhadas e cotoveladas. É a luta com mais horários na semana.",g:[["Jab",[260,214]],["Direto",[260,284]],["Chute",[320,470]]]},
[X]:{t:"Soco, esquiva e jogo de pernas. Terça e quinta, cedo e à noite.",g:[["Jab",[260,214]],["Direto",[260,284]],["Gancho",[196,360]]]},
[J]:{t:"Luta de chão, com quimono. Aqui o golpe é outro: dê o nó na faixa.",g:[["Passe a faixa"],["Cruze"],["Aperte o nó"]]}};
const saco=$("#saco"),pend=$("#pendulo"),alvo=$("#alvo"),imp$=$("#impacto"),dica=$("#dica"),L=$$(".linha"),fecha=$(".fecha");
let luta=M,n=0,vez=0,ang=0,vel=0,rodando=0,lado=1;
const proximas=l=>{const{d,m,f,a:ano}=agora(),r=[],base=Date.parse(`${ano}-${f}T12:00Z`);for(let i=0;i<8;i++){const k=(d+i)%7;if(FERIADO.includes(new Date(base+i*864e5).toISOString().slice(5,10)))continue;for(const a of GRADE[k]||[])if(a&&a[1]==l&&(i>0||a[0]*60>m)&&!(i==7&&a[0]*60>m))r.push({i,d:k,h:hm(a[0]*60)})}return r};
const troca=(e,t)=>{e.textContent=t};
function pinta(){saco.setAttribute("class",`saco h${n}${n>0?" h1":""}${n>1?" h2":""}${luta==J?" bjj":""}`);
const g=LUTAS[luta].g[n];troca(dica,g?`${n+1}. ${g[0]}`:luta==J?"Nó dado. Agora é no tatame.":"Agora venha bater no de verdade.");
troca($("#outro"),luta==J?"Quer outro horário? Toque na faixa.":"Quer outro horário? Bata de novo.");troca($("#sacoNome"),luta==J?"Dar o nó na faixa":"Bater no saco");if(g&&g[1])alvo.style.transform=`translate(${g[1][0]}px,${g[1][1]}px)`}
function reinicia(l){luta=l;n=0;vez=0;troca($("#sobre"),LUTAS[l].t);L.forEach(x=>{x.classList.remove("on");$("b",x).textContent=""});fecha.classList.remove("on");$$(".lutas button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l==l));pinta()}
const bate=e=>{e.classList.remove("on");void e.offsetWidth;e.classList.add("on")};
function gira(t0){let u=t0;rodando=1;const q=t=>{const dt=Math.min(.032,(t-u)/1000);u=t;for(let i=0;i<2;i++){vel+=(-34*Math.sin(ang)-1.9*vel)*dt/2;ang+=vel*dt/2}
pend.setAttribute("transform",`rotate(${(ang*57.3).toFixed(2)} 260 26)`);if(Math.abs(ang)+Math.abs(vel)>.004)requestAnimationFrame(q);else{ang=vel=0;pend.setAttribute("transform","rotate(0 260 26)");rodando=0}};requestAnimationFrame(q)}
const empurra=v=>{if(calmo)return;vel=Math.max(-2.6,Math.min(2.6,vel+v));if(!rodando)gira(performance.now())};
saco.onclick=e=>{const s=$("svg",saco),r=s.getBoundingClientRect(),esc=Math.min(r.width/520,r.height/620),ox=r.left+(r.width-520*esc)/2,oy=r.top+(r.height-620*esc)/2;
let x,y;const g=LUTAS[luta].g[Math.min(n,2)];if(e.detail){x=(e.clientX-ox)/esc;y=(e.clientY-oy)/esc}else{[x,y]=g[1]||[260,290];x+=(lado*=-1)*20}
if(luta==J){x=260;y=290}
if(!calmo){const forca=.7+.5*Math.min(1,Math.max(0,y/560));if(luta!=J)empurra(x<258?-2.1*forca:2.1*forca);
if(luta!=J)imp$.animate([{opacity:1,transform:`translate(${x}px,${y}px) scale(.35)`},{opacity:1,transform:`translate(${x}px,${y}px) scale(1.05)`,offset:.55},{opacity:0,transform:`translate(${x}px,${y}px) scale(1.1)`}],{duration:150});
s.animate([{transform:"none"},{transform:"translate(0,8px)"},{transform:"translate(-4px,-4px)"},{transform:"none"}],{duration:150})}
if(n<3)n++;else vez++;
const P=proximas(luta),p=P[vez%P.length];
if(n==1)troca($("#m1"),luta.toUpperCase());
if(n>1){troca($("#m2p"),p.i==0?"começo":p.i==1?"começo":p.d==6?"começo no":"começo na");troca($("#m2"),(p.i==0?"hoje":p.i==1?"amanhã":DIA[p.d]).toUpperCase())}
if(n==3){troca($("#m3"),p.h);link($("#pedido"),`Olá! Dei os três golpes no site da Bravus Combat e quero treinar ${luta}. Posso ir ${p.i==0?"hoje, "+DIA[p.d]:p.i==1?"amanhã, "+DIA[p.d]:naO(p.d)}, às ${p.h}?`);fecha.classList.add("on")}
if(vez){bate(L[1]);bate(L[2])}else bate(L[n-1]);pinta()};
$$(".lutas button").forEach(b=>b.onclick=()=>reinicia(b.dataset.l));reinicia(M);

/* entradas, barra e abertura */
$$(".t").forEach(t=>$$("i",t).forEach((w,i)=>w.style.setProperty("--n",i)));
const ob=new IntersectionObserver(l=>l.forEach(x=>{if(!x.isIntersecting)return;x.target.classList.add("v");ob.unobserve(x.target);if(x.target.id=="golpes")setTimeout(()=>empurra(.8),500)}),{rootMargin:"0px 0px -18% 0px"});$$("[data-v]").forEach(e=>ob.observe(e));
const barra=$(".barra");new IntersectionObserver(([x])=>{barra.classList.toggle("on",!x.isIntersecting);barra.inert=x.isIntersecting},{rootMargin:"-40% 0px 0px 0px"}).observe($(".topo"));
const br=$(".logo .brasao"),am=$(".amarelo");
if(raiz.classList.contains("intro")){// brasão nasce grande no meio da tela; a parede amarela termina no contorno dele (medidas pelo viewBox, sem depender da animação)
const a=am.getBoundingClientRect(),q=$(".logo svg").getBoundingClientRect(),e=q.width/359,X=x=>q.left+(x-56)*e,Y=y=>q.top+(y-115)*e;
const v={x0:X(186.2)-a.left,x1:X(283.2)-a.left,xm:X(234.7)-a.left,y0:Y(117.3)-a.top,y1:Y(204)-a.top,y2:Y(236.3)-a.top};for(const k in v)am.style.setProperty("--"+k,v[k]+"px");
const s=Math.min(innerHeight*.56/(119*e),innerWidth*.62/(97*e));$(".junto").style.setProperty("--s",s);$(".junto").style.setProperty("--ty",(innerHeight/2-Y(176.8))/e+"px");
if(scrollY>innerHeight*.5)raiz.classList.remove("intro");else setTimeout(()=>raiz.classList.remove("intro"),3500)}
br.onclick=()=>{if(calmo||raiz.classList.contains("intro"))return;$$("polygon",br).forEach((p,i)=>p.animate([{transform:"scale(1.5)"},{transform:"none"}],{duration:120,delay:i*130,easing:"cubic-bezier(.7,0,1,.6)",fill:"backwards"}))};
