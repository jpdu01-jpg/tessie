/* Musique et bruitages originaux, synthétisés en direct */
const Snd=(()=>{let ac,mg,sg,lead,bass,mv=1,timer=0,step=0,next=0,cfg=null,noise;
 /* Air original « Tessie » : degrés de la gamme, 8 croches par mesure ; couplet A, refrain B, pont C */
 const SE=[0,2,4,5,7,9,11],T=(m,c)=>({m:m.replace(/\|/g,' ').trim().split(/\s+/),c}),
 SA=T('2 - 4 2 0 - 2 -|7 - 5 - 2 - 5 -|3 - 5 3 1 - 3 -|4 - 6 8 - - - -|9 - 7 4 7 - 4 -|9 - 7 5 7 - - -|5 5 - 7 5 - 3 -|4 - 1 - 4 - - -',[0,5,1,4,0,5,3,4]),
 SB=T('7 - - 5 7 - 9 10|8 - - 6 8 - 10 -|9 - 7 - 4 - 7 -|5 - - - 7 - 9 -|10 - 9 - 7 - 5 -|11 - 8 - 6 - 8 -|7 - 9 - 11 - 9 -|7 - - - - - - -',[3,4,0,5,3,4,0,0]),
 SC=T('9 - - - 7 - - -|6 - - - 4 - - -|5 - - - 7 - - -|4 - - - 2 - - -|5 - 7 - 9 - - -|9 - 11 - 6 - - -|8 - 10 - 5 - 3 -|4 4 - 6 8 - 8 -',[5,2,3,0,5,2,1,4]),
 FORM=[[SA,1],[SA,2],[SB,2],[SC,0],[SA,1],[SB,2],[SC,0],[SB,2]];let wild=0;
 const deg=(d,o,min,dom)=>{const k=((d%7)+7)%7;return 12*(o+1+Math.floor(d/7))+SE[k]-(min&&(k==2||k==5||(k==6&&!dom))?1:0)},hz=(m,tr)=>440*2**((m+tr-69)/12);
 function osc(f,t,d,g,type='sine',dst=mg,f2){const o=ac.createOscillator(),a=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(g,t+.006);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a).connect(dst);o.start(t);o.stop(t+d+.02)}
 function nz(t,d,g,f,q=1,dst=mg,type='bandpass'){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),a=ac.createGain();s.buffer=noise;b.type=type;b.frequency.value=f;b.Q.value=q;a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b).connect(a).connect(dst);s.start(t,Math.random()*.5,d+.02)}
 function play(i,t){const{tr,min}=cfg,b=Math.floor(i/8)%64,s=i%8,[P,v]=FORM[b>>3],q=b%8,n=P.m[q*8+s],e=60/cfg.bpm/2,c=P.c[q],N=(d,o)=>hz(deg(d,o,min,c==4),tr);
  if(n!='-'){const f=N(+n,4);osc(f,t,v?e*1.1:e*2.6,.13,'triangle');osc(f*3,t,.07,.03);osc(f*2,t,.22,.035);if(v==2)osc(f*2,t,e*.8,.035,'square',lead);if(wild)osc(f,t,e*1.4,.07,'sawtooth',lead)}
  /* basse marchée, accords à contretemps, façon fanfare sautillante */
  if(s%2==0)osc(N(c+[0,4,2,4][s/2],2),t,e*1.5,.24,'triangle');else if(v)for(const k of[0,2,4])osc(N(c+k,4),t,.07,.03,'square',lead);
  if(!v&&s==0)for(const k of[0,2,4])osc(N(c+k,3),t,e*7,.045,'triangle');
  if(s==0||s==4||(wild&&s%2==0))osc(140,t,.13,.3,'sine',mg,45);if(v&&s%4==2)nz(t,.1,.13,1900,.7);if(v||s%2)nz(t,.04,s%2?.055:.03,8200,2);if(v==2&&q%4==3&&s>5)nz(t,.09,.12,2600,1)}
 function tick(){if(!cfg||!ac)return;if(next<ac.currentTime-.3)next=ac.currentTime+.05;while(next<ac.currentTime+.16){play(step,next);const e=60/cfg.bpm/2;next+=step%2?e*.8:e*1.2;step++}}
 /* iPhone : sans cela, le mode silencieux coupe le son des jeux web */
 let sil,held=false;function session(){try{if(navigator.audioSession){navigator.audioSession.type='playback';return}}catch(_){}
  if(!/iP(hone|ad|od)/.test(navigator.userAgent)&&!(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1))return;
  if(!sil){const n=4000,b=new Uint8Array(44+n).fill(128),v=new DataView(b.buffer),w=(o,t)=>[...t].forEach((c,i)=>b[o+i]=c.charCodeAt(0));w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);sil=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));sil.loop=true}sil.play().catch(()=>0)}
 for(const e of['touchend','pointerup','click','keydown'])addEventListener(e,()=>{if(ac&&!held&&ac.state!='running')ac.resume().catch(()=>0)},true);
 return{wild(v){wild=v},state:()=>ac&&ac.state,init(){session();held=false;if(ac){ac.resume();return}ac=new(window.AudioContext||window.webkitAudioContext)();const cp=ac.createDynamicsCompressor();cp.connect(ac.destination);mg=ac.createGain();sg=ac.createGain();mg.gain.value=.55*mv;sg.gain.value=.8*mv;mg.connect(cp);const lp=(f,q)=>{const n=ac.createBiquadFilter();n.type='lowpass';n.frequency.value=f;n.Q.value=q;n.connect(mg);return n};lead=lp(3600,1.2);bass=lp(620,3);sg.connect(cp);noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;timer=setInterval(tick,40)},
 music(c){cfg=c;step=0;if(ac)next=ac.currentTime+.1},hold(v){held=!!v;if(sil)v?sil.pause():sil.play().catch(()=>0);if(ac)v?ac.suspend():ac.resume()},mute(v){mv=v?0:1;if(ac){mg.gain.value=.55*mv;sg.gain.value=.8*mv}},
 fx(k,v=0){if(!ac)return;const t=ac.currentTime+.005,o=(...a)=>osc(a[0],t+(a[5]||0),a[1],a[2],a[3],sg,a[4]);
  if(k=='jump')o(300,.2,.13,'triangle',720);if(k=='bounce')o(180,.35,.22,'triangle',980);if(k=='land')nz(t,.08,.14,500,.8,sg);
  if(k=='gift'){const f=880*2**(Math.min(v,12)/12);o(f,.16,.12);o(f*1.5,.28,.12,'sine',0,.07)}
  if(k=='hit'){o(420,.4,.2,'sawtooth',90);nz(t,.2,.2,700,.7,sg)}if(k=='stomp'){o(500,.16,.2,'square',120);nz(t,.1,.2,300,.7,sg)}
  if(k=='cp')[523,659,784,1047].forEach((f,i)=>o(f,.3,.12,'sine',0,i*.08));if(k=='life')[659,784,988,1319].forEach((f,i)=>o(f,.25,.12,'triangle',0,i*.07));
  if(k=='howl')for(const[f,q]of[[392,0],[494,.28]]){o(f*.75,.45,.13,'triangle',f*1.5,q);o(f*1.5,1.1,.13,'triangle',f*1.05,q+.4);o(f*3,.9,.03,'sine',f*2.1,q+.4)}
  if(k=='whistle')for(const q of[0,.2,.4]){o(1900,q==.4?.5:.14,.12,'sine',2300,q);o(1960,q==.4?.5:.14,.09,'triangle',2380,q);nz(t+q,.12,.05,4200,2,sg)}if(k=='screech')for(const q of[0,.3]){o(1500,.28,.12,'sawtooth',760,q);o(2250,.24,.05,'square',1150,q)}if(k=='flap')for(const q of[0,.16,.32])nz(t+q,.12,.2,480,.8,sg);if(k=='meow'){for(const[f,g]of[[1,.16],[2,.07],[3,.05]]){o(430*f,.16,g,'sawtooth',760*f);o(760*f,.42,g,'triangle',400*f,.13)}}if(k=='sizz'){nz(t,.7,.34,3800,.6,sg);o(260,.4,.16,'sawtooth',70)}if(k=='boom'){o(120,.5,.34,'sine',34);nz(t,.45,.36,240,.6,sg)}if(k=='jet')nz(t,.8,.12*v,900,.6,sg);if(k=='erupt'){o(58,1.6,.32,'sawtooth',31);nz(t,1.7,.34,130,.7,sg);nz(t+.2,1.1,.14,600,.6,sg)}if(k=='roar'){o(150,.75,.3,'sawtooth',62);o(97,.8,.24,'square',48,.04);nz(t,.6,.3,420,.7,sg)}if(k=='yelp')for(const q of[0,.13])o(900,.12,.13,'triangle',430,q);if(k=='crunch')for(const q of[0,.1,.2])nz(t+q,.07,.32,900+q*2500,1.4,sg);if(k=='squeak')for(const q of[0,.16])o(980,.13,.13,'triangle',1750,q);
  if(k=='kiss')[784,988,1175].forEach((f,i)=>o(f,.22,.12,'sine',f*1.1,i*.09));if(k=='tumble'){o(620,.5,.16,'triangle',110);nz(t+.3,.18,.24,320,.8,sg)}if(k=='unwolf')o(700,.4,.12,'triangle',240);
  if(k=='bell')for(const q of[0,.14]){o(2093,.4,.1,'sine',0,q);o(2637,.35,.07,'sine',0,q)}
  if(k=='bark')for(const q of[0,.2]){o(v?760:520,.11,.24,'sawtooth',v?380:240,q);nz(t+q,.09,.18,v?1500:1000,1.2,sg)}
  if(k=='win')[523,523,523,659,784,784,1047].forEach((f,i)=>{o(f,.35,.15,'triangle',0,[0,.13,.26,.39,.58,.76,.94][i]);o(f/2,.35,.1,'square',0,[0,.13,.26,.39,.58,.76,.94][i])});if(k=='over')[392,349,311,262].forEach((f,i)=>o(f,.4,.15,'triangle',0,i*.24));if(k=='crack')nz(t,.25,.16,900,.6,sg)}}})();
