/* Niveaux : chaque plateforme est placée devant la précédente (gap = vide entre les bords). */
function buildLevel(n){const P=[],G=[],E=[],B=[],D=[],K=[],CP=[],L=[],M=[],A=[];let c={x:0,y:0,z:0,w:8,d:8},fin=null;
 const add=(x,y,z,w,d,o)=>{const p={x,y,z,w,d,t:o.t||'snow',mv:o.mv,main:!o.side,wz:o.wz||0};P.push(p);p.i=P.length-1;
  if(o.g=='row'){const k=Math.max(2,Math.round(d/2));for(let i=0;i<k;i++)G.push([x,y+.8,z+d/2-(i+.5)*d/k,p])}
  if(o.g=='ring')for(let i=0;i<6;i++)G.push([x+Math.cos(i*1.047)*w*.3,y+.8,z+Math.sin(i*1.047)*d*.3,p]);
  if(o.g=='one')G.push([x,y+.8,z,p]);
  if(o.cp)CP.push({x,y,z,p});if(o.dog)D.push({x,y,z,k:o.dog,p});if(o.treat)K.push([x,y+.2,z+d*.3]);if(o.magic)M.push([x,y+.2,z-d*.1]);(o.ami||[]).forEach((q,i)=>A.push({p,z:z+q*d,s:i%2?-1:1}));
  (o.e||[]).forEach(q=>E.push({p,ax:q[0],off:q[1]||0,a:(q[0]=='x'?w:d)/2-1.1,sp:q[2]||2}));
  /* loups : [décalage x, décalage z (fraction), 1 s'il attend de face] */
  (o.wolves||[]).forEach(q=>L.push({p,hx:x+q[0],hy:y,hz:z+q[1]*d,wz:o.wz,front:q[2]||0}));
  (o.balls||[]).forEach((oz,i)=>B.push({p,z:z+oz*d,x,w,y,ph:i*1.1,s:i%2?-1:1}));return p};
 const go=(gap,w,d,o={})=>{const x=c.x+(o.x||0),y=c.y+(o.y||0),z=c.z-c.d/2-gap-d/2;
  if(o.arc)for(let i=0;i<3;i++)G.push([c.x+(x-c.x)*(i+1)/4,Math.max(c.y,y)+1.5+(i==1?.5:0),c.z-c.d/2-gap*(i+.5)/3,null]);
  const p=add(x,y,z,w,d,o);c={x,y,z,w,d};if(o.fin)fin={x,y,z:z-d*.12,p};return p};
 const side=(s,gap,w,d,o={})=>add(c.x+s*(c.w/2+gap+w/2),c.y+(o.y||0),c.z+(o.z||0),w,d,{...o,side:1});
 add(0,0,0,8,8,{});
 if(n==0){
  go(1.8,6,8,{g:'row'});go(1.8,4,4,{y:.5,arc:1});go(2,7,14,{g:'row',e:[['x',-2]],cp:1});go(2,7,16,{g:'row',ami:[0]});side(1,2,3.6,3.6,{y:.5,dog:'T',g:'ring'});
  go(2,4,4,{mv:['x',2.4,5],g:'one'});go(1.8,6,6,{cp:1,magic:1});go(1.8,8,18,{g:'row',e:[['x',-5],['x',0,2.4],['x',5]]});
  go(2,4,16,{g:'row',treat:1});go(3.4,4.5,13,{x:1.5,g:'row',arc:1});go(2,6,6,{cp:1});side(-1,2.2,3.6,3.6,{y:.6,dog:'E',g:'ring'});
  for(let i=0;i<3;i++)go(1.8,2.9,2.9,{t:'crumble',x:i%2?1.2:-1.2,g:'one'});go(1.8,5,5,{t:'tramp'});go(1.6,12,12,{y:3.6,fin:1,g:'ring'})}
 if(n==1){
  go(2,5,5,{g:'ring'});go(2,7,18,{x:1,g:'row',ami:[.2,-.25]});go(2,3.4,3.4,{y:.8,x:-1.5,g:'one'});go(2,3.4,3.4,{y:.8,x:1.5,g:'one'});go(2,6,6,{cp:1});
  go(2,8,15,{g:'row',e:[['x',-3.5,2.6],['x',3,2.8]]});side(-1,2.4,3.6,3.6,{y:.7,dog:'T',g:'ring'});go(2.2,3.6,3.6,{mv:['y',1.5,4.6],y:.8,g:'one'});go(2,6,6,{y:.8,cp:1,g:'ring'});
  go(2,6,16,{g:'row',balls:[.2,-.2]});go(2,4,18,{g:'row',treat:1});go(4,5,14,{x:-1.4,g:'row',arc:1});go(4,5,13,{x:1.4,y:-.5,g:'row',arc:1});go(2,6,6,{cp:1,magic:1});
  go(2,9,22,{g:'row',e:[['x',-7,2.8],['x',-2.5,3],['x',2,2.8],['x',6.5,3]]});go(2,6,6,{cp:1});side(1,2.4,3.6,3.6,{y:.8,dog:'E',g:'ring'});
  for(let i=0;i<4;i++)go(2,2.8,2.8,{t:'crumble',x:i%2?1.4:-1.4,y:.4,g:'one'});go(2,12,12,{y:1,fin:1,g:'ring'})}
 if(n==2){
  go(2,5,9,{t:'ice',g:'row'});go(2,3.4,3.4,{mv:['x',2.8,4.6],g:'one'});go(2,7,15,{t:'ice',g:'row',ami:[0]});go(2,6,6,{cp:1,g:'ring'});side(-1,2.4,3.5,3.5,{y:.8,dog:'E',g:'ring'});
  go(2.2,3.2,3.2,{x:1.8,y:.5,g:'one'});go(2.2,3.2,3.2,{t:'crumble',x:-1.8,y:.5,g:'one'});go(2.2,3.2,3.2,{x:1.8,y:.5,g:'one'});go(2,7,16,{t:'ice',g:'row',e:[['x',-4,2.8],['x',3,3]],cp:1});
  go(1.8,4.6,4.6,{t:'tramp'});go(1.5,4.8,4.8,{y:3.6,t:'tramp'});go(1.6,6,6,{y:3.6,cp:1,g:'ring'});side(1,2.5,3.5,3.5,{y:.9,dog:'T',g:'ring'});
  go(2,2.8,13,{g:'row'});go(2,4,18,{t:'ice',g:'row',treat:1});go(4.2,4.8,14,{x:1.5,g:'row',arc:1});go(4.2,4.8,14,{x:-1.5,g:'row',arc:1,balls:[0]});go(2,6,6,{cp:1,magic:1});
  go(2,8,20,{g:'row',e:[['x',-6,3.2],['x',-1.5,3],['x',3,3.2]],ami:[.36]});go(2.2,3.6,3.6,{mv:['y',1.6,4.4],y:1,g:'one'});go(2,12,12,{y:1.3,fin:1,g:'ring'})}
 if(n==3){
  go(2,6,8,{g:'row',cp:1});go(2,7,24,{g:'row',wz:1,wolves:[[2.5,.4]]});go(2.2,6,6,{cp:1,magic:1});go(2,8,24,{g:'row',wz:2,wolves:[[-2.5,.1],[2.5,0],[0,-.3,1]]});go(2.2,6,6,{cp:1,g:'ring'});side(1,2.5,3.5,3.5,{y:.8,dog:'T',g:'ring'});
  go(2.2,3.4,3.4,{mv:['x',3.2,4],g:'one'});go(2.2,3.4,3.4,{mv:['x',-3.2,4],g:'one'});go(2,7,16,{g:'row',ami:[.1],e:[['x',-6,3]],cp:1});
  go(2,7,16,{g:'row',wz:3,wolves:[[-2.6,.38],[2.6,.38]]});go(2.2,5,12,{x:1.4,y:.4,g:'row',wz:3});go(2.2,6,6,{cp:1});for(let i=0;i<4;i++)go(2,2.8,2.8,{t:'crumble',x:i%2?1.5:-1.5,y:.5,g:'one'});
  go(2,6,6,{cp:1,magic:1});side(-1,2.5,3.5,3.5,{y:.9,dog:'E',g:'ring'});go(2,10,22,{g:'row',wz:4,wolves:[[-3,-.05,1],[3,-.05,1]],e:[['x',4,3],['x',-7,3.2]]});go(2,6,6,{cp:1});
  go(2,4.6,18,{g:'row',treat:1,wz:5,wolves:[[-1.6,.42],[1.6,.42]]});go(4.2,5,15,{x:1.4,g:'row',arc:1,wz:5});go(4.2,5,15,{x:-1.4,g:'row',arc:1,wz:5});go(2.2,12,12,{y:.6,fin:1,g:'ring'})}
 if(n==4){
  go(2.2,4,4,{y:.8,arc:1});go(2.2,3.4,3.4,{mv:['y',1.6,4.2],y:1,g:'one'});go(2,8,18,{y:1,g:'row',ami:[.25,-.2],e:[['x',0,3]],cp:1});go(1.8,4.5,4.5,{t:'tramp'});go(1.6,4.5,4.5,{y:3.6,t:'tramp'});go(1.6,6,6,{y:3.6,cp:1,g:'ring'});side(-1,2.6,3.4,3.4,{y:1,dog:'E',g:'ring'});
  go(2,7,18,{t:'ice',g:'row',balls:[.3,0,-.3]});go(2,6,6,{cp:1,magic:1});go(2,9,26,{g:'row',e:[['x',-9,3.2],['x',-4.5,3.4],['x',4.5,3.4],['x',9,3.2]],wz:1,wolves:[[-3,0,1],[3,0,1]]});go(2.2,6,6,{cp:1});
  for(let i=0;i<5;i++)go(2.1,2.8,2.8,{t:i%2?'ice':'crumble',x:i%2?1.6:-1.6,y:.6,g:'one'});go(2,6,6,{cp:1});side(1,2.6,3.4,3.4,{y:1,dog:'T',g:'ring'});
  go(2,4,18,{g:'row',treat:1});go(4.4,4.4,13,{x:1.5,y:.4,g:'row',arc:1});go(4.4,4.4,13,{x:-1.5,g:'row',arc:1});go(4.2,5,13,{x:1,y:-.5,g:'row',arc:1,balls:[0]});go(2,6,6,{cp:1});
  go(2.2,7,16,{g:'row',wz:2,wolves:[[-2.6,.38],[2.6,.38]]});go(2.2,5,12,{x:1.4,g:'row',wz:2});go(2.2,6,6,{cp:1,magic:1});go(2,8,16,{g:'row',e:[['x',-4,3.6],['x',0,3.4],['x',4,3.6]],ami:[-.32]});
  go(2,3.6,3.6,{mv:['y',1.8,4.4],y:1.2,g:'one'});go(2,14,14,{y:1.6,fin:1,g:'ring'})}
 return{P,G,E,B,D,K,CP,L,M,A,fin}}
