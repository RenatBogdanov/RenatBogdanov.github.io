(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function i(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(n){if(n.ep)return;n.ep=!0;const o=i(n);fetch(n.href,o)}})();const Q=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 uRes;   // размер холста, px
uniform float uT;    // время, с
uniform float uCell; // размер ячейки дизеринга, px
uniform vec2 uM;     // положение курсора, 0..1

// Матрица Байера 2x2 и её рекурсивное расширение до 8x8
float bayer2(vec2 a) { a = floor(a); return fract(a.x * 0.5 + mod(a.y, 2.0) * 0.75); }
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }

void main() {
  vec2 fc = gl_FragCoord.xy;
  vec2 uv = fc / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 q = vec2(uv.x * aspect, uv.y);

  // Два медленно дрейфующих источника света в углах и третий — у курсора
  vec2 l1 = vec2(aspect * (0.88 + 0.05 * sin(uT * 0.21)), 0.90 + 0.04 * cos(uT * 0.17));
  vec2 l2 = vec2(aspect * (0.08 + 0.05 * cos(uT * 0.19)), 0.10 + 0.05 * sin(uT * 0.23));
  vec2 lm = vec2(uM.x * aspect, uM.y);
  vec2 d1 = q - l1;
  vec2 d2 = q - l2;
  vec2 d3 = q - lm;

  float light = 0.46 * exp(-dot(d1, d1) * 4.0)
              + 0.38 * exp(-dot(d2, d2) * 5.0)
              + 0.24 * exp(-dot(d3, d3) * 16.0);
  light += 0.035 * (sin((uv.x * 1.3 - uv.y) * 3.0 + uT * 0.15) * 0.5 + 0.5);

  // Точка рисуется там, где яркость выше порога Байера
  float on = step(bayer8(floor(fc / uCell)), light);
  gl_FragColor = vec4(mix(vec3(1.0), vec3(0.6, 0.57, 0.72), on * 0.16), 1.0);
}
`,Z="attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }",ee=3,te=42,N=.06;function H(t,e,i){const s=t.createShader(e);return s?(t.shaderSource(s,i),t.compileShader(s),t.getShaderParameter(s,t.COMPILE_STATUS)?s:null):null}function ne(){const t=document.querySelector("#bg");if(!t)return;const e=t.getContext("webgl",{antialias:!1,alpha:!1}),i=e&&H(e,e.VERTEX_SHADER,Z),s=e&&H(e,e.FRAGMENT_SHADER,Q),n=e==null?void 0:e.createProgram();if(!e||!i||!s||!n){t.remove();return}if(e.attachShader(n,i),e.attachShader(n,s),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS)){t.remove();return}e.useProgram(n),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const o=e.getAttribLocation(n,"p");e.enableVertexAttribArray(o),e.vertexAttribPointer(o,2,e.FLOAT,!1,0,0);const r=c=>e.getUniformLocation(n,c),f=r("uRes"),A=r("uT"),u=r("uCell"),y=r("uM"),h=Math.min(devicePixelRatio||1,2),b=matchMedia("(prefers-reduced-motion: reduce)").matches;let m=.7,l=.6,F=m,T=l,E=0,p=0;const g=()=>{t.width=Math.round(innerWidth*h),t.height=Math.round(innerHeight*h),e.viewport(0,0,t.width,t.height),e.uniform2f(f,t.width,t.height),e.uniform1f(u,ee*h)},x=c=>{m+=(F-m)*N,l+=(T-l)*N,e.uniform1f(A,c/1e3),e.uniform2f(y,m,l),e.drawArrays(e.TRIANGLES,0,3)},a=c=>{p=requestAnimationFrame(a),!(c-E<te)&&(E=c,x(c))};g(),x(0),addEventListener("resize",()=>{g(),x(E)}),!b&&(addEventListener("pointermove",c=>{F=c.clientX/innerWidth,T=1-c.clientY/innerHeight},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden?cancelAnimationFrame(p):p=requestAnimationFrame(a)}),p=requestAnimationFrame(a))}const oe=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],re=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[3,2,6,7],[0,3,7,4],[1,2,6,5]],I=200,X=62,L={rx:185,ry:68,tilt:-24*Math.PI/180},Y=1.35,O=.012,ie=.003,se=.011,ce=[17,17,17],$=[107,63,232],ae=[236,230,255],B=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],ue=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],U=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],D=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],G=t=>D(t,1/Math.hypot(...t)),k=(t,e,i)=>[t[0]+(e[0]-t[0])*i,t[1]+(e[1]-t[1])*i,t[2]+(e[2]-t[2])*i];function le(t){const e=t<.5?k(ce,$,t*2):k($,ae,(t-.5)*2);return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}function de(){const t=document.querySelector("#cube"),e=t==null?void 0:t.querySelector("#cg"),i=t==null?void 0:t.querySelector("#sun");if(!t||!e||!i)return;const s=[...t.querySelectorAll(".f")],n=matchMedia("(prefers-reduced-motion: reduce)").matches;let o=.785,r=-.62,f=0,A=0,u=.9,y=!1,h=0,b=0,m=null;const l=()=>{r=Math.max(-Y,Math.min(Y,r))},F=([a,c,d])=>{const _=a*Math.cos(o)+d*Math.sin(o),M=-a*Math.sin(o)+d*Math.cos(o);return[_,c*Math.cos(r)-M*Math.sin(r),c*Math.sin(r)+M*Math.cos(r)]},T=()=>{const a=oe.map(F),c=G([Math.cos(u),-.6,Math.sin(u)]);re.forEach((z,V)=>{const w=s[V],[S,R,P,C]=z.map(q=>a[q]),j=D([S[0]+R[0]+P[0]+C[0],S[1]+R[1]+P[1]+C[1],S[2]+R[2]+P[2]+C[2]],.25);let v=ue(U(R,S),U(P,S));if(B(v,j)<0&&(v=D(v,-1)),v=G(v),v[2]<=.001){w.setAttribute("display","none");return}const J=Math.max(0,B(v,c));w.setAttribute("display","inline"),w.setAttribute("points",[S,R,P,C].map(q=>`${(I+X*q[0]).toFixed(1)},${(I+X*q[1]).toFixed(1)}`).join(" ")),w.setAttribute("fill",le(Math.min(1,.12+.88*J)))});const d=L.rx*Math.cos(u),_=L.ry*Math.sin(u);i.setAttribute("cx",(I+d*Math.cos(L.tilt)-_*Math.sin(L.tilt)).toFixed(1)),i.setAttribute("cy",(I+d*Math.sin(L.tilt)+_*Math.cos(L.tilt)).toFixed(1));const M=Math.sin(u)<0;M!==m&&(m=M,t.insertBefore(i,M?e:null))},E=()=>{!document.hidden&&t.getBoundingClientRect().width>0&&(y||(o+=f,r+=A,f*=.94,A*=.94,!n&&Math.abs(f)<6e-4&&(o+=ie),l()),n||(u+=se),T()),requestAnimationFrame(E)};t.addEventListener("pointerdown",a=>{y=!0,h=a.clientX,b=a.clientY,f=A=0,t.setPointerCapture(a.pointerId)}),t.addEventListener("pointermove",a=>{if(!y)return;const c=a.clientX-h,d=a.clientY-b;h=a.clientX,b=a.clientY,o+=c*O,r-=d*O,f=c*O,A=-d*O,l()});const p=()=>{y=!1};t.addEventListener("pointerup",p),t.addEventListener("pointercancel",p);const g=.2,x={ArrowLeft:[-g,0],ArrowRight:[g,0],ArrowUp:[0,g],ArrowDown:[0,-g]};t.addEventListener("keydown",a=>{const c=x[a.key];c&&(a.preventDefault(),o+=c[0],r+=c[1],l())}),T(),requestAnimationFrame(E)}const fe=701;function he(){const t=document.querySelector(".burger"),e=document.querySelector("#nav");if(!t||!e)return;const i=s=>{e.classList.toggle("open",s),t.setAttribute("aria-expanded",String(s)),t.setAttribute("aria-label",s?"Закрыть меню":"Открыть меню")};t.addEventListener("click",()=>i(!e.classList.contains("open"))),e.addEventListener("click",s=>{s.target.closest("a")&&i(!1)}),document.addEventListener("click",s=>{s.target.closest("header")||i(!1)}),document.addEventListener("keydown",s=>{s.key==="Escape"&&e.classList.contains("open")&&(i(!1),t.focus())}),addEventListener("hashchange",()=>i(!1)),addEventListener("resize",()=>{innerWidth>=fe&&i(!1)})}const W="home",K="Ренат Богданов",me=`${K} — разработчик C++, Python и .NET`;function pe(){const t=[...document.querySelectorAll("main > section")],e=[...document.querySelectorAll("nav a")],i=s=>{const n=location.hash.slice(1),o=t.some(r=>r.id===n)?n:W;for(const r of t)r.hidden=r.id!==o,r.id===o&&(document.title=o===W?me:`${r.dataset.title} — ${K}`);for(const r of e)r.getAttribute("href")===`#${o}`?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current");window.scrollTo({top:0,left:0,behavior:"auto"}),s||ge(o)};addEventListener("hashchange",()=>i(!1)),i(!0)}function ge(t){const e=document.querySelector(`#${t} h1`);e==null||e.setAttribute("tabindex","-1"),e==null||e.focus({preventScroll:!0})}pe();he();de();ne();
