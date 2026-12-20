import{o as J,p as ne,F as ve,I as St,a as C,K as it,a7 as ct,Q as ut,n as ft,z as Ft,V as pe,d as kt,e as ot,aJ as zt,U as At,a1 as q,S as Nt,m as Dt,M as I,c as oe,J as at,al as Ct,j as Pt,D as _e,q as Be,P as Lt,a2 as pt,b as Wt,ap as Tt,R as _t,L as Bt,ac as Vt,r as Rt,aF as Ht,h as de}from"./three.module-K3cnTwG0.js";import{E as Ut,R as Gt,U as Ot,O as Et,S as It}from"./OutputPass-B7JKBrdq.js";import{q as Se}from"./index-d7zZdnMs.js";import{m as jt}from"./BufferGeometryUtils-Bwuh1N3X.js";import"./stack-BhK2dIIr.js";import"./motion-CtuRN944.js";const He=a=>a-Math.floor(a),he=(a,o)=>He(Math.sin(a*127.1+o*311.7)*43758.5453123),B=(a,o)=>{const e=Math.floor(a),t=Math.floor(o),r=a-e,n=o-t,s=r*r*(3-2*r),p=n*n*(3-2*n),v=he(e,t),u=he(e+1,t),c=he(e,t+1),x=he(e+1,t+1);return v+(u-v)*s+(c-v)*p+(v-u-c+x)*s*p},G=(a,o,e=5)=>{let t=0,r=.5,n=1;for(let s=0;s<e;s++)t+=r*B(a*n+s*17.3,o*n+s*5.1),r*=.5,n*=2.03;return t},ge=(a,o,e=4)=>{let t=0,r=.5,n=1;for(let s=0;s<e;s++){const p=1-Math.abs(B(a*n+s*31.7,o*n+s*7.9)*2-1);t+=r*p*p,r*=.5,n*=2.07}return t};function vt(a){const o=a.attributes.normal;for(let e=0;e<o.count;e++){const t=o.getX(e),r=o.getY(e),n=o.getZ(e);Math.hypot(t,r,n)>1e-6||o.setXYZ(e,0,1,0)}return a}const Z=(a,o,e)=>{const t=Math.min(1,Math.max(0,(e-a)/(o-a)));return t*t*(3-2*t)};function se(a){let o=a>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function V(a){return 55*Z(250,450,a)-30*Z(500,700,a)}function Q(a,o){const e=a>0?0:3.7;let t=18+4*Math.sin(o*.012+e)+2*Math.sin(o*.031+e*2.1)+13*(1-Z(10,170,o));const r=He(o/64+e*.37+.15);return t-=17*Math.min(1,r/.1)*Math.pow(1-r,1.6)*(.6+.4*Math.sin(o*.007+e)),Math.max(6,t-Math.min(4,o*.008))}function mt(a,o,e=1){const t=a>0?11:29,r=40+70*Z(20,320,o)+70*G(o*.006+t,t,4)+22*ge(o*.028+t,1.3,3),n=34*Math.pow(ge(o*.09+t,2.7,3),2.6)+18*Math.pow(Math.max(0,B(o*.21+t,4.4)-.55)/.45,2);return(r+n)*e}const ae={d:0,h:0,w:0};function Yt(a,o,e){ae.d=a,ae.h=o,ae.w=e}let dt=0;function Re(a,o,e,t=0){const r=a>0?0:41+t,n=a>0&&ae.w>0&&!t&&e<ae.h?Math.exp(-Math.pow((o-ae.d)/ae.w,4)):0,s=e*(1-n);let p=0;for(let X=0;X<5;X++){const xe=12+X*21+10*B(o*.011+r+X*5.3,X*1.7);p+=(4+13*B(o*.017+r*1.3,X*3.1+.5))*Z(xe-1.2,xe+4.5,s)}const v=Q(a,o)+t+e*(.08+.05*Math.sin(o*.009+r))+p,u=e/6.5+1.4*(B(o*.012+r,e*.008)-.5),c=Math.floor(u),x=u-c,w=B(c*3.17+r,o*.03+c),b=(w-.4)*7+(w>.78?4:0),S=Math.min(1,x/.12),z=b*S*(1-.5*x);dt=b>1.2?(1-Z(0,.22,x))*Math.min(1,(b-1.2)/2.5):0;const m=e/1.6+.8*B(o*.05+r,e*.05),d=m-Math.floor(m),f=(B(Math.floor(m)*1.7+r,o*.08)-.5)*.9*Math.min(1,d/.2),l=Math.floor(o/5+B(e*.04+r,2.2)*1.5),h=Math.floor(e/8+B(o*.03,r)*1.2),y=(he(l+r,h)-.5)*4.2,M=(ge(o*.085+r*1.7,e*.075,3)-.3)*3.2,F=He(o*.05+.7*B(e*.012+r,o*.01+3.3)+r*.13),D=(1-Z(0,.07,Math.min(F,1-F)))*(1.2+2.2*B(o*.02+7.1,e*.03+r)),A=(ge(o*.03+r,e*.022,4)-.35)*7,P=Math.pow(1-Math.abs(B(o*.065+r,.5+e*.004)*2-1),3)*3.2,R=(G(o*.2+r,e*.19,3)-.5)*2.4,E=mt(a,o,t?1.55:1),re=Math.max(0,e-(E-10));return v-z-f-y-M-A+P+D-R+re*re*.03}function nt(a,o){const{cols:e,rows:t,d0:r,d1:n}=o,s=o.back??0,p=new Float32Array((e+1)*(t+1)*3),v=new Float32Array((e+1)*(t+1)),u=new Float32Array((e+1)*(t+1));let c=0;for(let f=0;f<=e;f++){const l=f/e,h=r+(n-r)*(.22*l+.78*l*l),y=mt(a,h,o.heightScale??1),M=V(h);for(let F=0;F<=t;F++){const D=F/t,A=-6+(y+6)*Math.pow(D,1.25),P=Re(a,h,A,s);v[f*(t+1)+F]=P,u[f*(t+1)+F]=dt,p[c++]=M+a*P,p[c++]=A,p[c++]=-h}}const x=[];for(let f=0;f<e;f++)for(let l=0;l<t;l++){const h=f*(t+1)+l,y=h+1,M=h+t+1,F=M+1;a>0?x.push(h,y,M,y,F,M):x.push(h,M,y,y,M,F)}const w=new Float32Array((e+1)*(t+1)),b=(f,l)=>Math.min(e,Math.max(0,f))*(t+1)+Math.min(t,Math.max(0,l)),S=(f,l)=>v[b(f,l)],z=(f,l)=>p[b(f,l)*3+1],m=(f,l)=>-p[b(f,l)*3+2];for(let f=0;f<=e;f++)for(let l=0;l<=t;l++){const h=S(f,l),y=(S(f-2,l)+S(f+2,l)+S(f,l-2)+S(f,l+2)+S(f,l+1)+S(f,l-1))/6,M=Math.max(0,(h-y)*.35);let F=0;for(const A of[1,2,4,7,11]){if(l+A>t)break;const P=z(f,l+A)-z(f,l);P<=.05||(F=Math.max(F,(h-S(f,l+A)-P*.35)/(P*.6+.6)))}let D=0;for(const A of[-3,-1,1,3]){const P=Math.abs(m(f+A,l)-m(f,l));P<.05||(D=Math.max(D,(h-S(f+A,l)-P*.25)/(P+.8)))}w[f*(t+1)+l]=Math.min(1,M+Math.max(0,F)*1.1+Math.max(0,D)*.8)}const d=new J;return d.setAttribute("position",new ne(p,3)),d.setAttribute("aOcc",new ne(w,1)),d.setAttribute("aSeam",new ne(u,1)),d.setIndex(x),d.computeVertexNormals(),d}function $t(a,o,e,t,r){const s=[],p=[];for(let u=0;u<=160;u++){const c=u/160,x=-o+2*o*c,w=e+(t-e)*(.5*G(c*3.1+r,r,4)+.5*Math.pow(ge(c*11+r,2.1,4),1.4)),b=-a-30*(B(c*4+r,1.7)-.5);s.push(x,-20,b,x,w,b)}for(let u=0;u<160;u++){const c=u*2;p.push(c,c+2,c+1,c+1,c+2,c+3)}const v=new J;return v.setAttribute("position",new ve(s,3)),v.setIndex(p),v.computeVertexNormals(),v}function ke(a,o){const e=-o,t=a-V(e),r=t>=0?1:-1,n=Q(r,e),s=Z(n-8,n+1,Math.abs(t));return 5.5*Math.pow(s,1.6)+(G(a*.07,o*.07,4)-.5)*1.6+(G(a*.45,o*.45,3)-.5)*.35-.3}function qt(a,o,e,t){const r=new Float32Array((a+1)*(o+1)*3);let n=0;for(let v=0;v<=o;v++){const u=v/o,c=e+(t-e)*(.2*u+.8*u*u),x=26+c*.06,w=V(c);for(let b=0;b<=a;b++){const S=w-x+2*x*b/a;r[n++]=S,r[n++]=ke(S,-c),r[n++]=-c}}const s=[];for(let v=0;v<o;v++)for(let u=0;u<a;u++){const c=v*(a+1)+u,x=c+1,w=c+a+1,b=w+1;s.push(c,x,w,x,b,w)}const p=new J;return p.setAttribute("position",new ne(r,3)),p.setIndex(s),p.computeVertexNormals(),p}function st(a,o){const e=se(a*1e3+3),t=new St(1,o),r=t.attributes.position,n=[];for(let v=0;v<24;v++){const u=new C(e()-.5,(e()-.3)*.9,e()-.5).normalize();n.push({n:u,c:.3+e()*.36})}n.push({n:new C(0,-1,0),c:.35});const s=new C;for(let v=0;v<r.count;v++){s.fromBufferAttribute(r,v),s.x*=1.25;for(const u of n){const c=s.dot(u.n)-u.c;c>0&&s.addScaledVector(u.n,-c)}s.multiplyScalar(1+(G(s.x*2.1+a,s.y*2.1+s.z*1.3+a*2,3)-.5)*.16),s.y*=.8,r.setXYZ(v,s.x,s.y,s.z)}t.deleteAttribute("uv");const p=Xt(t);return p.computeVertexNormals(),vt(p)}function Xt(a){const o=a.attributes.position,e=new Map,t=[],r=[];for(let s=0;s<o.count;s++){const p=`${o.getX(s).toFixed(4)},${o.getY(s).toFixed(4)},${o.getZ(s).toFixed(4)}`;let v=e.get(p);v===void 0&&(v=t.length/3,e.set(p,v),t.push(o.getX(s),o.getY(s),o.getZ(s))),r.push(v)}const n=new J;return n.setAttribute("position",new ve(t,3)),n.setIndex(r),a.dispose(),n}function Kt(a,o,e){const t=se(e),r=new it,n=new ut,s=new ct,p=new C,v=new C;for(let u=0;u<o;u++){const c=4+Math.pow(t(),1.4)*140,x=t()<.5?-1:1,w=Q(x,c),b=V(c)+x*t()*(w+1),z=B(b*.09+3.3,c*.09)>.42||t()<.25?(.07+Math.pow(t(),3)*.45)*(1+c*.004):1e-4;p.set(z*(.8+t()*.7),z*(.45+t()*.4),z*(.8+t()*.7)),v.set(b,ke(b,-c)+z*.05,-c),s.set((t()-.5)*.8,t()*Math.PI*2,(t()-.5)*.8),n.setFromEuler(s),r.compose(v,n,p),a.setMatrixAt(u,r)}a.count=o,a.instanceMatrix.needsUpdate=!0,a.computeBoundingSphere()}function Zt(a,o,e){const t=se(e),r=new it,n=new ut,s=new ct,p=new C,v=new C;for(let u=0;u<o;u++){const c=-8+Math.pow(t(),1.7)*330,x=t()<.5?-1:1,w=Q(x,c),b=Math.pow(t(),.55),S=x*Math.min(w+1.5,b*(w+2)),z=V(c)+S,m=Math.pow(t(),5),d=Math.abs(S)<7&&c<70?.3:1,f=Math.min(c<60?1.5:3.2,(.18+m*3.4+b*.5*t())*(c<25?.45:1)*d);p.set(f*(.8+t()*.6),f*(.7+t()*.6),f*(.8+t()*.6)),v.set(z,ke(z,-c)+f*.12,-c),s.set((t()-.5)*.6,t()*Math.PI*2,(t()-.5)*.6),n.setFromEuler(s),r.compose(v,n,p),a.setMatrixAt(u,r)}a.count=o,a.instanceMatrix.needsUpdate=!0,a.computeBoundingSphere()}function Fe(a,o,e,t,r,n){const s=new ft(a,!1,"catmullrom",.5),p=new Ft(s,e,1,t,!1),v=p.attributes.position,u=new C,c=new C;for(let x=0;x<=e;x++){const w=x/e;s.getPointAt(w,u);const b=o(w);for(let S=0;S<=t;S++){const z=x*(t+1)+S;c.fromBufferAttribute(v,z).sub(u);const m=1+(G(w*9+n,S*.6+n*1.3,3)-.5)*r;c.multiplyScalar(b*m),v.setXYZ(z,u.x+c.x,u.y+c.y,u.z+c.z)}}return p.deleteAttribute("uv"),p.computeVertexNormals(),p}function rt(a){const o=se(a.seed),{start:e,end:t,side:r,size:n}=a,s=[],p=new C().subVectors(t,e),v=p.length();p.normalize();const u=new C(0,1,0),c=new C().crossVectors(p,u).normalize().multiplyScalar(r),x=[];for(let m=0;m<=8;m++){const d=m/8;x.push(e.clone().addScaledVector(p,v*d).addScaledVector(c,Math.sin(d*Math.PI)*.12*v).add(new C(0,Math.sin(d*Math.PI)*.35*n+.05-.25*d-.5*n*(1-Math.sin(d*Math.PI)),0)))}const w=new ft(x);s.push(Fe(x,m=>n*(.4+.12*Math.sin(m*46))*(1-.45*m)*(.15+.85*Math.pow(Math.sin(m*Math.PI),.5)),110,12,.45,a.seed));const b=new C;for(let m=0;m<a.ribs;m++){const d=.06+.88*m/Math.max(1,a.ribs-1)+(o()-.5)*.02;for(const f of[1,-1]){if(f<0&&o()<.45)continue;const l=w.getPointAt(Math.min(1,d),b.clone()),h=n*(1.1+o()*.8)*(1-Math.abs(d-.4)*.7)*(f<0?.7:1),y=h*(.1+o()*.1),M=-.35-o()*.3,F=c.clone().multiplyScalar(f),D=[l.clone(),l.clone().addScaledVector(u,y*.8).addScaledVector(F,h*.3).addScaledVector(p,M*h*.15),l.clone().addScaledVector(u,y).addScaledVector(F,h*.62).addScaledVector(p,M*h*.35),l.clone().addScaledVector(u,y*.55).addScaledVector(F,h*.9).addScaledVector(p,M*h*.55),l.clone().addScaledVector(u,-.6*n).addScaledVector(F,h*1.02).addScaledVector(p,M*h*.7)];o()<.25&&D.pop(),s.push(Fe(D,A=>n*.16*(1-.5*A)+.02,40,7,.5,a.seed+m*3.1+f))}if(m%2===0){const f=w.getPointAt(Math.min(1,d+.03),b.clone()),l=n*(.5+o()*.5)*(1-d*.5);s.push(Fe([f.clone(),f.clone().add(new C(0,l*.6,0)).addScaledVector(p,l*.25),f.clone().add(new C(0,l,0)).addScaledVector(p,l*.7)],h=>n*.16*(1-h)+.01,16,6,.3,a.seed+m*7.7))}}const S=w.getPointAt(.3,new C);s.push(Fe([S.clone(),S.clone().add(new C(.15*r,n*.7,.1)),S.clone().add(new C(.1*r,n*1.35,.55)),S.clone().add(new C(-.25*r,n*1.75,1.2))],m=>n*.32*Math.pow(1-m,1.1)+.01,40,8,.3,a.seed+99));const z=jt(s.map(m=>m.toNonIndexed()));return s.forEach(m=>m.dispose()),z.computeVertexNormals(),vt(z)}function Jt(a,o,e){let t=o,r=1/0;for(let n=o;n<=e;n+=.25){const s=Q(a,n+.25)-Q(a,n);s<r&&(r=s,t=n)}return t+.6}function Qt(a,o,e,t){const s=e*.5,p=l=>new pe(V(o+l)+a*Re(a,o+l,s),-(o+l)),v=l=>{let h=0,y=0,M=p(0);for(;y<t/2&&Math.abs(h)<6;){h+=l*.05;const F=p(h);y+=F.distanceTo(M),M=F}return h},u=v(-1),c=v(1),x=l=>e*(1-l/120)-.8*(l/120),w=[];for(let l=0;l<=4;l++){const h=u+(c-u)*l/4,y=[];let M=1/0;for(let A=0;A<=120;A++){const P=x(A);for(let R=0;R<=1;R+=.5)M=Math.min(M,Re(a,o+h,Math.max(-.5,P-R)));y.push(M)}const F=[],D=Math.max(1,Math.round(1.5/(e+.8)*120));for(let A=0;A<=120;A++){let P=0,R=0;for(let E=-D;E<=D;E++){const re=Math.min(120,Math.max(0,A+E));P+=y[re],R++}F.push(Math.min(y[A],P/R)-.35)}w.push(F)}const b=[],S=[],z=[];for(let l=0;l<=120;l++){const h=x(l);for(let y=0;y<=4;y++){const M=u+(c-u)*y/4;b.push(V(o+M)+a*w[y][l],h,-(o+M)),S.push(y/4,l/120)}}const m=5;for(let l=0;l<120;l++)for(let h=0;h<4;h++){const y=l*m+h,M=y+1,F=y+m,D=F+1;z.push(y,F,M,M,F,D)}const d=new J;d.setAttribute("position",new ve(b,3)),d.setAttribute("uv",new ve(S,2)),d.setIndex(z);const f=w[2];return{geo:d,x:V(o)+a*(f[60]+.35),z:-o,foot:V(o)+a*(f[120]+.35)}}function eo(a,o,e,t,r){const n=[],s=[],p=(w,b,S,z)=>{let m=[w,b];for(let d=0;d<S;d++){const f=[m[0]];for(let l=1;l<m.length;l++){const h=m[l-1],y=m[l],M=h.distanceTo(y),F=h.clone().add(y).multiplyScalar(.5);F.x+=(a()-.5)*M*z,F.y+=(a()-.5)*M*z*.25,f.push(F,y)}m=f}return m},v=(w,b,S)=>{for(let z=1;z<w.length;z++){const m=w[z-1],d=w[z],f=d.x-m.x,l=d.y-m.y,h=Math.hypot(f,l)||1,y=-l/h*b,M=f/h*b,F=S*(1-.5*(z-1)/w.length),D=S*(1-.5*z/w.length);n.push(m.x-y,m.y-M,t,m.x+y,m.y+M,t,d.x-y,d.y-M,t),n.push(m.x+y,m.y+M,t,d.x+y,d.y+M,t,d.x-y,d.y-M,t),s.push(-1,F,1,F,-1,D,1,F,1,D,-1,D)}},u=p(o,e,7,.55);v(u,r,1);const c=3+Math.floor(a()*4);for(let w=0;w<c;w++){const b=8+Math.floor(a()*(u.length*.6)),S=u[Math.min(b,u.length-2)],z=-Math.PI/2+(a()<.5?-1:1)*(.4+a()*.7),m=25+a()*60,d=new pe(S.x+Math.cos(z)*m,S.y+Math.sin(z)*m),f=p(S,d,5,.6);if(v(f,r*.55,.55),a()<.5){const l=Math.floor(f.length*(.3+a()*.4)),h=f[l],y=z+(a()-.5)*1.4,M=m*.45;v(p(h,new pe(h.x+Math.cos(y)*M,h.y+Math.sin(y)*M),4,.6),r*.35,.3)}}const x=new J;return x.setAttribute("position",new ve(n,3)),x.setAttribute("uv",new ve(s,2)),x}const ee=`
uniform float uTime;
uniform float uFlash;        // lightning brightness, 0 .. ~1.6
uniform vec3 uFlashPos;      // where in the sky the strike is
uniform vec3 uFlashCol;
uniform float uLavaBoost;    // 1 normally, up to ~2.4 during a flare
uniform vec3 uLavaCol;
uniform vec4 uLp[4];         // lava point lights: xyz position, w intensity
uniform vec3 uSkyCol;        // overcast sky fill
uniform vec3 uKeyDir;
uniform vec3 uKeyCol;
uniform vec3 uRimCol;
uniform vec3 uFogLow;
uniform vec3 uFogHigh;
uniform float uFogDensity;
uniform float uFogFall;
uniform float uHaze;
uniform float uGroundFog;
uniform vec3 uGroundFogCol;
uniform vec4 uFall;          // lava fall line: x, z, top height, glow strength
`,we=`
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + 1.0), u.x), u.y);
}
float fbm4(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return s;
}
float fbm3(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 3; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return s;
}
float cloudBillow(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { s += a * abs(2.0 * vnoise(p) - 1.0); p = p * 2.07 + vec2(1.7, 9.2); a *= 0.5; }
  return s;
}
float fbm5(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return s;
}
`,ze=`
vec3 fogColor(vec3 wp, float dist) {
  vec3 fc = mix(uFogLow, uFogHigh, smoothstep(4.0, 130.0, wp.y));
  // deep in the gorge the haze glows a dull crimson with the lava below it
  fc += vec3(0.62, 0.11, 0.06) * 0.12 * uLavaBoost * smoothstep(60.0, 420.0, dist) * exp(-max(wp.y, 0.0) / 55.0);
  fc += uFlashCol * uFlash * (0.03 + 0.04 * smoothstep(20.0, 200.0, wp.y));
  return fc;
}
float groundFog(vec3 wp, float dist) {
  float fd = max(dist - 10.0, 0.0);
  vec2 g = wp.xz * 0.03 + vec2(uTime * 0.035, uTime * 0.012);
  float gn = 0.15 + 1.5 * vnoise(g) * vnoise(g * 2.3 + 4.1);
  return uGroundFog * exp(-max(wp.y + 0.5, 0.0) / 3.2) * gn * (1.0 - exp(-fd * 0.025));
}
float fogAmount(vec3 wp, out float dist) {
  vec3 rd = wp - cameraPosition;
  dist = length(rd);
  float ry = rd.y;
  float b = uFogFall;
  float k = abs(ry) > 0.01 ? (1.0 - exp(-b * ry)) / (b * ry) : 1.0;
  float fd = max(dist - 22.0, 0.0);
  float fh = uFogDensity * exp(-b * cameraPosition.y) * fd * k;
  float f = 1.0 - exp(-(fh + fd * uHaze));
  return clamp(f + groundFog(wp, dist) * (1.0 - f), 0.0, 1.0);
}
vec3 applyFog(vec3 col, vec3 wp) {
  vec3 rd = wp - cameraPosition;
  float dist = length(rd);
  float b = uFogFall;
  float k = abs(rd.y) > 0.01 ? (1.0 - exp(-b * rd.y)) / (b * rd.y) : 1.0;
  float fd = max(dist - 22.0, 0.0);
  float f = 1.0 - exp(-(uFogDensity * exp(-b * cameraPosition.y) * fd * k + fd * uHaze));
  col = mix(col, fogColor(wp, dist), clamp(f, 0.0, 1.0));
  // the low ground fog: a lighter, drifting sheet the dark rubble and ribs silhouette against
  float gf = clamp(groundFog(wp, dist), 0.0, 1.0);
  vec3 gc = uGroundFogCol + vec3(0.6, 0.12, 0.06) * 0.05 * uLavaBoost * smoothstep(30.0, 200.0, dist) + uFlashCol * uFlash * 0.04;
  return mix(col, gc, gf);
}
`,lt=`
attribute float aOcc;
attribute float aSeam;
varying vec3 vWp;
varying vec3 vN;
varying float vOcc;
varying float vSeam;
void main() {
  vOcc = aOcc;
  vSeam = aSeam;
  vec4 p = vec4(position, 1.0);
  vec3 n = normal;
  #ifdef USE_INSTANCING
    p = instanceMatrix * p;
    n = mat3(instanceMatrix) * n;
  #endif
  vec4 wp = modelMatrix * p;
  vWp = wp.xyz;
  vN = mat3(modelMatrix) * n;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,to=`
uniform sampler2D tDiff;
uniform sampler2D tNor;
uniform sampler2D tArm;
uniform float uScale;
uniform vec3 uTint;
uniform vec3 uTintFar;
uniform float uSat;
uniform float uNormal;
uniform float uBounce;
uniform float uBounceH;
uniform float uSeams;
uniform float uDetail;
uniform float uBackRim;
${ee}
varying vec3 vWp;
varying vec3 vN;
varying float vOcc;
varying float vSeam;
${we}
${ze}

void main() {
  // degenerate triangles (cut boulders, tapered tips) can leave a zero normal: never let it become NaN,
  // which the bloom blur would smear into black blocks
  float nl0 = length(vN);
  vec3 N0 = nl0 > 1e-6 ? vN / nl0 : vec3(0.0, 1.0, 0.0);
  if (!gl_FrontFacing) N0 = -N0;
  vec3 p = vWp * uScale;
  vec3 alb;
  vec3 arm;
  vec3 N;
  #if GROUND
    alb = texture2D(tDiff, p.xz).rgb;
    arm = texture2D(tArm, p.xz).rgb;
    vec3 tn = texture2D(tNor, p.xz).xyz * 2.0 - 1.0;
    tn.xy *= uNormal;
    N = normalize(vec3(tn.x + N0.x, abs(tn.z) * N0.y, tn.y + N0.z));
    float macro = vnoise(vWp.xz * 0.05);
  #else
    vec3 w = pow(abs(N0), vec3(4.0));
    w /= (w.x + w.y + w.z);
    vec2 uvX = p.zy, uvY = p.xz, uvZ = p.xy;
    // skip projections that barely contribute (walls are mostly X-facing): a third fewer texture reads
    w = w * step(0.03, w);
    w /= (w.x + w.y + w.z);
    alb = vec3(0.0); arm = vec3(0.0);
    vec3 tX = vec3(0.0, 0.0, 1.0), tY = vec3(0.0, 0.0, 1.0), tZ = vec3(0.0, 0.0, 1.0);
    if (w.x > 0.0) { alb += texture2D(tDiff, uvX).rgb * w.x; arm += texture2D(tArm, uvX).rgb * w.x; tX = texture2D(tNor, uvX).xyz * 2.0 - 1.0; }
    if (w.y > 0.0) { alb += texture2D(tDiff, uvY).rgb * w.y; arm += texture2D(tArm, uvY).rgb * w.y; tY = texture2D(tNor, uvY).xyz * 2.0 - 1.0; }
    if (w.z > 0.0) { alb += texture2D(tDiff, uvZ).rgb * w.z; arm += texture2D(tArm, uvZ).rgb * w.z; tZ = texture2D(tNor, uvZ).xyz * 2.0 - 1.0; }
    tX.xy *= uNormal; tY.xy *= uNormal; tZ.xy *= uNormal;
    tX = vec3(tX.xy + N0.zy, abs(tX.z) * N0.x);
    tY = vec3(tY.xy + N0.xz, abs(tY.z) * N0.y);
    tZ = vec3(tZ.xy + N0.xy, abs(tZ.z) * N0.z);
    N = tX.zyx * w.x + tY.xzy * w.y + tZ.xyz * w.z;
    N = dot(N, N) > 1e-10 ? normalize(N) : N0;
    // large-scale tone so the tiling never reads
    float macro = texture2D(tDiff, (abs(N0.x) > abs(N0.z) ? vWp.zy : vWp.xy) * uScale * 0.093 + 0.37).g;
  #endif

  float dist = length(vWp - cameraPosition);
  #if !GROUND
    // a second, finer scale of the same rock close to the camera: gives the walls a sense of size
    if (uDetail > 0.0 && dist < 50.0) {
      vec3 an = abs(N0);
      vec2 duv = (an.x > an.y && an.x > an.z ? vWp.zy : (an.y > an.z ? vWp.xz : vWp.xy)) * uDetail + 0.21;
      float dl = dot(texture2D(tDiff, duv).rgb, vec3(0.299, 0.587, 0.114));
      float da = dot(texture2D(tDiff, duv, 12.0).rgb, vec3(0.299, 0.587, 0.114));
      alb *= mix(1.0, clamp(dl / max(da, 0.02), 0.35, 1.8), 0.55 * (1.0 - smoothstep(28.0, 50.0, dist)));
    }
  #endif
  float lum = dot(alb, vec3(0.299, 0.587, 0.114));
  vec3 tint = mix(uTint, uTintFar, smoothstep(80.0, 300.0, dist));
  alb = mix(vec3(lum), alb, uSat) * tint * (0.55 + 0.9 * macro);
  // crevices in the scan stay dark: deep cavity shadow at the scale of the texture
  alb *= mix(0.4, 1.0, smoothstep(0.15, 0.65, arm.r));
  float occ = 1.0 - 0.9 * smoothstep(0.0, 1.0, vOcc);
  float ao = pow(arm.r, 1.8) * occ;
  float rough = clamp(arm.g, 0.4, 1.0);

  vec3 V = normalize(cameraPosition - vWp);
  float h = vWp.y;
  // less sky reaches the bottom of a narrow gorge
  float skyVis = mix(0.3, 1.0, smoothstep(-4.0, 150.0, h));
  vec3 light = uSkyCol * (0.5 + 0.5 * N.y) * skyVis * ao;
  // overcast key from above / down the gorge
  vec3 Nk = normalize(mix(N0, N, 0.9));
  float nl = max(dot(Nk, uKeyDir), 0.0);
  // the same overcast, weaker, from the other side: the shadowed wall keeps its strata instead of going flat black
  float nl2 = max(dot(Nk, vec3(-uKeyDir.x, uKeyDir.y, uKeyDir.z)), 0.0);
  light += uKeyCol * (nl + nl2 * 0.65) * mix(0.6, 1.0, ao) * skyVis;
  // lava under-glow: floor bounce that fades with height, stronger deeper in the gorge
  float deep = smoothstep(18.0, 140.0, -vWp.z);
  float bounce = exp(-max(h, 0.0) / uBounceH) * (0.35 + 0.65 * clamp(0.55 - N.y, 0.0, 1.0)) * (0.15 + 0.85 * deep);
  vec3 lava = uLavaCol * bounce * uBounce;
  // the lava fall lights the rock around it and the pool at its foot
  vec2 fd2 = vWp.xz - uFall.xy;
  float fAbove = max(h - uFall.z, 0.0);
  float fdist = sqrt(dot(fd2, fd2) + fAbove * fAbove * 3.0);
  float pool = exp(-length(vec3(fd2.x, h * 1.5, fd2.y)) / 4.5);
  lava += uLavaCol * uFall.w * (exp(-fdist / 3.0) * 0.7 + pool) * (0.85 + 0.15 * sin(uTime * 2.1 + h * 0.4));
  for (int i = 0; i < 4; i++) {
    vec3 L = uLp[i].xyz - vWp;
    float d2 = dot(L, L);
    L *= inversesqrt(d2);
    lava += uLavaCol * uLp[i].w * (max(dot(N, L), 0.0) * 0.85 + 0.15) / (1.0 + d2);
  }
  light += lava * uLavaBoost * ao;
  // lightning
  vec3 Lf = normalize(uFlashPos - vWp);
  light += uFlashCol * uFlash * (max(dot(N, Lf), 0.0) * 0.6 + 0.06) * mix(0.4, 1.0, skyVis);
  vec3 col = alb * light;
  // soft wet sheen on the key and the flash
  vec3 H = normalize(uKeyDir + V + vec3(0.0, 1e-4, 0.0));
  float spec = pow(max(dot(N, H), 0.0), mix(64.0, 8.0, rough)) * (1.0 - rough) * 0.3;
  vec3 Hf = normalize(Lf + V + vec3(0.0, 1e-4, 0.0));
  float specF = pow(max(dot(N, Hf), 0.0), mix(64.0, 8.0, rough)) * (1.0 - rough);
  col += (uKeyCol * spec + uFlashCol * uFlash * specF * 0.6) * ao;
  // rim: cold sky light grazing the crests and ledge tops (separates them from the sky and the haze);
  // a warm one from the glowing gorge behind on near silhouettes (ribs, boulders)
  float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  col += uRimCol * fres * smoothstep(0.25, 0.75, N0.y) * (0.25 + 0.75 * skyVis) * occ;
  col += vec3(0.7, 0.16, 0.08) * uBackRim * uLavaBoost * fres * max(dot(N0, normalize(vec3(0.0, 0.35, -1.0))), 0.0) * smoothstep(60.0, 8.0, dist);

  #if LAVA
    // glowing seams: molten rock showing along the undersides of the protruding beds, in patches low on
    // the walls mid-way down the gorge (the near walls stay black like cooled basalt); the heat flows along
    float ls = smoothstep(0.3, 0.85, vSeam);
    float segs = smoothstep(0.42, 0.68, vnoise(vec2(-vWp.z * 0.22 + vWp.x * 0.05, h * 0.35)));
    float patchA = smoothstep(0.5, 0.74, vnoise(vec2(vWp.z * 0.011 + vWp.x * 0.004, h * 0.02) + 3.1));
    float zone = (1.0 - smoothstep(3.0, 36.0, h)) * smoothstep(45.0, 110.0, -vWp.z);
    float crack = pow(clamp(1.0 - arm.r, 0.0, 1.0), 1.5);
    float crev = pow(1.0 - ao, 3.0) * exp(-max(h, 0.0) / 4.0) * smoothstep(0.5, 0.78, vnoise(vWp.xz * 0.04 + 7.0)) * smoothstep(40.0, 100.0, -vWp.z);
    float flow = 0.45 + 0.75 * vnoise(vec2(vWp.z * 0.18 + vWp.x * 0.05 + uTime * 0.35, h * 0.3));
    float pulse = 0.85 + 0.15 * sin(uTime * 1.3 + vWp.z * 0.05);
    col += uLavaCol * (ls * segs * patchA * zone * (0.5 + 3.0 * crack) + crev * 1.2) * flow * pulse * uLavaBoost * uSeams;
  #endif
  #if GROUND
    // floor cracks: faint embers in the rubble, hotter further down the gorge
    // soft ~0.5 m bands of heat in a few patches, fading with distance before they alias
    float gz = smoothstep(25.0, 140.0, -vWp.z) * (1.0 - smoothstep(170.0, 360.0, dist));
    float gn = fbm4(vWp.xz * 0.12);
    float gline = 1.0 - smoothstep(0.0, 0.035, abs(gn - 0.5));
    float gpatch = smoothstep(0.68, 0.88, vnoise(vWp.xz * 0.025 + 11.0));
    float gflow = 0.5 + 0.6 * vnoise(vWp.xz * 0.3 + uTime * 0.25);
    col += uLavaCol * (gline * gpatch * 1.6 + pow(1.0 - ao, 3.0) * gpatch * 0.8) * gz * gflow * uLavaBoost * uSeams * smoothstep(0.86, 0.97, N0.y);
  #endif

  col = applyFog(col, vWp);
  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,oo=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,ao=`
uniform vec3 uSkyDark;
uniform vec3 uSkyMid;
uniform vec3 uSkyHi;
${ee}
varying vec3 vDir;
${we}
void main() {
  vec3 d = normalize(vDir);
  float hy = max(d.y, 0.0);
  // project onto a low cloud deck: billows shrink toward the horizon, so the deck reads as receding
  vec2 uv = d.xz / (hy + 0.1) * 1.5;
  float t = uTime;
  vec2 q = uv + vec2(t * 0.02, -t * 0.035);
  // one gentle domain warp that drifts against the wind: the masses churn and fold slowly
  vec2 w1 = vec2(fbm3(q * 0.55 + vec2(0.0, t * 0.05)), fbm3(q * 0.55 + vec2(5.2, 1.3) - t * 0.04));
  vec2 qw = q + 0.45 * w1;
  // billow noise (|2n - 1| octaves): rounded cumulus lumps divided by sharp dark creases
  float n = cloudBillow(qw);
  // light from high behind the camera: compare with a sample nudged toward the light
  float n2 = cloudBillow(qw + vec2(0.0, 0.07));
  float dens = smoothstep(0.22, 0.62, n);
  float lit = clamp((n - n2) * 5.0 + 0.45, 0.0, 1.0);
  // dark undersides, cold silver on the lit sides of the billows, the creases between them darkest
  vec3 col = mix(uSkyMid, uSkyDark, dens * 0.8);
  col += uSkyHi * pow(lit, 2.0) * (0.15 + 0.85 * dens) * 0.9;
  col *= 0.55 + 0.45 * smoothstep(0.05, 0.3, n);
  // a brighter, colder break in the overcast low over the far gorge, where the eye is drawn
  col += uSkyHi * 0.55 * exp(-pow((d.x - 0.08) * 3.0, 2.0)) * smoothstep(0.24, 0.05, hy) * (1.0 - 0.55 * dens);
  // the zenith sinks into darkness
  col *= mix(0.55, 1.0, smoothstep(0.6, 0.15, hy));
  // lightning lights the cloud deck from inside: the billows nearest the strike glow first (kept an
  // in-cloud flicker, never a camera flash)
  vec3 fdir = normalize(uFlashPos - cameraPosition);
  float fd = max(dot(d, fdir), 0.0);
  col += min(uFlashCol * uFlash * (pow(fd, 24.0) * 0.6 + pow(fd, 6.0) * 0.15 + 0.03) * (0.25 + dens * 1.2 + lit * 0.6), vec3(0.25));
  // towards the horizon the sky sinks into the haze
  vec3 hz = mix(uFogLow, uFogHigh, 0.75) + uFlashCol * uFlash * 0.06;
  col = mix(hz, col, smoothstep(0.0, 0.1, d.y));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Ve=`
varying vec2 vUv;
varying vec3 vWp;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWp = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,no=`
${ee}
varying vec2 vUv;
varying vec3 vWp;
${we}
${ze}
void main() {
  float x = vUv.x * 2.0 - 1.0;
  float y = vUv.y;
  float wn = 0.5 + 0.8 * vnoise(vec2(y * 13.0, 2.3));
  float wob = (vnoise(vec2(y * 5.0, 7.1 + uTime * 0.15)) - 0.5) * 0.5;
  float across = abs(x - wob) / wn;
  float stream = fbm4(vec2(vUv.x * 3.0, y * 8.0 - uTime * 0.8));
  // cooling crust: dark streaks that slide down slower than the melt
  float crust = smoothstep(0.52, 0.72, fbm3(vec2(vUv.x * 4.0 + 3.0, y * 15.0 - uTime * 0.45)));
  float core = 1.0 - smoothstep(0.2, 0.85, across);
  float heat = core * (0.5 + 0.6 * stream) * (1.0 - 0.8 * crust);
  float halo = exp(-across * 2.2) * 0.12;
  float lip = exp(-y * 22.0) * core * 0.6;
  vec3 col = mix(uLavaCol * 1.1, vec3(1.0, 0.45, 0.12) * 1.5, smoothstep(0.5, 1.1, heat)) * heat + uLavaCol * (halo + lip);
  col *= uLavaBoost * smoothstep(0.0, 0.03, y);
  float dist;
  float f = fogAmount(vWp, dist);
  col *= 1.0 - f * 0.85;
  // kept moderate: the stream is only a few pixels wide, and the bloom would blow it up into a lamp
  gl_FragColor = vec4(min(col, vec3(1.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,so=`
uniform vec3 uBase;
${ee}
varying vec3 vWp;
varying vec3 vN;
varying float vOcc;
varying float vSeam;
${we}
${ze}
void main() {
  float h = vWp.y;
  vec3 c = uBase * (0.6 + 0.8 * fbm3(vec2(vWp.x * 0.04, h * 0.07)));
  c += vec3(0.6, 0.12, 0.06) * 0.06 * uLavaBoost * exp(-max(h, 0.0) / 30.0);
  c += uFlashCol * uFlash * 0.03;
  // fogged short of the sky colour, so each plane still reads as a silhouette against the clouds
  float dist;
  float f = fogAmount(vWp, dist);
  c = mix(c, fogColor(vWp, dist), f * mix(0.72, 0.93, smoothstep(400.0, 1100.0, dist)));
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,ro=`
uniform float uBolt;
${ee}
varying vec2 vUv;
varying vec3 vWp;
void main() {
  float a = abs(vUv.x);
  float core = 1.0 - smoothstep(0.0, 0.32, a);
  float glow = pow(1.0 - a, 3.0) * 0.35;
  vec3 col = uFlashCol * (core * 6.0 + glow * 2.0) * uBolt * vUv.y;
  gl_FragColor = vec4(min(col * 0.75, vec3(4.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,lo=`
uniform sampler2D tPuff;
uniform float uOpacity;
uniform float uSpeed;
uniform float uSeed;
${ee}
varying vec2 vUv;
varying vec3 vWp;
${we}
${ze}
void main() {
  vec2 uv = vUv;
  float a1 = texture2D(tPuff, uv * vec2(1.0, 0.8) + vec2(uTime * uSpeed + uSeed, 0.0)).a;
  float a2 = texture2D(tPuff, uv * vec2(1.6, 1.1) + vec2(-uTime * uSpeed * 0.7 + uSeed * 1.7, 0.31)).a;
  float edge = smoothstep(0.0, 0.25, uv.x) * (1.0 - smoothstep(0.75, 1.0, uv.x)) * smoothstep(0.0, 0.35, uv.y) * (1.0 - smoothstep(0.45, 1.0, uv.y));
  float dist = length(vWp - cameraPosition);
  float near = smoothstep(4.0, 22.0, dist);
  float a = (a1 * 0.65 + a2 * 0.55) * a1 * edge * near * uOpacity;
  vec3 col = fogColor(vWp, dist) * 1.25 + uLavaCol * 0.05 * uLavaBoost * exp(-max(vWp.y, 0.0) / 6.0);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,io=`
attribute vec3 aBase;
attribute vec4 aSeed; // speed, phase, size, travel
uniform float uPx;
uniform float uDpr;
${ee}
varying float vAlpha;
varying float vHeat;
varying float vDist;
void main() {
  float life = fract(uTime * aSeed.x + aSeed.y);
  vec3 p = aBase;
  float ph = aSeed.y * 40.0;
  #if ASH
    p.y += aSeed.w * (1.0 - life);
    p.x += sin(uTime * 0.35 + ph) * 1.6 + life * 6.0;
    p.z += cos(uTime * 0.27 + ph) * 1.2;
    vAlpha = smoothstep(0.0, 0.12, life) * (1.0 - smoothstep(0.85, 1.0, life));
    vHeat = 0.0;
  #else
    p.y += aSeed.w * life;
    float tw = life * life;
    p.x += sin(uTime * 0.9 + ph) * 1.4 * tw + sin(uTime * 3.1 + ph * 1.7) * 0.25 * life + life * 3.5;
    p.z += cos(uTime * 0.7 + ph * 1.3) * 1.1 * tw;
    vAlpha = smoothstep(0.0, 0.05, life) * pow(1.0 - life, 1.4) * (0.7 + 0.3 * sin(uTime * 14.0 + ph));
    vHeat = 1.0 - life;
  #endif
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vDist = -mv.z;
  // nothing right in front of the lens (it would read as bokeh / lens dust)
  vAlpha *= smoothstep(4.0, 9.0, vDist);
  float size = aSeed.z * uPx / max(vDist, 0.5);
  // keep tiny points from shimmering: below ~1.2 px they fade instead of shrinking
  vAlpha *= clamp(size / 1.2, 0.0, 1.0);
  #if ASH
    gl_PointSize = clamp(size, 1.2, 3.0 * uDpr);
  #else
    // a little taller than wide: the fragment shader draws a short streak along the rise
    gl_PointSize = clamp(size * 2.2, 1.2, 4.0 * uDpr);
  #endif
  gl_Position = projectionMatrix * mv;
}
`,co=`
${ee}
varying float vAlpha;
varying float vHeat;
varying float vDist;
void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  #if !ASH
    c.x *= 2.6; // a sharp streak, not a disc
  #endif
  float r = dot(c, c);
  if (r > 1.0) discard;
  float fall = exp(-r * 3.5);
  float fog = exp(-vDist * 0.0065);
  #if ASH
    vec3 col = vec3(0.05, 0.048, 0.046) + uFlashCol * uFlash * 0.12 + uLavaCol * 0.015;
    gl_FragColor = vec4(col, fall * vAlpha * 0.55 * fog);
  #else
    vec3 col = mix(uLavaCol * 2.2, vec3(1.0, 0.72, 0.32) * 4.0, vHeat * vHeat) * uLavaBoost;
    // capped: a single over-bright pixel turns into a square block in the low bloom mips
    gl_FragColor = vec4(min(col * fall * vAlpha * fog, vec3(2.5)), 1.0);
  #endif
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,uo={uniforms:{tDiffuse:{value:null},uTime:{value:0},uGrain:{value:.045},uVignette:{value:.9},uAspect:{value:1.6}},vertexShader:`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,fragmentShader:`
uniform sampler2D tDiffuse;
uniform float uTime;
uniform float uGrain;
uniform float uVignette;
uniform float uAspect;
varying vec2 vUv;
float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
void main() {
  vec4 c = texture2D(tDiffuse, vUv);
  vec2 q = (vUv - 0.5) * vec2(uAspect, 1.0);
  float v = 1.0 - smoothstep(0.35, 1.15, length(q) * uVignette);
  c.rgb *= mix(0.42, 1.0, v);
  float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  // split tone: the shadows lean cold, and the black floor lifts a touch so the darks never clip
  c.rgb *= mix(vec3(0.92, 0.97, 1.06), vec3(1.0), smoothstep(0.0, 0.15, l));
  c.rgb = c.rgb * 0.985 + vec3(0.012, 0.014, 0.017);
  float g = h(gl_FragCoord.xy + fract(uTime * 7.13) * 917.0) - 0.5;
  // grain is strongest in the dark mid-tones, as on film; light areas (the sky) stay clean
  c.rgb += g * uGrain * (0.35 + 0.65 * (1.0 - abs(l * 2.0 - 1.0))) * mix(1.0, 0.35, smoothstep(0.2, 0.45, l));
  gl_FragColor = c;
}
`},fo="/media/canyon",po=12,vo=50,L=(a,o,e)=>new Wt(a,o,e),mo=a=>1-Math.pow(1-Math.min(1,Math.max(0,a)),3);async function So(a,o){const e=o.phone||Se.get()==="low",t=new kt({canvas:a,antialias:!1,alpha:!1,powerPreference:"high-performance"});t.outputColorSpace=ot,t.toneMapping=zt,t.toneMappingExposure=1.35,t.setClearColor(328708,1);const r=[],n=i=>(r.push(i),i),s=()=>new Promise(i=>setTimeout(i,0)),p=new At,v=Math.min(8,t.capabilities.getMaxAnisotropy()),u=async(i,g)=>{const N=n(await p.loadAsync(`${fo}/${i}.webp`));return N.wrapS=N.wrapT=pt,N.anisotropy=v,g&&(N.colorSpace=ot),N},[c,x,w,b,S,z]=await Promise.all([u("cliff/diff",!0),u("cliff/nor",!1),u("cliff/arm",!1),u("ground/diff",!0),u("ground/nor",!1),u("ground/arm",!1)]),m=[new q,new q,new q,new q],d={uTime:{value:0},uFlash:{value:0},uFlashPos:{value:new C(0,260,-380)},uFlashCol:{value:L(.62,.7,1)},uLavaBoost:{value:1},uLavaCol:{value:L(1,.22,.04)},uLp:{value:m},uSkyCol:{value:L(.032,.035,.045)},uKeyDir:{value:new C(-.35,.75,.55).normalize()},uKeyCol:{value:L(.7,.74,.86)},uRimCol:{value:L(.08,.09,.11)},uFogLow:{value:L(.1,.058,.05)},uFogHigh:{value:L(.062,.064,.074)},uFogDensity:{value:.005},uFogFall:{value:.012},uHaze:{value:.0011},uGroundFog:{value:.75},uGroundFogCol:{value:L(.068,.058,.058)},uFall:{value:new q(0,-112,34,0)}},f=i=>n(new oe({vertexShader:lt,fragmentShader:to,defines:{LAVA:i.lava?1:0,GROUND:i.ground?1:0},side:_e,uniforms:{...d,tDiff:{value:i.diff},tNor:{value:i.nor},tArm:{value:i.arm},uScale:{value:i.scale},uTint:{value:i.tint},uTintFar:{value:i.tintFar},uSat:{value:i.sat},uNormal:{value:i.normal},uBounce:{value:i.bounce??.22},uBounceH:{value:i.bounceH??26},uSeams:{value:i.seams??1},uDetail:{value:i.detail??0},uBackRim:{value:i.backRim??0}}})),l=f({diff:c,nor:x,arm:w,scale:1/7,tint:L(.17,.17,.18),tintFar:L(.95,.56,.46),sat:.2,normal:1.6,lava:!0,bounce:.3,bounceH:12,detail:1/2.5}),h=f({diff:c,nor:x,arm:w,scale:1/22,tint:L(.4,.36,.35),tintFar:L(.75,.5,.44),sat:.35,normal:1.2,lava:!1,bounceH:14}),y=f({diff:b,nor:S,arm:z,scale:1/3.2,tint:L(.15,.145,.145),tintFar:L(.42,.3,.28),sat:.3,normal:1.4,lava:!1,ground:!0,bounce:.3,bounceH:12}),M=f({diff:c,nor:x,arm:w,scale:1/2.6,tint:L(.24,.24,.25),tintFar:L(.6,.42,.38),sat:.3,normal:1.4,lava:!1,bounce:.3,bounceH:12,backRim:.1}),F=f({diff:c,nor:x,arm:w,scale:1/1.6,tint:L(.3,.28,.28),tintFar:L(.3,.28,.28),sat:.3,normal:2,lava:!1,bounce:.2,bounceH:12,backRim:.3}),D=new Nt,A=new Dt(52,1,.3,2400);await s();const P=(i,g)=>(i.renderOrder=g,D.add(i),i),R=Jt(1,100,135),E=22;Yt(R,E+.5,4);const re=e?190:300,X=e?110:170;for(const i of[-1,1])P(new I(n(nt(i,{cols:re,rows:X,d0:-60,d1:760})),l),-1),await s(),P(new I(n(nt(i,{cols:e?80:120,rows:e?50:70,d0:40,d1:1100,back:60,heightScale:1.8})),h),1),await s();P(new I(n(qt(e?90:140,e?170:260,-60,900)),y),0),await s();const xe=n(new oe({vertexShader:lt,fragmentShader:so,uniforms:{...d,uBase:{value:L(.03,.026,.026)}}}));[[430,260,70,150,3.1],[560,340,100,210,7.7],[760,460,140,290,12.3],[1e3,620,190,380,17.9]].forEach(([i,g,N,k,T],_)=>P(new I(n($t(i,g,N,k,T)),xe),4+_));const Ue=e?260:620;for(let i=0;i<3;i++){const g=new at(n(st(i*13.7+2,e?2:3)),M,Ue);Zt(g,Math.round(Ue*(i===0?1:.6)),101+i*7),P(g,-2)}{const i=e?700:1600,g=new at(n(st(41.3,1)),M,i);Kt(g,i,211),P(g,-2)}await s(),P(new I(n(rt({start:new C(3.6,-.2,-6),end:new C(12,.2,-25),side:1,ribs:14,size:1.25,seed:7})),F),-3),P(new I(n(rt({start:new C(-4.2,-.2,-7),end:new C(-12.5,0,-22),side:-1,ribs:11,size:1.05,seed:23})),F),-3),await s();const ye=new I(n(new Ct(2e3,48,24)),n(new oe({vertexShader:oo,fragmentShader:ao,side:Pt,depthWrite:!1,depthTest:!0,uniforms:{...d,uSkyDark:{value:L(.02,.021,.025)},uSkyMid:{value:L(.08,.083,.095)},uSkyHi:{value:L(.19,.2,.23)}}})));ye.renderOrder=10,ye.frustumCulled=!1,D.add(ye);const ht=n(new oe({vertexShader:Ve,fragmentShader:no,uniforms:{...d},transparent:!0,depthWrite:!1,blending:Be,side:_e})),le=Qt(1,R,E,1.7);n(le.geo),D.add(new I(le.geo,ht)),d.uFall.value.set(le.x,le.z,E,9);const Ge=le.foot-2,Oe=[new q(Ge,1.2,-R+1.5,60),new q(le.x-2.5,E*.6,-R+1.5,14),new q(V(215)-3,1,-215,420),new q(V(360)+5,1,-360,900)],gt=n(ho(128)),wt=n(new Lt(1,1)),K=se(5),Ee=e?6:11;for(let i=0;i<Ee;i++){const g=18+Math.pow(i/Ee,1.3)*300+K()*12,N=40+g*.25+K()*25,k=new I(wt,n(new oe({vertexShader:Ve,fragmentShader:lo,transparent:!0,depthWrite:!1,uniforms:{...d,tPuff:{value:gt},uOpacity:{value:.42+K()*.22},uSpeed:{value:.006+K()*.008},uSeed:{value:K()*10}}})));k.scale.set(N,7+K()*7,1),k.position.set(V(g)+(K()-.5)*10,2+K()*3,-g),k.renderOrder=2,D.add(k)}const Ie={value:800},je={value:1},Ye=(i,g,N)=>{const k=se(N),T=new Float32Array(i*3),_=new Float32Array(i*4);for(let ue=0;ue<i;ue++)if(g){const fe=8+k()*110;T.set([V(fe)+(k()-.5)*2*(Q(1,fe)+6),k()*3,-fe],ue*3),_.set([.012+k()*.02,k(),.02+k()*.03,25+k()*30],ue*4)}else{const fe=k()<.4,Me=fe?R-8+k()*14:14+Math.pow(k(),.7)*300,Mt=Q(k()<.5?-1:1,Me),tt=fe?Ge+1-k()*7:V(Me)+(k()-.5)*2*Mt;T.set([tt,ke(tt,-Me)-.3,-Me],ue*3),_.set([.06+k()*.1,k(),.02+k()*.04,6+Math.pow(k(),2)*30],ue*4)}const te=n(new J);te.setAttribute("position",new ne(T,3)),te.setAttribute("aBase",new ne(T,3)),te.setAttribute("aSeed",new ne(_,4));const Te=new Rt(te,n(new oe({vertexShader:io,fragmentShader:co,defines:{ASH:g?1:0},uniforms:{...d,uPx:Ie,uDpr:je},transparent:!0,depthWrite:!1,blending:g?Ht:Be})));Te.frustumCulled=!1,Te.renderOrder=3,D.add(Te)},$e=Se.particles();Ye(Math.round((e?600:1500)*$e),!1,31),Ye(Math.round((e?260:600)*$e),!0,47);const qe={value:0},xt=n(new oe({vertexShader:Ve,fragmentShader:ro,uniforms:{...d,uBolt:qe},transparent:!0,depthWrite:!1,blending:Be,side:_e})),O=new I(new J,xt);O.frustumCulled=!1,O.visible=!1,O.renderOrder=1,D.add(O);const H=e?null:new Ut(t);let j=null,ie=null;if(H){H.addPass(new Gt(D,A)),j=new Ot(new pe(256,256),.65,.35,.9),[3,5,7,9,11].forEach((g,N)=>{const k=g/2.6;j.separableBlurMaterials[N].uniforms.gaussianCoefficients.value=Array.from({length:g},(T,_)=>Math.exp(-.5*_*_/(k*k)))});const i=j.setSize.bind(j);j.setSize=(g,N)=>i(Math.max(1,Math.round(g/1.5)),Math.max(1,Math.round(N/1.5))),H.addPass(j),H.addPass(new Et),ie=new It(uo),H.addPass(ie)}let Y=1,$=1,me=1,Ae=o.phone;const Xe=()=>{Y=Math.max(1,a.clientWidth),$=Math.max(1,a.clientHeight),Ae=Y<900&&$>Y,me=Math.min(Se.dpr(e?1.25:1.5),Math.sqrt(28e5/(Y*$))),t.setPixelRatio(me),t.setSize(Y,$,!1),H&&(H.setPixelRatio(me),H.setSize(Y,$)),A.aspect=Y/$,A.fov=Ae?64:Y/$<1.3?58:50,A.updateProjectionMatrix(),Ie.value=$*me/(2*Math.tan(de.degToRad(A.fov/2))),je.value=me,ie&&(ie.uniforms.uAspect.value=Y/$)};Xe();const W=se(77);let Ne=[],Ke=3.5+W()*3,Ze=0,Je=-100;const Qe=(i,g)=>{const N=(W()-.5)*220,k=-300-W()*260;d.uFlashPos.value.set(N,230+W()*80,k);const T=g?.75:.65+W()*.4;if(Ne=[{t0:i,a:1*T},{t0:i+.07+W()*.06,a:(.35+W()*.4)*T},{t0:i+.2+W()*.12,a:(.6+W()*.5)*T}],W()<.4&&Ne.push({t0:i+.5+W()*.3,a:(.3+W()*.3)*T}),g||W()<.5){const _=-330-W()*120,te=V(-_)*.6+de.clamp(N*.12,-18,18)+(W()-.5)*10;O.geometry.dispose(),O.geometry=eo(W,new pe(te+(W()-.5)*40,330),new pe(te+(W()-.5)*20,10+W()*30),_,1.5),O.visible=!0,Ze=i+.75}Ke=i+5+W()*5},yt=i=>{let g=0;for(const N of Ne){const k=i-N.t0;k<0||(g+=N.a*Math.min(1,k/.015)*Math.exp(-k*13))}return g},U={x:0,y:0,sx:0,sy:0};let be=0,De=-1,Ce=!1;const ce=new C,et=new C,Pe=(i,g)=>{const N=mo(i);ce.set(0,de.lerp(4.5,3,N),de.lerp(45,4,N)),ce.x+=Math.sin(g*.21)*.35+U.sx*1.4,ce.y+=Math.sin(g*.37+1.1)*.12-U.sy*.5,ce.z+=Math.sin(g*.13)*.4,et.set(6+U.sx*9+Math.sin(g*.11)*2,(Ae?vo:po)+de.lerp(6,0,N)-U.sy*6,-220),A.position.copy(ce),A.lookAt(et),ye.position.copy(ce)},Le=(i,g,N)=>{d.uTime.value=i,d.uFlash.value=g,d.uLavaBoost.value=N;const k=.88+.12*G(i*1.7,3.3,2)*2;m.forEach((T,_)=>T.copy(Oe[_]).setW(Oe[_].w*(_===0?k:1)))},We=()=>{H&&j&&ie?(j.enabled=Se.get()==="high",ie.uniforms.uTime.value=d.uTime.value,H.render()):t.render(D,A)},bt=(i,g)=>{const N=De<0?.016:Math.min(.1,g-De);De=g,be+=(i-be)*(1-Math.exp(-N*3.5)),U.sx+=(U.x-U.sx)*(1-Math.exp(-N*2.2)),U.sy+=(U.y-U.sy)*(1-Math.exp(-N*2.2)),Ce&&(Ce=!1,Je=g,Qe(g+.15,!0)),g>=Ke&&Qe(g,!1);const k=yt(g);O.visible&&(qe.value=Math.min(1.4,k*1.3),g>Ze&&(O.visible=!1));const T=g-Je,_=1+(T>=0?1.3*Math.min(1,T/.35)*Math.exp(-Math.max(0,T-.35)*.7):0);Le(g,k,_),Pe(be,g),We()};return Pe(1,0),Le(0,0,1),t.compile(D,A),We(),{render:bt,resize:Xe,post:!!H,setPointer(i,g=0){U.x=i??0,U.y=i===null?0:g},flare(){Ce=!0},still(){be=1,Le(14,0,1),Pe(1,0),O.visible=!1,We()},dispose(){O.geometry.dispose(),H?.dispose(),j?.dispose(),r.forEach(i=>i.dispose()),t.dispose(),t.forceContextLoss()}}}function ho(a){const o=new Uint8Array(a*a*4),e=4;for(let r=0;r<a;r++)for(let n=0;n<a;n++){const s=n/a,p=r/a,v=G(s*e,p*e,5),u=G((s-1)*e,p*e,5),c=G(s*e,(p-1)*e,5),x=G((s-1)*e,(p-1)*e,5),w=(v*(1-s)+u*s)*(1-p)+(c*(1-s)+x*s)*p,b=(r*a+n)*4;o[b]=o[b+1]=o[b+2]=255,o[b+3]=Math.min(255,Math.max(0,(w-.3)*2.4)*255)}const t=new Tt(o,a,a,_t);return t.wrapS=t.wrapT=pt,t.magFilter=Bt,t.minFilter=Vt,t.generateMipmaps=!0,t.needsUpdate=!0,t}export{So as createCanyonEngine};
