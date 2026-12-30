const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cassette-BF7a7x5a.js","./three-CoLii5rG.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const l of r)if(l.type==="childList")for(const p of l.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&n(p)}).observe(document,{childList:!0,subtree:!0});function a(r){const l={};return r.integrity&&(l.integrity=r.integrity),r.referrerPolicy&&(l.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?l.credentials="include":r.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(r){if(r.ep)return;r.ep=!0;const l=a(r);fetch(r.href,l)}})();const se="modulepreload",ie=function(t,e){return new URL(t,e).href},Yt={},le=function(e,a,n){let r=Promise.resolve();if(a&&a.length>0){let g=function(f){return Promise.all(f.map(w=>Promise.resolve(w).then(T=>({status:"fulfilled",value:T}),T=>({status:"rejected",reason:T}))))};const p=document.getElementsByTagName("link"),b=document.querySelector("meta[property=csp-nonce]"),M=b?.nonce||b?.getAttribute("nonce");r=g(a.map(f=>{if(f=ie(f,n),f in Yt)return;Yt[f]=!0;const w=f.endsWith(".css"),T=w?'[rel="stylesheet"]':"";if(n)for(let C=p.length-1;C>=0;C--){const y=p[C];if(y.href===f&&(!w||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${T}`))return;const E=document.createElement("link");if(E.rel=w?"stylesheet":se,w||(E.as="script"),E.crossOrigin="",E.href=f,M&&E.setAttribute("nonce",M),document.head.appendChild(E),w)return new Promise((C,y)=>{E.addEventListener("load",C),E.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function l(p){const b=new Event("vite:preloadError",{cancelable:!0});if(b.payload=p,window.dispatchEvent(b),!b.defaultPrevented)throw p}return r.then(p=>{for(const b of p||[])b.status==="rejected"&&l(b.reason);return e().catch(l)})},ce="M320 104A165 92 0 1 0 320 250A165 92 0 1 0 320 104Z",Ct="#fc5519",pt="#232722",he=[[88,148,.86],[115,127,1.22],[146,119,.68],[211,96,.93],[237,96,.64],[382,110,.94],[486,106,1.12],[515,119,.94],[542,144,1.31],[562,163,.56],[110,238,.73],[138,250,1.05],[161,255,.66],[255,258,.72],[388,264,.66],[474,258,1.04],[503,249,1.21],[523,237,.71]];function Nt(t,e,a){return`<g data-piece="${t}">
    <rect x="-40" y="-72" width="80" height="86" fill="transparent"/>
    <ellipse data-shadow rx="29" ry="9" fill="#1a2e2d" fill-opacity=".2"/>
    <g data-body>
      <g transform="scale(${t==="me"?1:-1} 1)" stroke="${pt}" stroke-width="2.2" stroke-linejoin="round">
        <path d="M-6-15l-7 13h10l5-10 7 11h10L8-19Z" fill="${pt}"/>
        <path d="m-10-34-13 28 15-4 6 3 8-4 12 2-6-23Z" fill="${e}"/>
        <path d="M-8-33 -16-13 -6-16 0-12 8-17 14-12 11-30Z" stroke="none" fill="${a}"/>
        <path d="M-11-32q-19 1-29-11l6 11-4 5q15 7 26 3" fill="${e}"/>
        <path d="M-20-38Q-18-60 0-60Q18-60 19-37L13-28H-10Z" fill="${e}"/>
        <path d="M-15-43Q-14-54 0-56" fill="none" stroke="#fff" stroke-opacity=".55" stroke-linecap="round" stroke-width="3"/>
        <path d="M-4-45 21-44 19-35-3-35Z" fill="${t==="me"?pt:"#faf7eb"}"/>
        <path d="M10-43v5" stroke="${t==="me"?"#fff":pt}" stroke-width="3"/>
        <path d="M12-21 44-37 40-28 14-16Z" fill="#fffef5"/>
        <path d="M12-26l7 15" stroke-width="4"/>
        <circle cx="11" cy="-19" r="5" fill="${e}"/>
      </g>
    </g>
  </g>`}function de(){return`<defs>
    <path id="court-shape" d="${ce}"/>
    <pattern id="court-grid" width="44" height="24" patternUnits="userSpaceOnUse">
      <path d="M0 12 22 0 44 12 22 24Z" fill="none" stroke="#6c816b" stroke-width="1" opacity=".22"/>
    </pattern>
    <g id="fir">
      <ellipse cx="-6" cy="-2" rx="15" ry="4" fill="#233d30" opacity=".16"/>
      <path d="M0 0V-19" stroke="#515647" stroke-width="5"/>
      <path d="M0-44-14-14 0-9 14-14Z" fill="#617b66" stroke="#445c51" stroke-width="1.25"/>
      <path d="M0-44 0-9 14-14Z" fill="#344e41"/>
      <path d="M0-44-14-14-4-19Z" fill="#94aa79"/>
      <path d="M0-45-10-24 0-20 10-24Z" fill="#8b9f75"/>
      <path d="M0-45V-20L10-24Z" fill="#516c5a"/>
    </g>
    <g id="pillar" stroke="#51574d" stroke-width="1.3" stroke-linejoin="round">
      <path d="M-34 0-11 9 15 6-6-9Z" fill="#253b2b" opacity=".14" stroke="none"/>
      <path d="M-18-26 2-20 21-27 21-1 2 6-18 0Z" fill="#8e9485"/>
      <path d="M2-20 21-27V-1L2 6Z" fill="#626c61"/>
      <path d="M-18-26 2-34 21-27 2-20Z" fill="#e5e6d5"/>
      <path d="M-12-16 2-11 15-16 13-42 3-47-10-43Z" fill="#a3a99a"/>
      <path d="M-10-43 3-38 13-42 3-47Z" fill="#ecebdd"/>
      <path d="M2-11 3-38 13-42 15-16Z" fill="#747e72"/>
    </g>
  </defs>
  <g stroke-linejoin="round">
    <use href="#court-shape" transform="translate(-5 28)" fill="#565944" opacity=".085"/>
    <use href="#court-shape" transform="translate(0 15)" fill="#62755e" stroke="#394d3c" stroke-width="2"/>
    <use href="#court-shape" transform="translate(0 6)" fill="#99a88a" stroke="#465845" stroke-width="1.2"/>
    <use href="#court-shape" fill="#d2ddbd" stroke="#344e41" stroke-width="2"/>
    <use href="#court-shape" fill="url(#court-grid)"/>
    <use href="#court-shape" fill="none" stroke="#fafdf1" stroke-width="2.5" transform="translate(9.6 7.08) scale(.97 .96)"/>
    <path d="M326 111c86 60 69 100 0 134M314 111c-86 60-69 100 0 134" stroke="#657f64" stroke-width="1.5" opacity=".5" stroke-dasharray="5 5" fill="none"/>
    <path d="M110 184H558" stroke="#f2f0df" stroke-width="23" stroke-dasharray="26 2" opacity=".74"/>
    <path d="M96 184H558" stroke="#778673" fill="none" stroke-width="1.4" stroke-dasharray="4 7"/>
    ${he.map(([t,e,a])=>`<use href="#fir" transform="translate(${t} ${e}) scale(${a})"/>`).join("")}
    <use href="#pillar" x="186" y="124"/><use href="#pillar" x="457" y="239"/>
  </g>`}function pe({art:t,controls:e,t:a,say:n,signal:r,reduced:l}){t.innerHTML=`<svg viewBox="0 0 640 324" xmlns="http://www.w3.org/2000/svg">
   ${de()}
   <g font-family="var(--mono)" font-weight="500" fill="${pt}" font-size="22">
     <text x="22" y="39">BURNOUT</text>
     ${[0,1,2].map(H=>`<path data-meter stroke="${pt}" stroke-width="1.75" d="M${132+H*29} 38l5-17h22l-5 17Z"/>`).join("")}
     <text data-status x="616" y="39" text-anchor="end"></text>
   </g>
   <path data-path fill="none" stroke="#ba4318" stroke-linecap="round" stroke-width="3" stroke-dasharray="5 7"/>
   <path data-tip stroke="#b84214" stroke-width="3" fill="none" d="M-14 -6 0 0-9 11"/>
   ${Nt("me",Ct,"#c6430d")}${Nt("rival","#414843","#222721")}
   <g data-burst stroke-width="5" stroke-linecap="round" stroke="${Ct}">
     <path d="M0-17v-17M-10-12-25-29M13-9l20-10M14 6l18 12M-13 1l-12 3"/>
   </g>
  </svg>`;const p=H=>t.querySelector(`[data-${H}]`),b=p("piece=me"),M=p("piece=rival"),g=p("burst"),f=Array.from(t.querySelectorAll("[data-meter]")),w=p("status"),T=p("path"),E=p("tip");e.innerHTML=`<button type="button" data-act="hit" data-primary>${a("Strike","出手")}</button>
    <button type="button" data-act="counter">${a("If I miss?","打空会怎样？")}</button>
    <button type="button" data-act="retreat">${a("Retreat","回撤")}</button>`;const[C,y,v]=Array.from(e.querySelectorAll("button")),i=[258,339,451,595];let s=0,d=164,u=!1,c=0,k;const m=(H,q,j=0,L=0,U=0,tt=!1)=>{H.setAttribute("transform",`translate(${q} 184) scale(${tt?-1:1} 1)`),H.querySelector("[data-body]").setAttribute("transform",`translate(0 ${U*75-j}) rotate(${L} 0 -25)`),H.querySelector("[data-shadow]").setAttribute("opacity",String((1-U)*(1-j/100)))};function A(){cancelAnimationFrame(c),k?.(),k=void 0}const S=H=>{f.forEach((L,U)=>L.setAttribute("fill",U<s?Ct:"none"));const q=i[s+1],j=!u&&!!q;if(T.style.visibility=E.style.visibility=j?"visible":"hidden",j){const L=i[s]+23,U=q-4;T.setAttribute("d",`M${L} 146Q${(L+U)/2} ${90-s*10} ${U} 169`),E.setAttribute("transform",`translate(${U} 169) rotate(70)`)}C.textContent=u?a("Try again","再试一次"):s===0?a("Strike","出手"):a("Chase & hit","追击"),y.disabled=u,v.disabled=u||d===164,M.style.cursor=u?"auto":"pointer",n(H)};function I(){A(),d=164,s=0,u=!1,m(b,d),m(M,i[s]),g.setAttribute("opacity","0"),w.textContent=a("IN PLAY","场内"),S(a("You’re in orange. Tap your rival to strike. How far will the next hit send them?","你控制橙色角色。点对手出手，接着追击。下一击能把对手打出多远？"))}function O(H){if(A(),u){I();return}const q=d,j=i[s],L=H==="counter",U=H==="retreat",tt=L?j:j-65,X=L&&s===2;!L&&!U&&s++,u=L||s===3;const z=144;d=U?164:L?j+z:tt;const R=L?j-60:i[s],V=s===3,Z=()=>{m(b,d,0,X?-58:0,+X,L),m(M,R,0,V?58:0,+V,L),g.setAttribute("opacity","0"),w.textContent=X?a("YOU’RE OUT","自己出界"):V?a("RING-OUT","对手出界"):U?a("SAFE","安全撤回"):L?a("COUNTER","遭到反击"):a("HIT ","命中 × ")+s,S(U?a("You kept your distance. Your rival’s BURNOUT stays high, but closing the gap takes another rush.","你给自己留出了退路。对手的 BURNOUT 没有降低，但想再出手就得重新贴近。"):X?a("They slipped behind you. This close to the edge, one counter sent you out instead.","对手绕到了你的身后。追得太靠边，一次反击就让你自己出了场。"):L?a("They slipped past your swing. You survived the counter. Try missing after two hits near the rim.","对手闪到身后反击，你离边界还远。试试连中两次再打空，结果会一样吗？"):V?a("The third hit cleared the rim. Now try two hits and a miss to see the cost of chasing.","第三击把对手送出了场。再试一次，连中两次后打空，看看追击要冒多大风险。"):s===2?a("One more hit could finish it. If they dodge past you, the rim is close behind.","再中一击就能让对手出界。要是对手闪到身后反击，你离边界也不远了。"):a("BURNOUT rose. The dashed arc shows the next hit. Chase to try it or back off to keep your distance.","对手的 BURNOUT 上升了。虚线预示下一击的距离，试试追击或回撤。"))};if(l.matches){Z();return}k=Z;const nt=performance.now();T.style.visibility=E.style.visibility="hidden";function st(it){const ft=Math.max(0,Math.min(1,(it-nt)/(U?450:835)));if(ft===1){A();return}const N=1-(1-Math.min(1,ft/(U?1:.37)))**2,Y=Math.max(0,(ft-.37)/.63),et=1-(1-Y)**2,dt=Math.sin(Y*Math.PI)*(L?63:41+9*s),kt=q+(tt-q)*N,ne=Math.sin(Math.min(Y*3,1)*Math.PI),wt=Math.max(0,(Y-.64)/.36)**2,Bt=L&&N>.77;U?m(b,q+(d-q)*N,Math.sin(N*Math.PI)*13):(m(b,kt+(L?et*z:0),L?dt:0,L?-wt*(X?58:0)-dt*.55:N*(1-et)*16,X?wt:0,Bt),m(M,L?j-60*N:j+et*(R-j),L?Math.sin(N*Math.PI)*34:dt,L?14*N*(1-et):Math.sin(Y*Math.PI)*50+(V?58*wt:0),V?wt:0,Bt),g.setAttribute("opacity",String(ne)),g.setAttribute("transform",`translate(${j-23} 156) scale(${.4+Y*3})`)),c=requestAnimationFrame(st)}c=requestAnimationFrame(st)}return M.addEventListener("click",()=>{u||O("hit")},{signal:r}),C.addEventListener("click",()=>O("hit"),{signal:r}),y.addEventListener("click",()=>O("counter"),{signal:r}),v.addEventListener("click",()=>O("retreat"),{signal:r}),r.addEventListener("abort",()=>cancelAnimationFrame(c),{once:!0}),l.addEventListener("change",A,{signal:r}),I(),I}const ht="#232722",rt="#fc5519",K="#f3f2eb",Ht=(t,e)=>Array.from({length:t},(a,n)=>e(n)).join("");function at(t,e){return`M${-t} 260V${e+t*1.12} Q${-t} ${e+t*.44} 0 ${e} Q${t} ${e+t*.44} ${t} ${e+t*1.12}V260`}function It(t,e,a){return`<g transform="translate(${t})">
    <path d="${at(e,a)}" fill="#deded3" stroke-width="2"/>
    <path d="${at(e-5,a+6)}" stroke="#929589"/>
    <path d="${at(e-10,a+12)}" fill="${K}" stroke-width="2"/>
    <path d="${at(e-15,a+18)}" stroke="#b7b7ac"/>
    ${[-1,1].map(n=>`<g transform="scale(${n} 1) translate(${e-5})">
      <path d="M-8 258v-15h3v-91h-4v-8H9v8H5v91h3v15" fill="#e1e0d6"/>
      <path d="M0 155v85M-8 248H8M-9 148H9" stroke="#909286"/>
    </g>`).join("")}
  </g>`}function ue(){return`<g transform="translate(129 178)">
    <circle r="55" fill="#e3e3d9" stroke-width="2"/>
    <circle r="50" fill="${K}"/>
    ${Ht(24,t=>`<path d="M0 -50v${t%6?4:10}" stroke-width="${t%6?1:3}" transform="rotate(${t*15})"/>`)}
    <path d="M-9 -63H9L0 -50Z" fill="${rt}" stroke="none"/>
    <g data-wheel style="transform:rotate(-90deg)">
      <circle r="40" stroke-width="5"/>
      <circle r="34" stroke="#999b91"/>
      ${Ht(4,t=>`<path d="M0 0Q-26 -13 0 -33Q26 -13 0 0Z" transform="rotate(${t*90})" fill="${t===0?rt:"#dadbd0"}"/>`)}
      <path d="M0 0V-29M-8 -41H8" stroke="${rt}" stroke-width="6"/>
      <circle r="8" fill="${ht}"/><circle r="3" fill="${K}"/>
    </g>
  </g>`}function fe(){return`<g transform="translate(511 158)">
    <path d="M-25 68h50v6h-50zM-16 68Q-2 62 -3 48V-3h6v51Q2 62 16 68Z M0 -28L6 -15L0 -5L-6 -15Z" fill="${ht}"/>
    <path d="M-32 78h64M-54 1h108" stroke="#96998f" stroke-dasharray="4 4"/>
    <g data-beam style="transform:rotate(-14deg)">
      <path d="M-43 2V-3L-9 -6L0 -12L9 -6L43 -3V2L0 1Z" fill="${ht}"/>
      ${[-1,1].map(t=>`<g transform="translate(${t*40})">
        <g data-pan style="transform:rotate(14deg)">
          <path d="M-21 41L0 0L21 41Z" stroke-width="2"/>
          <path d="M-22 41h44q-5 12-22 12T-22 41" fill="${ht}"/>
          <circle r="3.5" fill="${K}" stroke-width="2"/>
          <path ${t===1?'data-weight opacity="0"':""} d="M-9 40L-6 28H6L9 40Z" fill="${rt}" stroke="none"/>
        </g>
      </g>`).join("")}
      <circle r="7" fill="${K}" stroke-width="3"/><circle r="3" fill="${ht}"/>
    </g>
  </g>`}function ge(){return`<g transform="translate(320)">
    <clipPath id="vigil-door"><path d="${at(84,36)}Z"/></clipPath>
    <g clip-path="url(#vigil-door)">
      <path d="M-84 30H84V260H-84Z" fill="url(#vigil-light)" stroke="none"/>
      ${[67,48,31].map((t,e)=>`<path d="${at(t,72+e*22)}" stroke="#ac8757" opacity=".6"/>`).join("")}
      <path d="M-85 260L0 188L85 260M-38 260L0 188L38 260M-40 217H40M-64 236H64" stroke="#b7894c" opacity=".55"/>
      ${[-1,1].map(t=>`<g transform="scale(${t} 1)">
        <g data-leaf>
          <path d="M0 23H88V261H0Z" fill="#e5e4db" stroke="none"/>
          ${Ht(6,e=>`<path d="M${e*15+1} 25V260" stroke-width="4"/>`)}
          <path d="M0 251 Q81 197 81 114 M0 205 Q70 166 70 79 M0 106L76 174L0 242" stroke-width="2"/>
          <path d="M0 248H88M0 256H88M0 108H88" stroke-width="5"/>
          <path d="M0 227H88M0 233H88M0 114H88" stroke-width="2"/>
        </g>
      </g>`).join("")}
    </g>
    <path d="M0 31V67" stroke-width="3"/>
    <path d="M-13 74L0 59L13 74L8 92L0 100L-8 92Z" fill="${rt}" stroke-width="3"/>
    <path d="M-16 73H16M-10 92H10" stroke-width="4"/>
    <path d="M0 77V88" stroke="#fff3cf" stroke-width="4"/>
    <g transform="translate(0 168)">
      <g data-echo>
        <circle r="46" fill="${K}" stroke-width="2"/>
        <circle r="41" fill="${ht}"/>
        ${[15,31,47,25,11].map((t,e)=>`<path data-tone d="M0 ${-t/2}v${t}" transform="translate(${(e-2)*11})" stroke="${K}" stroke-linecap="round" stroke-width="6"/>`).join("")}
        <circle data-ripple r="43" stroke="${rt}" stroke-width="3" opacity="0"/>
      </g>
    </g>
  </g>`}const me=`<svg viewBox="0 0 640 324" aria-hidden="true" fill="none" stroke="${ht}" stroke-width="1.4">
  <defs>
    <radialGradient id="vigil-light" cx=".5" cy=".66" r=".62">
      <stop stop-color="#fffbcb"/><stop offset="1" stop-color="#fba450"/>
    </radialGradient>
  </defs>
  <g stroke="#a5a69b" stroke-width="1">
    <path d="M16 144H624M16 252H624M129 35V262M511 35V262M320 7V303" stroke-dasharray="6 5"/>
    ${[129,511].map(t=>`<path d="${at(97,42)}" transform="translate(${t})"/>`).join("")}
    <path d="${at(108,9)}" transform="translate(320)"/>
  </g>
  ${It(129,86,56)}${It(511,86,56)}${It(320,100,17)}
  ${[129,511].map(t=>`<g transform="translate(${t} 93)">
    <circle r="14" stroke="#96998f"/>
    ${Ht(4,e=>`<ellipse cx="0" cy="-6" rx="4" ry="6" transform="rotate(${e*90})"/>`)}
  </g>`).join("")}
  ${ue()}${ge()}${fe()}
  <path d="M25 260H615" stroke-width="3"/>
  <path d="M36 266H604M129 267V290H511V267M320 260V290" stroke="#999b91"/>
  ${[129,320,511].map(t=>`<g transform="translate(${t} 290)">
    <circle r="15" fill="${K}" stroke-width="2"/>
    <path d="M0 -8L8 0L0 8L-8 0Z" fill="#d1d2c9" stroke="none"/>
    <g data-seal opacity="0"><circle r="15" stroke="none" fill="${rt}"/><path d="M-7 0L-2 5L8 -6" stroke="#fff" stroke-width="4"/></g>
  </g>`).join("")}
</svg>`;function ye({art:t,controls:e,say:a,t:n,signal:r,reduced:l}){const p=[["align",n("Align","对齐"),n("The ring locks in place. Its seal stays lit while you explore another floor.","圆环已对齐。离开地面层去探索时，这道封印会保留进度。")],["echo",n("Echo","回声"),n("The gallery echoes back the sequence. That seal holds even after you leave the gallery.","回廊传来相同顺序的回声。剩下的机关可以留到下次再解。")],["balance",n("Balance","配平"),n("The scales settle. The crypt keeps your progress when you take the shortcut upstairs.","天平回到水平。沿近路上楼后，墓室的解谜进度依然保留。")]];e.innerHTML=p.map(([i,s])=>`<button type="button" data-act="${i}">${s}</button>`).join("");const b=[...e.querySelectorAll("button")],M=new Set,g=i=>t.querySelector(`[data-${i}]`),f=i=>t.querySelectorAll(`[data-${i}]`);function w(i,s,d=670,u=0){i.getAnimations().forEach(c=>c.cancel()),l.matches||i.animate(s,{duration:d,delay:u,easing:"cubic-bezier(.19,.74,.3,1)",fill:"backwards"})}function T(i,s){i.style.transform="rotate(0deg)",w(i,[{transform:`rotate(${s}deg)`},{transform:"rotate(0deg)"}])}function E(i){if(M.has(i))return;M.add(i),b[i].setAttribute("aria-pressed","true"),i===0&&T(g("wheel"),-90),i===1&&(f("tone").forEach((d,u)=>{d.setAttribute("stroke","#ff7945"),w(d,[{stroke:K},{stroke:rt,strokeWidth:10},{stroke:"#ff7945"}],300,u*92)}),w(g("ripple"),[{opacity:1,transform:"scale(.82)"},{opacity:0,transform:"scale(1.62)"}],700)),i===2&&(g("weight").setAttribute("opacity","1"),w(g("weight"),[{opacity:0,transform:"translateY(-32px)"},{opacity:1,transform:"translateY(0)"}],260),T(g("beam"),-14),f("pan").forEach(d=>T(d,14)));const s=f("seal")[i];if(s.setAttribute("opacity","1"),w(s,[{opacity:0,transform:"scale(.3)"},{opacity:1,transform:"scale(1)"}],360,260),M.size<3){a(`${M.size} / 3 · ${p[i][2]}`);return}g("echo").setAttribute("opacity","0"),w(g("echo"),[{opacity:1},{opacity:0}],260,680),f("leaf").forEach(d=>{d.style.transform="translateX(90px)",w(d,[{transform:"translateX(0)"},{transform:"translateX(90px)"}],990,780)}),a(n("3 / 3 · The gate opens. Each seal stays lit, so you can explore the floors in any order.","3 / 3 · 铁门开启。三处机关各自保存进度，探索楼层的顺序由你决定。"))}function C(i){const s=t.getBoundingClientRect();return Math.min(2,Math.max(0,Math.floor(3*(i-s.left)/s.width)))}t.addEventListener("pointermove",i=>{t.style.cursor=M.has(C(i.clientX))?"auto":"pointer"},{signal:r}),t.addEventListener("click",i=>{E(C(i.clientX)),t.style.cursor="auto"},{signal:r});const y=()=>t.getAnimations({subtree:!0}).forEach(i=>i.cancel());l.addEventListener("change",y,{signal:r});function v(){y(),M.clear(),t.innerHTML=me,b.forEach(i=>i.setAttribute("aria-pressed","false")),a(n("Tap the three mechanisms in any order. Each one lights a seal beneath the gate.","点击三处机关，顺序由你决定。点亮下方三道封印，就能打开铁门。"))}return b.forEach((i,s)=>i.addEventListener("click",()=>E(s),{signal:r})),r.addEventListener("abort",y,{once:!0}),v(),v}const mt=[[-146,180,-14],[0,212,13],[146,180,12],[-34,180,18],[180,212,-7],[34,180,-18]],D="#232722",ot="#fc5519";function be(t){const[e,a,n]=mt[t],r=a-11,l=t%2?-1:1,p=t%3===0?"M-29 3Q-8 -6 24 -4M-23 -4Q-33 -24 -5 -21T15 -9Q16 0 -9 -1T-24 -13":t%3===1?"M-28 -20L0 -3M-6 -25L-25 0M3 -7L12 0L29 -22":"M-20 -13L-8 2L23 -22M-21 9Q-3 13 19 5",b=`M0 0 Q76 46 ${r} 0`;return`<g data-link="${t}" transform="rotate(${e})">
    <g transform="scale(1 ${l})">
      <g data-thread fill="none" stroke="${D}">
        <path d="M0 -7 Q76 47 ${r} -3 L${r} 3 Q82 54 0 7" fill="${D}"/>
        <path d="M7 -11 Q92 57 ${r} 7M7 16 Q80 41 ${r} -7" stroke-width="1.6"/>
        <path d="M57 26 Q92 36 ${r-19} 16" stroke-dasharray="15 3 4 6"/>
        <path data-colour d="${b}" pathLength="1" stroke="${ot}" stroke-width="10" stroke-dasharray="1" stroke-dashoffset="1"/>
        <g data-sight transform="translate(${a/2+4} 23)" stroke="${ot}" stroke-width="3">
          <circle r="18" stroke-dasharray="27 6 20 8 27 5 15 5"/>
          <path d="M-1 -33L-7 -43H5Z" fill="${ot}"/>
        </g>
      </g>
      <g transform="translate(${a/2+4} 23)">
        <path data-slash opacity="0" d="M-37 77Q-11 4 5 -12L44 -65L15 -9L-30 68L-7 8Z" fill="${ot}"/>
        <path data-spill opacity="0" fill="${D}" d="M-34 6Q-8 0 -21 -32L-3 -17L1 -38Q3 -6 36 -21L19 -2L36 12Q12 9 12 36L-2 17L-15 29L-13 10ZM-39 -19a5 5 0 1 1 0 1ZM31 30a4 4 0 1 1 0 1ZM25 -37a3 3 0 1 1 0 1Z"/>
      </g>
    </g>
    <g transform="translate(${a} 0)">
      <g data-piece>
        <path d="M-52 -3L6 -48L69 -13L34 -5L19 41Z" fill="${D}"/>
        <path d="M6 -48L69 -13L29 -16L-52 -3Z" fill="url(#pw-shade)"/>
        <path d="M68 0L87 -9L78 6ZM41 16L65 8L51 24Z" stroke="${D}" fill="#fbfaf3"/>
      </g>
      <g transform="rotate(${n-e})">
        <g data-piece stroke="${D}" stroke-width="1.8" stroke-linejoin="round">
          <path d="M-59 -20L29 -34L57 15L-36 42L-40 26L-48 24Z" fill="#b6b6a9"/>
          <path d="M-47 -31L19 -32L44 -9L37 22L24 19L22 24L16 21L8 27L-14 24L-19 28L-34 28Z" fill="#fffdf3"/>
          <path d="M-36 -20H9M-34 -14H12M-32 -8H-4M-29 -2H30M-28 5H22" stroke-width="2.3" stroke="#b3b4a9"/>
          <path d="M19 -32L44 -9L17 -11Z" fill="#cacbc0"/>
          <path d="${p}" stroke="#d44818" stroke-width="3.1" fill="none"/>
        </g>
        <g data-piece stroke="${D}" stroke-linejoin="round" stroke-width="1.6">
          <path d="M-60 10L-17 20L53 6L12 42L-32 29Z" fill="#f8f7ef"/>
          <path d="M-17 20L53 6L12 42Z" fill="url(#pw-shade)"/>
          <path d="M-30 22L6 35L44 11" fill="none"/>
        </g>
      </g>
    </g>
  </g>`}const Vt=(t,e)=>Array.from({length:t},(a,n)=>e(n)).join(""),ke=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 324" aria-hidden="true">
  <defs><pattern id="pw-shade" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
    <rect width="5" height="5" fill="#dadad0"/><path d="M0 0V5" stroke="#7f8178" stroke-width="2"/>
  </pattern></defs>
  <g transform="translate(320 162) scale(.946)">
    <g fill="none" stroke="#b7b7aa">
      <circle r="132" stroke-dasharray="81 5 5 8"/>
      <circle r="139" stroke-dasharray="1 5" stroke-width="3"/>
      <path d="M-297 0H297M0 -122V122" stroke-dasharray="10 6"/>
    </g>
    ${mt.map((t,e)=>be(e)).join("")}
    <g data-bloom opacity="0">
      ${Vt(12,t=>`<g transform="rotate(${t*30})" stroke="${D}" stroke-width="1.5">
        <path d="M30 0L68 -25L${t%2?132:114} 0L90 14L60 20Z" fill="#fffdf4"/>
        <path d="M30 0L${t%2?132:114} 0L90 14L60 20Z" fill="url(#pw-shade)"/>
        <path d="M32 0L98 -6L66 -16Z" stroke="none" fill="${ot}"/>
      </g>`)}
    </g>
    <g data-core fill="${D}">
      <path d="M-49 -24Q-35 -54 -15 -50L-18 -56Q17 -50 34 -38L31 -43Q59 -20 51 3L56 0Q50 43 20 48L24 50Q-5 62 -28 46L-28 51Q-57 32 -51 5L-56 7Q-56 -9 -49 -24Z"/>
      <path d="M-41 -17Q-24 -56 23 -36Q-22 -51 -41 -17M22 36Q52 15 39 -22Q56 22 22 36" fill="#909286"/>
      <circle r="26" stroke="${ot}" stroke-width="4" stroke-dasharray="94 5 49 4"/>
      <path data-seed d="M0 -16L8 0L0 16L-8 0Z" fill="${ot}"/>
      ${Vt(17,t=>`<circle transform="rotate(${t*137})" cx="${57+t%5*4}" cy="1" r="${1.5+t%4}"/>`)}
    </g>
    ${Vt(6,t=>`<path data-tally transform="translate(${(t-2.5)*21+(t>2?6:-6)} 143)" d="M-7 0L0 -7L7 0L0 7Z" stroke="${D}" stroke-width="1.6"/>`)}
  </g>
</svg>`;function we({art:t,controls:e,say:a,t:n,signal:r,reduced:l}){e.innerHTML=`<button data-act="paint">${n("Paint","上色")}</button>
    <button data-act="cut">${n("Cut","挥切")}</button>
    <button data-act="ink">${n("Ink hit","遭遇墨弹")}</button>`;const[p,b,M]=e.querySelectorAll("button");let g=0,f=!1;const w=(s,d,u=440)=>{l.matches||s.animate(d,{duration:u,easing:"cubic-bezier(.2,.7,.3,1)"})},T=()=>t.querySelector(`[data-link="${g}"]`);function E(){const s=g===mt.length;p.toggleAttribute("data-primary",!s&&!f),b.toggleAttribute("data-primary",f),t.style.cursor=s?"auto":"crosshair",p.disabled=s||f,b.disabled=!f,M.disabled=s,t.querySelectorAll("[data-link]").forEach((d,u)=>{d.setAttribute("opacity",u>=3&&g<3?"0.57":"1"),d.querySelector("[data-sight]").setAttribute("opacity",u===g?"1":"0")}),t.querySelectorAll("[data-tally]").forEach((d,u)=>{d.setAttribute("fill",u<g?ot:"#f1f0e9")})}function C(){g=0,f=!1,t.innerHTML=ke,E(),a(n("Tap the marked strand to paint it. Swipe across it to cut the thread and release the paper.","点橙色圈内的墨线上色，再横划切断它，看看哪片纸甲会脱落。"))}function y(s){const d=T(),u=d.querySelector("[data-colour]");if(s==="paint")f=!0,u.setAttribute("stroke-dashoffset","0"),w(u,[{strokeDashoffset:"1"},{strokeDashoffset:"0"}]),a(n("Swipe across the orange strand, or try an ink hit first. Which part of your work survives?","现在可以横划切断墨线。也可以先挨一发墨弹，看看哪些进度能留下。"));else if(s==="ink")w(d.querySelector("[data-spill]"),[{opacity:1,transform:"scale(.15)"},{opacity:1,offset:.28},{opacity:0,transform:"scale(1.8)"}],680),u.getAnimations().forEach(c=>c.cancel()),u.setAttribute("stroke-dashoffset","1"),f&&w(u,[{strokeDashoffset:"0"},{strokeDashoffset:"1"}]),a(f?n("The ink washed off your paint. Every cut still holds. Paint the strand again.","墨弹洗掉了刚涂的颜色，切断的线却不会接回去。重新给这条线上色。"):n("No wet paint to lose. A hit can only undo the stroke you’re working on.","这次没有颜色被洗掉。墨弹只能抹去你还没完成的那一笔。")),f=!1;else{w(d.querySelector("[data-slash]"),[{opacity:1,transform:"translate(-22px,40px)"},{opacity:1,offset:.35},{opacity:0,transform:"translate(20px,-50px)"}]);const c=d.querySelector("[data-thread]");if(c.setAttribute("opacity","0"),w(c,[{opacity:1},{opacity:0,transform:"scale(.18,1.2)"}],260),d.querySelectorAll("[data-piece]").forEach((k,m)=>{k.setAttribute("opacity","0"),w(k,[{opacity:1},{opacity:.92,offset:.46},{opacity:0,transform:`translate(${[85,64,-65][m]}px,${[-58,84,69][m]}px) rotate(${m%2?57:-70}deg)`}],650)}),f=!1,g++,g===6){const k=t.querySelector("[data-bloom]");k.setAttribute("opacity","1"),w(k,[{opacity:0,transform:"scale(.2) rotate(-61deg)"},{opacity:1,transform:"scale(1) rotate(0deg)"}],1e3),a(n("All six strands are gone. The core unfolds, still intact. That’s where I chose to end the fight.","六条墨线都断了。核心舒展开来，依然完好。我把战斗的终点定在了这一刻。"))}else a(g===2?n("Two cuts. Follow the ink from the core to see which piece of armour will fall next.","已切断两条。从核心沿墨线往外看，猜猜下一片脱落的纸甲是哪一片。"):g===3?n("The first layer falls away. Three more strands to cut. An ink hit can’t bring the armour back.","第一层纸甲已经散落，墨弹也无法让它复原。接下来还有三条线。"):g===5?n("One strand left. Watch the core as you make the last cut.","只剩一条线了。挥出最后一刀时，留意核心的变化。"):n(`${g} of 6 cut. This paper stays off, even if the next stroke washes away. Paint the next strand.`,`已切断 ${g} / 6 条。即使下一笔被洗掉，这片纸甲也不会回来。给下一条线上色。`))}E()}for(const s of[p,b,M])s.addEventListener("click",()=>{if(s.disabled)return;const d=document.activeElement===s&&s.matches(":focus-visible");y(s.dataset.act),d&&s.disabled&&g<6&&(f?b:p).focus({preventScroll:!0})},{signal:r});let v;t.style.touchAction="pan-y pinch-zoom",t.addEventListener("pointerdown",s=>{g===mt.length||s.button!==0||!s.isPrimary||(t.setPointerCapture(s.pointerId),v={id:s.pointerId,x:s.clientX,y:s.clientY,target:T(),wet:f})},{signal:r}),t.addEventListener("lostpointercapture",()=>{v=void 0},{signal:r}),t.addEventListener("pointerup",s=>{if(!v||v.id!==s.pointerId||g===mt.length||v.target!==T()||v.wet!==f)return;const{x:d,y:u}=v;v=void 0;const c=T().querySelector("[data-sight] circle").getBoundingClientRect(),k=s.clientX-d,m=s.clientY-u,A=c.left+c.width/2-d,S=c.top+c.height/2-u,I=Math.max(0,Math.min(1,(A*k+S*m)/(k*k+m*m||1)));Math.hypot(A-I*k,S-I*m)<Math.max(24,c.width*1.05)&&y(f?"cut":"paint")},{signal:r});const i=()=>t.getAnimations({subtree:!0}).forEach(s=>s.cancel());return l.addEventListener("change",i,{signal:r}),r.addEventListener("abort",i,{once:!0}),C(),C}const vt=[[-3.8,-11.3],[-2,-12.2],[-.8,-10.8],[.44,-11.3],[2.8,-12.5],[3.98,-11.1],[-3.3,-4.7],[-2.52,-3.6],[-.28,-5.2],[.94,-3.7],[1.99,-5.1],[3.58,-3.6],[-4,3.3],[-1.65,4.5],[-.5,3.4],[1.32,4.1],[2.41,3.1],[3.22,5.4],[-3,11.2],[-1.95,10.4],[-1.04,12.5],[.24,11.7],[1.76,10.9],[4.15,12.4]],ve=[[-3.69,6.5],[4.14,.25]],B="#232722",ct="#fc5519",Ft="#427975",lt="#fff9e8";function $e(t){const e=[ct,Ft,lt,B,"#d3a24c","#829c94",lt,ct,B][t%9],a=["#dfa175","#bb7851","#efbb8e","#986244","#e3ac80"][t%5],n=t%4===1||t%4===0;return`<g data-front transform="scale(${t%3===0?-1:1} 1)" stroke="${B}" stroke-width="1.2" stroke-linejoin="round">
    <path d="M-11 -40L-9 -4H-17M10 -40L14 -4H8" fill="none" stroke-linecap="round" stroke-width="7"/>
    <path d="M-15 -58L-25 -31M15 -58${t%5===2?"l14 -9 -5 -18":"l9 25"}" stroke="${a}" stroke-width="7" stroke-linecap="round" fill="none"/>
    <path d="M-16 -45H16L20 -29H4L0 -36L-3 -29H-18Z" fill="${e===B?lt:B}"/>
    <path d="M-9 -75L-18 -70L-25 -55L-17 -52L-16 -42H17L16 -55L24 -56L19 -68L9 -75Z" fill="${e}"/>
    ${t%3===2?'<path d="M-16 -63h32M-16 -55H16" stroke="#f7f6ed" stroke-width="4"/>':""}
    <path d="M-7 -82V-73Q0 -66 6 -73L5 -82" fill="${a}" stroke="none"/>
    <circle cy="-86" r="12" fill="${a}"/>
    <path d="M-12 -86q-4 -13 11 -14Q17 -99 11 -82L6 -85L3 -92Z" fill="${B}"/>
    ${n?`<path d="M-17 -92L-10 -96Q-8 -107 3 -105Q12 -104 13 -92L17 -89L-17 -90Z" fill="${t%4===1?lt:ct}"/>`:'<path d="M-12 -86H1" stroke-width="4"/>'}
    </g>
    <g data-top opacity="0" stroke="${B}" stroke-width="2">
      <g transform="rotate(${t*41%165-82})">
        <path d="M-10 4v17m20 -17v15" stroke-width="8" stroke-linecap="round"/>
        <path d="M-21 0l-4 11m46 -11 4 13" stroke="${a}" stroke-width="7" stroke-linecap="round"/>
        <ellipse rx="26" ry="15" fill="${e}"/>
        <circle r="12" fill="${a}"/>
        <circle cy="-4" r="12" fill="${n?t%4?lt:ct:B}"/>
        ${n?`<path d="M-11 2q11 5 22 0v8q-10 7 -22 0Z" fill="${t%4?lt:ct}"/>`:""}
      </g>
    </g>`}function Me(t){return`<path d="M0 0V-103" stroke="${B}" stroke-width="3"/>
    <g transform="translate(0 -103)">
      <g data-canopy stroke="${B}" stroke-width="1.2">
        ${Array.from({length:10},(e,a)=>`<path transform="rotate(${36*a})" d="M0 0L-22 -67Q0 -57 22 -67Z" fill="${a%2?lt:t}"/>`).join("")}
        <circle r="4" fill="${B}"/>
      </g>
    </g>`}const $t=[[0,.068,59,135,224],[Math.PI/2,.445,19.8,39,189],[Math.PI/2,1.31,20.4,110,179]];function Le({art:t,controls:e,t:a,say:n,reduced:r,signal:l}){const p=[["telephoto",a("Telephoto","长焦"),a("The rows overlap. Swipe left or switch cameras to see what the headline leaves out.","前后几排游客叠在了一起。向左滑动或切换机位，看看标题隐去了什么。")],["side",a("Side view","侧面广角"),a("From the side, empty sand separates each group. Would you still run that headline?","侧面露出了人群之间的空地。你还会用这条标题吗？")],["overhead",a("Overhead","俯拍"),a("All 24 people are in the same places. Your readers see only the angle you publish.","24 位游客的位置始终没变。读者只能看见你决定发布的那个角度。")]];e.innerHTML=p.map(([c,k])=>`<button type="button" data-act="${c}">${k}</button>`).join("");const b=Array.from(e.querySelectorAll("button")),M=a("“No room on the beach”","「海滩已挤得水泄不通」");t.removeAttribute("aria-hidden"),t.innerHTML=`<svg viewBox="0 0 640 324" aria-label="${M}" role="img" overflow="hidden">
    <defs>
      <pattern id="shore-grain" patternUnits="userSpaceOnUse" width="43" height="36">
        <path d="M3 8h2m22 8h4m-17 8h2m23 8h1" stroke="#b99a67" stroke-width="1.5" opacity=".47"/>
      </pattern>
    </defs>
    <path fill="#ede0c2" d="M0 0h640v324H0z"/>
    <path fill="url(#shore-grain)" d="M0 0h640v324H0z"/>
    <g data-water>
      <path fill="#e1c99f"/>
      <path fill="#aecbc4" stroke="#fff9e8" stroke-width="4"/>
      <path fill="#8db9b8"/>
      <path fill="none" stroke="#e2efe3" stroke-dasharray="26 10 8 22" stroke-width="2.5"/>
      <path fill="none" stroke="#e2efe3" stroke-dasharray="34 40 12 41" stroke-width="2"/>
    </g>
    <g data-sky><path fill="#dddeda" d="M0 0H640V78H0Z"/>
      <path d="M0 78H640" stroke="#acae9e"/>
      <path d="M72 48q6 -3 12 2q4 -9 13 -7M105 57q5 -4 10 -1q4 -6 10 -4M516 46q6 -2 11 3q7 -9 16 -7" fill="none" stroke="${B}" stroke-width="2"/></g>
    <g data-shade fill="#524833" opacity=".23"></g>
    <g data-actors></g>
    <path d="M17 44V17H44M596 17H623V44M623 280V307H596M44 307H17V280" fill="none" stroke="${B}" stroke-width="3"/>
    <rect x="135" y="12" width="370" height="46" fill="#faf8ef" />
    <path d="M135 12V58" stroke="${ct}" stroke-width="6"/>
    <text x="320" y="45" text-anchor="middle" font-family="Georgia,Microsoft YaHei,serif" font-weight="bold" font-size="28" fill="${B}">${M}</text>
  </svg>`;const g=t.querySelector("[data-actors]"),f=t.querySelector("[data-shade]"),w=Array.from(t.querySelectorAll("[data-water] path")),T=t.querySelector("[data-sky]"),E=[...vt,...ve].map(([c,k],m)=>{const A=m>=vt.length,S=document.createElementNS("http://www.w3.org/2000/svg","g");S.innerHTML=A?Me(m===vt.length?ct:Ft):$e(m),g.append(S);const I=document.createElementNS(S.namespaceURI,"ellipse");return I.setAttribute("rx",A?"64":"48"),I.setAttribute("ry",A?"50":"12"),f.append(I),{x:c,y:k,el:S,shadow:I,canopy:S.querySelector("[data-canopy]"),front:S.querySelector("[data-front]"),top:S.querySelector("[data-top]"),height:A?1:[1,.88,.96,1.04,.91,.76,1][m%7]}});let C=$t[0],y=0,v=0;function i([c,k,m,A,S]){const I=Math.cos(c),O=Math.sin(c),H=Math.cos(k),q=Math.sin(k);for(const[z,R]of vt){const V=I*R-O*z,Z=1+V*H/A;m=Math.min(m,299*Z/Math.abs(I*z+O*R),(S-63)*Z/Math.max(.01,V*q+2*H),(303-S)*Z/Math.max(.01,-V*q))}function j(z,R){const V=I*R-O*z,Z=m/(1+V*H/A);return{u:320+(I*z+O*R)*Z,v:S-V*q*Z,size:Z,depth:V}}T.setAttribute("opacity",String(Math.max(0,1-c*3)));const L=[.4,0,-.68,-1.65,-3.3];w.forEach((z,R)=>{const V=[];for(let Z=-24;Z<=60;Z+=.5){const nt=-5+L[R]+.24*Math.sin(Z*.92+R*.5)+.11*Math.cos(Z*2.21),{u:st,v:it}=j(nt,Z);V.push(st.toFixed(1)+","+it.toFixed(1))}z.setAttribute("d","M"+V.join(" ")+(R<3?" L-1000 -1000 -1000 1000Z":""))});const U=E.map(z=>({...z,...j(z.x,z.y)})).sort((z,R)=>R.depth-z.depth);let tt=g.firstElementChild;const X=Math.max(0,Math.min(1,(k-.92)/.27));for(const{u:z,v:R,size:V,el:Z,canopy:nt,front:st,top:it,height:ft,shadow:N}of U){const Y=V*ft/54,et=nt?H:Math.max(.42,H);Z.setAttribute("transform",`translate(${z} ${R}) scale(${Y} ${Y*et})`),nt&&nt.setAttribute("transform",`scale(1 ${Math.max(.31,q)/et})`),it&&st&&(st.setAttribute("opacity",String(1-X)),it.setAttribute("opacity",String(X)),it.setAttribute("transform",`scale(1 ${1/et}) translate(0 ${-H*70})`));const dt=.72*I-.6*O,kt=(.72*O+.6*I)*Math.max(.28,q);N.setAttribute("transform",`translate(${z+dt*V} ${R+kt*V}) rotate(${Math.atan2(kt,dt)*180/Math.PI}) scale(${Y} ${Y*Math.max(.45,q)})`),Z!==tt&&g.insertBefore(Z,tt),tt=Z.nextElementSibling}}function s(c,k=!0){cancelAnimationFrame(y);const m=C,A=$t[c],S=performance.now();v=c,b.forEach((O,H)=>O.setAttribute("aria-pressed",String(c===H))),t.querySelector("svg").setAttribute("aria-label",p[c][1]+" · "+M),n(p[c][2]);function I(O){const H=k&&!r.matches?Math.max(0,Math.min(1,(O-S)/820)):1;if(H===1){C=A,i(C);return}const q=H*H*(3-2*H);C=A.map((j,L)=>m[L]+(j-m[L])*q),C[2]=1/((1-q)/m[2]+q/A[2]),i(C),y=requestAnimationFrame(I)}I(S)}b.forEach((c,k)=>{const m=()=>{v!==k&&s(k)};c.addEventListener("pointerup",A=>{if(A.pointerType!=="touch"||!A.isPrimary)return;const S=c.getBoundingClientRect();A.clientX>=S.left&&A.clientX<=S.right&&A.clientY>=S.top&&A.clientY<=S.bottom&&m()},{signal:l}),c.addEventListener("click",m,{signal:l})}),l.addEventListener("abort",()=>cancelAnimationFrame(y),{once:!0});let d;t.style.touchAction="pan-y pinch-zoom",t.style.cursor="grab",t.addEventListener("pointerdown",c=>{!c.isPrimary||c.button!==0||(d={id:c.pointerId,x:c.clientX,y:c.clientY},t.setPointerCapture(c.pointerId),t.style.cursor="grabbing")},{signal:l}),t.addEventListener("lostpointercapture",()=>{d=void 0,t.style.cursor="grab"},{signal:l}),t.addEventListener("pointerup",c=>{if(!d||c.pointerId!==d.id)return;const k=d.x-c.clientX,m=d.y-c.clientY;Math.abs(k)>Math.max(26,Math.abs(m)*1.3)&&s((v+Math.sign(k)+$t.length)%$t.length)},{signal:l});const u=()=>s(0,!1);return u(),u}const xe={"battle-canvas":pe,cathedral:ye,"painted-world":we,clickbait:Le},Ae={"battle-canvas":["Knockback","击退与站位"],cathedral:["Three seals","三重封印"],"painted-world":["Ink strands","墨线与进度"],clickbait:["Camera angles","镜头与取景"]};function He(t,e){return`<section class="experiment" data-scene="${t}" aria-labelledby="mechanic">
    <div class="exp-head">
      <h2 id="mechanic"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><path d="M2 9V3h6m8 0h6v6M2 15v6h6m8 0h6v-6"/><path d="M9 7v10l8-5z" stroke="none" fill="currentColor"/></svg>
      ${e("Interactive","交互演示")}<span>/</span>${e(...Ae[t])}</h2>
      <button data-reset type="button" aria-label="${e("Reset demonstration","重置演示")}">
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 8a7 7 0 1 1 .8 6M3 2v6h6"/></svg>${e("Reset","重置")}
      </button>
    </div>
    <div class="exp-art" aria-hidden="true"></div>
    <div class="exp-controls" role="group" aria-labelledby="mechanic"></div>
    <p class="exp-message" role="status" aria-atomic="true"></p>
  </section>`}function Te(t,e,a){const n=t.querySelector(".experiment"),r=n.querySelector(".exp-art"),l=n.querySelector(".exp-controls"),p=n.querySelector(".exp-message"),b=new AbortController,M=b.signal,g=matchMedia("(prefers-reduced-motion: reduce)"),f=T=>{p.textContent=T},w=xe[e]({art:r,controls:l,say:f,t:a,signal:M,reduced:g});return n.querySelector("[data-reset]").addEventListener("click",w,{signal:M}),()=>b.abort()}const o=(t,e)=>({en:t,zh:e});function W(t,e,a,n){return{action:o(t,e),outcome:o(a,n)}}const J=[{slug:"battle-canvas",title:"Battle Canvas",short:"Battle Canvas",genre:o("Arena combat","竞技场对战"),engine:"Unity",platform:o("PC","PC"),team:o("3 people","3 人团队"),role:o("Production, programming & class icons","制作、程序与职业图标设计"),intro:o("Every hit sends your rival flying a little farther. Mix skills from twelve classes and decide when to chase a ring-out or retreat.","每次命中都会让对手更容易被击退。从十二个职业里搭配技能，把对手逼到场边。现在该追上去补最后一击，还是先给自己留条退路？"),video:"https://youtu.be/bhAbl2LhAD0",demo:"https://connorhec.itch.io/battle-canvas",concept:o("How far would you chase a rival for one last hit? In Battle Canvas, each blow raises the target’s BURNOUT, so the next hit sends them farther. I wanted the moment when you could knock someone out of the arena to be the moment you feel most exposed.","为了补上最后一击，你愿意追到多远？在《Battle Canvas》里，角色每挨一击都会积累 BURNOUT，数值越高，下次就会被打得越远。我想让玩家在最有机会把对手击出场的那一刻，也最担心自己脚下的位置。"),sections:[{label:o("How to play","核心玩法"),title:o("Four slots, twelve classes","四个技能栏，十二种职业"),paragraphs:[o("The same four skills led to the same opening moves in match after match. I kept the four slots and let players fill them from a pool of 48 abilities across twelve classes. Your starting class determines how you look. You choose four active skills, two passives and an ultimate to decide how you fight.","最初的原型只有四个固定技能，每局打起来都像在重复同一套连招。我保留了四个技能栏，把可选范围扩到十二个职业的 48 个技能。初始职业决定角色外观。你可以跨职业搭配四个主动技能、两个被动技能和一个终极技能。"),o("In the five-round arena, you can spend points between rounds. Think back to the last exchange. Did you miss a chance to finish someone off, or did you land the hit and leave yourself no way back? That last near miss can send you looking for a stronger attack or a way to escape.","竞技场一局打五轮，轮与轮之间可以分配点数。想想刚才那次交锋，你是差一点没能把对手打出去，还是追击得手却没给自己留后路？想清楚这一点，再决定下一轮是加强进攻，还是给自己添个脱身的手段。")]},{label:o("In play","实战抉择"),title:o("A second and a half to decide","藤蔓亮起，你有 1.5 秒"),paragraphs:[o("In Twin Forest Courts, two pieces of cover block your view across the middle. You’ve chased a rival onto the upper path when the ground changes color. The vines shift every ten seconds. After a 1.5-second warning, they slow movement for three seconds.","在森林双庭，两处掩体挡住了中间的视线。你沿上路追赶对手，脚下突然变色。场上的藤蔓每十秒换一次位置，预警 1.5 秒后，踏入藤蔓的人会被减速三秒。")],choices:[W("Press the attack","抢在藤蔓前出手","Rush through while the path is clear. If you miss, the vines can catch you on the way back.","趁道路还畅通，冲过去补上最后一击。要是打空了，回撤时就可能撞上减速区。"),W("Cut them off","绕到出口拦截","Take the lower path. You’ll lose sight of your rival behind cover, but if the vines catch them, you can meet them at the exit and line up a knockback.","走下路绕过掩体。你会暂时看不见对手，但如果藤蔓拖住了他，你就有机会先到出口，找准角度把他往场外打。")],reflection:o("I checked whether players actually had time to change course. On the tidal map, getting off the central bridge took 2.3 seconds in an internal test. The warning lasted only two. I extended it to three seconds.","预警响起后，玩家真的来得及换路吗？在另一张潮汐地图上，一次内部测试中，撤离中央桥用了 2.3 秒，预警却只有 2 秒。我把预警延长到了 3 秒。")},{label:o("The Workshop","规则工坊"),title:o("Teach an enemy when to retreat","让敌人学会撤退"),paragraphs:[o("In the Workshop you switch sides. Now you have to decide when the enemy should retreat. Connect a low-health condition to two actions, raising a shield and moving away. Try fighting that enemy, then read the execution log to check when the rule fired.","换到工坊里，你得替敌人决定什么时候该撤。把「生命值过低」这个条件依次接上「举盾」和「拉开距离」，再亲自和这个敌人打一场。战斗日志会显示规则在什么时候触发。"),o("If the shield came up too late, change the health threshold and try again. A decision you made by instinct in the arena now needs a rule precise enough for someone else to follow.","如果敌人总是来不及举盾，就把触发条件里的血量阈值调高，再试一次。自己玩时凭直觉做出的判断，写给敌人时就得具体到「血量还剩多少才该退」。")]}],credits:[o("Chenjia He · Production, programming and class icon design","何晨嘉 · 制作、程序与职业图标设计"),o("Angelina J · Programming","Angelina J · 程序"),o("Willy Z · Game design","Willy Z · 游戏设计"),o("KayKit · Character models","KayKit · 角色模型")],disclosure:o("I used OpenAI Codex and Anthropic Claude for Unity implementation, Logic Workshop interface drafts, debugging and regression tests. OpenAI ImageGen generated the class emblems and the source art for skill icons, which I integrated as Unity sprites. The cover includes an image labeled Jimeng. Codex also helped translate and edit the English portfolio text.","我使用 OpenAI Codex 和 Anthropic Claude 辅助完成 Unity 开发、逻辑工坊界面初稿、调试及回归测试。OpenAI ImageGen 生成了职业纹章和技能图标原图，我将它们作为精灵素材整合进 Unity。封面含一张标注为即梦的图片。Codex 也协助翻译和编辑了作品集英文文案。")},{slug:"cathedral",title:"Cathedral of the Last Vigil",short:"Cathedral",genre:o("Exploration puzzle","探索解谜"),engine:"Unreal Engine 5",platform:o("Windows","Windows"),team:o("",""),role:o("Level and puzzle design","关卡与谜题设计"),intro:o("You can see the final gate from the entrance. Solve three puzzles across a Gothic cathedral and find your way back by its landmarks.","一进教堂就能看见终点。解开分布在三层空间里的机关，再凭守夜灯和中殿的位置，找到回去打开铁门的路。"),video:"https://youtu.be/f7LnEkL_Fgo",concept:o("The first thing you see through the west entrance is the last door you’ll open. I built this first-person puzzle game around that sightline, with three floors of a Gothic cathedral to explore. My goal was for players to find their way back by recognizing a place they’d seen from above and below.","从西门走进教堂，第一眼看见的铁门，要到最后才能打开。这是一个第一人称解谜游戏。我围绕这条视线设计了三层哥特式教堂。等玩家从回廊俯瞰过中殿、又走过地下墓室，我希望他们能凭记忆找到回去的路。"),sections:[{label:o("Exploration","空间探索"),title:o("Look back at the lamp","回头再看那盏灯"),paragraphs:[o("The low ceiling of the foyer gives way to the full height of the nave. Ahead, a warm lamp hangs where the aisles cross. Take the north stairs, turn onto the upper gallery and look down. The lamp is much closer now, and the floor you crossed lies beneath it.","穿过低矮的前厅，中殿的拱顶一下子在眼前展开。前方十字交叉处悬着一盏暖色的守夜灯。沿北侧楼梯上到回廊，再回头看，刚才需要仰望的灯已经近在眼前，灯下就是你走过的路。"),o("I left the space around the nave open so you can use that second view to work out how far you’ve climbed and which side of the building you’re on. An arch frames the next room, leaving you to choose when to enter it.","我把中殿周围的视线留出来，让玩家用两次看见同一盏灯的角度，判断自己爬了多高、走到了教堂的哪一侧。拱门框出下一个房间的入口，什么时候进去由玩家决定。")]},{label:o("Puzzle design","解谜玩法"),title:o("Three puzzles, one gate","一扇铁门，三处机关"),paragraphs:[o("You can tackle the mechanisms in any order. Each saves its own progress, so if you get stuck on the gallery, you can follow a stairway down and come back later.","三处机关可以按任意顺序解开，进度分别保存。要是在回廊上听不准回声，你可以先沿楼梯下到别处，稍后再回来试。")],choices:[W("Ground floor · Align","地面层 · 对齐","Each ring turns through four positions. Rotate one at a time and compare the marks with the target pattern.","每只圆环都有四个朝向。逐个转动圆环，把眼前的纹路和目标图案对齐。"),W("Gallery · Listen","上层回廊 · 聆听","Listen to the order of the echoes, then play the sequence back at the mechanism.","记住回声响起的先后顺序，在机关上把这段声音依次重现。"),W("Crypt · Balance","地下墓室 · 配平","Adjust the weights and watch the balance shift. Bring the two sides level to release the seal.","调整砝码，观察天平向哪边倾斜，再把两端调到平衡。")]},{label:o("Level design","关卡设计"),title:o("A shortcut you recognize","近路的另一头"),paragraphs:[o("A side door in the crypt opens onto a shortcut to the ground floor. Coming out near the entrance gives you a chance to recognize the original route from the other direction. The iron gate is back in sight.","推开墓室的侧门，沿近路走上地面层，出口就在入口附近。这次你从相反的方向走进熟悉的空间，又看见了开场那扇铁门。"),o("Once you’ve solved all three mechanisms, the task list shrinks from five lines to two. At the gate it drops to one. Aim at the door and press E. A hand reaches for the latch, and the sanctuary opens.","解完三处机关，任务提示从五行缩到两行。站到门前，屏幕上只剩最后一行。对准铁门按下 E，角色伸手握住门闩，通往圣所的路终于打开。")]}],credits:[o("Chenjia He · Level layout, puzzle design and interaction prototyping","何晨嘉 · 关卡布局、谜题设计与交互原型"),o("Unreal Engine · First-person template hands","Unreal Engine · 第一人称模板手部模型")],disclosure:o("I used OpenAI Codex to help implement and test the task interface in Unreal Engine and to translate and edit the English portfolio text.","我使用 OpenAI Codex 辅助实现和测试虚幻引擎中的任务界面，并翻译和编辑作品集英文文案。")},{slug:"painted-world",title:"Painted World",short:"Painted World",genre:o("VR adventure","VR 冒险"),engine:"Unity",platform:o("Windows / Quest","Windows / Quest"),team:o("",""),role:o("Game design & prototyping","游戏设计与原型开发"),intro:o("A painting tears as you try to fix it. Step inside, draw weapons in the air and face the fear of showing unfinished work.","想修好一幅画，却把画纸撕破了。走进画中，在空中画出武器，对抗纸墨凝成的怪物。画上还有裂痕，你愿意把它挂出来吗？"),video:"https://youtu.be/wbF1GVaPjVM",concept:o("I used to keep my portfolio to myself. A flaw in a drawing felt like a flaw in me. I built this single-player VR story around two things you can do with your hands, trying to mend a painting and deciding to put it on the wall.","以前我不太敢把作品集给别人看。画上有一处瑕疵，我就会觉得是自己不够好。我把这段经历做成了一个单人 VR 故事，开头和结尾各留给玩家一个亲手完成的动作。先修补一幅画，最后决定把它挂上墙。"),testing:o("I checked the full sequence and replay on desktop and built development versions for Windows and Quest. Headset and player testing are still pending.","已在桌面端检查完整流程和重玩功能，并生成 Windows 与 Quest 开发版。头显实测与玩家测试尚待完成。"),sections:[{label:o("The premise","故事起点"),title:o("One last touch of paint","只想再补一笔"),paragraphs:[o("After school, you stay behind in the art room. Pick up the brush beside the easel and bring color back to the painting. The paper tears. On the other side of the rip lies Paper Island, where sheets covered in red corrections fold into armor around a dark core.","放学后，你独自留在画室，拿起画架旁的笔，给画面补上颜色。纸却撕裂了。穿过裂口，你来到纸岛。写满红色批注的纸片一层层聚拢，在黑色核心外拼成一副盔甲。"),o("Six strands of ink hold the pieces together. Watch how the paper gathers along each strand. That movement tells you where to strike and what will fall away when you do.","六条墨线把纸片连在一起。沿着纸片聚拢的方向看，就能找到牵住它们的线，也能预判切断一条线后，哪一片盔甲会散开。")]},{label:o("VR interactions","手势与战斗"),title:o("Block the ink or draw a blade?","墨弹飞来时，手里还握着画笔"),paragraphs:[o("You’re halfway through painting a strand when the creature fires. An ink hit can wash away unfinished work. Do you lift the palette to block, or put the brush aside and draw a weapon?","一条墨线刚涂到一半，怪物就发射了墨弹。被击中，没涂完的颜色可能会被洗掉。你要举起调色盘挡下来，还是收起画笔，直接画一把武器？")],choices:[W("Paint and cut","补色，再挥切","Block with the palette, then keep painting until the strand changes color. Release the trigger and slash across it. The ink snaps and the attached paper scatters.","用调色盘挡下墨弹，继续涂到墨线变色。松开扳机，再横着挥切。墨线应声断开，连着它的纸片随之散落。"),W("Draw a blade","画出一把剑","Hold A or X and trace a blade and guard in the air. Release to hold the sword. Three separate swings break a node without painting it. Holding the blade still won’t register another hit.","按住 A 或 X，在空中画出剑身和护手，松手时握住成形的剑。对准节点挥击三次就能击碎它，省去上色。剑刃停在节点上不会连续计数。")]},{label:o("The ending","结尾设计"),title:o("Letting go of the painting","最后一次松手"),paragraphs:[o("An ink hit can undo your preparation, but a cut strand stays cut. I wanted players to be able to make a mistake without losing everything they’d done. After two sets of three cuts, the core opens and the fight ends with it still intact.","墨弹可以洗掉还没完成的上色，已经切断的线却永远不会接回去。我想让玩家知道，一次失误不会抹去先前的努力。两轮各切断三条墨线，核心展开，战斗就结束了。核心依然完好。"),o("Back in the classroom, the tear is still there. Pick up the painting, lift it into the frame and let go. That release is the final input. You get to decide when the painting is ready to be seen.","回到画室，那道裂痕还在。你拿起画，把它举到展示框里，松开手。游戏把这个动作留到最后，让你亲自决定这幅画已经可以给别人看了。")]}],credits:[o("Chenjia He · Game design, VR interactions and Unity prototype","何晨嘉 · 游戏设计、VR 交互与 Unity 原型开发")],disclosure:o("I used OpenAI Codex to help build and test the Unity prototype from my design, including the core gameplay loop, weapon interactions, gesture-based spellcasting and procedural effects. I also used Codex to translate and edit the English portfolio text.","我使用 OpenAI Codex 按照我的设计辅助开发和测试 Unity 原型，涉及核心玩法循环、武器交互、手势施法和程序化特效。Codex 也协助翻译和编辑了作品集英文文案。")},{slug:"clickbait",title:"Clickbait",short:"Clickbait",genre:o("News simulation","新闻模拟"),engine:"Unreal Engine 5",platform:o("",""),team:o("4 people","4 人团队"),role:o("Production, gameplay, scenes & UI","制作、玩法、场景与界面设计"),intro:o("Three cameras capture the same moment. Choose one photo and a headline, then see how the story changes public opinion and your revenue.","三个机位，同一瞬间。挑一张照片，配上标题，再看看报道带来的收益和读者的反应。你会把哪些事实留在画外？"),video:"https://youtu.be/i8v9l4vi0dY",concept:o("Every person in the photograph was really there. How can the story still mislead you? In Clickbait, we give the player a camera, a choice of headlines and a financial reason to pick the most dramatic version of an event.","照片里的每个人都真的在场，一篇报道怎么还会误导读者？在《Clickbait》里，我们把相机和选标题的权力交给玩家，也给了他们一个选择最耸动版本的理由。那样的报道往往更赚钱。"),sections:[{label:o("How to play","采编流程"),title:o("Who pulled down the statue?","谁推倒了雕像？"),paragraphs:[o("Choose an assignment on the city map. In the square, a statue is tipping over. From a low angle, you see raised fists beneath it. The officers and vehicles are just outside the frame. Switch to the side camera and the officers fill the shot.","在城市地图上选一条采访线索。赶到广场时，一座雕像正向下倾倒。仰拍，雕像下全是举起的拳头，警员和车辆都在画外。切到侧面机位，警员却占据了画面中心。"),o("We held the moment and every character’s position constant across all three cameras. Take one photograph, choose a preset headline and publish. Readers see just that headline and the shot you picked. Only you saw what the other two cameras caught.","三个机位记录的是同一瞬间，所有人的站位也完全相同。按下快门，从预设标题里选一句，配上照片发布。读者只看得见你选的这一组图文，只有你见过另外两个机位拍到了什么。")]},{label:o("Camera angles","机位选择"),title:o("How crowded is the beach?","沙滩上到底有多挤？"),paragraphs:[o("At the beach, the same people stand in exactly the same places across all three shots. Before you pick a headline about overcrowding, compare what each camera lets you claim.","到了沙滩，游客的位置始终没变，换个镜头却能让人群看起来更密集。在给报道配上一个强调拥挤的标题前，先看看三个机位分别能证明什么。")],choices:[W("Telephoto","长焦","Rows of people overlap. A handful of bathers can look like a wall of bodies.","远处的人影和前排叠在一起，零散的游客看起来挤成了一堵人墙。"),W("Wide shot from the side","侧面广角","Strips of empty sand appear between groups. The photographer now has a picture that suggests people are keeping their distance.","侧面能看到人群之间一条条空着的沙地。这张照片很容易让人相信，游客都留出了距离。"),W("Overhead","高处俯拍","You can see the whole beach and where people have gathered. Would you still run the telephoto shot with the same headline?","整片沙滩和人群的分布都显露出来。看过全貌之后，你还会给那张长焦照片配上原来的标题吗？")]},{label:o("Feedback","发布之后"),title:o("The price of a click","一次点击的代价"),paragraphs:[o("After publication, read the comments and compare traffic, accuracy and public unrest. The game evaluates the photograph together with its headline. In beta tests, players saw that sensational stories could bring in more revenue while raising chaos and lowering stability.","发布后，读一读评论，再看流量、真实性和社会混乱度如何变化。系统会把照片和标题放在一起评估。测试玩家发现，耸动的报道能增加收益，也会推高混乱度、降低社会稳定性。"),o("Players could explain that trade-off, yet some hesitated after pressing the shutter. They needed a clearer cue to move from the camera to the publishing screen. That’s where we’d focus the next interface revision.","玩家能说清这样做的代价，却容易在按下快门后停住。他们找不到从相机切到发布页的入口。下一轮界面修改，我们会先解决这一步的引导。")]}],credits:[o("Chenjia He, Shen Yadan, Li Zhilin and Gu Hao · Production and gameplay design","何晨嘉、Shen Yadan、Li Zhilin、Gu Hao · 共同制作与玩法设计"),o("Chenjia He and Li Zhilin · Scene design","何晨嘉、Li Zhilin · 场景设计"),o("Chenjia He and Gu Hao · Interface design","何晨嘉、Gu Hao · 界面设计"),o("Shen Yadan · Programming","Shen Yadan · 程序"),o("Li Zhilin · Art design","Li Zhilin · 美术设计")],disclosure:o("The urban square background used in the cover collage is labeled Jimeng in the source artwork.","封面拼贴中的城市广场背景图在原设计稿中标注为即梦。")}],Ee={arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',back:'<path d="M21 12H4m7-7-7 7 7 7"/>',external:'<path d="M5 19 19 5M6 5h13v13"/>',plus:'<path d="M4 12h16M12 4v16"/>',expand:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',play:'<circle cx="12" cy="12" r="10"/><path fill="currentColor" stroke="none" d="M10 7.8v8.4l6-4.2z"/>',spin:'<path d="M5 16c-2-1-3-2.3-3-4 0-3 4.4-5 10-5s10 2 10 5-4.4 5-10 5H8m3-3-3 3 3 3"/>',pc:'<rect x="2" y="4" width="20" height="13" rx="1"/><path d="M8 21h8m-4-4v4"/>',vr:'<path d="M6 6h12q3 0 3.3 3l.7 6q0 3-3 3h-3l-3-3h-2l-3 3H5q-3 0-3-3l.7-6Q3 6 6 6Z"/><circle cx="7" cy="12" r="1.4"/><circle cx="17" cy="12" r="1.4"/>',unity:'<path d="M11 1 2 6v11l9 5v-5l-5-3V9l5 3v4l2 1v-5l5-3v5l-5 3v5l9-5V6l-9-5v5l3 1.6-4 2.5-4-2.5L11 6z" stroke="none" fill="currentColor"/>',ue:'<circle cx="12" cy="12" r="10"/><path d="M10 6 6 11l2-.5v5l4 2 2.5-2 2.5 1 2-3-2 .5V7l-3 2v5l-2 1-1-.5V6Z" fill="currentColor" stroke="none"/>',team:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20q0-6 7-6t7 6M15 5q6 3 0 6m2 3q5 1 5 6"/>',game:'<path d="M8 6h8q4 0 5 5l1 6q-.6 4-4 2l-4-4h-4l-4 4q-3.5 2-4-2l1-6q1-5 5-5zM5 11h5M7.5 8.5v5M15 12h1m1-2h1"/>',grid:'<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/>',itch:'<path d="m2 7 2-4h16l2 4v2q-2 3-5 0-3 3-5 0-3 3-5 0-3 3-5 0zM4 12v9h16v-9M8 18l.6-3q.4-2 2-1h3q1.5-1 2 1l.7 3M11 16h2"/>',sound:'<path d="M3 10v5m4-9v12m5-16v20m5-15v10m4-7v4"/>'};function P(t,e=18){return`<svg aria-hidden="true" focusable="false" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${Ee[t]}</svg>`}const zt=t=>window.portfolioFiles?.[t]??"./"+t,Mt=(t,e,a)=>({file:t,caption:{en:e,zh:a}}),Gt={"battle-canvas":Mt("court","Twin Forest Courts · Two routes around cover","森林双庭 · 绕过掩体的两条路线"),cathedral:Mt("choir","The nave seen from the upper gallery","从上层回廊回望中殿"),"painted-world":Mt("ink","Paper Island · Ink holds the armour together","纸岛 · 墨线把纸片连成盔甲"),clickbait:Mt("clickbait","Urban square · Environment concept","城市广场 · 场景概念图")},bt=(t,e=!1)=>zt("art/"+t+(e?"-sm":"")+".webp"),Lt=[{outline:"M52 326a266 266 0 1 1 532 0a266 266 0 1 1-532 0 M748 274a266 266 0 1 1-532 0a266 266 0 1 1 532 0",detail:"M318 66A260 260 0 0 0 318 586 M482 534A260 260 0 0 0 482 14 M43 326h34 M723 274h34 M120 128l23 23 M680 472l-23-23 M636 122a6 6 0 1 0 12 0a6 6 0 1 0-12 0 M152 478a6 6 0 1 0 12 0a6 6 0 1 0-12 0",route:"M490 290Q588 122 726 81 M158 478Q71 455 85 364",arrows:"M710 78l17 3-11 11 M76 377l9-14 5 15"},{outline:"M102 535V244H60V139H176V77H265A157 157 0 0 1 535 77H624V139H740V244H698V535H102Z M102 139A74 74 0 0 1 250 139 M550 139A74 74 0 0 1 698 139",detail:"M109 528V237H67V146H183V84H270A150 150 0 0 1 530 84H617V146H733V237H691V528H109Z M110 139A66 66 0 0 1 242 139 M558 139A66 66 0 0 1 690 139 M102 341h596 M102 438h596 M176 139V535 M624 139V535 M102 438l74 97m0-97-74 97 M624 438l74 97m0-97-74 97",route:"M282 486H114Q88 486 88 460V375 M523 190H686Q714 190 714 218V309",arrows:"M81 389l7-15 6 15 M707 294l7 16 6-16"},{outline:"M80 448C-8 298 356 30 630 53S412 547 151 521C-40 502 766 29 726 191Q695 357 484 518",detail:"M83 440C1 294 365 37 627 57S414 535 157 517C-32 495 757 44 719 193Q680 376 473 519 M113 203Q202 104 350 63 M657 461Q735 388 747 300",route:"M183 410C-43 263 86 93 233 61 M574 467Q658 557 736 394",arrows:"M217 58l17 3-12 11 M722 404l14-11 1 16"},{outline:"M74 190V79H213 M587 79H726V190 M726 410V521H587 M213 521H74V410 M120 113H680V487H120Z",detail:"M82 159V87H187 M613 87H718V159 M718 441V513H613 M187 513H82V441 M120 238H680 M120 362H680 M307 113V487 M493 113V487 M57 300H96 M704 300H743 M400 63V101 M400 499V537",route:"M148 62H55V162 M652 538H745V438",arrows:"M48 148l7 15 6-15 M738 452l7-15 6 15"}];function Se(t){const e=document.createElement("canvas"),a=e.getContext("2d");e.setAttribute("aria-hidden","true"),t.append(e);const n=matchMedia("(prefers-reduced-motion: reduce)");let r=0,l=0,p=0,b=0,M=0,g=0,f=-1/0;function w(){const y=Math.max(24,Math.round(Math.min(r,l)/16));a.save(),a.translate(Math.round(r/2)+.5,Math.round(l/2)+.5);const v=new Path2D,i=new Path2D,s=Math.ceil(r/(2*y)),d=Math.ceil(l/(2*y));for(let u=-s;u<=s;u++){const c=u*y;if(v.moveTo(c,-l),v.lineTo(c,l),!(u%4))for(let k=-d;k<=d;k++){if(k%4)continue;const m=k*y;i.moveTo(c-4,m),i.lineTo(c+4,m),i.moveTo(c,m-4),i.lineTo(c,m+4)}}for(let u=-d;u<=d;u++)v.moveTo(-r,u*y),v.lineTo(r,u*y);a.strokeStyle="rgba(103, 93, 75, .105)",a.stroke(v),a.strokeStyle="rgba(94, 85, 68, .42)",a.stroke(i),a.restore()}function T(y,v,i){if(v<=0)return;const s=Lt[y];a.save(),a.globalAlpha=v,a.scale(r/800,l/600),a.translate(i,0),a.lineCap=a.lineJoin="round",a.lineWidth=Math.max(.85,Math.sqrt(48e4/(r*l))),a.strokeStyle="rgba(102, 92, 73, .38)",a.stroke(new Path2D(s.outline)),a.strokeStyle="rgba(102, 92, 73, .23)",a.stroke(new Path2D(s.detail)),a.strokeStyle="rgba(210, 91, 32, .78)",a.lineWidth*=1.35,a.setLineDash([6,6]),a.stroke(new Path2D(s.route)),a.setLineDash([]),a.stroke(new Path2D(s.arrows)),a.restore()}function E(y){if(cancelAnimationFrame(g),!r||!l)return;const v=Math.max(0,Math.min(1,(y-f)/430)),i=(1-v)**3;a.clearRect(0,0,r,l),w(),T(b,i,-M*16*(1-i)),T(p,1-i,M*16*i),v<1&&(g=requestAnimationFrame(E))}function C(){r=t.clientWidth,l=t.clientHeight;const y=Math.min(devicePixelRatio,2);e.width=Math.round(r*y),e.height=Math.round(l*y),a.setTransform(y,0,0,y,0,0),E(performance.now())}return new ResizeObserver(C).observe(t),C(),n.addEventListener("change",()=>{f=-1/0,E(performance.now())}),(y,v)=>{M=Math.sign(y);const i=v??p+M;b=p,p=(i%Lt.length+Lt.length)%Lt.length,f=n.matches||b===p?-1/0:performance.now(),E(performance.now())}}const Q=t=>document.querySelector(t),Xt=Q("#home"),Ce=Q("#head"),xt=Q("#page"),Pt=Q("#summary"),jt=Q("#selector"),At=Q("#stage"),_=Q("#viewer"),G=t=>String(t).padStart(2,"0"),_t=J.length,Ie=G(_t),Tt=(t,e=_t)=>(t%e+e)%e,Kt="https://connorhec.itch.io/",Ve="https://github.com/LBEILC/RhineLabUI";let $="en";try{localStorage.getItem("ch-language")==="zh"&&($="zh")}catch{}const h=(t,e)=>$==="en"?t:e;let x=0,F=!0,Et,Wt=!1,Zt;const Jt=Se(Q("#stack")),yt=(t,e,a="external")=>`<a class="${a}" href="${t}" target="_blank" rel="noopener noreferrer">${e}</a>`,te=t=>yt(t.video,P("play",21)+h("Watch video","观看视频"),"watch"),Qt=()=>`<span class="counter"><b>${G(x+1)}</b><span>/</span>${Ie}</span>`,St=t=>"#project/"+J[Tt(t)].slug,Ut=()=>{F&&(location.hash=St(x))},Ze=()=>`<span class="keys"><kbd>←</kbd><kbd>→</kbd>${h("Browse","切换")}<kbd>↵</kbd>${h("Open","打开")}</span>`,ee=()=>"<span>© 2026 CHENJIA HE</span>";function qe(){const t=location.hash==="#about";Ce.innerHTML=`
   <a class="brand" href="#projects" aria-label="${h("Chenjia He, projects","何晨嘉，项目首页")}">
    <img width="48" height="42" alt="" src="${zt("ch.svg")}"/>
    <div><strong>${h("Chenjia He","何晨嘉")}</strong><span>${h("Game Designer & Developer","游戏设计与开发")}</span></div>
   </a>
   <nav aria-label="${h("Main navigation","网站导航")}">
    <a href="#projects" ${t?"":'aria-current="page"'}>${h("Projects","我的作品")}</a>
    <a href="#about" ${t?'aria-current="page"':""}>${h("About","关于我")}</a>
    ${yt(Kt,"itch.io"+P("external",15),"profile")}
    <div class="language" role="group" aria-label="${h("Language","语言")}">
     <button lang="en" data-lang="en" aria-pressed="${$==="en"}">EN</button>
     <i>/</i>
     <button lang="zh" data-lang="zh" aria-pressed="${$==="zh"}">中</button>
    </div>
   </nav>`}function Pe(){Q("#foot").innerHTML=`${ee()}${Ze()}<span class="clock"><i></i><time></time> <span>${h("Local time","本地时间")}</span></span>`,Rt()}function Rt(){const t=Q("time");!t||document.hidden||!F||(t.textContent=new Date().toLocaleTimeString("en-GB",{hour12:!1}))}function je(t){return`<div class="meta">
   <span>${P(t.engine==="Unity"?"unity":"ue",19)}${t.engine}</span>
   ${t.platform.en?`<span>${P(t.slug==="painted-world"?"vr":"pc",18)}${t.platform[$]}</span>`:""}
   <span>${P("game",20)}${t.genre[$]}</span>
  </div>`}function ze(t){return t.slug==="cathedral"?"Cathedral of<br> the Last Vigil":t.title}function ae(){const t=J[x];document.title=t.title+" — Chenjia He · "+h("Game Design Portfolio","游戏作品集"),Pt.dataset.project=t.slug,Pt.innerHTML=`
  <div class="brief">
   <div class="kicker"><i></i><span>${h("Project","项目")} ${G(x+1)}</span><span class="dash"></span><span class="kicker-type">${h("Game Design","游戏设计")}</span></div>
   <h1 lang="en">${ze(t)}</h1>
   ${je(t)}
   <p class="intro">${t.intro[$]}</p>
   <div class="actions"><a class="primary" href="${St(x)}">${h("View project","查看项目")}${P("arrow",21)}</a>${te(t)}</div>
  </div>`,Q("#fallback").innerHTML=`<img src="${bt(t.slug)}" alt=""><div>CH—${G(x+1)} <small>${t.title}</small><b></b></div>`;const e=Q(".counter");e&&(e.outerHTML=Qt()),jt.querySelectorAll(".tab").forEach((a,n)=>{a.setAttribute("aria-pressed",String(n===x))}),At.setAttribute("aria-label",t.title)}function ut(t,e){if(!F||x===Tt(t))return;const a=e??Math.sign(t-x);x=Tt(t),ae(),Jt(a,x),Et?.(x,a)}function Qe(){jt.setAttribute("aria-label",h("Select a project","选择项目")),jt.innerHTML=`<div class="flip">
  ${Qt()}
  <div class="buttons">
   <button data-step="-1" aria-label="${h("Previous project","上一个项目")}">${P("back",22)}</button>
   <button data-step="1" aria-label="${h("Next project","下一个项目")}">${P("arrow",22)}</button>
  </div>
 </div>
 <div class="tabs">${J.map((t,e)=>`<button class="tab" data-id="${e}" aria-pressed="${x===e}" aria-label="${G(e+1)} ${t.title}">
  <img src="${bt(t.slug,!0)}" alt=""/>
  <span class="tab-copy"><small>${G(e+1)} <i></i> ${[h("Combat","对战"),h("Puzzles","解谜"),h("Painting","绘画"),h("Framing","取景")][e]}</small><strong lang="en">${t.short}</strong></span>
 </button>`).join("")}</div>`}function Ue(){if(Et||Wt)return;Wt=!0;const t=()=>{At.classList.remove("ready"),At.classList.add("static")};le(async()=>{const{mountCassette:e}=await import("./cassette-BF7a7x5a.js");return{mountCassette:e}},__vite__mapDeps([0,1]),import.meta.url).then(({mountCassette:e})=>e(At,x,Ut,t)).then(e=>{Et=e,e(x,1)}).catch(t)}function Re(t){const e=Gt[t.slug];return`<button class="shot" data-photo aria-label="${h("Enlarge","放大")} ${e.caption[$]}">
    <span class="photo" data-file="${e.file}"><img src="${bt(e.file)}" alt="${e.caption[$]}"/><i>${P("expand",19)}</i></span>
    <span class="caption"><b>FIG. ${G(x+1)}</b>${e.caption[$]}</span>
   </button>`}const oe=()=>`<a href="#projects" class="back">${P("back",19)} ${h("All projects","全部作品")}</a>`;function re(){return`<footer>${ee()}<a href="#projects">${h("All projects","全部作品")}${P("arrow",17)}</a></footer>`}function Oe(t){const e=J[Tt(x+1)],a=t.slug==="battle-canvas"||t.slug==="painted-world"?1:0,n=t.slug==="clickbait";return`<article class="case">
  <div class="inner-nav">${oe()}${Qt()}</div>
  <div class="case-lead">
    <div>
     <div class="kicker"><i></i>${h("Project","项目")} ${G(x+1)} <span class="dash"></span> ${t.genre[$]}</div>
     <h1 lang="en" tabindex="-1">${t.title}</h1>
     <p class="intro">${t.concept[$]}</p>
     <div class="actions">
     ${t.demo?yt(t.demo,h("Play on itch.io","前往 itch.io 试玩")+P("external",19),"primary"):""}
     ${te(t)}</div>
     ${n?`<small class="alt-name">${h("Video title","视频标题")} · TruthFeed</small>`:""}
    </div>
    ${He(t.slug,h)}
  </div>
  <dl class="details">
   <div><dt>${h("My role","我的职责")}</dt><dd>${t.role[$]}</dd></div>
   <div><dt>${h("Engine","开发引擎")}</dt><dd>${t.engine}</dd></div>
   ${t.team.en?`<div><dt>${h("Team","团队")}</dt><dd>${t.team[$]}</dd></div>`:""}
   ${t.platform.en?`<div><dt>${h("Platform","平台")}</dt><dd>${t.platform[$]}</dd></div>`:""}
  </dl>
  <div class="notes">${t.sections.map((r,l)=>`<section class="note">
    <div class="heading">
      <div class="kicker"><i></i>${G(l+1)}<span class="dash"></span>${r.label[$]}</div>
      <h2>${r.title[$]}</h2>
      ${l===a?Re(t):""}
    </div>
    <div class="narrative">
      ${r.paragraphs.map(p=>`<p>${p[$]}</p>`).join("")}
      ${r.choices?`<dl class="choices">${r.choices.map(p=>`<div>
        <dt>${p.action[$]}</dt>
        <dd>${p.outcome[$]}</dd>
      </div>`).join("")}</dl>`:""}
      ${r.reflection?`<aside class="reflection"><b>${h("Playtest","实测调整")}</b>${r.reflection[$]}</aside>`:""}
    </div>
   </section>`).join("")}</div>
  <section class="ack">
   <div><h3>${h("Credits","制作名单")}</h3>${t.credits.map(r=>`<p>${r[$]}</p>`).join("")}${t.testing?`<h3>${h("Prototype status","原型测试进度")}</h3><p>${t.testing[$]}</p>`:""}</div>
   ${t.disclosure?`<div><h3>${h("AI disclosure","AI 使用说明")}</h3><p>${t.disclosure[$]}</p></div>`:""}
  </section>
  <a class="next" href="${St(x+1)}"><span>${h("Next project","下一个项目")}</span><strong lang="en">${e.title}</strong>${P("arrow",42)}</a>
  ${re()}
 </article>`}function Be(){return`<article class="about">
  <div class="inner-nav">${oe()}</div>
  <div class="bio">
    <div>
     <div class="kicker"><i></i> ${h("About me","关于我")}</div>
     <h1 tabindex="-1">${h("Chenjia He","何晨嘉")}</h1>
     <h2>${h("Game designer & developer","游戏设计与开发")}</h2>
     <p>${h("I design and build games in Unity and Unreal Engine. I like working on decisions players can feel in their hands, from timing a counterattack to choosing what a photograph leaves out.","我用 Unity 和虚幻引擎做游戏。我在意玩家动手时做出的选择，比如什么时候反击，或是拍照时把什么留在画面之外。")}</p>
     <p>${h("My work spans combat systems, level design and VR interactions. I prototype the mechanics, write the code and watch where players hesitate. Those moments usually tell me what to change next.","我做战斗系统、关卡设计和 VR 交互，也写代码，把玩法做成能上手的原型。测试时我会留意玩家在哪儿犹豫，那些瞬间往往能告诉我接下来该改什么。")}</p>
     ${yt(Kt,"itch.io / ConnorHEc"+P("external",18),"primary")}
    </div>
    <nav class="directory" aria-label="${h("Selected projects","作品目录")}">${J.map((t,e)=>`<a href="${St(e)}"><small>${G(e+1)}</small><img src="${bt(t.slug,!0)}" alt=""><span lang="en">${t.title}</span>${P("arrow",19)}</a>`).join("")}</nav>
  </div>
  <div class="attribution">${h("Interface inspiration","界面灵感来自")} ${yt(Ve,"LBEILC / RhineLabUI "+P("external",13))} · <a href="${zt("RhineLabUI-LICENSE.txt")}" target="_blank" rel="noopener">MIT</a></div>
  ${re()}
 </article>`}function Ye(){const t=Gt[J[x].slug];_.innerHTML=`<div class="toolbar">
   <strong>${t.caption[$]}</strong>
   <button data-close aria-label="${h("Close image","关闭图片")}">${P("close",25)}</button></div>
   <div class="zoom-area"><img src="${bt(t.file)}" alt="${t.caption[$]}"></div>
   <div class="viewer-nav">
    <button data-zoom>${h("Zoom in","放大")} ${P("plus",18)}</button>
   </div>`,_.classList.remove("zoomed"),_.setAttribute("aria-label",t.caption[$]),_.showModal()}function Ot(t=!0){Zt?.(),Zt=void 0;const e=location.hash,a=J.findIndex(l=>e==="#project/"+l.slug),n=e==="#about",r=F;if(_.open&&_.close(),F=!n&&a===-1,document.documentElement.lang=$==="zh"?"zh-CN":"en",qe(),Xt.hidden=!F,xt.hidden=F,F)xt.replaceChildren(),Qe(),ae(),Pe(),Q("#inspect").innerHTML=P("spin",20)+h("Drag to rotate","拖动旋转"),r||(Jt(0,x),Et?.(x,1)),Ue();else{a!==-1&&(x=a);const l=J[x];xt.innerHTML=n?Be():Oe(l),n||(Zt=Te(xt,l.slug,h)),document.title=(n?h("About","关于我"):l.title)+" — Chenjia He"}t&&(window.scrollTo(0,0),F?r||Q(".primary").focus({preventScroll:!0}):Q("h1[tabindex]").focus({preventScroll:!0}))}document.addEventListener("click",t=>{const e=t.target,a=e.closest("button");if(a){const n=a.dataset;if(n.lang){$=n.lang==="en"?"en":"zh";try{localStorage.setItem("ch-language",$)}catch{}Ot(!1),Q(`[data-lang="${$}"]`).focus({preventScroll:!0})}n.id!==void 0&&ut(+n.id),n.step&&ut(x+ +n.step,+n.step),n.photo!==void 0&&Ye(),n.close!==void 0&&_.close()}if(e.closest(".zoom-area img, [data-zoom]")){const n=_.classList.toggle("zoomed");if(Q("[data-zoom]").innerHTML=n?h("Fit image","适应窗口"):h("Zoom in","放大")+P("plus"),n){const r=Q(".zoom-area");r.scrollTo((r.scrollWidth-r.clientWidth)/2,(r.scrollHeight-r.clientHeight)/2)}}e.closest("#stage.static")&&Ut()});document.addEventListener("keydown",t=>{if(t.altKey||t.ctrlKey||t.metaKey)return;const e=t.key==="ArrowLeft"||t.key==="ArrowUp"?-1:t.key==="ArrowRight"||t.key==="ArrowDown"?1:0;if(!_.open){if(!F){t.key==="Escape"&&(location.hash="#projects");return}e&&(t.preventDefault(),ut(x+e,e),document.activeElement?.classList.contains("tab")&&Q('.tab[aria-pressed="true"]').focus()),t.key==="Enter"&&!t.repeat&&(!document.activeElement?.closest("a,button")||document.activeElement?.matches(".tab[aria-pressed=true]"))&&(t.preventDefault(),Ut()),/^[1-4]$/.test(t.key)&&ut(Number(t.key)-1)}});let qt=-1/0;Xt.addEventListener("wheel",t=>{if(t.ctrlKey||t.metaKey||document.documentElement.scrollHeight>innerHeight+2)return;const e=Math.abs(t.deltaX)>Math.abs(t.deltaY)?t.deltaX:t.deltaY;if(Math.abs(e)<6&&t.deltaMode===0)return;const a=qt;qt=t.timeStamp,!(qt-a<220)&&ut(x+Math.sign(e),Math.sign(e))},{passive:!0});let gt=0,Dt=0;function Ne(t,e){t.addEventListener("touchstart",a=>{if(a.touches.length!==1){gt=-1;return}gt=a.touches[0].clientX,Dt=a.touches[0].clientY},{passive:!0}),t.addEventListener("touchend",a=>{const n=gt-a.changedTouches[0].clientX;gt>=0&&Math.abs(n)>50&&Math.abs(n)>1.6*Math.abs(a.changedTouches[0].clientY-Dt)&&e(Math.sign(n)),gt=-1},{passive:!0})}Ne(Pt,t=>ut(x+t,t));window.addEventListener("hashchange",()=>Ot());document.addEventListener("visibilitychange",Rt);setInterval(Rt,1e3);Ot();export{bt as a,J as p};
