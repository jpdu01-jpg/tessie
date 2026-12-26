/* ----- version Neo : Neo le colley à la place de Tessie, Mokka le chat à la place d'Eliott ----- */
/* Neo, colley tricolore : manteau noir, grande collerette blanche, marques feu, long museau, oreilles repliées */
function mkNeo(){const g=G(),b=G();g.add(b);const n=0x0D0B0E,N=0x342A2B,w=0xE6DFD4,W1=0xFFFFFF,f=0x8A5226,F=0xD79A5A;
 furry(b,egg(.22,.225,.38),n,N,0,.56,-.13,.13,[0,-.75,-.8],76);furry(b,egg(.2,.1,.3),n,0x4A3830,0,.4,-.14,.13,[0,-1.1,-.4],72);
 furry(b,egg(.245,.265,.19),w,W1,0,.62,.14,.19,[0,-.62,.05],68);furry(b,egg(.17,.17,.12),w,W1,0,.46,.24,.18,[0,-.7,.1],66);
 const t=G();t.position.set(0,.62,-.46);b.add(t);furry(t,egg(.08,.2,.085),n,N,0,.11,-.15,.13,[0,-.5,-.8],70,0,-.95);furry(t,egg(.065,.1,.07,18),w,W1,0,.27,-.35,.1,[0,.3,-1],72,0,-.8);
 const L=[];for(const x of[-.135,.135])for(const z of[-.36,.2]){const q=G(),a=z>0;q.position.set(x,.38,z);b.add(q);furry(q,egg(.07,.17,.082,16),a?w:n,a?W1:0x3E2E28,0,-.08,0,.07,[0,-1,-.4],82);furry(q,egg(.052,.11,.056,16),a?w:f,a?W1:F,0,-.21,.005,.035,[0,-1,-.3],92);furry(q,egg(.06,.042,.085,16),w,W1,0,-.325,.028,.026,[0,-.4,.6],100);for(const s of[-1,0,1])ball(q,0x1A1518,s*.03,-.345,.114,.012);L.push(q)}
 const h=G();h.position.set(0,1,.33);b.add(h);furry(h,egg(.165,.155,.185),n,N,0,0,0,.055,[0,.2,-1],96);for(const s of[-1,1]){furry(h,egg(.075,.15,.1,18),n,0x3A2D2B,s*.135,-.075,-.05,.15,[s*.5,-1,-.5],74);furry(h,egg(.052,.075,.09,16),f,F,s*.098,-.07,.085,.05,[s*.3,-.6,-1],104)}
 furry(h,egg(.074,.055,.175,22),f,F,0,-.055,.225,.018,[0,0,-1],130);furry(h,egg(.04,.03,.16,18),0x120E10,0x4B3630,0,-.013,.215,.016,[0,0,-1],130);furry(h,egg(.046,.022,.15,16),f,0xE2B27E,0,-.152,.215,.018,[0,-.4,-1],130);box(h,0x3A1418,0,-.115,.2,.075,.05,.22);
 for(const s of[-1,1]){furry(h,egg(.022,.024,.018,12),f,0xE0A25C,s*.062,.09,.146,.014,[0,.8,-.4],130);for(let i=0;i<3;i++)cone(h,0xF8F4EA,s*.04,-.128,.25+i*.035,.007,.022,0,0,6)}
 face(h,.08,.036,.149,.034,0xA0642E,.402,-.03,.034,-.2);ball(h,0xE9808C,0,-.145,.33,.032,.018,.09);
 for(const s of[-1,1]){furry(h,earG(.066,.135),n,N,s*.112,.115,-.035,.04,[s*.4,.6,-.6],100,0,-.1,-s*.22);furry(h,egg(.042,.052,.022,14),n,0x40322F,s*.142,.225,.012,.045,[s*.2,-1,.5],96,0,.75,-s*.2)}
 g.userData={b,h,t,L};return g}
/* Mokka, chat roux tigré : poil court, longue queue annelée, moustaches, yeux ambrés */
function mkMokka(){const g=G(),b=G();g.add(b);const r=0xA85A22,m=0xE59A50,l=0xF3C48E,st=(x,y,z,k=.62)=>[x,y,z,k];
 furry(b,egg(.155,.16,.34),r,m,0,.43,-.07,.035,[0,-.4,-1],96,0,0,0,st(0,5,40,.95));furry(b,egg(.12,.09,.28),0xC98B52,l,0,.34,-.05,.035,[0,-.9,-.6],96);furry(b,egg(.125,.14,.12),r,l,0,.45,.2,.045,[0,-1,.2],96);
 const t=G();t.position.set(0,.5,-.38);b.add(t);[[.03,-.06,-.9],[.12,-.15,-.55],[.235,-.195,-.15],[.35,-.18,.25],[.45,-.125,.6]].forEach(([y,z,a],i)=>furry(t,egg(.042-i*.002,.085,.042-i*.002,14),r,i==4?0xC87A38:m,0,y,z,.028,[0,.6,-.5],100,0,a,0,st(0,58,0,.95)));
 const L=[];for(const x of[-.1,.1])for(const z of[-.27,.17]){const q=G();q.position.set(x,.32,z);b.add(q);furry(q,egg(.054,.15,.062,16),r,m,0,-.1,0,.025,[0,-1,-.2],104,0,0,0,st(0,55,0,.75));furry(q,egg(.05,.034,.068,16),0xC98B52,0xF6D3A6,0,-.268,.02,.016,[0,-.4,.6],110);L.push(q)}
 const h=G();h.position.set(0,.7,.3);b.add(h);furry(h,egg(.165,.145,.145),r,m,0,0,0,.032,[0,.1,-1],104,0,0,0,st(46,0,0,.8));for(const s of[-1,1]){furry(h,egg(.07,.065,.06,16),r,l,s*.1,-.055,.05,.045,[s*1,-.4,-.4],96);furry(h,egg(.044,.035,.04,16),0xD9A878,0xFFE9CC,s*.032,-.058,.135,.014,[s*.6,-.5,.1],130)}furry(h,egg(.04,.03,.035,14),0xD9A878,0xFFE3BE,0,-.095,.115,.016,[0,-1,.2],120);
 for(const s of[-1,1]){ball(h,0x2A1810,s*.07,.022,.113,.042,.038,.03);ball(h,0xE0A92E,s*.07,.022,.12,.036,.033,.03);ball(h,wet,s*.07,.022,.139,.013,.027,.014);ball(h,new THREE.MeshBasicMaterial({color:0xffffff}),s*.07-.011,.037,.15,.0075);
  for(let i=0;i<3;i++)tube(h,0xFFFFFF,[s*.055,-.055-i*.01,.155],[s*.25,-.035-i*.035,.13],.0028);
  furry(h,earG(.062,.14),r,m,s*.095,.1,-.005,.018,[s*.2,.8,-.4],110,0,-.05,-s*.26);add(h,earG(.043,.105),0xE8A79A,s*.097,.108,.012,1,1,1,-.05,0,-s*.26)}
 ball(h,0xD9767A,0,-.034,.172,.017,.011,.01);g.userData={b,h,t,L,cy:.66,cs:.62,cr:.47};b.scale.setScalar(.92);return g}
mkTessie=mkNeo;mkEliott=mkMokka;
