/* Niveaux : le parcours avance dans un cap (0 nord, 1 est, 2 sud, 3 ouest) et tourne avec turn:'R' ou 'L'.
   Dans un niveau, x est le décalage de côté et z la position le long du cap (négatif = vers l'avant). */
const RI=[[1,0],[0,1],[-1,0],[0,-1]],FO=[[0,-1],[1,0],[0,1],[-1,0]],loc=(h,x,z)=>[x*RI[h][0]-z*FO[h][0],x*RI[h][1]-z*FO[h][1]];
const NB=[71,102,102,122,126,120,136,150];/* nombre maximum d'os par niveau, connu du serveur de scores */
function buildLevel(n){const P=[],G=[],E=[],B=[],D=[],K=[],CP=[],L=[],M=[],A=[],X=[],S=[];let c={x:0,y:0,z:0,w:8,d:8},h=0,fin=null;
 const add=(x,y,z,lw,ld,o)=>{const odd=h%2,p={x,y,z,w:odd?ld:lw,d:odd?lw:ld,lw,ld,h,he:o.turn=='R'?(h+1)%4:o.turn=='L'?(h+3)%4:h,round:o.round,t:o.t||'snow',mv:o.mv&&[o.mv[0]=='x'&&odd?'z':o.mv[0],o.mv[1],o.mv[2]],main:!o.side,wz:o.wz||0,rain:o.rain,rv:(o.rv||[]).map(q=>[q[0]*ld,q[1]]),jets:(o.jets||[]).map((q,i)=>{const[a,b]=loc(h,q[0],q[1]*ld);return{a,b,ph:i*1.05}})};P.push(p);p.i=P.length-1;
  const at=(lx,lz)=>{const[a,b]=loc(h,lx,lz);return[x+a,z+b]};
  if(o.g=='row'){const k=Math.max(2,Math.round(ld/2));for(let i=0;i<k;i++){const lz=ld/2-(i+.5)*ld/k,[a,b]=at(0,lz);G.push([a,y+(p.rv.some(r=>Math.abs(r[0]-lz)<r[1]/2+.4)?2:.8),b,p])}}
  if(o.g=='ring'){const k=lw>11?10:6;for(let i=0;i<k;i++)G.push([x+Math.cos(i*TAU/k)*lw*.3,y+.8,z+Math.sin(i*TAU/k)*ld*.3,p])}
  if(o.g=='one')G.push([x,y+.8,z,p]);
  if(o.cp)CP.push({x,y,z,p,h:p.he});if(o.dog)D.push({x,y,z,k:o.dog,p});if(o.treat){const[a,b]=at(0,ld*.3);K.push([a,y+.2,b])}if(o.sif)S.push([x,y+.2,z]);if(o.magic)M.push([x,y+.2,z]);
  (o.ami||[]).forEach((q,i)=>A.push({p,lz:q*ld}));
  (o.e||[]).forEach(q=>E.push({p,ax:odd?'z':'x',off:h==1||h==2?-q[0]:q[0],a:lw/2-1.1,sp:q[1]||2}));
  /* loups : [de côté, le long (fraction), 1 s'il attend de face] */
  (o.wolves||[]).forEach(q=>{const[a,b]=at(q[0],q[1]*ld);L.push({p,hx:a,hy:y,hz:b,wz:o.wz,front:q[2]||0})});
  (o.balls||[]).forEach((oz,i)=>B.push({p,lz:oz*ld,x,z,w:lw,y,h,ph:i*1.1,s:i%2?-1:1}));return p};
 const go=(gap,w,d,o={})=>{const e=(h%2?c.w:c.d)/2,[a,b]=loc(h,o.x||0,-e-gap-d/2),x=c.x+a,y=c.y+(o.y||0),z=c.z+b;
  if(o.arc)for(let i=0;i<3;i++){const[u,v]=loc(h,(o.x||0)*(i+1)/4,-e-gap*(i+.5)/3);G.push([c.x+u,Math.max(c.y,y)+1.5+(i==1?.5:0),c.z+v,null])}
  const p=add(x,y,z,w,d,o);if(o.fin){const[u,v]=loc(h,0,-d*.12);fin={x:x+u,y,z:z+v,p,h}}c={x,y,z,w:p.w,d:p.d,lw:w};h=p.he;c.h0=p.h;return p};
 /* s : 1 à droite, -1 à gauche, 0 en face (pour une plateforme où le parcours tourne) */
 const side=(s,gap,w,d,o={})=>{const h1=h;h=c.h0;const[a,b]=s?loc(h,s*(c.lw/2+gap+w/2),0):loc(h,0,-c.lw/2-gap-d/2),p=add(c.x+a,c.y+(o.y||0),c.z+b,w,d,{...o,side:1});h=h1;return p};
 const isle=(gap,r,o={})=>go(gap,r,r,{round:1,...o});
 const lily=(k,x,o={})=>{for(let i=0;i<k;i++)isle(.7,3.6,{t:'lily',x:i%2?-x:x,g:'one',...o})};
 add(0,0,0,8,8,{round:n==0||n==2});
 if(n==0){/* méandres d'îlots ronds */
  isle(1.8,8,{g:'ring'});isle(1.8,5,{x:2,g:'one'});isle(1.8,9,{x:-1,turn:'R',cp:1,g:'ring'});
  go(1.8,6,13,{g:'row',e:[[-2]]});isle(1.8,5,{x:-1.8,g:'one'});isle(1.8,9,{x:1,turn:'L',cp:1,g:'ring'});side(1,2,3.8,3.8,{round:1,y:.4,dog:'T'});
  go(1.8,7,15,{g:'row',ami:[0]});isle(2,4.4,{mv:['x',2.2,5],g:'one'});isle(1.8,8,{turn:'L',cp:1,magic:1});
  go(1.8,8,18,{g:'row',e:[[5],[0,2.4],[-5]]});isle(1.8,7,{turn:'R'});go(1.8,4,16,{g:'row',treat:1});isle(3.2,6,{x:1,arc:1});isle(1.8,8,{turn:'R',cp:1});side(-1,2,3.8,3.8,{round:1,y:.5,dog:'E'});
  for(let i=0;i<3;i++)isle(1.4,3.2,{t:'crumble',x:i%2?1.3:-1.3,g:'one'});isle(1.6,5,{t:'tramp'});isle(1.4,12,{y:3.6,fin:1,g:'ring'})}
 if(n==1){/* colimaçon autour du grand chêne */
  go(2,7,18,{g:'row',ami:[.2]});isle(1.6,3.8,{x:-1.4,y:.6,g:'one'});isle(1.6,3.8,{x:1.4,y:.6,g:'one'});go(1.8,8,8,{turn:'R',cp:1,g:'ring'});side(0,2.3,3.4,3.4,{round:1,y:.7,sif:1});
  go(2,8,15,{g:'row',e:[[3.5,2.6],[-3.5,2.8]]});side(-1,2.4,3.8,3.8,{round:1,y:.7,dog:'T',g:'ring'});go(2.1,3.6,3.6,{mv:['y',1.4,4.6],y:.8,g:'one'});go(2,6,6,{y:.6,g:'ring'});go(2,8,8,{y:.4,turn:'R',cp:1});
  go(2,6,9,{g:'row',balls:[0]});go(2,4,16,{g:'row',treat:1});go(4,8,8,{y:.3,turn:'R',cp:1,magic:1,arc:1});
  go(2,9,18,{y:.4,g:'row',e:[[6.5,2.8],[2.2,3],[-2.2,2.8],[-6.5,3]]});go(2,7,7,{y:.4,turn:'R',cp:1,g:'ring'});
  for(let i=0;i<4;i++)isle(1.6,3.2,{t:'crumble',x:i%2?1.2:-1.2,y:.5,g:'one'});go(1.8,6,6,{y:.4,turn:'R',cp:1});side(-1,2.2,3.8,3.8,{round:1,y:.7,dog:'E',g:'ring'});
  go(2,5,6,{y:.4,g:'row',ami:[0]});go(2,5,5,{y:.5,turn:'R'});isle(1.8,11,{y:.6,fin:1,g:'ring'});X.push({k:'chene',x:c.x,y:c.y,z:c.z+8.6})}
 if(n==2){/* nénuphars en zigzag */
  go(2,5,8,{t:'ice',g:'row'});lily(5,1.7);isle(1.4,9,{x:-1.6,turn:'R',cp:1,g:'ring'});side(-1,2.2,3.8,3.8,{round:1,t:'lily',y:.5,dog:'E',g:'ring'});
  go(1.8,7,14,{t:'ice',g:'row',ami:[0]});lily(4,1.7);isle(1.6,4,{t:'lily',mv:['x',2.4,4.6],g:'one'});isle(1.8,9,{turn:'R',cp:1,g:'ring'});side(0,2.2,3.4,3.4,{round:1,y:.7,sif:1});
  go(1.8,7,16,{t:'ice',g:'row',e:[[4,2.8],[-3,3]]});for(let i=0;i<4;i++)isle(.9,3.4,{t:'crumble',x:i%2?1.7:-1.7,g:'one'});isle(1.6,9,{turn:'L',cp:1});side(1,2.2,3.8,3.8,{round:1,t:'lily',y:.5,dog:'T',g:'ring'});
  go(1.8,4,16,{t:'ice',g:'row',treat:1});isle(3.8,6,{x:1.2,arc:1,g:'one'});isle(3.8,6,{x:-1.2,arc:1,g:'one'});isle(1.8,8,{turn:'L',cp:1,magic:1});
  go(1.8,8,20,{t:'ice',g:'row',e:[[6,3.2],[0,3],[-6,3.2]],ami:[.36]});lily(3,1.6,{y:.4});isle(1.6,12,{y:.6,fin:1,g:'ring'})}
 if(n==3){/* grands plateaux reliés par des passerelles */
  go(1.6,2.6,9,{g:'row'});go(1.6,17,17,{wz:1,wolves:[[6,-.36,1]],turn:'L',g:'ring'});go(1.6,2.6,10,{g:'row'});isle(1.6,7,{turn:'R',cp:1,magic:1});
  go(1.6,2.6,8,{g:'row'});go(1.6,18,18,{wz:2,wolves:[[-6.5,-.36,1],[0,-.38,1],[-6.5,0,1]],e:[[4,3]],turn:'R',g:'ring'});go(1.6,2.6,10,{g:'row'});isle(1.6,7,{cp:1});side(-1,2.3,3.8,3.8,{round:1,y:.7,dog:'T',g:'ring'});
  isle(2,3.8,{mv:['x',2.8,4.2],g:'one'});isle(2,3.8,{mv:['x',-2.8,4.2],g:'one'});go(2,14,14,{turn:'L',ami:[.37],e:[[-4,3]],cp:1,g:'ring'});
  for(let i=0;i<4;i++)isle(1.5,3.2,{t:'crumble',x:i%2?1.4:-1.4,y:.5,g:'one'});isle(1.6,7,{turn:'R',cp:1,magic:1});side(-1,2.3,3.8,3.8,{round:1,y:.7,dog:'E',g:'ring'});
  go(1.6,2.6,8,{g:'row'});go(1.6,18,18,{wz:3,wolves:[[-6,-.36,1],[6,-.36,1]],e:[[-2,3.2]],turn:'L',g:'ring'});go(1.6,2.6,10,{g:'row'});isle(1.6,7,{cp:1});side(1,2.2,3.4,3.4,{round:1,y:.7,sif:1});
  go(1.8,4.6,18,{g:'row',treat:1,wz:4,wolves:[[-1.6,.42],[1.6,.42]]});go(3.8,6,12,{x:1.2,arc:1,g:'row',wz:4});isle(2,12,{y:.6,fin:1,g:'ring'})}
 if(n==4){/* lacets à flanc de colline */
  go(2,8,8,{y:.6,turn:'R',g:'ring'});go(2,8,18,{y:.4,g:'row',ami:[.25,-.2],e:[[0,3]]});isle(2,3.8,{mv:['y',1.5,4.4],y:.8,g:'one'});go(1.8,8,8,{y:.6,turn:'L',cp:1});
  isle(1.8,4.8,{t:'tramp'});go(1.6,8,8,{y:3.4,turn:'L',cp:1,g:'ring'});side(1,2.4,3.8,3.8,{round:1,y:.8,dog:'E',g:'ring'});
  go(2,7,16,{t:'ice',g:'row',balls:[.25,-.2]});isle(1.8,6,{cp:1,magic:1});go(2,9,22,{g:'row',e:[[8,3.2],[3,3.4],[-3,3.4],[-8,3.2]]});go(2,8,8,{turn:'R',cp:1});
  for(let i=0;i<3;i++)isle(1.5,3.3,{t:'crumble',x:i%2?1.2:-1.2,y:.9,g:'one'});go(1.7,8,8,{y:.7,turn:'R',cp:1,g:'ring'});
  go(2,4,17,{g:'row',treat:1});isle(4,6.5,{x:1.2,y:.3,arc:1,g:'one'});isle(4,6.5,{x:-1.2,arc:1,g:'one'});go(2,8,8,{turn:'L',cp:1});side(1,2.4,3.8,3.8,{round:1,y:.8,dog:'T',g:'ring'});
  isle(1.8,4.8,{t:'tramp'});go(1.6,8,8,{y:3.4,turn:'L',cp:1});side(1,2.4,3.4,3.4,{round:1,y:.7,sif:1});
  go(2,7,16,{g:'row',wz:1,wolves:[[-2.6,.38],[2.6,.38]]});go(2.2,5,11,{x:1.2,g:'row',wz:1});go(2,8,8,{turn:'R',cp:1,magic:1});
  go(2,9,16,{g:'row',e:[[4.5,3.6],[0,3.4],[-4.5,3.6]],ami:[-.34]});isle(2,3.8,{mv:['y',1.6,4.4],y:1.2,g:'one'});isle(1.8,14,{y:1.4,fin:1,g:'ring'})}
 if(n==5){/* grande spirale qui se resserre vers le centre du canyon */
  go(2.1,7,15,{g:'row',e:[[4.5,3.4],[0,3.6],[-4.5,3.4]]});isle(2.2,3.5,{mv:['x',2.6,3.9],g:'one'});isle(2.2,3.5,{mv:['x',-2.6,3.9],g:'one'});go(2.1,6,12,{g:'row',balls:[.28,-.02,-.32]});go(2,8,8,{turn:'R',cp:1,g:'ring'});
  for(let i=0;i<4;i++)isle(1.7,3.1,{t:'crumble',x:i%2?1.4:-1.4,y:.8,g:'one'});isle(1.7,5,{cp:1});go(1.8,7,14,{g:'row',wz:1,wolves:[[-2,-.34,1],[2,-.34,1]]});isle(2.1,3.6,{mv:['y',1.7,4],y:.9,g:'one'});go(2,8,8,{y:.6,turn:'R',cp:1,g:'ring'});side(-1,2.5,3.6,3.6,{round:1,y:.8,dog:'T',g:'ring'});
  go(2,4,15,{g:'row',treat:1});isle(4.2,5,{x:1.4,y:.4,arc:1,g:'one'});isle(4.2,5,{x:-1.4,y:.4,arc:1,g:'one'});isle(4,7,{x:-.4,arc:1,magic:1});go(1.8,8,8,{x:.4,turn:'R',cp:1,g:'ring'});
  go(2,9,20,{g:'row',e:[[7,3.4],[3.5,3.8],[0,3.4],[-3.5,3.8],[-7,3.4]],ami:[-.3]});isle(2.2,3.5,{mv:['y',1.7,4],y:1,g:'one'});go(2,8,8,{y:.7,turn:'R',cp:1});side(-1,2.5,3.6,3.6,{round:1,y:.8,dog:'E',g:'ring'});
  isle(1.8,4.6,{t:'tramp'});go(1.6,6,12,{y:3.4,g:'row',balls:[.3,0,-.3]});for(let i=0;i<2;i++)isle(1.6,3.1,{t:'crumble',x:i%2?1.3:-1.3,y:.6,g:'one'});go(1.7,8,8,{y:.5,turn:'R',cp:1,g:'ring'});side(-1,2.3,3.4,3.4,{round:1,y:.7,sif:1});
  go(2,8,12,{g:'row',wz:2,wolves:[[-2.6,-.36,1],[2.6,-.36,1]]});go(2.2,7,7,{turn:'R',cp:1});isle(2.1,3.5,{mv:['x',2.4,3.7],y:.5,g:'one'});isle(2.1,3.5,{mv:['x',-2.4,3.7],y:.5,g:'one'});isle(2,13,{y:.5,fin:1,g:'ring'})}
 if(n==6){/* banquise : couloirs de glace, plaques à la dérive et patinoires gardées par les ours */
  go(1.8,6,14,{t:'gel',g:'row'});isle(1.6,8,{turn:'R',cp:1,g:'ring'});
  go(1.8,9,16,{t:'gel',g:'row',e:[[-2,1.8]]});for(let i=0;i<4;i++)isle(1.4,4.4,{t:'gel',x:i%2?1.6:-1.6,g:'one'});go(1.6,8,8,{turn:'L',cp:1});side(1,2.4,3.8,3.8,{round:1,y:.7,dog:'T',g:'ring'});side(0,2.2,3.4,3.4,{round:1,y:.7,sif:1});
  go(1.6,18,18,{t:'gel',g:'ring',e:[[4,1.8],[-5,2]]});go(1.6,3,12,{t:'gel',g:'row'});isle(1.6,8,{turn:'L',cp:1});
  go(1.8,5,15,{t:'gel',g:'row',treat:1});isle(3.8,8,{t:'gel',x:1,arc:1,g:'ring'});isle(3.6,8,{t:'gel',x:-1,arc:1,g:'ring'});isle(1.8,8,{turn:'R',cp:1,magic:1});
  go(1.8,11,24,{t:'gel',g:'row',e:[[7,2],[1,2.2],[-4,2],[-9,2.2]],ami:[-.1]});for(let i=0;i<4;i++)isle(1.5,3.4,{t:'crumble',x:i%2?1.4:-1.4,y:.5,g:'one'});go(1.6,8,8,{y:.3,turn:'R',cp:1,g:'ring'});side(-1,2.4,3.8,3.8,{round:1,y:.7,dog:'E',g:'ring'});
  go(1.8,6,16,{t:'gel',g:'row',balls:[.28,-.02,-.32]});isle(1.9,4.4,{t:'gel',mv:['x',2.4,4.6],g:'one'});isle(1.9,4.4,{t:'gel',mv:['x',-2.4,4.6],g:'one'});isle(1.8,8,{turn:'L',cp:1,magic:1});
  go(1.6,16,18,{t:'gel',g:'ring',e:[[5,2],[-1,2.2],[-6,2]]});go(1.6,3,10,{t:'gel',g:'row'});isle(1.7,7,{cp:1});isle(1.6,4.8,{t:'tramp'});isle(1.5,15,{y:3.5,fin:1,g:'ring'})}
 if(n==7){/* tour du cratère : coulées à sauter, jets de lave et bombes volcaniques */
  go(1.9,7,16,{g:'row',rv:[[0,1.7]]});isle(1.8,8,{turn:'R',cp:1,g:'ring'});
  go(1.9,7,21,{g:'row',rv:[[.24,2],[-.2,2.3]]});for(let i=0;i<4;i++)isle(1.6,3.2,{t:'crumble',x:i%2?1.3:-1.3,y:.4,g:'one'});go(1.7,8,8,{y:.3,turn:'L',cp:1});side(1,2.4,3.8,3.8,{round:1,y:.7,dog:'T',g:'ring'});
  go(1.9,6,20,{g:'row',jets:[[0,.3],[-1.5,.04],[1.5,-.1],[0,-.34]]});isle(2.1,3.7,{mv:['x',2.4,4],g:'one'});isle(2.1,3.7,{mv:['x',-2.4,4],g:'one'});isle(2,8,{cp:1,magic:1});
  go(1.9,9,22,{g:'row',rain:1,e:[[6,3.4],[0,3.6],[-6,3.4]]});go(2,8,8,{turn:'R',cp:1,g:'ring'});
  const q=go(1.9,8,27,{g:'row',rain:1,rv:[[.33,2],[.07,2.2],[-.18,2]]});X.push({k:'volcan',x:q.x+4,z:q.z+27});isle(2.1,3.7,{mv:['y',1.5,4.2],y:.8,g:'one'});go(2,8,8,{y:.4,turn:'R',cp:1});side(-1,2.4,3.8,3.8,{round:1,y:.7,dog:'E',g:'ring'});side(0,2.3,3.4,3.4,{round:1,y:.7,sif:1});
  go(2,4.4,16,{g:'row',treat:1});isle(4,5.4,{x:1.3,arc:1,g:'one'});isle(4,5.4,{x:-1.3,arc:1,g:'one'});isle(3.8,8,{x:.4,arc:1,turn:'L',cp:1,magic:1});
  go(1.9,9,20,{g:'row',rain:1,e:[[6,3.6],[2.2,3.4],[-2,3.6],[-6,3.4]],ami:[-.42]});go(2,8,13,{g:'row',wz:1,wolves:[[-2.5,-.36,1],[2.5,-.36,1]]});isle(1.8,6,{cp:1});isle(1.6,4.8,{t:'tramp'});go(1.6,8,8,{y:3.4,turn:'L',cp:1,g:'ring'});
  go(2,7,22,{g:'row',rv:[[.3,2.2],[-.27,2.4]],jets:[[-1.8,.02],[1.8,.02]]});for(let i=0;i<4;i++)isle(1.6,3.1,{t:'crumble',x:i%2?1.4:-1.4,y:.5,g:'one'});isle(1.6,7,{y:.3,cp:1});
  go(1.9,8,20,{g:'row',rain:1,rv:[[.26,2.2],[-.2,2.2]]});isle(2,14,{y:.5,fin:1,g:'ring'})}
 const N=NB[n],T=G.length;return{P,G:T>N?G.filter((_,i)=>Math.floor((i+1)*N/T)>Math.floor(i*N/T)):G,E,B,D,K,CP,L,M,A,X,S,fin}}
