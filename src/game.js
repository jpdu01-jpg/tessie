const $=i=>document.getElementById(i),TAU=Math.PI*2,rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)},cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const LV=[{n:'Le pré aux coquelicots',top:0x3f8fd0,mid:0x9fd3ee,bot:0xfdf3d8,fog:0xcfe6e6,sun:0xfff4d8,amb:0xdcecff,mu:{bpm:126,tr:0,min:0},par:120,gr:0x86C25A,fl:0x7DB455,tr:[0x6FAE4C,0x8CC25E],mt:0x9DBFA0,pa:0xffffff},
{n:'Le bois d’automne',top:0x5a86b0,mid:0xe8b987,bot:0xffe6b8,fog:0xe0bf95,sun:0xffe0b0,amb:0xe8d8cc,mu:{bpm:132,tr:-2,min:0},par:150,gr:0xB9A24A,fl:0xA8803F,tr:[0xD9772B,0xE8B23A],mt:0xB98A66,pa:0xE58A3A},
{n:'L’étang aux grenouilles',top:0x2a8b93,mid:0x8fd6c4,bot:0xf2f6d0,fog:0xaadccb,sun:0xfdfbe0,amb:0xcdeee8,mu:{bpm:138,tr:3,min:0},par:180,gr:0x5DB07A,fl:0x4FA3A8,tr:[0x4E9E6B,0x7FC08A],mt:0x7DB5A8,pa:0xEFFFD0},
{n:'La lande aux loups',top:0x0c1230,mid:0x2c3a73,bot:0x8b86c4,fog:0x3d4678,sun:0xdfe4ff,amb:0xa3add8,mu:{bpm:148,tr:-3,min:1},par:200,night:1,gr:0x5E8F78,fl:0x3E5F63,tr:[0x5C7FA0,0x7A6FA8],mt:0x4a5288,pa:0xFFE98A},
{n:'La colline du grand os',top:0x4b3f86,mid:0xee8a6d,bot:0xffdf9e,fog:0xe6a88c,sun:0xffdcb4,amb:0xe4cfe0,mu:{bpm:144,tr:1,min:0},par:240,gr:0x9DBB55,fl:0x9A8A52,tr:[0xE08E5A,0xB9C060],mt:0xC98A86,pa:0xFFD9E6}];
let save={open:1,best:{}};try{save=Object.assign(save,JSON.parse(localStorage.getItem('tessieos')||'{}'))}catch(e){}
const store=()=>{try{localStorage.setItem('tessieos',JSON.stringify(save))}catch(e){}};
/* ----- rendu ----- */
const R=new THREE.WebGLRenderer({canvas:$('v'),antialias:true});R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const cam=new THREE.PerspectiveCamera(55,1,.1,400);let sc,sun,hemi,santa,dog,lup,blob,snow,burst,moon,W=null;
function size(){const w=innerWidth,h=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio||1,1.75));R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?74:55;cam.updateProjectionMatrix()}addEventListener('resize',size);
function bake(g){g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),P=[],N=[],K=[];g.traverse(m=>{if(!m.isMesh)return;const q=(m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()).applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,m.matrixWorld)),c=m.material.color,p=q.attributes.position.array,n=q.attributes.normal.array;for(let i=0;i<p.length;i++){P.push(p[i]);N.push(n[i])}for(let i=0;i<p.length/3;i++)K.push(c.r,c.g,c.b)});const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(P,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));o.setAttribute('color',new THREE.Float32BufferAttribute(K,3));return o}
const vm=new THREE.MeshLambertMaterial({vertexColors:true}),geos={gift:[0,1,2,3].map(i=>bake(mkBone([0xF6F4EF,0xFFF0D2,0xF6F4EF,0xFBE3C0][i],1.15))),tree:bake(mkFir()),oak:bake(mkOak()),snowman:bake(mkRocks()),bush:bake(mkBush()),fl:[0,1,2].map(i=>bake(mkFlowers(i)))};
const vmesh=g=>{const m=new THREE.Mesh(g,vm);m.castShadow=true;return m};
function ctex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
const stripes=ctex(64,64,(c)=>{c.fillStyle='#F6F4EF';c.fillRect(0,0,64,64);c.fillStyle='#F26A1B';for(let i=-1;i<2;i++){c.beginPath();c.moveTo(i*64,64);c.lineTo(i*64+32,64);c.lineTo(i*64+96,0);c.lineTo(i*64+64,0);c.fill()}});stripes.wrapS=stripes.wrapT=THREE.RepeatWrapping;
const PM={lily:[mat(0x6CC46A),mat(0x3C8A55)],snow:[new THREE.MeshLambertMaterial({color:0x86C25A}),mat(0x8A6244)],ice:[new THREE.MeshPhongMaterial({color:0x6B4A34,shininess:90,specular:0xCBB9A0}),mat(0x4A3426)],crumble:[mat(0xD9B382),mat(0x8F6A45)],tramp:[mat(0xF26A1B),mat(0x14181F)],mv:[mat(0xE8CFA0),new THREE.MeshLambertMaterial({map:stripes})]};
function slab(w,d,h,r,bev){const a=w/2-bev,b=d/2-bev,s=new THREE.Shape();r=Math.min(r,a,b);s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);const g=new THREE.ExtrudeGeometry(s,{depth:h-2*bev,bevelSize:bev,bevelThickness:bev,bevelSegments:3,curveSegments:5});g.rotateX(-Math.PI/2);g.translate(0,-h+bev,0);return g}
function mkPlat(p){const g=G(),k=p.t=='lily'?'lily':p.mv?'mv':p.t,[a,b]=PM[k],ro=p.round?99:.7;const m1=new THREE.Mesh(slab(p.w+.16,p.d+.16,k=='lily'?.26:.42,ro,k=='lily'?.08:.14),a),m2=new THREE.Mesh(slab(p.w-.1,p.d-.1,k=='lily'?.16:k=='tramp'?.7:p.mv?.75:1.15,ro,k=='lily'?.05:.08),b);if(p.mv){const q=m2.geometry.attributes.uv;for(let i=0;i<q.count;i++)q.setXY(i,q.getX(i)*.6,q.getY(i)*.6)}m2.position.y=k=='lily'?-.16:-.3;if(k=='lily'){const q=add(g,BG,PM.lily[1],p.w*.28,.012,0,p.w*.42,.02,.07);q.rotation.y=.5;const f=G();f.position.set(-p.w*.3,.05,p.d*.2);for(let i=0;i<6;i++){const a=i*TAU/6;add(f,LG,0xF7B6CF,Math.cos(a)*.16,.07,Math.sin(a)*.16,.15,.06,.09,0,-a)}add(f,LG,0xFFD166,0,.12,0,.08);g.add(f)}m1.receiveShadow=m2.receiveShadow=true;m1.castShadow=true;g.add(m1,m2);
 if(k=='snow'||k=='ice'){const m3=new THREE.Mesh(slab(p.w*.66,p.d*.72,1.1,p.round?99:.6,.2),b);m3.position.y=-1.35;g.add(m3)}
 if(k=='tramp'){const t=new THREE.Mesh(new THREE.TorusGeometry(Math.min(p.w,p.d)*.33,.12,8,28),mat(C.cream));t.rotation.x=Math.PI/2;t.position.y=.03;g.add(t)}
 if(k=='crumble')for(let i=0;i<3;i++){const q=new THREE.Mesh(BG,mat(0x7D4C2C));q.scale.set(.05,.02,p.d*.35);q.position.set((i-1)*p.w*.22,.015,(i%2-.5)*.5);q.rotation.y=(i-1)*.8+.3;g.add(q)}
 return g}
function sky(l){const g=new THREE.SphereGeometry(300,24,16),c=[],p=g.attributes.position,a=new THREE.Color(l.top),b=new THREE.Color(l.mid),d=new THREE.Color(l.bot),q=new THREE.Color();for(let i=0;i<p.count;i++){const y=p.getY(i)/300;y>.22?q.lerpColors(b,a,cl((y-.22)/.35,0,1)):q.lerpColors(d,b,cl((y+.05)/.27,0,1));c.push(q.r,q.g,q.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,depthWrite:false}))}
/* le soleil (ou la lune) porte une empreinte de patte */
let moonT;function mkMoon(){moonT=ctex(512,512,c=>{const g=c.createRadialGradient(256,256,150,256,256,256);g.addColorStop(0,'rgba(255,240,200,.8)');g.addColorStop(1,'rgba(255,240,200,0)');c.fillStyle=g;c.fillRect(0,0,512,512);c.fillStyle='#FFF9E8';c.beginPath();c.arc(256,256,168,0,TAU);c.fill();c.fillStyle='#F2C98A';for(const[x,y,a,b,r]of[[256,300,58,48,0],[178,246,24,34,-.4],[222,196,25,37,-.12],[290,196,25,37,.12],[334,246,24,34,.4]]){c.beginPath();c.ellipse(x,y,a,b,r,0,TAU);c.fill()}})}
/* ----- construction d'un niveau ----- */
const dummy=new THREE.Object3D();
function load(n,view=true){const l=LV[n],D=buildLevel(n);if(sc)sc.traverse(o=>{if(o.isMesh&&![SG,LG,BG,...Object.values(geos).flat()].includes(o.geometry))o.geometry.dispose();if(o.isInstancedMesh)o.dispose()});
 PM.snow[0].color.setHex(l.gr);sc=new THREE.Scene();sc.fog=new THREE.Fog(l.fog,32,120);const sk=sky(l);sc.add(sk);hemi=new THREE.HemisphereLight(l.amb,0x8a7468,l.night?2.1:1.9);sc.add(hemi);sun=new THREE.DirectionalLight(l.sun,l.night?2:2.4);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-20,right:20,top:22,bottom:-22,near:1,far:70});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sc.add(sun,sun.target);
 moon=new THREE.Sprite(new THREE.SpriteMaterial({map:moonT,fog:false,depthWrite:false}));moon.scale.set(74,74,1);sc.add(moon);
 const bx=[0,1].map(k=>{const v=D.P.map(p=>k?p.z:p.x);return[Math.min(...v),Math.max(...v)]}),mid=bx.map(v=>(v[0]+v[1])/2),wid=bx.map(v=>v[1]-v[0]),flo=new THREE.Mesh(new THREE.PlaneGeometry(wid[0]+600,wid[1]+600),new THREE.MeshLambertMaterial({color:l.fl}));flo.rotation.x=-Math.PI/2;flo.position.set(mid[0],-24,mid[1]);sc.add(flo);
 for(const o of[0,1]){const NT=260,im=new THREE.InstancedMesh(o?geos.oak:geos.tree,vm,NT),c1=new THREE.Color(l.tr[0]),c2=new THREE.Color(l.tr[1]),cc=new THREE.Color();for(let j=0;j<NT;j++){const i=j*2+o;const s=2.2+rnd(i+9)*3.4,x=mid[0]+(rnd(i)-.5)*(wid[0]+130),z=mid[1]+(rnd(i+500)-.5)*(wid[1]+130),ne=D.P.some(p=>Math.abs(x-p.x)<p.w/2+9&&Math.abs(z-p.z)<p.d/2+9);dummy.position.set(x,-24,z);dummy.scale.setScalar(s*(ne?.7:1.2));dummy.rotation.y=i;dummy.updateMatrix();im.setMatrixAt(j,dummy.matrix);im.setColorAt(j,o?cc.lerpColors(c1,c2,rnd(i+77)):cc.set(l.night?0x9fb0e0:0xffffff))}im.frustumCulled=false;sc.add(im)}
 for(let i=0;i<16;i++){const h=26+rnd(i+70)*30,m=new THREE.Mesh(new THREE.ConeGeometry(h*.9,h*1.5,6),new THREE.MeshLambertMaterial({color:l.mt,flatShading:true})),a=i*TAU/16,q=95+rnd(i)*45;m.position.set(mid[0]+Math.cos(a)*(wid[0]/2+q),-24+h*.55,mid[1]+Math.sin(a)*(wid[1]/2+q));m.rotation.y=i;sc.add(m)}
 D.P.forEach(p=>{p.bx=p.x;p.by=p.y;p.bz=p.z;p.g=mkPlat(p);p.dx=p.dy=p.dz=0;p.tm=0;p.off=0;sc.add(p.g);
  if(!p.mv&&p.t=='snow'&&p.lw>=5&&p.i&&p.h==p.he&&!p.round)for(const s of[-1,1])if(rnd(p.i*3+s)>.35){const m=vmesh(rnd(p.i+s)>.5?geos.bush:geos.tree);const q=m.geometry==geos.bush?.5:.55+rnd(p.i+s*7)*.3;m.scale.setScalar(q);{const[a,b]=loc(p.h,s*(p.lw/2-.45),(rnd(p.i*5+s)-.5)*(p.ld-1.4));m.position.set(a,-.05,b)}p.g.add(m)}
  if(!p.mv&&p.t=='snow')for(let i=0;i<Math.min(6,p.w*p.d/9);i++){const m=vmesh(geos.fl[(p.i+i)%3]);m.castShadow=false;const s=i%2?1:-1;if(p.round){const a=rnd(p.i*4+i*3)*TAU,q=p.w*(.36+rnd(i)*.07);m.position.set(Math.cos(a)*q,0,Math.sin(a)*q)}else{const[a,b]=loc(p.h,s*(p.lw/2-.35-rnd(p.i*9+i)*p.lw*.18),(rnd(p.i*4+i*3)-.5)*(p.ld-.9));m.position.set(a,0,b)}p.g.add(m)}});
 D.G=D.G.map((q,i)=>{const m=vmesh(geos.gift[i%4]);m.position.set(q[0],q[1],q[2]);sc.add(m);return{x:q[0],y:q[1],z:q[2],p:q[3],m,i}});
 D.E.forEach(e=>{e.m=mkBoar();sc.add(e.m);e.dir=1;e.pos=0;e.dead=0;e.x=e.p.x+(e.ax=='x'?0:e.off);e.z=e.p.z+(e.ax=='x'?e.off:0);e.y=e.p.y});
 D.L.forEach(e=>{e.m=mkWolf();sc.add(e.m);wolfHome(e)});
 D.B.forEach(b=>{const s=vmesh(geos.snowman),r=G(),[a,q]=loc(b.h,-b.s*(b.w/2+3.2),b.lz);s.position.set(b.x+a,b.y-.6,b.z+q);b.g=s;sc.add(s);r.add(new THREE.Mesh(slab(2.4,2.4,.9,.8,.15),PM.snow[0]));r.position.set(b.x+a,b.y-.58,b.z+q);sc.add(r);b.m=new THREE.Mesh(new THREE.DodecahedronGeometry(1,0),mat(0x8A8D94));b.m.scale.setScalar(.55);b.m.castShadow=true;sc.add(b.m)});
 D.D.forEach(d=>{d.m=mkToy(d.k=='T'?0xE2574C:0x3D7FC4);d.m.position.set(d.x,d.y,d.z);sc.add(d.m);d.f=0});
 D.K=D.K.map(k=>{const m=mkTreat();m.position.set(k[0],k[1]+.75,k[2]);sc.add(m);return{x:k[0],y:k[1],z:k[2],m,cd:0}});
 D.M=D.M.map(k=>{const m=mkMagic();m.position.set(k[0],k[1]+1,k[2]);sc.add(m);return{x:k[0],y:k[1],z:k[2],m,cd:0}});
 D.A.forEach(a=>{a.st=0;a.cd=0;a.d=a.s;a.hug=0;a.m=mkEliott();a.m.scale.setScalar(1.12);a.m.visible=false;sc.add(a.m);a.b=[-1,1].map(s=>{const b=vmesh(geos.bush),r=new THREE.Mesh(slab(2.6,2.6,.9,.8,.15),PM.snow[0]),[u,v]=loc(a.p.h,s*(a.p.lw/2+3),a.lz);b.position.set(a.p.x+u,a.p.y-.25,a.p.z+v);r.position.copy(b.position);r.receiveShadow=true;sc.add(b,r);return b})});
 D.CP.forEach(c=>{const g=G();for(const s of[-1,1]){const h=(c.p.h==c.p.he?c.p.lw/2-.5:c.p.lw/2-.5)*(c.p.round?.86:1);add(g,new THREE.CylinderGeometry(.07,.07,1.7,8),C.night,s*h,.85,0)}c.f=add(g,BG,new THREE.MeshLambertMaterial({color:C.grey}),-(c.p.lw/2-.5)*(c.p.round?.86:1)+.4,1.4,0,.75,.5,.05);g.position.set(c.x,c.y,c.z);g.rotation.y=-c.p.h*Math.PI/2;sc.add(g);c.on=0});
 const F=D.fin,fg=G();for(const s of[-1,1])add(fg,new THREE.CylinderGeometry(.2,.2,4,12),new THREE.MeshLambertMaterial({map:stripes}),s*2.6,2,0);const ban=ctex(1024,200,(c,w,h)=>{c.fillStyle='#F26A1B';c.fillRect(0,0,w,h);c.fillStyle='#F6F4EF';c.font='900 118px NS';c.textAlign='center';c.textBaseline='middle';c.fillText('ARRIVÉE',w/2,h/2+8)});add(fg,BG,new THREE.MeshLambertMaterial({map:ban}),0,3.7,0,5.6,1.09,.2);fg.position.set(F.x,F.y,F.z);fg.rotation.y=-F.h*Math.PI/2;sc.add(fg);
 const big=mkKennel();{const[a,b]=loc(F.h,0,-3.4);big.position.set(F.x+a,F.y,F.z+b);big.rotation.y=-F.h*Math.PI/2}sc.add(big);
 for(const o of D.X){const t=G(),lf=new THREE.MeshLambertMaterial({color:0xD9772B,flatShading:true}),l2=new THREE.MeshLambertMaterial({color:0xE8B23A,flatShading:true});add(t,new THREE.CylinderGeometry(1.3,2.6,42,10),0x7A5C4B,0,-4,0);for(let i=0;i<9;i++){const a=i*2.4,q=i?5.5:0;add(t,new THREE.IcosahedronGeometry(i?4.2:6.5,1),i%2?l2:lf,Math.cos(a)*q,21+(i%3)*2.2,Math.sin(a)*q)}t.position.set(o.x,o.y,o.z);sc.add(t)}
 santa=G();dog=mkTessie();lup=mkWolf(0xD08A45,0x97592A,0xFFE3BD);lup.scale.setScalar(1.12);lup.userData.b.traverse(o=>{if(o.isMesh)o.castShadow=true});santa.add(dog,lup);sc.add(santa);blob=new THREE.Mesh(new THREE.CircleGeometry(.48,24),new THREE.MeshBasicMaterial({color:0x14181F,transparent:true,opacity:.38,depthWrite:false}));blob.rotation.x=-Math.PI/2;sc.add(blob);
 const sg=new THREE.BufferGeometry(),sp=new Float32Array(1500);for(let i=0;i<500;i++){sp[i*3]=rnd(i)*50;sp[i*3+1]=rnd(i+900)*30;sp[i*3+2]=rnd(i+1800)*50}sg.setAttribute('position',new THREE.BufferAttribute(sp,3));snow=new THREE.Points(sg,new THREE.PointsMaterial({color:l.pa,size:l.night?.17:.14,transparent:true,opacity:.9,map:ctex(32,32,c=>{c.fillStyle='#fff';c.beginPath();c.arc(16,16,15,0,TAU);c.fill()}),alphaTest:.4}));snow.frustumCulled=false;sc.add(snow);
 burst=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.1,0),new THREE.MeshLambertMaterial(),90);burst.frustumCulled=false;burst.q=Array.from({length:90},()=>({l:0,x:0,y:0,z:0,a:0,b:0,c:0}));burst.n=0;for(let i=0;i<90;i++)burst.setColorAt(i,new THREE.Color(1,1,1));sc.add(burst);
 W={n,l,...D,sk,t:0,time:0,lives:5,got:0,eat:0,dogs:{},score:0,combo:0,cT:0,cp:{x:0,y:0,z:1.5,h:0},yh:0,pl:{x:0,y:0,z:1.5,vx:0,vy:0,vz:0,g:null,co:0,jb:0,inv:0,bike:0,wolf:0,ko:0,face:Math.PI,sq:0,fall:0,air:0},yaw:0,st:'play',end:0};snapCam();hud()}
/* ----- commandes ----- */
const key={},inp={x:0,z:0,j:0},bot={on:0,x:0,z:0,j:0};let touch={x:0,z:0,j:0};
const jumpK=['Space'],isJ=c=>jumpK.includes(c);
addEventListener('keydown',e=>{if(e.target.tagName=='INPUT')return;if(/^Arrow|^Space$/.test(e.code)&&mode=='play')e.preventDefault();if(e.repeat)return;key[e.code]=1;if(mode=='play'&&isJ(e.code)&&W)W.pl.jb=.13;if(e.code=='Escape'){mode=='play'?pause(1):mode=='pause'&&pause(0)}if(e.key=='m'||e.key=='M')mute()});
addEventListener('keyup',e=>{key[e.code]=0});addEventListener('blur',()=>{for(const k in key)key[k]=0;if(mode=='play'&&!document.body.classList.contains('touch'))pause(1)});
function stick(){const b=$('js'),on=!!touch.id;b.className=on?'on':'';b.style.left=on?touch.ox-65+'px':'';b.style.top=on?touch.oy-65+'px':'';b.style.bottom=on?'auto':'';const l=Math.max(1,Math.hypot(touch.x,touch.z));$('jk').style.transform='translate('+touch.x/l*40+'px,'+touch.z/l*40+'px)'}
/* plein écran (Android et ordinateur ; l'iPhone passe par l'écran d'accueil) */
const fsOK=!!(document.documentElement.requestFullscreen&&document.fullscreenEnabled),isTouch=()=>document.body.classList.contains('touch');
async function full(v){if(!fsOK)return;try{if(v){if(!document.fullscreenElement)await document.documentElement.requestFullscreen({navigationUI:'hide'});if(isTouch())await screen.orientation.lock('landscape')}else await document.exitFullscreen()}catch(_){}}
document.addEventListener('fullscreenchange',()=>{const t=document.fullscreenElement?'Quitter le plein écran':'Plein écran';for(const i of['fs1','fs2'])$(i).textContent=t;size()});
let drag=null;$('v').addEventListener('pointerdown',e=>{if(e.pointerType=='touch'){if(e.clientX<innerWidth*.5&&!touch.id){touch.id=e.pointerId;touch.ox=e.clientX;touch.oy=e.clientY}else if(W){touch.jid=e.pointerId;touch.j=1;W.pl.jb=.13}}else{drag=e.clientX}try{$('v').setPointerCapture(e.pointerId)}catch(_){}stick()});
$('v').addEventListener('pointermove',e=>{if(e.pointerId===touch.id){const k=46;touch.x=cl((e.clientX-touch.ox)/k,-1,1);touch.z=cl((e.clientY-touch.oy)/k,-1,1);stick()}else if(drag!==null&&W){W.yaw-=(e.clientX-drag)*.006;W.yh=2.5;drag=e.clientX}});
const pu=e=>{if(e.pointerId===touch.id){touch.id=0;touch.x=touch.z=0;stick()}if(e.pointerId===touch.jid){touch.jid=0;touch.j=0}drag=null};$('v').addEventListener('pointerup',pu);$('v').addEventListener('pointercancel',pu);
/*PAD*/
/* ----- simulation ----- */
const GR=26,JV=10.4,PR=.3;
function platMove(p,dt){let nx=p.bx,ny=p.by,nz=p.bz;if(p.mv){const v=p.mv[1]*Math.sin(TAU*W.t/p.mv[2]);p.mv[0]=='x'?nx+=v:p.mv[0]=='z'?nz+=v:ny+=v}if(p.t=='crumble'){if(p.tm>0){p.tm+=dt;if(p.tm>.75)p.off+=dt*(4+p.off*3);if(p.tm>3.6){p.tm=0;p.off=0}}ny-=p.off}p.dx=nx-p.x;p.dy=ny-p.y;p.dz=nz-p.z;p.x=nx;p.y=ny;p.z=nz}
const over=(p,x,z,r=PR)=>p.round?Math.hypot(x-p.x,z-p.z)<p.w/2+r-.12:Math.abs(x-p.x)<p.w/2+r-.12&&Math.abs(z-p.z)<p.d/2+r-.12;
function pop(x,y,z,c,n=10,v=3){for(let i=0;i<n;i++){const q=burst.q[burst.n],a=Math.random()*TAU;Object.assign(q,{l:.7,x,y,z,a:Math.cos(a)*v*Math.random(),b:v*(.4+Math.random()),c:Math.sin(a)*v*Math.random()});burst.setColorAt(burst.n,new THREE.Color(c));burst.n=(burst.n+1)%90}burst.instanceColor.needsUpdate=true}
function hurt(fall){const p=W.pl;if(!fall&&p.inv>0||W.st!='play')return;if(!fall&&p.wolf>0)return;if(bot.god&&!fall)return;W.lives--;W.deaths=(W.deaths||0)+1;Snd.fx('hit');hud();Snd.wild(0);W.st='down';W.end=fall?.7:1;if(!fall){p.vy=7;p.vx*=-.6;p.vz=4;p.g=null}}
function respawn(){if(W.lives<=0){W.st='over';Snd.fx('over');return finish(false)}const c=W.cp;Object.assign(W.pl,{x:c.x,y:c.y+.6,z:c.z,vx:0,vy:0,vz:0,g:null,inv:2,bike:0,wolf:0,ko:0,face:Math.atan2(FO[c.h][0],FO[c.h][1])});W.yaw=-c.h*Math.PI/2;W.yh=0;snapCam();W.P.forEach(p=>{if(p.t=='crumble'){p.tm=0;p.off=0}});W.L.forEach(e=>{if(!e.dead&&!e.fl)wolfHome(e)});W.st='play'}
/* ----- loups : ils attendent, puis poursuivent Tessie de plateforme en plateforme dans leur zone ----- */
function wolfHome(e){Object.assign(e,{x:e.hx,y:e.hy,z:e.hz,vx:0,vy:0,vz:0,g:e.p,run:0,dead:0,face:e.front?0:Math.PI,cd:0})}
function wolves(dt){const p=W.pl,fear=p.wolf>0;for(const e of W.L){if(e.dead){e.dead+=dt;continue}if(e.fl){e.vy-=GR*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;e.z+=e.vz*dt;continue}
  const dx=p.x-e.x,dz=p.z-e.z,D=Math.hypot(dx,dz),here=p.g&&p.g.wz==e.wz;
  /* Tessie est un loup : ils s'enfuient, et sautent de la piste si elle les coince */
  if(fear&&D<15&&Math.abs(p.y-e.y)<4&&W.st=='play'){if(!e.af){e.af=1;Snd.fx('yelp');if(!W.peur){W.peur=1;say('Les loups ont peur de Tessie')}}e.run=1;e.cd=0;if(e.g&&D<3.2){const s=e.x>=e.g.x?1:-1;const lat=e.g.h%2;Object.assign(e,lat?{fl:1,vx:0,vy:7,vz:(e.z>=e.g.z?1:-1)*8,g:null}:{fl:1,vx:s*8,vy:7,vz:0,g:null});e.face=Math.atan2(e.vx,e.vz);Snd.fx('yelp');continue}}else e.af=0;
  if(!e.run){if(W.st=='play'&&here&&(e.front?D<14.5:dx*FO[e.p.h][0]+dz*FO[e.p.h][1]>1.6)){e.run=1;e.cd=.35;Snd.fx('howl');if(!W.wolf){W.wolf=1;say('Les loups ! Cours !')}}else continue}
  if(e.cd>0){e.cd-=dt;continue}
  if(e.g){const q=e.g,ax=q.w/2-.35,az=q.d/2-.35,v=W.st!='play'?0:D>12?9:D>5?7.6:6.5,k=1-Math.exp(-(q.t=='ice'?3.5:7)*dt);e.y=q.y;
   /* vers Tessie, ou vers la plateforme suivante de la zone si elle a changé de plateforme */
   let go=null,gx=p.x,gz=p.z;const lg=p.lg;if(!e.af&&lg&&lg!=q&&lg.wz==e.wz){const s=lg.i>q.i?1:-1;go=W.P.find(r=>r.i==q.i+s&&r.wz==e.wz);if(go){gx=cl(e.x+(p.x-e.x)*.3,go.x-go.w/2+.7,go.x+go.w/2-.7);gz=cl(e.z+(p.z-e.z)*.3,go.z-go.d/2+.7,go.z+go.d/2-.7)}}
   const ex=gx-e.x,ez=gz-e.z,ED=Math.hypot(ex,ez);let tx=ED>.1?ex/ED:0,tz=ED>.1?ez/ED:0;if(e.af){tx=-tx;tz=-tz}for(const f of W.L)if(f!=e&&!f.dead){const a=e.x-f.x,b=e.z-f.z,r=Math.hypot(a,b);if(r<1.1){tx+=(r>.01?a/r:.5)*.9;tz+=(r>.01?b/r:0)*.3}}
   e.vx+=(tx*v-e.vx)*k;e.vz+=(tz*v-e.vz)*k;let nx=e.x+e.vx*dt,nz=e.z+e.vz*dt;const out=nz<q.z-az||nz>q.z+az||nx<q.x-ax||nx>q.x+ax;
   if(out&&go&&W.st=='play'&&ED<7){const vy=9.4,t=(vy+Math.sqrt(Math.max(0,vy*vy-52*(go.y-e.y))))/26;e.vy=vy;e.vx=ex/t;e.vz=ez/t;e.g=null;e.to=go;continue}
   e.x=cl(nx,q.x-ax,q.x+ax);e.z=cl(nz,q.z-az,q.z+az);if(e.x!=nx)e.vx=0;if(e.z!=nz)e.vz=0}
  else{e.vy-=GR*dt;e.x+=e.vx*dt;e.z+=e.vz*dt;e.y+=e.vy*dt;if(e.vy<0&&e.y<=e.to.y){e.y=e.to.y;e.g=e.to;e.vy=0}}
  const s=Math.hypot(e.vx,e.vz);if(s>.5)e.face+=Math.atan2(Math.sin(Math.atan2(e.vx,e.vz)-e.face),Math.cos(Math.atan2(e.vx,e.vz)-e.face))*(1-Math.exp(-12*dt));
  const h=p.y-e.y;if(W.st=='play'&&Math.hypot(p.x-e.x,p.z-e.z)<.85&&h<1.15&&h>-.9&&!fear){if(p.vy<0&&h>.3){e.dead=.001;p.vy=key.Space||touch.j||pad.j||bot.j?11:7.5;p.sq=-.3;Snd.fx('stomp');pop(e.x,e.y+.7,e.z,0x6B7486,14,4)}else hurt()}}}
/* ----- Eliott surgit d'un buisson et traverse la piste ; câlin (petit élan) ou, parfois, bousculade ----- */
const luck={ami:.8,ko:.4};
function friends(dt){const p=W.pl;for(const a of W.A){a.cd-=dt;const q=a.p,R=RI[q.h],U=FO[q.h],pl=(p.x-q.x)*R[0]+(p.z-q.z)*R[1],pz=-(p.x-q.x)*U[0]-(p.z-q.z)*U[1],vz=-p.vx*U[0]-p.vz*U[1],dz=pz-a.lz,lw=q.lw/2,ld=q.ld/2;
  if(!a.st){if(W.st=='play'&&a.cd<=0&&p.g==q&&dz>1&&dz<8){if(Math.random()>luck.ami){a.cd=5;continue}a.d=Math.random()<.5?-1:1;a.st=1;a.t=0;a.hit=0;a.hug=0;a.l=-a.d*(lw+3);a.y=q.y;a.s=a.lz;a.x=q.x+a.l*R[0]-a.s*U[0];a.cz=q.z+a.l*R[1]-a.s*U[1];Snd.fx('bark',1);say('Eliott arrive !')}continue}
  a.t+=dt;if(a.st==1){if(a.t>.5)a.st=2;else continue}
  if(a.hug>0){a.hug-=dt;continue}
  const z=cl(pz+vz*.25,-ld+.6,ld-.6);if(!a.hit)a.s+=cl(z-a.s,-3.2*dt,3.2*dt);a.l+=a.d*7.5*dt;a.x=q.x+a.l*R[0]-a.s*U[0];a.cz=q.z+a.l*R[1]-a.s*U[1];const o=Math.abs(a.l)-lw;a.y=q.y+(o>0&&o<3?Math.sin(o/3*Math.PI)*1.1:0);
  if(o>=3&&a.l*a.d>0){a.st=0;a.cd=8;continue}
  const h=p.y-a.y;if(!a.hit&&W.st=='play'&&Math.hypot(p.x-a.x,p.z-a.cz)<.95&&h<.95&&h>-.9){a.hit=1;
   if(p.wolf<=0&&Math.random()<luck.ko){p.ko=.95;p.inv=Math.max(p.inv,1.5);p.vx=p.vx*.3*Math.abs(U[0])+a.d*8*R[0];p.vz=p.vz*.3*Math.abs(U[1])+a.d*8*R[1];p.vy=4.5;p.g=null;p.co=0;Snd.fx('tumble');say('Eliott, doucement !');pop(p.x,p.y+.8,p.z,0xFFD166,12,4)}
   else{a.hug=.6;if(p.wolf<=0)p.bike=Math.max(p.bike,2.5);Snd.fx('kiss');say('Câlin d’Eliott');pop(p.x,p.y+1,p.z,0xF08A93,14,3.5)}}}}
function step(dt){const p=W.pl;W.t+=dt;W.P.forEach(q=>platMove(q,dt));if(W.st=='win'){W.end-=dt}else if(W.st=='play')W.time+=dt;
 let ix=0,iz=0,jh=0;if(W.st=='play'){if(bot.on){ix=bot.x;iz=bot.z;jh=bot.j}else{ix=(key.ArrowRight||key.KeyD?1:0)-(key.ArrowLeft||key.KeyA?1:0)+touch.x+pad.x;iz=(key.ArrowDown||key.KeyS?1:0)-(key.ArrowUp||key.KeyW?1:0)+touch.z+pad.z;jh=key.Space||touch.j||pad.j;const c=Math.cos(W.yaw),s=Math.sin(W.yaw);[ix,iz]=[ix*c+iz*s,iz*c-ix*s]}if(p.ko>0)ix=iz=jh=0}
 const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L}const sp=p.bike>0?11:p.wolf>0?9:7,ac=p.ko>0?2.2:p.g?(p.g.t=='ice'?2.1:13):6.5,k=1-Math.exp(-ac*dt);
 if(W.st!='down'){p.vx+=(ix*sp-p.vx)*k;p.vz+=(iz*sp-p.vz)*k}if(L>.15)p.face+=Math.atan2(Math.sin(Math.atan2(ix,iz)-p.face),Math.cos(Math.atan2(ix,iz)-p.face))*(1-Math.exp(-14*dt));
 if(p.g){p.lg=p.g;p.x+=p.g.dx;p.z+=p.g.dz;p.y=p.g.y;p.co=.11}else p.co-=dt;p.jb-=dt;
 if(p.jb>0&&p.co>0&&p.ko<=0&&W.st=='play'){p.vy=JV;p.g=null;p.co=0;p.jb=0;p.jp=1;p.sq=-.25;Snd.fx('jump')}
 if(p.jp&&!jh&&p.vy>4.5){p.vy=4.5}if(p.vy<=0)p.jp=0;
 const py=p.y;p.x+=p.vx*dt;p.z+=p.vz*dt;
 if(W.st!='down')for(const q of W.P){if(q.off>.4||!over(q,p.x,p.z))continue;if(p.y<q.y-.38&&p.y+1.5>q.y-1){const a=p.x-q.x,b=p.z-q.z;if(q.round){const n=Math.hypot(a,b)||1,k=(q.w/2+PR-.12)/n;p.x=q.x+a*k;p.z=q.z+b*k;p.vx*=.3;p.vz*=.3;continue}const ex=q.w/2+PR-.12-Math.abs(a),ez=q.d/2+PR-.12-Math.abs(b);if(ex<ez){p.x+=Math.sign(a)*ex;p.vx=0}else{p.z+=Math.sign(b)*ez;p.vz=0}}}
 if(p.g){if(!over(p.g,p.x,p.z)||p.g.off>.4){p.g=null}}
 if(!p.g){p.vy-=GR*dt;p.y+=p.vy*dt;p.air+=dt;if(p.vy<=0&&W.st!='down')for(const q of W.P){if(q.off>.4||!over(q,p.x,p.z))continue;const top=q.y;if(p.y<=top&&py>=top-Math.max(0,q.dy)-.38){p.y=top;if(q.t=='tramp'){p.vy=16.2;p.sq=-.4;p.jp=0;Snd.fx('bounce');pop(p.x,p.y,p.z,0xF26A1B)}else{p.g=q;p.vy=0;if(p.air>.25){p.sq=.3;Snd.fx('land');pop(p.x,p.y+.1,p.z,0xffffff,5,1.6)}if(q.t=='crumble'&&!q.tm){q.tm=.001;Snd.fx('crack')}}p.air=0;break}}}
 if(p.inv>0)p.inv-=dt;if(p.bike>0)p.bike-=dt;if(p.ko>0)p.ko-=dt;if(p.wolf>0){p.wolf-=dt;if(p.wolf<=0){p.inv=Math.max(p.inv,1);Snd.wild(0);Snd.fx('unwolf')}}W.cT-=dt;if(W.cT<=0)W.combo=0;
 if(W.yh>0)W.yh-=dt;else if(p.g&&W.st=='play'){const a=-p.g.he*Math.PI/2-W.yaw;W.yaw+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-3.2*dt))}
 const near=(a,b,c,r)=>(p.x-a)**2+(p.y+.7-b)**2+(p.z-c)**2<r*r;
 if(W.st=='play'){for(const g of W.G){if(g.x_)continue;let gx=g.x,gy=g.y,gz=g.z;if(g.p){gx+=g.p.x-g.p.bx;gy+=g.p.y-g.p.by;gz+=g.p.z-g.p.bz}g.cx=gx;g.cy=gy;g.cz=gz;if(near(gx,gy,gz,1)){g.x_=1;g.m.visible=false;W.got++;W.combo++;W.cT=1.2;Snd.fx('gift',W.combo-1);pop(gx,gy,g.z,0xFFC46B,7,2.6);if(W.got%25==0){W.lives++;Snd.fx('life');say('Une vie en plus')}hud()}}
  for(const d of W.D)if(!d.f&&near(d.x,d.y+.5,d.z,1.5)){d.f=1;W.dogs[d.k]=1;Snd.fx('squeak');pop(d.x,d.y+1,d.z,0xF08A93,16,4);say(d.k=='T'?'Balle rouge trouvée':'Balle bleue trouvée');hud()}
  for(const b of W.K){b.cd-=dt;if(b.cd<=0&&near(b.x,b.y+.7,b.z,1.2)){p.bike=7;b.cd=9;Snd.fx('crunch');say('Friandise ! À fond !')}}
  for(const b of W.M){b.cd-=dt;if(b.cd<=0&&near(b.x,b.y+1,b.z,1.3)){p.wolf=9;b.cd=14;Snd.fx('howl');Snd.wild(1);say('Tessie devient un loup !');pop(p.x,p.y+.8,p.z,0x9FE8FF,26,5)}}
  for(const c of W.CP)if(!c.on&&p.g==c.p){W.CP.forEach(q=>{if(W.CP.indexOf(q)<=W.CP.indexOf(c))q.on=1});W.cp={x:c.x,y:c.y,z:c.z,h:c.h};Snd.fx('cp');pop(c.x,c.y+1.5,c.z,0xF26A1B,14,4)}
  if(near(W.fin.x,W.fin.y+.7,W.fin.z,2)){W.st='win';W.end=2.6;Snd.music(null);Snd.fx('win');for(let i=0;i<5;i++)pop(p.x+(i-2),p.y+2,p.z,[0xF26A1B,0xFFC46B,0xF6F4EF][i%3],14,6)}
  if(p.y<Math.min(W.cp.y,p.gy??0)-13)hurt(true);if(p.g)p.gy=p.y}
 for(const e of W.E){if(e.dead){e.dead+=dt;continue}const v=e.sp*dt;e.pos+=e.dir*v;if(Math.abs(e.pos)>e.a){e.pos=Math.sign(e.pos)*e.a;e.dir*=-1}e.x=e.p.x+(e.ax=='x'?e.pos:e.off);e.z=e.p.z+(e.ax=='x'?e.off:e.pos);e.y=e.p.y;const dx=Math.abs(p.x-e.x),dz=Math.abs(p.z-e.z),h=p.y-e.y,lx=e.ax=='x'?.95:.65,lz=e.ax=='x'?.65:.95;if(W.st=='play'&&dx<lx+(p.wolf>0?.3:0)&&dz<lz+(p.wolf>0?.3:0)&&h<1.05&&h>-.9){if(p.wolf>0){e.dead=.001;W.eat++;p.sq=-.2;Snd.fx('crunch');say('Miam !');pop(e.x,e.y+.6,e.z,0x7D5B4A,16,4.5);pop(e.x,e.y+.8,e.z,0xF6F4EF,8,4)}else if(p.vy<0&&h>.35){e.dead=.001;p.vy=key.Space||touch.j||pad.j||bot.j?11:7.5;p.sq=-.3;Snd.fx('stomp');pop(e.x,e.y+.6,e.z,0x7D5B4A,12,4)}else hurt()}}
 wolves(dt);friends(dt);
 for(const b of W.B){const T=2.9,u=((W.t+b.ph)%T)/T,L=b.w+7,d=u*L;let y=b.y+.55;if(d>b.w+2.6)y-=((d-b.w-2.6)*1.1)**2;else if(d<2.4)y+=.7*(1-d/2.4);const[a,q]=loc(b.h,b.s*(d-b.w/2-2.4),b.lz);b.cx=b.x+a;b.cz=b.z+q;b.cy=y;b.r=d;if(W.st=='play'&&Math.hypot(p.x-b.cx,p.z-b.cz)<.8&&Math.abs(p.y+.6-y)<1.05)hurt()}
 for(const q of burst.q)if(q.l>0){q.l-=dt;q.b-=9*dt;q.x+=q.a*dt;q.y+=q.b*dt;q.z+=q.c*dt}
 if(W.st=='down'){W.end-=dt;if(W.end<=0)respawn()}else if(W.st=='win'&&W.end<=0&&!W.fini){W.fini=1;finish(true)}}
/* ----- affichage ----- */
const camP=new THREE.Vector3(),look=new THREE.Vector3();function camT(o){const p=W.pl,y=Math.max(p.y,Math.min(W.cp.y,p.gy??0)-7),d=innerWidth<innerHeight?10.5:9.2;o.set(p.x+Math.sin(W.yaw)*d,y+5.4,p.z+Math.cos(W.yaw)*d);return y}
function snapCam(){const y=camT(camP);look.set(W.pl.x,y+1.1,W.pl.z-3)}
const v3=new THREE.Vector3();
function draw(dt){const p=W.pl,t=W.t,y=camT(v3);camP.lerp(v3,1-Math.exp(-6*dt));v3.set(p.x-Math.sin(W.yaw)*3,y+1.1,p.z-Math.cos(W.yaw)*3);look.lerp(v3,1-Math.exp(-8*dt));cam.position.copy(camP);cam.lookAt(look);W.sk.position.copy(camP);
 v3.set(26,0,-130).applyAxisAngle(new THREE.Vector3(0,1,0),0);moon.position.set(camP.x+36,camP.y+2,camP.z-190);sun.position.set(p.x+7,y+26,p.z+9);sun.target.position.set(p.x,y,p.z-4);
 for(const q of W.P){q.g.position.set(q.x+(q.tm>0&&q.tm<.75?Math.sin(t*70)*.05:0),q.y,q.z);q.g.visible=q.off<30&&Math.hypot(q.x-p.x,q.z-p.z)<130}
 for(const g of W.G)if(!g.x_){g.m.visible=Math.hypot(g.x-p.x,g.z-p.z)<70;if(!g.m.visible)continue;g.m.position.set(g.cx??g.x,(g.cy??g.y)+Math.sin(t*3+g.i)*.1,g.cz??g.z);g.m.rotation.y=t*1.8+g.i*.5}
 /* Tessie, ou le loup qu'elle devient ; elle clignote entre les deux quand la magie s'épuise */
 const wo=p.wolf>1.6||p.wolf>0&&Math.sin(t*22)>0;dog.visible=!wo;lup.visible=wo;const u=(wo?lup:dog).userData,v=Math.hypot(p.vx,p.vz),run=p.g?cl(v/7,0,1.3):0,ph=(W.rp=(W.rp||0)+dt*v*(wo?1.5:2.1));p.sq+=(0-p.sq)*(1-Math.exp(-11*dt));
 santa.position.set(p.x,p.y,p.z);santa.rotation.set(0,p.face,0);santa.scale.set(1+p.sq*.5,1-p.sq,1+p.sq*.5);if(!wo)santa.scale.multiplyScalar(1.12);santa.visible=!(p.inv>0&&p.ko<=0&&Math.sin(t*28)>.35);
 u.b.position.set(0,Math.abs(Math.sin(ph))*.1*run,0);u.b.rotation.set(p.g?Math.sin(ph)*.1*run:cl(-p.vy*.035,-.4,.4),0,0);u.h.rotation.x=Math.sin(ph+.6)*.1*run;u.t.rotation.set(wo?-.2:0,0,Math.sin(t*(p.bike>0?24:13))*.3);
 u.L.forEach((l,i)=>l.rotation.x=p.g?Math.sin(ph+(i%2?0:2.4)+(i>1?.5:0))*.95*run:i%2?-1:1);
 if(p.ko>0){u.b.position.y=.35;u.b.rotation.z=p.ko*8;if(Math.random()<dt*14)pop(p.x,p.y+1.1,p.z,0xFFD166,1,2)}
 if(p.bike>0&&p.g&&Math.random()<dt*22)pop(p.x,p.y+.15,p.z,0xE2574C,1,1.4);if(p.wolf>0&&Math.random()<dt*20)pop(p.x,p.y+.8,p.z,0x9FE8FF,1,1.6);
 if(W.st=='win'){santa.rotation.y=t*5;santa.position.y=p.y+Math.abs(Math.sin(t*8))*.6}if(W.st=='down')santa.rotation.x=(1-W.end)*-3;
 let by=-99;for(const q of W.P)if(q.off<.4&&over(q,p.x,p.z)&&q.y<=p.y+.3)by=Math.max(by,q.y);blob.visible=by>-50;blob.position.set(p.x,by+.045,p.z);const bs=cl(1.15-(p.y-by)*.09,.45,1.15);blob.scale.setScalar(bs);
 for(const e of W.E){const m=e.m;if(e.dead){m.scale.y=Math.max(.12,1-e.dead*7);m.visible=e.dead<1.1;continue}m.position.set(e.x??0,(e.y??0)+Math.abs(Math.sin(t*9+e.off))*.05,e.z??0);const a=e.ax=='x'?e.dir*Math.PI/2:e.dir>0?0:Math.PI;m.rotation.y+=Math.atan2(Math.sin(a-m.rotation.y),Math.cos(a-m.rotation.y))*Math.min(1,dt*9);m.userData.L.forEach((l,i)=>l.rotation.x=Math.sin(t*11+(i==0||i==3?0:Math.PI))*.55)}
 for(const e of W.L){const m=e.m,u=m.userData;if(e.dead){m.scale.y=Math.max(.12,1-e.dead*7);m.visible=e.dead<1.1;continue}if(e.fl)m.visible=e.y>-30;const s=Math.hypot(e.vx,e.vz),a=(e.ph=(e.ph||0)+dt*s*1.9);m.position.set(e.x,e.y,e.z);m.rotation.y=e.face;const sit=!e.run;u.b.rotation.x=sit?-.42:e.g?Math.sin(a)*.09:-.18;u.b.position.y=sit?-.1:e.g?Math.abs(Math.sin(a))*.08*Math.min(1,s/4):0;u.h.rotation.x=e.cd>0&&e.run?-.9:sit?.4:0;u.t.rotation.x=sit?.5:-.25;u.L.forEach((l,i)=>l.rotation.x=sit?(i%2?.42:1.1):e.g?Math.sin(a+(i%2?0:2.4)+(i>1?.5:0))*.85*Math.min(1,s/4):i%2?-1:1)}
 for(const b of W.B){b.m.position.set(b.cx??b.x,b.cy??-50,b.cz??b.z);b.m.rotation.set(0,-b.h*Math.PI/2,0);b.m.rotateZ(-(b.r??0)*b.s*1.8)}
 for(const d of W.D){const j=d.f?Math.abs(Math.sin(t*7))*1.1:Math.abs(Math.sin(t*2.5))*.12;d.m.position.y=d.y+j;d.m.userData.b.rotation.y=t*(d.f?5:1)}
 for(const k of W.K){k.m.visible=k.cd<=0;k.m.rotation.y=t*1.6;k.m.position.y=k.y+.75+Math.sin(t*2.5)*.12}
 for(const k of W.M){k.m.visible=k.cd<=0;k.m.rotation.y=t*1.3;k.m.position.y=k.y+1+Math.sin(t*2.2)*.15;k.m.userData.r.rotation.x=t*2;k.m.userData.r.scale.setScalar(1+Math.sin(t*4)*.08)}
 for(const a of W.A){const u=a.m.userData;a.m.visible=a.st>0;a.m.position.set(a.x??0,a.y??0,a.cz??0);a.m.rotation.y=a.hug>0?Math.atan2(p.x-a.x,p.z-a.cz):a.d*Math.PI/2-a.p.h*Math.PI/2;const q=a.hug>0?0:t*17;u.b.position.y=a.hug>0?Math.abs(Math.sin(t*16))*.3:Math.abs(Math.sin(q))*.08;u.t.rotation.z=Math.sin(t*26)*.6;u.L.forEach((l,i)=>l.rotation.x=Math.sin(q+(i%2?0:2.6))*(a.hug>0?0:.9));for(const[i,b]of a.b.entries())b.rotation.z=a.st==1&&(i?-1:1)==a.d?Math.sin(t*40)*.09:0}
 for(const c of W.CP)c.f.material.color.setHex(c.on?C.or:C.grey);
 const s=snow.geometry.attributes.position.array;for(let i=0;i<500;i++){s[i*3+1]+=dt*(W.l.night?Math.sin(t*.8+i)*.6:-.5-rnd(i)*.7);s[i*3]+=dt*(Math.sin(t+i)*.8+.4);for(const[k,o,r]of[[0,camP.x,50],[1,camP.y-4,30],[2,camP.z-16,50]]){const q=s[i*3+k]-o+r/2;s[i*3+k]=o-r/2+((q%r)+r)%r}}snow.geometry.attributes.position.needsUpdate=true;
 burst.q.forEach((q,i)=>{dummy.position.set(q.x,q.l>0?q.y:-999,q.z);dummy.rotation.set(0,0,0);dummy.scale.setScalar(Math.max(.01,q.l*1.4));dummy.updateMatrix();burst.setMatrixAt(i,dummy.matrix)});burst.instanceMatrix.needsUpdate=true;
 R.render(sc,cam);$('time').textContent=fmt(W.time);$('boost').style.transform='scaleX('+cl(p.wolf>0?p.wolf/9:p.bike/7,0,1)+')';$('boost').style.background=p.wolf>0?'#7FD6FF':'#E2574C'}
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function hud(){$('gifts').textContent=W.got+' / '+W.G.length;$('lives').textContent=W.lives;for(const k of'TE')$('d'+k).className=W.dogs[k]?'on':''}
let sayT;function say(s){$('say').textContent=s;$('say').className='on';clearTimeout(sayT);sayT=setTimeout(()=>$('say').className='',1700)}
/* ----- écrans ----- */
let mode='menu',cur=0,muted=false;
/* une partie : 5 vies pour tous les niveaux, à la suite */
const PAR=LV.map(l=>l.par);let run={lives:5,done:[]};
const recPts=r=>r.gifts*100+r.dogs*500+(r.eat||0)*200+Math.max(0,Math.round(PAR[r.level]-r.time_ms/1000))*10,runPts=()=>run.done.reduce((s,r)=>s+recPts(r),0);
const newRun=name=>{run={lives:5,done:[],name};start(0)};
function show(id){for(const s of['menu','pause','end','rank','cal','name'])$(s).hidden=s!=id;$('hud').hidden=mode!='play';const b=id&&$(id).querySelector('button.main');if(b)b.focus()}
function menu(){mode='menu';load(0);W.got=0;Snd.music(null);$('top').textContent=save.top?'Ta meilleure partie : '+save.top.toLocaleString('fr-FR')+' points.':'';show('menu')}
function start(i){if(isTouch())full(1);Snd.init();Snd.hold(false);Snd.wild(0);cur=i;load(i);W.lives=run.lives;hud();mode='play';show(null);document.activeElement.blur();Snd.music(LV[i].mu);say(LV[i].n)}
function pause(v){mode=v?'pause':'play';Snd.hold(v);show(v?'pause':null);if(!v){document.activeElement.blur();lastT=0}}
function mute(){muted=!muted;Snd.mute(muted);$('mute').textContent=muted?'Remettre le son':'Couper le son'}
function finish(ok){mode='end';if(!ok)Snd.music(null);run.lives=W.lives;const dogs=Object.keys(W.dogs).length,par=PAR[cur]*1000;let t=Math.round(W.time*1000);if(t==par)t++;
 /* niveau non terminé : temps de référence, donc aucun bonus de temps */
 run.done[cur]={level:cur,gifts:W.got,dogs,eat:W.eat,time_ms:ok?t:par,real:W.time};run.tot=run.tot||[];run.tot[cur]=W.G.length;
 const over=!ok||cur==LV.length-1,D=over?run.done:[run.done[cur]],sum=k=>D.reduce((s,r)=>s+r[k],0),p=runPts();
 $('eT').textContent=!over?'Niveau terminé':ok?'Bravo Tessie !':W.lives>0?'Partie terminée':'Plus de vies';$('eS').textContent=!over?LV[cur].n:ok?'Le grand os est à elle, et Eliott remue la queue.':W.lives>0?'Partie arrêtée au niveau '+(cur+1)+'.':'Tessie rentre faire la sieste. La partie s’arrête au niveau '+(cur+1)+'.';
 $('eG').textContent=sum('gifts')+' / '+(over?run.tot.reduce((a,b)=>a+b,0):W.G.length);$('eC').textContent=over?sum('dogs')+' / '+run.done.length*2:dogs+' / 2';$('eB').textContent=sum('eat');$('eM').textContent=fmt(sum('real'));$('eV').textContent=run.lives;$('eP').textContent=p.toLocaleString('fr-FR');
 $('eN').textContent=over?'Nouvelle partie':'Niveau suivant';$('eN').onclick=over?askName:()=>start(cur+1);$('eK').hidden=!(over&&hasAPI);$('eM2').hidden=!over;if(over&&!bot.on&&p>(save.top||0)){save.top=p;store()}show('end');record(over&&!bot.on)}
let lastT=0,acc=0;function frame(now){requestAnimationFrame(frame);if(window.__hold)return;const dt=lastT?Math.min(.05,(now-lastT)/1000):.016;lastT=now;if(!W)return;padPoll(dt);if(mode=='play'){acc+=dt;while(acc>=1/120){step(1/120);acc-=1/120;if(mode!='play')break}}else if(mode=='menu'){W.t+=dt;W.P.forEach(q=>platMove(q,dt));W.yaw=Math.sin(W.t*.25)*.5}if(mode!='pause')draw(dt)}
$('go').onclick=askName;$('pR').onclick=()=>pause(0);$('pM').onclick=()=>{Snd.hold(false);finish(false)};$('eM2').onclick=()=>{Snd.hold(false);menu()};$('mute').onclick=mute;for(const i of['fs1','fs2']){$(i).hidden=!fsOK;$(i).onclick=()=>full(!document.fullscreenElement)}$('pb').onclick=()=>mode=='play'&&pause(1);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode=='play')pause(1)});
/*SCORES*/
(async()=>{await document.fonts.load('900 40px NS').catch(()=>0);mkMoon();size();if(matchMedia('(pointer:coarse)').matches)document.body.classList.add('touch');$('go').disabled=false;$('go').textContent='Jouer';menu();requestAnimationFrame(frame);window.ok=1})();
