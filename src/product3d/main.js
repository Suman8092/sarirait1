// 3D scene for the homepage "product design" section.
// Bundled into public/js/product-design.js by: npm run product3d
// The page itself (src/views/pages.mjs) loads the bundle when the section is near, and shows
// still pictures instead if 3D is not available (SAproduct.flat).
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {geoEquirectangular,geoPath} from 'd3-geo';
import {feature,mesh} from 'topojson-client';
import topo from 'world-atlas/countries-110m.json';
import earth from '../../assets-src/product3d/earth.webp';import bump from '../../assets-src/product3d/bump.webp';
const $=i=>document.getElementById(i),sec=$('product-design'),cv=$('p3-c');
const API=window.SAproduct;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let dead=false;const fail=()=>{if(dead)return;dead=true;API.flat()};cv.addEventListener('webglcontextlost',e=>{e.preventDefault();fail()});
// Include renderer creation in the fallback path for phones without WebGL.
(async()=>{
const land=feature(topo,topo.objects.land),borders=mesh(topo,topo.objects.countries,(a,b)=>a!==b),coast=mesh(topo,topo.objects.land);
if(new URLSearchParams(location.search).has('no3d'))throw new Error('3D switched off');
const re=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});re.localClippingEnabled=true;re.toneMapping=T.ACESFilmicToneMapping;re.toneMappingExposure=1.02;
const sc=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.1,60);
const pm=new T.PMREMGenerator(re);sc.environment=pm.fromScene(new RoomEnvironment(),.03).texture;sc.environmentIntensity=.62;
const key=new T.DirectionalLight('#fff4e6',2.5);key.position.set(-4,6,6);sc.add(key);const rim=new T.DirectionalLight('#9cc8ff',1.6);rim.position.set(5,3,-4);sc.add(rim);
const root=new T.Group();sc.add(root);
/* textures */
const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const tex=(c,srgb=true)=>{const t=c instanceof HTMLImageElement?new T.Texture(c):new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;return t};
const img=u=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=u});
const flat=(o,l,b,lw=1.4)=>canvas(2048,1024,(x,w,h)=>{x.fillStyle=o;x.fillRect(0,0,w,h);const p=geoPath(geoEquirectangular().scale(w/2/Math.PI).translate([w/2,h/2]),x);x.beginPath();p(land);x.fillStyle=l;x.fill();if(b){x.beginPath();p(borders);x.strokeStyle=b;x.lineWidth=lw;x.stroke()}});
const blob=tex(canvas(256,256,(x)=>{const g=x.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(10,24,50,.62)');g.addColorStop(.35,'rgba(10,24,50,.3)');g.addColorStop(1,'rgba(10,24,50,0)');x.fillStyle=g;x.fillRect(0,0,256,256)}));
const shadow=(w,d)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:blob,transparent:true,depthWrite:false,toneMapped:false}));m.rotation.x=-Math.PI/2;m.position.y=.004;m.renderOrder=-1;return m};
/* clip planes: finished part grows upwards, drawing stays above it */
const up=new T.Plane(new T.Vector3(0,1,0),0),dn=new T.Plane(new T.Vector3(0,-1,0),0);
await Promise.all([document.fonts.load('600 60px Sora'),document.fonts.load('500 30px "DM Sans"')]).catch(()=>{});
const [ei,bi]=await Promise.all([img(earth),img(bump)]);
const bt=tex(bi,false);
const mask=tex(flat('#00b000','#0040ff'),false); // g roughness, b metalness
const F=[
 {n:'Earth',a:'#2b6ea6',b:'#5d7f3d',m:{map:tex(ei),bumpMap:bt,bumpScale:2.2,roughness:.42,metalness:0,clearcoat:1,clearcoatRoughness:.06}},
 {n:'Navy and gold',a:'#0b2550',b:'#d9a441',m:{map:tex(flat('#0a2a5e','#f0b95a','#8a5c17')),bumpMap:bt,bumpScale:2.5,roughnessMap:mask,metalnessMap:mask,roughness:1,metalness:1,clearcoat:1,clearcoatRoughness:.05}},
 {n:'Antique',a:'#e4cf9f',b:'#9a6a35',m:{map:tex(flat('#ead7a8','#b07a3f','#6b431c')),bumpMap:bt,bumpScale:2,roughness:.5,metalness:0,clearcoat:.9,clearcoatRoughness:.1}}];
/* globe */
const globe=new T.Group(),tilt=new T.Group(),spin=new T.Group();root.add(globe);globe.add(tilt);tilt.add(spin);tilt.position.y=1.5;tilt.rotation.set(.22,0,-.36);
const sg=new T.SphereGeometry(1,128,96);F.forEach(f=>{f.mat=new T.MeshPhysicalMaterial({...f.m,clippingPlanes:[dn]})});const ball=new T.Mesh(sg,F[0].mat);spin.add(ball);
const P=(lo,la,r=1.002)=>{lo*=Math.PI/180;la*=Math.PI/180;return[r*Math.cos(la)*Math.cos(lo),r*Math.sin(la),-r*Math.cos(la)*Math.sin(lo)]};
const seg=(lines)=>{const a=[];for(const l of lines)for(let i=1;i<l.length;i++)a.push(...P(...l[i-1]),...P(...l[i]));const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));return g};
const gr=[];for(let lo=-180;lo<180;lo+=15){const l=[];for(let la=-90;la<=90;la+=4)l.push([lo,la]);gr.push(l)}for(let la=-75;la<=75;la+=15){const l=[];for(let lo=-180;lo<=180;lo+=4)l.push([lo,la]);gr.push(l)}
const lm=(o,c='#0b56a4')=>new T.LineBasicMaterial({color:c,transparent:true,opacity:o,clippingPlanes:[up],toneMapped:false});
const L1=new T.LineSegments(seg(gr),lm(.28)),L2=new T.LineSegments(seg(coast.coordinates),lm(1));spin.add(L1,L2);
const paper=new T.Mesh(new T.SphereGeometry(.992,64,48),new T.MeshBasicMaterial({color:'#f4f8fd',transparent:true,opacity:.86,clippingPlanes:[up],toneMapped:false}));spin.add(paper);
/* acrylic stand */
const ac=new T.MeshPhysicalMaterial({color:'#eaf4ff',roughness:.04,metalness:0,transparent:true,opacity:.34,clearcoat:1,envMapIntensity:3,clippingPlanes:[dn],side:T.DoubleSide});
const stand=new T.Group();globe.add(stand);const bar=(m,wire)=>{for(let i=0;i<3;i++){const an=i*2.0944+.5,a=new T.Vector3(Math.cos(an)*.62,.74,Math.sin(an)*.62),b=new T.Vector3(-Math.cos(an)*.42,.07,-Math.sin(an)*.42),d=b.clone().sub(a),g=new T.CylinderGeometry(.042,.042,d.length(),20);const o=wire?new T.LineSegments(new T.EdgesGeometry(new T.CylinderGeometry(.042,.042,d.length(),6)),m):new T.Mesh(g,m);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());stand.add(o);if(!wire){const s=new T.Mesh(new T.SphereGeometry(.06,20,14),m);s.position.copy(a);stand.add(s)}}};
bar(ac);const disc=new T.Mesh(new T.CylinderGeometry(.6,.62,.075,72),ac);disc.position.y=.04;stand.add(disc);const wm=lm(.75);bar(wm,true);const dw=new T.LineSegments(new T.EdgesGeometry(new T.CylinderGeometry(.6,.62,.075,48),40),wm);dw.position.y=.04;stand.add(dw);
const gs=shadow(3,2.1);globe.add(gs);
const ring=new T.Mesh(new T.TorusGeometry(1,.008,8,120),new T.MeshBasicMaterial({color:'#ed6a21',toneMapped:false}));ring.rotation.x=Math.PI/2;globe.add(ring);
/* gift box */
const foil='#e9b75c';const face=(big)=>canvas(1024,1024,(x,w)=>{x.fillStyle='#0b2550';x.fillRect(0,0,w,w);x.save();x.translate(big?w*.62:w*.3,w*.66);const p=geoPath(geoEquirectangular().scale(big?340:300).rotate([big?-60:80,0]).translate([0,0]),x);x.beginPath();p(land);x.fillStyle=big?foil:'#173a72';x.fill();x.restore();});
const bx=new T.Group();root.add(bx);const B=1.62,LH=.42;const side=c=>new T.MeshPhysicalMaterial({map:tex(c),roughness:.5,clearcoat:.35,clearcoatRoughness:.35});
const word=canvas(1024,1024,(x,w)=>{x.fillStyle='#0b2550';x.fillRect(0,0,w,w);const p=geoPath(geoEquirectangular().scale(330).rotate([-75,0]).translate([w*.5,w*.44]),x);x.beginPath();p(land);x.fillStyle=foil;x.fill();x.fillStyle='#0b2550';x.fillRect(0,w*.72,w,w);x.fillStyle='#fff';x.font='600 118px Sora';x.letterSpacing='-5px';x.fillText('little world',70,w*.89)});
const plain=canvas(64,64,x=>{x.fillStyle='#0b2550';x.fillRect(0,0,64,64)}),lidS=new T.MeshPhysicalMaterial({color:'#123a78',roughness:.42,clearcoat:.4}),lidT=side(canvas(1024,1024,(x,w)=>{x.fillStyle='#123a78';x.fillRect(0,0,w,w);x.strokeStyle=foil;x.lineWidth=10;x.beginPath();x.arc(w/2,w/2,210,0,7);x.stroke();x.lineWidth=6;for(const k of[.35,.72]){x.beginPath();x.ellipse(w/2,w/2,210*k,210,0,0,7);x.stroke()}for(const k of[-.45,0,.45]){const r=210*Math.sqrt(1-k*k);x.beginPath();x.moveTo(w/2-r,w/2+k*210);x.lineTo(w/2+r,w/2+k*210);x.stroke()}}));
const body=new T.Mesh(new T.BoxGeometry(B,B,B),[side(face(false)),side(face(false)),side(plain),side(plain),side(word),side(plain)]);body.position.y=B/2;const lid=new T.Mesh(new T.BoxGeometry(B*1.03,LH,B*1.03),[lidS,lidS,lidT,lidS,lidS,lidS]);bx.add(body,lid,shadow(3.1,2.7));
const trim=new T.Mesh(new T.BoxGeometry(B*1.034,.018,B*1.034),new T.MeshStandardMaterial({color:foil,metalness:1,roughness:.25}));trim.position.y=-LH/2;lid.add(trim);
/* laptop */
const lap=new T.Group();root.add(lap);const al=new T.MeshStandardMaterial({color:'#c9ced6',metalness:.9,roughness:.32}),dk=new T.MeshStandardMaterial({color:'#0c0f15',roughness:.35});
const base=new T.Mesh(new RoundedBoxGeometry(3.7,.09,2.3,4,.045),al);base.position.set(0,.05,1.05);const kb=new T.Mesh(new T.PlaneGeometry(3.2,.98),new T.MeshStandardMaterial({color:'#1b1f27',roughness:.7}));kb.rotation.x=-Math.PI/2;kb.position.set(0,.0965,.72);const pad=new T.Mesh(new T.PlaneGeometry(1.15,.66),new T.MeshStandardMaterial({color:'#b4bac4',metalness:.8,roughness:.4}));pad.rotation.x=-Math.PI/2;pad.position.set(0,.0965,1.68);
const scr=new T.Group();scr.position.set(0,.09,-.08);const back=new T.Mesh(new RoundedBoxGeometry(3.7,2.4,.07,4,.035),al);back.position.y=1.2;const bez=new T.Mesh(new RoundedBoxGeometry(3.64,2.34,.02,3,.01),dk);bez.position.set(0,1.2,.034);lap.add(base,kb,pad,scr);const ls=shadow(5.4,3.6);ls.position.z=1;lap.add(ls);
let page,pageT;const drawPage=()=>{};
const mkPage=(i)=>{const snap=F[i].snap;return canvas(1792,1120,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);const c=[['#eef4fb','#c6d9ee'],['#0d2c60','#050f26'],['#fbf3e0','#e6d0a3']][i];g.addColorStop(0,c[0]);g.addColorStop(1,c[1]);x.fillStyle=g;x.fillRect(0,0,w,h);const k=i===1?'#fff':'#0c1c3a';x.drawImage(snap,w*.42,h*.07,1010,1010);x.fillStyle=k;x.font='600 46px Sora';x.letterSpacing='-2px';x.fillText('little world',96,118);x.font='500 30px "DM Sans"';x.letterSpacing='0px';['Collection','Story','Contact'].forEach((t,j)=>x.fillText(t,[1180,1370,1500][j],114));x.font='600 122px Sora';x.letterSpacing='-7px';['A small','world, always','turning'].forEach((t,j)=>x.fillText(t,92,440+j*132));x.font='500 36px "DM Sans"';x.letterSpacing='0px';x.globalAlpha=.75;x.fillText('Made to be looked at from every side.',98,800);x.globalAlpha=1;x.fillStyle='#ed6a21';x.beginPath();x.roundRect(96,866,300,84,42);x.fill();x.fillStyle='#0c1c3a';x.font='600 32px "DM Sans"';x.fillText('See the globe',146,919)})};
const pgM=new T.MeshBasicMaterial({toneMapped:false});const pg=new T.Mesh(new T.PlaneGeometry(3.5,2.19),pgM);pg.position.set(0,1.2,.0455);scr.add(back,bez,pg);
/* small product renders for the web page */
{const all=[lap,bx];all.forEach(o=>o.visible=false);ring.visible=false;[L1,L2,paper,wm&&dw].forEach(o=>o.visible=false);gs.visible=false;dn.constant=99;up.constant=-99;re.setPixelRatio(1);re.setSize(1010,1010,false);cam.aspect=1;cam.position.set(0,1.45,7);cam.lookAt(0,1.3,0);cam.updateProjectionMatrix();spin.rotation.y=-1.75;for(const f of F){ball.material=f.mat;re.render(sc,cam);const c=canvas(1010,1010,x=>x.drawImage(cv,0,0));f.snap=c}for(let i=0;i<3;i++)F[i].page=tex(mkPage(i));all.forEach(o=>o.visible=true);[L1,L2,paper,dw].forEach(o=>o.visible=true);gs.visible=true}
/* poses: x,z,scale per step */
const wide=()=>({g:[[0,0,1.12],[0,0,1.12],[-1.28,0,1],[-2.12,.35,.44]],b:[[4.6,0,.9],[4.6,0,.9],[1.32,.1,.9],[2.0,.35,.54]],l:[[0,-7,.7],[0,-7,.7],[0,-7,.7],[0,-1.75,1]]});
const phone=()=>({g:[[0,0,1.14],[0,0,1.14],[-1.08,0,1],[-1.72,.35,.42]],b:[[4.6,0,.9],[4.6,0,.9],[1.12,0,.84],[1.66,.35,.42]],l:[[0,-7,.7],[0,-7,.7],[0,-7,.7],[0,-1.4,.92]]});
let PO=wide();
/* layout */
let W=0,H=0,mob=false,vis=false;const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;
 if(!w||!h||(w===W&&h===H))return;
 W=w;H=h;mob=getComputedStyle(cv.parentElement).position==='relative';PO=mob?phone():wide();re.setPixelRatio(Math.min(2,devicePixelRatio||1));re.setSize(w,h,false);cam.aspect=w/h;const d=7.7;cam.position.set(0,1.95,d);cam.lookAt(0,1.35,0);cam.updateProjectionMatrix();const vh=2*d*Math.tan(13*Math.PI/180),vw=vh*w/h;
 if(mob){
   // Fit the full set (globe, box and laptop) inside the dedicated canvas row.
   const s=Math.min(vw/4.95,vh/3.5);
   root.scale.setScalar(s);
   root.position.set(0,1.35-1.36*s,0);
 }else{const u=h/vh,q=document.querySelector('.p3-copy'),l=q.getBoundingClientRect().right-sec.getBoundingClientRect().left+18,r=Math.min(w-24,w/2+850),s=Math.min(.95,(r-l)/u/5.35),cx=(l+r)/2;root.scale.setScalar(s);root.position.set((cx-w/2)/u,.37,0);/* single globe sits midway between the text and the finish buttons */const e=fb.getBoundingClientRect().left-sec.getBoundingClientRect().left-14,k=Math.min(1.4,2.56/2.62/s,(e-l)/u/2.1/s),x=((l+e)/2-cx)/u/s;PO.g[0]=[x,0,k];PO.g[1]=[x,0,k]}};
const cur={g:[...PO.g[0]],b:[...PO.b[0]],l:[...PO.l[0]],bo:0,lo:0,lid:1,fill:0,draw:0};
let born=0,step=0,run=0,fin=0,t0=0,off=0,auto=false;
const ease=(u)=>u<0?0:u>1?1:u<.5?4*u*u*u:1-(-2*u+2)**3/2;
const fb=$('p3-fin');const setF=i=>{fin=i;ball.material=F[i].mat;pgM.map=F[i].page;pgM.needsUpdate=true;[...fb.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i))};
F.forEach((f,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=`<i style="--a:${f.a};--b:${f.b}"></i>${f.n}`;b.onclick=()=>{run++;auto=false;chosen=true;setF(i)};fb.append(b)});setF(0);
const ST=[3600,5200,4600,0],SB=API.steps;let from=null,seen=false,chosen=false;
const go=(i,a)=>{const id=++run;from=JSON.parse(JSON.stringify(cur));if(i===0){from.fill=0;from.draw=0}if(i===1)from.fill=0;step=i;auto=a;t0=performance.now();API.mark(i);SB.forEach((b,k)=>{b.classList.toggle('run',a&&k===i&&i<3);b.style.setProperty('--ms',ST[i]+'ms')});if(a&&i===1){setTimeout(()=>id===run&&setF(1),3300)}if(a&&i<3)setTimeout(()=>id===run&&go(i+1,true),ST[i])};
const pick=i=>{if(!seen){seen=true;born=performance.now()}if(!chosen)setF(i>1?1:0);go(i,false)};
const mix=(a,b,u)=>a+(b-a)*u;
const frame=n=>{if(dead)return;requestAnimationFrame(frame);if(!vis&&W)return;size();const t=still?99:(n-t0)/1000;if(from){const u=ease(t/1.5);for(const k of['g','b','l'])for(let j=0;j<3;j++)cur[k][j]=mix(from[k][j],PO[k][step][j],u);cur.bo=mix(from.bo,step>1?1:0,ease(t/1));cur.lo=mix(from.lo,step>2?1:0,ease((t-.2)/1.5));cur.lid=step===2?1-ease((t-1.3)/1.2):mix(from.lid,step<2?1:0,u);cur.draw=step===0?mix(from.draw,1,ease(t/2.6)):1;cur.fill=step===0?0:step===1?ease((t-.1)/2.4):mix(from.fill,1,ease(t/.5))}
 globe.position.set(cur.g[0],0,cur.g[1]);globe.scale.setScalar(cur.g[2]);spin.rotation.y=(still?-1.7:-3.05+Math.max(0,n-(born||n))*.00012)+off;
 bx.position.set(cur.b[0],0,cur.b[1]);bx.scale.setScalar(cur.b[2]);bx.rotation.y=-.52+(1-cur.bo)*1.2;bx.visible=cur.bo>.01;lid.position.y=B-LH/2+.012+cur.lid*.75;lid.rotation.z=cur.lid*.14;
 lap.visible=cur.lo>.01;lap.position.set(cur.l[0],0,cur.l[1]);lap.scale.setScalar(cur.l[2]);scr.rotation.x=mix(1.5,-.16,ease((cur.lo-.25)/.75));
 const s=root.scale.x*cur.g[2],y0=root.position.y,h=y0+s*mix(-.05,2.62,cur.fill);dn.constant=h;up.constant=-h;const yy=(h-y0)/s-1.5,rr=Math.sqrt(Math.max(0,1-yy*yy));ring.visible=cur.fill>0&&cur.fill<1&&rr>.02;ring.position.y=yy+1.5;ring.scale.setScalar(rr*1.03);const lines=cur.fill<1;[L1,L2,paper,dw].forEach(o=>o.visible=lines);stand.children.forEach(o=>{if(o.isLineSegments)o.visible=lines});
 L1.geometry.setDrawRange(0,Math.floor(L1.geometry.attributes.position.count*Math.min(1,cur.draw*1.6)/2)*2);L2.geometry.setDrawRange(0,Math.floor(L2.geometry.attributes.position.count*Math.max(0,cur.draw*1.7-.7)/2)*2);gs.material.opacity=mix(.25,1,cur.fill);
 re.render(sc,cam)};
let dx=null;cv.onpointerdown=e=>{dx=e.clientX;cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(dx!==null){off+=(e.clientX-dx)*.007;dx=e.clientX}};cv.onpointerup=cv.onpointercancel=()=>dx=null;
W=0;size();new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(e[0].intersectionRatio>=.45&&!seen){seen=true;born=performance.now();go(still?3:0,!still)}},{threshold:[0,.45]}).observe(cv.parentElement);requestAnimationFrame(frame);sec.classList.add('ready');API.pick=pick;if(API.want!==null)pick(API.want);
})().catch(fail);
