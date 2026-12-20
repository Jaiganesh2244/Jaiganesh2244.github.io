import{d as vo,a9 as mo,U as fo,aa as po,L as Be,S as Bt,W as ho,O as Wt,c as he,M as Ot,P as $t,V as Ee,b as ee,l as go,o as zt,p as de,r as It,Y as K,Z as ge,X as Ht,ab as Xt,ac as Kt,_ as Zt,ad as xo}from"./three.module-K3cnTwG0.js";import{c as Vt,R as Nt}from"./index-d7zZdnMs.js";import"./stack-BhK2dIIr.js";import"./motion-CtuRN944.js";const _=1536,Z=864,T={x:768,y:597},R={h:213,feet:599,depth:.57,eyes:[[.464,.907],[.536,.907]]},E={h:465,k:.9,jaw:.485,jawY:352,x:768,depth:.42,eyes:[[.349,.729],[.636,.726]],aspect:1024/1536},l=(m,f,c)=>{const y=Math.min(1,Math.max(0,(c-m)/(f-m)));return y*y*(3-2*y)},Pe=m=>Math.min(1,Math.max(0,m)),_e=m=>{const f=Pe(m);return f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2},re=(m,f,c)=>m<f?0:Math.exp(-(m-f)/c),H=`
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.-2.*f);
  return mix(mix(hash12(i), hash12(i+vec2(1,0)), u.x), mix(hash12(i+vec2(0,1)), hash12(i+vec2(1,1)), u.x), u.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < OCT; i++){ s += a * vnoise(p); p = mat2(1.6,1.2,-1.2,1.6) * p; a *= .5; } return s; }
`,Yt=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,yo=`
precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes;      // viewport px
uniform vec2 uC;        // camera centre (plate px)
uniform float uS;       // base scale (screen px per plate px)
uniform float uDolly;   // extra scale per unit depth
uniform vec2 uOff;      // parallax offset per unit depth (screen px)
uniform float uTime, uDread, uRune, uWave, uFlash, uDim, uRays, uBlur;
varying vec2 vUv;
${H}
// Blender plate v2 (2026-12-17): horizon at .254 of the frame, the circle's back edge at .5, the figure's feet at .69.
float depthAt(float v){ return v < .254 ? 0. : v < .5 ? mix(.05, .3, (v - .254) / .246) : mix(.3, 1., (v - .5) / .5); }
vec2 toPlate(vec2 s, float d){ float k = uS * (1. + uDolly * d); return vec2(uC.x + (s.x - uOff.x * d) / k, uC.y - (s.y - uOff.y * d) / k); }
void main(){
  vec2 s = (vUv - .5) * uRes;               // screen px from centre, y up
  vec2 p = toPlate(s, .3);
  for (int i = 0; i < 3; i++) p = toPlate(s, depthAt(p.y / ${Z}.));
  vec2 uv = p / vec2(${_}., ${Z}.);
  float v = uv.y;
  float sky = 1. - smoothstep(.36, .50, v);
  // Storm clouds drift (only where it is sky).
  vec2 w = vec2(fbm(uv * vec2(3., 5.) + vec2(uTime * .025, 0.)), fbm(uv * vec2(3., 5.) + vec2(7.3, uTime * .02))) - .5;
  vec2 tuv = clamp(uv + w * .010 * sky, vec2(.001), vec2(.999));
  // Focus is on the figure: the arena behind softens as the camera pushes in (a lens, not a blur filter).
  vec2 tp = vec2(tuv.x, 1. - tuv.y);
  vec2 bl = uBlur * (1. - smoothstep(.55, .75, v)) / vec2(${_}., ${Z}.);
  vec3 col = texture2D(uTex, tp).rgb * .36
    + (texture2D(uTex, tp + bl * vec2(1.2, .4)).rgb + texture2D(uTex, tp + bl * vec2(-1.1, .6)).rgb
     + texture2D(uTex, tp + bl * vec2(.4, -1.2)).rgb + texture2D(uTex, tp + bl * vec2(-.5, -1.)).rgb) * .16;
  float red = col.r - max(col.g, col.b);
  float floorM = smoothstep(.52, .60, v);
  // Lightning painted in the sky flares on the strikes; the whole sky lifts a little.
  float bolt = smoothstep(.12, .35, red) * smoothstep(.3, .75, col.r) * sky;
  col += bolt * uFlash * vec3(.9, .95, 1.1) + sky * uFlash * vec3(.07, .08, .1); // cold lightning
  // Rune circle + hot cracks: glow, a slow pulse running outward, and the shock ring.
  float rune = smoothstep(.06, .26, red) * floorM;
  vec2 dq = (uv - vec2(${T.x/_}, ${T.y/Z})) * vec2(1., 2.7);
  float dist = length(dq);
  float beat = .75 + .25 * sin(uTime * 1.7 - dist * 14.);
  col += col * rune * uRune * beat * .95;
  float ring = exp(-pow((dist - uWave * 1.15) * 7., 2.)) * step(.001, uWave) * (1. - smoothstep(.8, 1., uWave));
  col += ring * (rune * vec3(1.3, .62, .3) + floorM * vec3(.18, .1, .05));
  // God rays shimmer (the plate has them painted; this makes them breathe).
  vec2 rd = uv - vec2(.49, -.08);
  float ang = atan(rd.x, rd.y);
  float rays = pow(vnoise(vec2(ang * 34., uTime * .25)), 3.) * smoothstep(.75, .05, length(rd)) * smoothstep(.45, .15, abs(ang));
  col += vec3(.75, .72, .8) * rays * uRays * .22 * (1. - floorM * .7);
  // The storm takes hold: a darker, redder grade.
  col = mix(col, col * vec3(.84, .9, 1.) - .01, uDread * .6); // the storm takes hold: darker, colder
  // Edge of the plate: fade out rather than smear.
  float edge = smoothstep(-.02, .01, uv.x) * smoothstep(1.02, .99, uv.x) * smoothstep(1.03, .99, uv.y);
  col *= edge;
  col *= mix(1., .16, uDim);
  gl_FragColor = vec4(max(col, 0.), 1.);
}
`,wo=`
precision highp float;
uniform sampler2D uTex;
uniform float uTime, uForm, uIgnite, uLava, uDim, uFog, uWave, uGone, uRimAmt;
uniform sampler2D uSmokeV;
varying vec2 vUv;
${H}
void main(){
  vec2 uv = vUv;
  float t = uTime;
  float head = smoothstep(.48, .74, uv.y);
  float neck = smoothstep(.78, .3, uv.y);
  // Alive: the head sways and bobs on its neck, the neck ripples upward.
  uv.x += (sin(t * .55) * .013 + sin(t * 1.27 + .6) * .004) * head;
  uv.y += sin(t * .83 + 1.1) * .006 * head;
  uv.x += sin(uv.y * 7. + t * 1.15) * .007 * neck;
  // Smoke: heavy churning while it forms, settling into a slow drift at the edges once formed.
  vec2 n = vec2(fbm(uv * vec2(4., 6.) + vec2(0., -t * .22)), fbm(uv * vec2(4., 6.) + vec2(5.2, -t * .17))) - .5;
  vec4 c0 = texture2D(uTex, uv);
  float edge = 1. - smoothstep(.5, 1., c0.a);
  float churn = (1. - uForm) * .07;
  uv += n * (.004 + churn + .03 * edge);
  vec4 c = texture2D(uTex, uv);
  // Storm light from the upper right catches the smoke's edges.
  float ax = texture2D(uTex, uv + vec2(.006, 0.)).a - texture2D(uTex, uv - vec2(.006, 0.)).a;
  float ay = texture2D(uTex, uv + vec2(0., .004)).a - texture2D(uTex, uv - vec2(0., .004)).a;
  float rim = clamp(-ax * .7 - ay * .7, 0., 1.);
  // The condensing front.
  float nz = fbm(uv * vec2(4., 6.) + vec2(0., -t * .45));
  float front = mix(.05, 1.25, uForm);
  float h = vUv.y + (nz - .5) * .32;
  float m = smoothstep(front, front - .2, h);
  float raw = smoothstep(front - .38, front, h) * (1. - step(.999, uForm));   // still smoke near the front
  // Lava veins ignite from the bottom up, then breathe.
  float red = c.r - max(c.g, c.b);
  float fl = mix(-.15, 1.2, uIgnite);
  float lava = smoothstep(.08, .32, red) * smoothstep(fl, fl - .12, h);
  float heat = .7 + .3 * sin(t * 2.3 - (1. - uv.y) * 9.) + .25 * fbm(uv * 12. - t * .3);
  // 2026-12-17: no painted lava, no glowing eyes — the art gives the form (its luminance, with the red
  // cracks read as shadow), real smoke footage gives the texture, moonlight rims the edges, and only a
  // faint warmth survives deep inside.
  float form = dot(c.rgb, vec3(.12, .62, .26));
  float sv = dot(texture2D(uSmokeV, fract(uv * vec2(1.1, .9) + vec2(t * .01, -t * .015))).rgb, vec3(.33));
  vec3 col = vec3(form) * vec3(.82, .86, .92) * (.62 + .75 * sv);
  col += vec3(.58, .64, .74) * rim * (.35 + uRimAmt * .4) * c.a;
  col += vec3(.55, .26, .1) * lava * uLava * heat * .12;
  col = mix(col, vec3(.03, .03, .035), raw * .85);
  col = mix(col, vec3(.08, .085, .095), uFog * .5);
  col *= mix(1., .22, uDim);
  // Only the neck rises out of the column; the art's coils and its cut edges melt into smoke.
  float keepLow = mix(smoothstep(.27, .1, abs(uv.x - .5) + (n.x) * .08), 1., smoothstep(.36, .54, vUv.y));
  float a = c.a * m * keepLow
    * smoothstep(.04, .3, vUv.y) * smoothstep(1., .93, vUv.y + n.x * .06)
    * smoothstep(0., .1, vUv.x + n.y * .08) * smoothstep(1., .9, vUv.x + n.y * .08);
  float dz = fbm(vUv * vec2(3., 5.) + vec2(0., -t * .15));
  a *= smoothstep(uGone * 1.2 - .14, uGone * 1.2, dz);
  gl_FragColor = vec4(col * a, a);
}
`,bo=`
precision highp float;
uniform sampler2D uTex;
uniform float uTime, uDim, uRim, uGone, uBack;
varying vec2 vUv;
${H}
void main(){
  vec2 uv = vUv;
  // The hem stirs in the wind.
  float hem = 1. - smoothstep(0., .16, uv.y);
  uv.x += (vnoise(vec2(uv.x * 9., uTime * .9)) - .5) * .018 * hem;
  vec4 c = texture2D(uTex, uv);
  float red = c.r - max(c.g, c.b);
  // Graded into the scene: cooler storm light from above, the serpent's red glow from behind on
  // every silhouette edge (alpha gradient), darker toward the feet where the fog sits.
  float ex = texture2D(uTex, uv + vec2(.012, 0.)).a - texture2D(uTex, uv - vec2(.012, 0.)).a;
  float ey = texture2D(uTex, uv + vec2(0., .006)).a - texture2D(uTex, uv - vec2(0., .006)).a;
  float sil = clamp(abs(ex) + max(ey, 0.) * .6, 0., 1.);
  vec3 col = c.rgb * vec3(.88, .82, .84) * mix(.62, 1., smoothstep(.0, .5, uv.y));
  col += c.rgb * smoothstep(.1, .4, red) * uRim * (.8 + .2 * sin(uTime * 2.));
  // 2026-12-17: no neon outline — the fire below lifts the silhouette's edge faintly, warm and low.
  col += vec3(.85, .5, .28) * sil * uBack * c.a * .22 * smoothstep(.9, .1, uv.y);
  // The art's glowing red eyes (and its red edge light) turn to shadow under the hood.
  float hot = smoothstep(.12, .38, red);
  col = mix(col, vec3(dot(col, vec3(.3, .59, .11))) * vec3(.6, .55, .52) * .55, hot);
  col += vec3(.55, .55, .62) * max(ey, 0.) * .35 * c.a;        // the light from above on the hood
  col *= mix(1., .2, uDim);
  float a = c.a * smoothstep(0., .015, vUv.y);
  float dz = fbm(vUv * vec2(4., 6.) + vec2(0., -uTime * .15));
  a *= smoothstep(uGone * 1.2 - .14, uGone * 1.2, dz);
  gl_FragColor = vec4(col * a, a);
}
`,ot=`
precision highp float;
uniform sampler2D uSmoke;
uniform float uTime, uAmt, uDim, uSeed, uFlip, uHeat, uRise, uGone;
varying vec2 vUv;
${H}
float smp(vec2 uv){ return texture2D(uSmoke, clamp(uv, vec2(.002), vec2(.998))).r; }
void main(){
  vec2 uv = vec2(mix(vUv.x, 1. - vUv.x, uFlip), vUv.y);
  vec2 flow = vec2(fbm(uv * 2.2 + uSeed + uTime * .03), fbm(uv * 2.2 + uSeed + 5.7 - uTime * .025)) - .5;
  flow = flow * .9 + vec2(0., -.35);              // turbulence + a steady rise
  float sp = uTime * .07;
  float p0 = fract(sp), p1 = fract(sp + .5);
  float w = abs(1. - 2. * p0);
  float d = mix(smp(uv + flow * p0 * .22), smp(uv + flow * p1 * .22), w);
  float dl = mix(smp(uv + flow * p0 * .22 + vec2(0., .012)), smp(uv + flow * p1 * .22 + vec2(0., .012)), w);
  float shape = smoothstep(0., .18, vUv.x) * smoothstep(1., .82, vUv.x) * smoothstep(0., .12, vUv.y) * smoothstep(1., .8, vUv.y);
  float front = uRise * 1.25;
  float a = smoothstep(.06, .75, d) * shape * uAmt * smoothstep(front, front - .3, vUv.y + (d - .5) * .3) * (1. - uGone);
  float light = clamp((dl - d) * 5. + .5, 0., 1.);
  vec3 col = mix(vec3(.02, .016, .018), vec3(.26, .23, .25), d * .55 + light * .35);
  col += vec3(.6, .07, .03) * smoothstep(.25, .9, d) * pow(1. - vUv.y, 1.5) * (.85 + uHeat * 1.4);
  col *= mix(1., .3, uDim);
  gl_FragColor = vec4(col * a, a);
}
`,Ge=`
precision highp float;
uniform sampler2D uA, uB;
uniform float uMix, uAmt, uRot, uFlipX, uFlipY, uDim, uGone, uTime, uLo, uHi, uEnd, uSide, uTop, uCone;
varying vec2 vUv;
${H}
float lum(vec3 c){ return dot(c, vec3(.299, .587, .114)); }
void main(){
  vec2 uv = vUv;
  if (uFlipX > .5) uv.x = 1. - uv.x;
  if (uFlipY > .5) uv.y = 1. - uv.y;
  vec2 c = uRot > .5 ? vec2(1. - uv.y, uv.x) : uv;
  float l = mix(lum(texture2D(uA, c).rgb), lum(texture2D(uB, c).rgb), uMix);
  float a = smoothstep(uLo, uHi, l);
  // The clip's frame never shows: far end, sides and (for the ground) the top fade out softly.
  float along = c.x, across = abs(c.y - .5) * 2.;
  float n = fbm(vUv * vec2(3., 3.) + vec2(uTime * .03, 0.)) - .5;
  a *= (1. - smoothstep(uEnd, 1., along + n * .15)) * (1. - smoothstep(uSide, 1., across + n * .2)) * smoothstep(0., .14, along + n * .05);
  // A plume, not a slab: narrow at the source, opening as it travels (uCone 0 = off).
  float cw = mix(1.5, .05 + along * 1.15, uCone);
  a *= 1. - smoothstep(cw * .55, cw, across + n * .25);
  a *= 1. - smoothstep(uTop, uTop + .38, vUv.y + n * .1);
  a = clamp(a * uAmt, 0., .97);
  float dz = fbm(vUv * vec2(3., 5.) + vec2(0., -uTime * .15));
  a *= smoothstep(uGone * 1.2 - .14, uGone * 1.2, dz);
  // Dark smoke: the dense body absorbs the light (near-black); its thin edges are lit from behind by
  // the red storm and, at the very edge, by the cold storm light above.
  float k = clamp((l - uLo) / (1. - uLo), 0., 1.);
  float edge = smoothstep(0., .35, k) * (1. - smoothstep(.35, .8, k));
  vec3 col = mix(vec3(.2, .1, .095), vec3(.016, .012, .013), smoothstep(.15, .7, k));
  col += vec3(.42, .08, .04) * edge * .45 + vec3(.2, .19, .21) * edge * edge * .5;
  col *= mix(1., .3, uDim);
  gl_FragColor = vec4(col * a, a);
}
`;function at(m,f,c,y,i=1){const L=()=>{const u=document.createElement("video");return u.src=m,u.muted=!0,u.playsInline=!0,u.preload="auto",u.crossOrigin="anonymous",u.setAttribute("muted",""),u.setAttribute("playsinline",""),u.defaultPlaybackRate=i,u.playbackRate=i,u},d=[L(),L()],$=d.map(u=>{const h=new xo(u);return h.minFilter=Be,h.magFilter=Be,h.generateMipmaps=!1,h});let M=!1,b=!1,k=0,g=!1,S=0;const G={tex:$,mix:0,start(){M||(M=!0,d[0].currentTime=0,d[0].playbackRate=i,d[0].play().catch(()=>{}))},setPaused(u){!M||u===b||(b=u,u?d.forEach(h=>h.pause()):(d[k].play().catch(()=>{}),g&&d[1-k].play().catch(()=>{})))},update(u){if(!M||b)return;const h=d[k],V=d[1-k];!g&&h.currentTime>=c-y*i&&(V.currentTime=f,V.playbackRate=i,V.play().catch(()=>{}),g=!0,S=0),g&&(S=Math.min(1,S+u/y),S>=1&&(h.pause(),k=1-k,g=!1));const te=g?S*S*(3-2*S):0;G.mix=k===0?te:1-te},dispose(){d.forEach(u=>{u.pause(),u.removeAttribute("src"),u.load()}),$.forEach(u=>u.dispose())}};return G}const So=`
precision highp float;
uniform sampler2D uSpace;
uniform vec2 uRes;
uniform float uTime, uAmt, uScroll;
varying vec2 vUv;
${H}
float star(vec2 p, float sc){
  vec2 g = p * sc; vec2 i = floor(g), f = fract(g);
  float h = hash12(i);
  vec2 c = vec2(hash12(i + 7.1), hash12(i + 3.7)) * .8 + .1;
  float r = length(f - c);
  float tw = .5 + .5 * sin(uTime * (1. + h * 3.) + h * 40.);
  return step(.965, h) * exp(-r * r * sc * 1.8) * tw;
}
void main(){
  float ar = uRes.x / uRes.y, pr = ${_}. / ${Z}.;
  vec2 uv = vUv - .5;
  if (ar > pr) uv.y *= pr / ar; else uv.x *= ar / pr;
  uv = uv * .9 + .5 + vec2(uTime * .002, -uScroll * .015);
  vec3 col = texture2D(uSpace, uv).rgb * 1.15;
  vec2 p = (vUv - .5) * vec2(ar, 1.) + vec2(0., -uScroll * .03);
  col += vec3(.95, .9, 1.) * (star(p, 70.) * .7 + star(p + 3.1, 140.) * .45);
  gl_FragColor = vec4(col * uAmt, uAmt);
}
`,jt=`
precision highp float;
uniform sampler2D uA, uB;
uniform vec2 uRes, uOff;
uniform float uMix, uAmt, uLo, uHi, uZoom, uWash, uLit, uTime;
varying vec2 vUv;
${H}
float lum(vec3 c){ return dot(c, vec3(.299, .587, .114)); }
vec2 mirror(vec2 p){ return 1. - abs(mod(p, 2.) - 1.); }
void main(){
  float ar = uRes.x / uRes.y, cr = 16. / 9.;
  vec2 p = vUv - .5;
  if (ar > cr) p.y *= cr / ar; else p.x *= ar / cr;
  vec2 c = mirror(p / uZoom + .5 + uOff);
  float l = mix(lum(texture2D(uA, c).rgb), lum(texture2D(uB, c).rgb), uMix);
  float s = smoothstep(uLo, uHi, l);
  float k = pow(clamp((l - uLo) / (1. - uLo), 0., 1.), 1.4);
  vec3 col = mix(vec3(.014, .011, .013), vec3(.34, .31, .33) * uLit, k);
  col += vec3(.16, .03, .02) * s * (1. - k) * .6;
  float a = clamp(uWash * uAmt + s * uAmt, 0., .97);
  gl_FragColor = vec4(col * a, a);
}
`,To=`
precision highp float;
uniform sampler2D uInk, uGlow;
uniform float uTime, uWrite, uAmt;
varying vec2 vUv;
${H}
void main(){
  vec2 uv = vUv;
  vec2 n = vec2(fbm(uv * vec2(6., 3.) + vec2(uTime * .12, 0.)), fbm(uv * vec2(6., 3.) + vec2(3., uTime * .1))) - .5;
  vec2 wuv = uv + n * .006;
  float ink = texture2D(uInk, wuv).a;
  float glow = texture2D(uGlow, wuv).a;
  float wx = uv.x + (vnoise(vec2(uv.y * 10., uTime * 2.)) - .5) * .025;
  float front = uWrite * 1.06 - .03;
  float shown = smoothstep(front + .004, front - .012, wx);
  float age = clamp((front - wx) / .35, 0., 1.);
  float edge = exp(-pow((wx - front) * 55., 2.)) * (1. - step(.999, uWrite));
  float flick = .8 + .2 * fbm(vec2(uv.x * 14. - uTime * .6, uTime * .4));
  float pulse = .82 + .18 * sin(uTime * 1.4 - uv.x * 7.);
  vec3 hot = vec3(1., .84, .62), cool = vec3(1., .3, .1);
  vec3 c = mix(hot, cool, age * .85 + .15);
  float veil = smoothstep(.5, .9, fbm(uv * vec2(4., 2.) + vec2(-uTime * .08, uTime * .05))) * .35;
  vec3 col = c * ink * shown * 1.3 * flick * pulse * (1. - veil)
    + vec3(1., .2, .06) * glow * shown * .7 * pulse
    + hot * edge * (ink * 1.6 + glow * 1.1);
  gl_FragColor = vec4(col * uAmt, 0.);
}
`,ut=`
precision highp float;
uniform float uTime, uAmt, uSpeed, uDim, uGone;
uniform vec3 uCol;
varying vec2 vUv;
${H}
void main(){
  vec2 uv = vUv;
  float n = fbm(vec2(uv.x * 3.5 + uTime * uSpeed, uv.y * 2.2 + uTime * uSpeed * .3));
  float n2 = fbm(vec2(uv.x * 7. - uTime * uSpeed * 1.4, uv.y * 4.));
  float band = smoothstep(0., .35, uv.y) * smoothstep(1., .45, uv.y);
  float a = smoothstep(.35, .85, n * .7 + n2 * .45) * band * uAmt * (1. - uGone);
  vec3 col = uCol * mix(1., .4, uDim);
  gl_FragColor = vec4(col * a, a);
}
`,qt=`
precision highp float;
uniform vec3 uCol;
uniform float uAmt;
varying vec2 vUv;
void main(){
  float r = length(vUv - .5) * 2.;
  float g = exp(-r * r * 9.) * 1.4 + exp(-r * 3.2) * .35;
  g *= smoothstep(1., .7, r);
  gl_FragColor = vec4(uCol * g * uAmt, 0.);
}
`,ko=`
precision highp float;
uniform sampler2D uT;
varying vec2 vUv;
void main(){
  vec3 c = texture2D(uT, vUv).rgb;
  float red = clamp((c.r - max(c.g, c.b)) * 2.2, 0., 1.);
  c = mix(c, c.r * vec3(1., .56, .3), red * .85);
  float l = dot(c, vec3(.2126, .7152, .0722));
  c = mix(vec3(l), c, .8);
  c = mix(c, c * vec3(.86, .94, 1.07), smoothstep(.32, .02, l) * .75);
  c = clamp(c, 0., 1.);
  c = mix(c, c * c * (3. - 2. * c), .3);
  gl_FragColor = vec4(c, 1.);
}
`,Ao=`
precision highp float;
uniform vec2 uRes;
uniform float uTime, uFade, uLeft;
varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec2 q = vUv - .5;
  q.x *= uRes.x / uRes.y;
  float vig = smoothstep(.45, 1.15, length(q * vec2(.85, 1.1)));
  float left = smoothstep(.55, 0., vUv.x) * uLeft;     // keeps the hero copy readable
  float grain = (h(vUv * uRes + fract(uTime * 13.) * 91.) - .5) * .06;
  float dark = clamp(vig * .82 + left * .55, 0., 1.);
  float a = 1. - (1. - dark) * uFade;
  gl_FragColor = vec4(vec3(max(grain, 0.)), clamp(a + abs(grain) * .5, 0., 1.));
}
`,Mo=`
attribute vec4 aSeed;   // x, y (0..1 across the spawn box), speed, size
uniform float uTime, uBurst, uScale;
uniform vec2 uRes;
varying float vA;
void main(){
  float sp = .04 + aSeed.z * .09;
  float life = fract(aSeed.y + uTime * sp * (1. + uBurst * 2.5));
  float x = aSeed.x + sin(uTime * (.4 + aSeed.w) + aSeed.x * 40.) * .015 + (life - .5) * (aSeed.w - .5) * .08;
  vec2 p = vec2(x, life);                  // 0..1, y up
  vec2 s = (p - .5) * uRes;
  gl_Position = vec4(s / (uRes * .5), 0., 1.);
  gl_PointSize = (1.2 + aSeed.w * 2.6) * uScale * (1. + uBurst * .6);
  vA = smoothstep(0., .12, life) * smoothstep(1., .55, life) * (.35 + .65 * fract(aSeed.w * 7.3 + uTime * .7));
}
`,Fo=`
precision highp float;
uniform float uAmt;
varying float vA;
void main(){
  float r = length(gl_PointCoord - .5) * 2.;
  float g = exp(-r * r * 5.);
  gl_FragColor = vec4(vec3(1., .42, .16) * g * vA * uAmt, 0.);
}
`,Ro=`
attribute float aLife;
attribute float aSize;
uniform vec2 uRes;
uniform float uScale;
varying float vL;
void main(){
  vL = aLife;
  gl_Position = vec4(position.xy / (uRes * .5), 0., 1.);
  gl_PointSize = aSize * uScale * (.4 + aLife * .8);
}
`,Uo=`
precision highp float;
varying float vL;
void main(){
  float r = length(gl_PointCoord - .5) * 2.;
  float g = exp(-r * r * 4.5);
  vec3 c = mix(vec3(1., .25, .08), vec3(1., .85, .6), vL * vL);
  gl_FragColor = vec4(c * g * vL * 1.4, 0.);
}
`;function xe(m,f){return new Promise((c,y)=>m.load(f,i=>{i.colorSpace=Xt,i.minFilter=Kt,i.magFilter=Be,i.anisotropy=4,c(i)},void 0,y))}async function Po(m,f){const c=new vo({canvas:m,antialias:!1,alpha:!1,powerPreference:"high-performance"});c.outputColorSpace=mo,c.setClearColor(724240,1);const y=new fo,i="/",[L,d,$,M,b]=await Promise.all([xe(y,`${i}media/ritual/plate.webp`),xe(y,`${i}media/ritual/serpent.webp`),xe(y,`${i}media/ritual/figure.webp`),xe(y,`${i}media/ritual/smoke.webp`),xe(y,`${i}media/ritual/space.webp`)]);b.wrapS=b.wrapT=po,L.generateMipmaps=!1,L.minFilter=Be;const k=new Bt,g=new ho(2,2,{depthBuffer:!1,stencilBuffer:!1}),S=new Bt,G=new Wt(-1,1,1,-1,0,1),u=new he({vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy * 2., 0., 1.); }",fragmentShader:ko,uniforms:{uT:{value:g.texture}},depthTest:!1,depthWrite:!1});S.add(new Ot(new $t(1,1),u));const h=new Wt(-1,1,1,-1,-10,10),V=new $t(1,1),te=`#define OCT ${f.octaves}
`,p=(t,e,a="premul")=>{const r=new he({vertexShader:Yt,fragmentShader:te+t,uniforms:e,transparent:a!=="normal",depthTest:!1,depthWrite:!1});return a==="premul"?(r.blending=ge,r.blendSrc=K,r.blendDst=Ht):a==="add"&&(r.blending=ge,r.blendSrc=K,r.blendDst=K),r},n=(t,e)=>{const a=new Ot(V,t);return a.renderOrder=e,a.frustumCulled=!1,k.add(a),a},o={time:{value:0},dim:{value:0},gone:{value:0},res:{value:new Ee(1,1)}},F={uTex:{value:L},uRes:o.res,uC:{value:new Ee(_/2,Z/2)},uS:{value:1},uDolly:{value:0},uOff:{value:new Ee},uTime:o.time,uDread:{value:0},uRune:{value:.5},uWave:{value:0},uFlash:{value:0},uDim:o.dim,uRays:{value:1},uBlur:{value:0}},W=n(p(yo,F,"normal"),0),U={uSpace:{value:b},uRes:o.res,uTime:o.time,uAmt:{value:0},uScroll:{value:0}},ce=n(p(So,U),.5),D={uSmokeV:{value:null},uTex:{value:d},uTime:o.time,uGone:o.gone,uForm:{value:0},uIgnite:{value:0},uLava:{value:.6},uDim:o.dim,uFog:{value:1},uWave:{value:0},uRimAmt:{value:0}},Q=n(p(wo,D),2),st={uSmoke:{value:M},uTime:o.time,uGone:o.gone,uAmt:{value:0},uDim:o.dim,uSeed:{value:0},uFlip:{value:0},uHeat:{value:0},uRise:{value:1}},lt=n(p(ot,st),2.7),We={uSmoke:{value:M},uTime:o.time,uGone:o.gone,uAmt:{value:0},uDim:o.dim,uSeed:{value:3.7},uFlip:{value:1},uHeat:{value:.2},uRise:{value:1}},it=n(p(ot,We),5.5),ve={uSmoke:{value:M},uTime:o.time,uGone:o.gone,uAmt:{value:0},uDim:o.dim,uSeed:{value:8.1},uFlip:{value:0},uHeat:{value:1},uRise:{value:0}},nt=n(p(ot,ve),1.8),rt={uTime:o.time,uGone:o.gone,uAmt:{value:.32},uSpeed:{value:.03},uDim:o.dim,uCol:{value:new ee(.32,.25,.26)}},Qt=n(p(ut,rt),4),ct=n(new go({color:0,transparent:!0,opacity:.55,depthTest:!1,depthWrite:!1,alphaMap:Co()}),5),vt=n(p(qt,{uCol:{value:new ee(.55,.26,.1)},uAmt:{value:0}},"add"),5.8),Oe={uTex:{value:$},uTime:o.time,uGone:o.gone,uDim:o.dim,uRim:{value:.4},uBack:{value:0}},Jt=n(p(bo,Oe),6),mt={uTime:o.time,uGone:o.gone,uAmt:{value:.38},uSpeed:{value:-.045},uDim:o.dim,uCol:{value:new ee(.26,.17,.17)}},eo=n(p(ut,mt),8),C=at(`${i}media/ritual/smoke-burst.mp4`,9,21.5,2.5,.6);D.uSmokeV.value=C.tex[0];const oe=at(`${i}media/ritual/smoke-mist.mp4`,.4,5.6,1.4),ye=(t,e)=>({uA:{value:t.tex[0]},uB:{value:t.tex[1]},uMix:{value:0},uAmt:{value:0},uTime:o.time,uGone:o.gone,uDim:o.dim,uRot:{value:e.uRot??0},uFlipX:{value:e.uFlipX??0},uFlipY:{value:e.uFlipY??0},uLo:{value:e.uLo??.06},uHi:{value:e.uHi??.85},uCone:{value:e.uCone??0},uEnd:{value:e.uEnd??.6},uSide:{value:e.uSide??.65},uTop:{value:e.uTop??2}}),$e=ye(C,{uRot:1,uEnd:.6,uSide:.7,uCone:1}),ft=n(p(Ge,$e),5.6),ze=ye(C,{uEnd:.5,uSide:.6,uTop:.62,uCone:1}),pt=n(p(Ge,ze),8.6),Ie=ye(C,{uFlipX:1,uFlipY:1,uEnd:.5,uSide:.6,uTop:.62,uCone:1}),ht=n(p(Ge,Ie),8.6),we=ye(oe,{uLo:.08,uHi:.8,uEnd:.85,uSide:.9,uTop:.6}),dt=n(p(Ge,we),8.7),ae=at(`${i}media/ritual/smoke-wisps.mp4`,2,23.5,2.5,.7),gt=(t,e)=>({uA:{value:t.tex[0]},uB:{value:t.tex[1]},uMix:{value:0},uAmt:{value:0},uRes:o.res,uTime:o.time,uOff:{value:new Ee},uLo:{value:e.lo},uHi:{value:e.hi},uZoom:{value:e.zoom},uWash:{value:e.wash},uLit:{value:e.lit}}),be=gt(C,{lo:.07,hi:.75,zoom:1.15,wash:.62,lit:.9}),xt=n(p(jt,be),10),Se=gt(ae,{lo:.1,hi:.7,zoom:1.2,wash:0,lit:1}),yt=n(p(jt,Se),9.9),wt={uTime:o.time,uGone:o.gone,uAmt:{value:.5},uSpeed:{value:.05},uDim:o.dim,uCol:{value:new ee(.22,.15,.15)}},to=n(p(ut,wt),6.8),{inkTex:bt,glowTex:St,centre:He,inkPts:Ve}=Do(),oo=["hero","end"].map(t=>{const e=p(To,{uInk:{value:bt},uGlow:{value:St},uTime:o.time,uWrite:{value:0},uAmt:{value:1}},"add"),a=n(e,10.5);return a.visible=!1,{slot:t,o:a,m:e,el:null,smoulder:0}}),Ne=t=>p(qt,{uCol:{value:t},uAmt:{value:0}},"add"),Ye=E.eyes.map(()=>n(Ne(new ee(1,.16,.06)),2.5)),Tt=R.eyes.map(()=>n(Ne(new ee(1,.12,.05)),6.5)),kt=n(Ne(new ee(.9,.12,.04)),1),je=Math.round((f.small?160:340)*f.particles)+40,qe=new zt,At=new Float32Array(je*4);for(let t=0;t<je;t++)At.set([Math.random(),Math.random(),Math.random(),Math.random()],t*4);qe.setAttribute("aSeed",new de(At,4)),qe.setAttribute("position",new de(new Float32Array(je*3),3));const Te={uTime:o.time,uBurst:{value:0},uRes:o.res,uScale:{value:1},uAmt:{value:0}},ke=new It(qe,new he({vertexShader:Mo,fragmentShader:Fo,uniforms:Te,transparent:!0,blending:ge,blendSrc:K,blendDst:K,depthTest:!1,depthWrite:!1}));ke.frustumCulled=!1,ke.renderOrder=9,ke.matrixAutoUpdate=!1,k.add(ke);const P=220,x={x:new Float32Array(P),y:new Float32Array(P),vx:new Float32Array(P),vy:new Float32Array(P),life:new Float32Array(P),next:0},ue=new zt,Xe=new Float32Array(P*3),Ke=new Float32Array(P),Mt=new Float32Array(P);for(let t=0;t<P;t++)Mt[t]=2+Math.random()*4;ue.setAttribute("position",new de(Xe,3)),ue.setAttribute("aLife",new de(Ke,1)),ue.setAttribute("aSize",new de(Mt,1));const Ft={uRes:o.res,uScale:{value:1}},Ae=new It(ue,new he({vertexShader:Ro,fragmentShader:Uo,uniforms:Ft,transparent:!0,blending:ge,blendSrc:K,blendDst:K,depthTest:!1,depthWrite:!1}));Ae.frustumCulled=!1,Ae.renderOrder=11,Ae.matrixAutoUpdate=!1,k.add(Ae);const Ze={uRes:o.res,uTime:o.time,uFade:{value:0},uLeft:{value:0}},Me=new he({vertexShader:Yt,fragmentShader:Ao,uniforms:Ze,transparent:!0,depthTest:!1,depthWrite:!1});Me.blending=ge,Me.blendSrc=K,Me.blendDst=Ht;const ao=n(Me,12);let me=1,N=1,Rt=0,J=0,Ut=9,Qe=-10,Je=0;const Dt=(t,e,a)=>{me=t,N=e,c.setPixelRatio(a),c.setSize(t,e,!1),g.setSize(Math.round(t*a),Math.round(e*a)),h.left=-t/2,h.right=t/2,h.top=e/2,h.bottom=-e/2,h.updateProjectionMatrix(),o.res.value.set(t,e),W.scale.set(t,e,1),ce.scale.set(t,e,1),xt.scale.set(t,e,1),yt.scale.set(t,e,1),ao.scale.set(t,e,1),Te.uScale.value=a*Math.max(.8,Math.min(1.4,e/900)),Ft.uScale.value=a*Math.max(.8,Math.min(1.3,e/900))},v={x:_/2,y:Z/2,s:1,dolly:0,ox:0,oy:0},uo=(t,e,a)=>{const r=v.s*(1+v.dolly*a);return{x:(t-v.x)*r+v.ox*a,y:-(e-v.y)*r+v.oy*a,k:r}},w=(t,e,a,r,s,B)=>{const A=uo(e,a,B);t.position.set(A.x,A.y,0),t.scale.set(r*A.k,s*A.k,1)},so=t=>{const e=t.t,a=Math.min(.05,Math.max(0,t.time-Rt));Rt=t.time,o.time.value=t.time;const r=Pe(t.scroll),s=l(.12,1,t.scroll),B=_e(e/Nt),A=N>me,z=Math.max(me/_,N/Z),Fe=1.03+.22*B+.3*_e(r);v.s=z*Fe,v.dolly=.12*B+.3*_e(r),v.x=_/2+(A?4:0),v.y=470-30*B-90*_e(r),v.y=Math.max(v.y,N/2/v.s+6);let se=0;e>2.25&&e<3.6&&(se+=7*(1-(e-2.25)/1.35)),e>4.45&&e<5.05&&(se+=3.5*(1-(e-4.45)/.6));const Lt=se*Math.min(1.5,N/900);v.x+=Math.sin(t.time*61)*Lt*.5/v.s,v.y+=Math.cos(t.time*47)*Lt/v.s,v.ox=t.mx*-26*(1-s),v.oy=t.my*14*(1-s);const Y=l(2.2,4.2,e),no=Pe((e-2.25)/1.5),ro=l(2.75,4.6,e),Re=l(2.85,4.55,e),Et=l(3.7,4.7,e),fe=Pe((e-4.3)/2.3),et=fe*fe*fe*(fe*(fe*6-15)+10),co=l(4.35,4.6,e)+1.6*re(e,4.5,.25);let le=.9*re(e,2.3,.18)+.7*re(e,2.95,.15)+1*re(e,4.48,.2);e>=Nt&&t.time>Ut&&(Qe=t.time,Je=.35+Math.random()*.45,Ut=t.time+5+Math.random()*5),le+=Je*re(t.time,Qe,.12)+Je*.6*re(t.time,Qe+.18,.1),o.dim.value=s*.985,o.gone.value=l(.12,.85,t.scroll);const Ue=l(.04,.75,t.scroll)*(1-l(.95,1.55,t.scroll)),De=l(1.55,2.3,t.scroll)*.62;be.uAmt.value=Ue*1.55,be.uOff.value.set(.04*Math.sin(t.time*.05),-.12*t.scroll),xt.visible=Ue>.002,Se.uAmt.value=De*1.35,Se.uOff.value.set(t.time*.006,-.05*t.scroll),yt.visible=De>.002,F.uBlur.value=1.6*B,F.uC.value.set(v.x,v.y),F.uS.value=v.s,F.uDolly.value=v.dolly,F.uOff.value.set(v.ox,v.oy),F.uDread.value=Y,F.uRune.value=(.35+1.3*l(2,2.6,e)-.5*l(4.6,6.2,e)+.15*Math.sin(t.time*.9))*(1-s),F.uWave.value=e>2.25&&e<3.75?no:0,F.uFlash.value=le,F.uRays.value=1-.35*Y;const I=E.h*E.k*(.95+.05*Re)*(1+.075*et)*(1+.012*Math.sin(t.time*.6)),_t=E.jawY-22*(1-Re)+7*et+3*Math.sin(t.time*.7),tt=_t+I*(.5-E.jaw),Ce=E.x+6*Math.sin(t.time*.45)*(1-.4*et);w(Q,Ce,tt,I*E.aspect,I,E.depth),Q.visible=Re>.001&&s<.999,D.uForm.value=Re,D.uIgnite.value=Et,D.uLava.value=.6+.8*Et,D.uFog.value=1-.8*l(3.2,5.6,e),D.uRimAmt.value=.4+.6*le+.4*Y,E.eyes.forEach(([O,ie],q)=>{const X=Ce+(O-.5)*I*E.aspect,ne=tt-(ie-.5)*I,pe=I*.075;w(Ye[q],X,ne,pe,pe,E.depth),Ye[q].material.uniforms.uAmt.value=0*co*ro*(.85+.15*Math.sin(t.time*3+q))*(1-o.gone.value),Ye[q].visible=Q.visible});const Gt=l(2.5,3.6,e)*(1-s*.5);w(lt,Ce,tt+I*.36,I*.95,I*.55,E.depth),st.uAmt.value=.6*Gt,lt.visible=Gt>.001,w(it,T.x,T.y-120,760,340,.31),We.uAmt.value=.3*l(2.4,3.4,e)*(1-.45*l(4.5,6.2,e))*(1-s*.5),it.visible=We.uAmt.value>.001,e>=4.9?J+=a:J=0;{const O=J>0&&s<.999;O&&(C.start(),J>1.2&&oe.start()),Ue>.002&&C.start(),C.setPaused(!O&&Ue<=.002),De>.002&&ae.start(),ae.setPaused(De<=.002),ae.update(a),be.uMix.value=C.mix,Se.uMix.value=ae.mix,oe.setPaused(!O),C.update(a),oe.update(a);const ie=470;w(ft,Ce,_t-4+ie/2,420,ie,.3),$e.uMix.value=C.mix,$e.uAmt.value=1.75*l(0,.5,J),ft.visible=O;const X=R.feet+18,ne=980,pe=300;w(pt,T.x-30+ne/2,X,ne,pe,.5),w(ht,T.x+30-ne/2,X,ne,pe,.5);const Pt=1.7*l(1,2.6,J);ze.uMix.value=Ie.uMix.value=C.mix,ze.uAmt.value=Ie.uAmt.value=Pt,pt.visible=ht.visible=O&&Pt>.001,w(dt,T.x,X+70,1900,300,.6),we.uMix.value=oe.mix,we.uAmt.value=1.25*l(1.6,3.6,J),dt.visible=O&&we.uAmt.value>.001}U.uAmt.value=0,U.uScroll.value=t.scroll,ce.visible=U.uAmt.value>.001,ve.uAmt.value=.55*l(2.2,2.6,e)*(1-.45*l(4.6,6.2,e)),ve.uHeat.value=.35*(1-.5*l(4.6,6.2,e)),ve.uRise.value=l(2.25,3.9,e),w(nt,T.x,T.y-230,700,560,.3),nt.visible=ve.uAmt.value>.001;const j=R.h*(1+.004*Math.sin(t.time*1.1)),Le=j*(562/1200);w(Jt,T.x,R.feet-j/2,Le,j,R.depth),Oe.uRim.value=.35+.5*Y+.3*le,Oe.uBack.value=(.15+.85*l(3,4.6,e))*(.85+.15*Math.sin(t.time*1.3))+.4*le,w(vt,T.x,R.feet-j*.62,Le*2.4,j*1.25,R.depth-.005),vt.material.uniforms.uAmt.value=.35*(.08+.2*l(2.6,4.4,e))*(1-o.gone.value),w(to,T.x,R.feet-8,Le*4.2,70,R.depth+.005),wt.uAmt.value=.3+.08*Y,R.eyes.forEach(([O,ie],q)=>{const X=j*.05;w(Tt[q],T.x+(O-.5)*Le,R.feet-j+(1-ie)*j,X,X,R.depth),Tt[q].material.uniforms.uAmt.value=0}),w(ct,T.x,R.feet-2,150,26,R.depth),ct.material.opacity=.8*(1-o.gone.value),w(kt,T.x,T.y+8,520,170,.33),kt.material.uniforms.uAmt.value=.25*(.12+.5*l(2.1,2.6,e)*(1-.6*l(3.5,5,e))+.4*le*.3)*(1-o.gone.value),w(Qt,_/2,500,_*1.5,150,.32),w(eo,_/2,830,_*1.7,300,.95),rt.uAmt.value=.1+.05*Y,mt.uAmt.value=.14+.05*Y,Te.uBurst.value=l(2.2,2.5,e)*(1-l(3.2,4.4,e)),Te.uAmt.value=.55+.6*Y,io(a),Ze.uFade.value=l(0,1.3,e),Ze.uLeft.value=l(5.6,7,e)*(1-s),lo(t,a),c.setRenderTarget(g),c.render(k,h),c.setRenderTarget(null),c.render(S,G)},lo=(t,e)=>{for(const a of oo){(!a.el||!a.el.isConnected)&&(a.el=document.querySelector(`[data-sig-slot="${a.slot}"]`));const r=t.sig[a.slot],s=a.el?.getBoundingClientRect(),B=!!s&&s.width>0&&r>0&&s.bottom>-40&&s.top<N+40;if(a.o.visible=B,!(!B||!s)){if(a.o.position.set(s.left+s.width/2-me/2,N/2-(s.top+s.height/2),0),a.o.scale.set(s.width,s.height,1),a.m.uniforms.uWrite.value=r,r<.999){const A=Math.min(1,Math.max(0,r*1.06-.03)),z=Math.min(He.length-1,Math.round(A*(He.length-1)));Ct(s.left+A*s.width,s.top+He[z]*s.height,3)}else if(Ve.length)for(a.smoulder+=e*7;a.smoulder>1;){a.smoulder-=1;const A=Ve[Math.random()*Ve.length|0];Ct(s.left+A[0]*s.width,s.top+A[1]*s.height,1,.5)}}}},Ct=(t,e,a,r=1)=>{const s=t-me/2,B=N/2-e;for(let A=0;A<a;A++){const z=x.next;x.next=(x.next+1)%P;const Fe=Math.random()*Math.PI*2,se=(20+Math.random()*70)*r;x.x[z]=s+(Math.random()-.5)*4,x.y[z]=B+(Math.random()-.5)*4,x.vx[z]=Math.cos(Fe)*se,x.vy[z]=Math.sin(Fe)*se*.6+40*r,x.life[z]=(.6+Math.random()*.5)*(r<1?1.4:1)}},io=t=>{for(let e=0;e<P;e++){if(x.life[e]<=0){Ke[e]=0;continue}x.life[e]-=t*.9,x.vx[e]*=1-t*1.6,x.vy[e]=x.vy[e]*(1-t*1.2)+30*t,x.x[e]+=x.vx[e]*t,x.y[e]+=x.vy[e]*t,Xe[e*3]=x.x[e],Xe[e*3+1]=x.y[e],Ke[e]=Math.max(0,x.life[e])}ue.attributes.position.needsUpdate=!0,ue.attributes.aLife.needsUpdate=!0};return Dt(Math.max(1,m.clientWidth),Math.max(1,m.clientHeight),1),c.compile(k,h),{layout:Dt,render:so,dispose:()=>{k.traverse(t=>{t.material?.dispose(),t.geometry?.dispose()}),[L,d,$,M,b,bt,St].forEach(t=>t.dispose()),C.dispose(),oe.dispose(),ae.dispose(),g.dispose(),u.dispose(),c.dispose()}}}function Do(){const[m,f,c,y]=Vt.viewBox,i=2048,L=Math.round(i*y/c),d=document.createElement("canvas");d.width=i,d.height=L;const $=d.getContext("2d"),M=i/c;$.setTransform(M,0,0,M,-m*M,-f*M),$.fillStyle="#fff",Vt.glyphs.forEach(W=>$.fill(new Path2D(W)));const b=document.createElement("canvas");b.width=160,b.height=Math.round(160*L/i),b.getContext("2d").drawImage(d,0,0,b.width,b.height);const g=document.createElement("canvas");g.width=640,g.height=Math.round(640*L/i);const S=g.getContext("2d");S.imageSmoothingEnabled=!0,S.imageSmoothingQuality="high",S.drawImage(b,0,0,g.width,g.height),S.globalAlpha=.6,S.drawImage(b,-6,-4,g.width+12,g.height+8);const G=256,u=Math.round(256*L/i),h=document.createElement("canvas");h.width=G,h.height=u;const V=h.getContext("2d",{willReadFrequently:!0});V.drawImage(d,0,0,G,u);const te=V.getImageData(0,0,G,u).data,p=[],n=[];let o=.6;for(let W=0;W<G;W++){let U=0,ce=0;for(let D=0;D<u;D++){const Q=te[(D*G+W)*4+3];Q>60&&(U+=Q,ce+=Q*D,Math.random()<.08&&n.push([W/G,D/u]))}U>0&&(o=ce/U/u),p.push(o)}const F=W=>{const U=new Zt(W);return U.colorSpace=Xt,U.minFilter=Kt,U.anisotropy=4,U};return{inkTex:F(d),glowTex:F(g),centre:p,inkPts:n}}function Co(){const m=document.createElement("canvas");m.width=m.height=64;const f=m.getContext("2d"),c=f.createRadialGradient(32,32,0,32,32,32);return c.addColorStop(0,"#fff"),c.addColorStop(1,"#000"),f.fillStyle=c,f.fillRect(0,0,64,64),new Zt(m)}export{Po as createRitualScene};
