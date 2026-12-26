/* robot d'essai : suit les plateformes principales, quel que soit le cap */
window.runBot=function(n,god=1,max=240,view){__hold=1;bot.on=1;bot.god=god;cur=n;load(n);W.lives=99;mode='play';show(null);const M=W.P.filter(p=>p.main),log=[],dA={};let atk=null,last=0,stuck=0,ld=0;
 const inn=(q,x,z,m,X=q.x,Z=q.z)=>{if(q.round){const a=x-X,b=z-Z,l=Math.hypot(a,b)||1,k=Math.min(1,(q.w/2-m)/l);return[X+a*k,Z+b*k]}return[cl(x,X-q.w/2+m,X+q.w/2-m),cl(z,Z-q.d/2+m,Z+q.d/2-m)]};
 for(let i=0;i<max*120&&mode=='play';i++){const p=W.pl;stuck+=1/120;if(p.g&&p.g.main){const k=M.indexOf(p.g);if(k!=last){last=k;stuck=0}}
  if(!p.g&&p.vy>14){const k=M.findIndex(q=>q.t=='tramp'&&Math.hypot(p.x-q.x,p.z-q.z)<q.w/2+.6&&Math.abs(p.y-q.y)<1.5);if(k>=0&&k!=last){last=k;stuck=0}}
  if((W.deaths||0)>ld){ld=W.deaths;dA[last]=(dA[last]||0)+1;if(dA[last]>8){log.push('trop de chutes');break}}
  const a=M[last],b=M[last+1];let tx,tz;bot.j=0;
  if(!b){tx=W.fin.x;tz=W.fin.z}else{const Tn=.62,f=b.mv?b.mv[1]*Math.sin(TAU*(W.t+Tn)/b.mv[2]):0,X=b.bx+(b.mv&&b.mv[0]=='x'?f:0),Z=b.bz+(b.mv&&b.mv[0]=='z'?f:0),Y=b.mv&&b.mv[0]=='y'?Math.max(b.y,b.by+f):b.y;
   if(p.g){const t=inn(b,p.x,p.z,.7,X,Z),e=inn(a,t[0],t[1],.12),near=Math.hypot(p.x-e[0],p.z-e[1])<.6,t2=inn(b,e[0],e[1],.6,X,Z),ok=Math.hypot(t2[0]-e[0],t2[1]-e[1])<(p.bike>0?6.4:4.9)&&Y-p.y<1.5;[tx,tz]=e;if(near){if(ok){p.jb=.05;bot.j=1}else{tx=p.x;tz=p.z}}}
   else{[tx,tz]=inn(b,p.x,p.z,.9,b.x,b.z);bot.j=1}}
  if(p.g&&p.bike<1)for(const k of W.K)if(over(p.g,k.x,k.z)&&Math.abs(k.y-p.g.y)<1&&(k.cd<=0||p.bike<=0)){tx=k.x;tz=k.z;bot.j=0;p.jb=0}
  if(p.g&&W.l.lava){const U=FO[p.g.h],lz=-(p.x-p.g.x)*U[0]-(p.z-p.g.z)*U[1],g=p.g;for(const r of g.rv){const d=lz-r[0]-r[1]/2;if(d>-.1&&d<.75){p.jb=.05;tx=p.x+U[0]*4;tz=p.z+U[1]*4;bot.rj=1}}
   if(!god){for(const j of g.jets){const jx=g.x+j.a,jz=g.z+j.b,f=(jx-p.x)*U[0]+(jz-p.z)*U[1],R=RI[g.h],s=(p.x-jx)*R[0]+(p.z-jz)*R[1];if(f>-1&&f<2.4&&Math.abs(s)<1.3){const k=s>=0?1:-1;tx=jx+R[0]*k*1.7+U[0]*.6;tz=jz+R[1]*k*1.7+U[1]*.6;[tx,tz]=inn(g,tx,tz,.4)}}}}
  if(p.g&&!bot.rj)bot.rj=0;if(bot.rj){bot.j=1;if(p.g&&p.jb<=0)bot.rj=0}
  const br=p.g?p.g.t=='gel'?.55:p.g.t=='ice'?.3:.03:.05;
  if(!god){if(atk&&(atk.dead||p.g&&!bot.j||atk.p!=p.lg))atk=null;if(p.g&&p.wolf<=0){let m=3.1;for(const e of[...W.E,...W.L]){const D=Math.hypot(e.x-p.x,e.z-p.z);if(!e.dead&&!e.fl&&(e.g||e.p)==p.g&&D<m){m=D;atk=e}}if(atk){p.jb=.05;bot.j=1}}if(atk){tx=atk.x+(atk.vx||0)*.12;tz=atk.z+(atk.vz||0)*.12;bot.j=1}}
  const dx=tx-p.x-p.vx*br,dz=tz-p.z-p.vz*br;bot.x=cl(dx*2.5,-1,1);bot.z=cl(dz*2.5,-1,1);step(1/120);
  if(window.stopAt!=null&&last>=stopAt&&p.g&&stuck>(window.stopT||.4))break;if(stuck>25){log.push('bloqué '+last+' '+JSON.stringify(b&&{t:b.t,mv:b.mv,h:b.h,dy:+(b.y-a.y).toFixed(1)})+[p.x-a.x,p.y-a.y,p.z-a.z].map(v=>v.toFixed(1)));break}}
 if(view)view();return{n:n+1,win:!!W.fini,t:+W.time.toFixed(1),morts:W.deaths||0,dA,os:W.got+'/'+W.G.length,plat:M.length,log}}