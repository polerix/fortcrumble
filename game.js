{
const GW=1600,GH=720,STEP=4,PAD=520,FOOT=[252,1348],CX=[128,1472],WALL=56,CAP=4,TURN=15,GRAV=600,VMAX=960;
const TC=[K.red,K.blue],TD=['#a81c36','#205f9f'],F='"Titan One","Arial Rounded MT Bold",Impact,sans-serif';
let cam={x:0,z:1};
let WW=GW,N=GW/STEP+1;// world width: one screen for the title and school, wide for matches
// numbers worth tuning, all in one place
const TUNE={w:2200,move:{roller:600,nut:480,snow:760,crab:480,moose:540,drill:560,date:0},crush:42,shell:2,push:8,strip:1,late:26};
const LV={cane:[[62,16],[74,19],[84,22]],drops:[3,4,5],peas:[6,8,10],pile:[34,46,60],butt:[9,12,15],cherry:[1,2,3],bombs:[3,4,5],frost:[18,24,30],goo:[100,130,160],drill:[20,26,32],roll:[1,1.2,1.4]};
const R=Math.random,rr=(a,b)=>a+(b-a)*R();
const cv=document.getElementById('g'),c=cv.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const CARD={cane:{n:'Cane',d:'Big boom',shot:1,w:2.3},gum:{n:'Gumdrops',d:'Splits up',shot:1,w:2},roller:{n:'Roller',d:'Flattens hills',w:3},nut:{n:'Nutcracker',d:'Peanut gun',w:2.4},snow:{n:'Snowman',d:'Builds a ramp',w:3},crab:{n:'Cupcrab',d:'Climbs it all',w:2.4},toffee:{n:'Toffee',d:'Sticky trap',shot:1,w:1.5},drill:{n:'Ribbon drill',d:'Digs under',w:2.2},date:{n:'Date square',d:'Shoots jets',w:1.6},moose:{n:'Moose',d:'Antler toss',w:2.3},jet:{n:'\u00c9clair jet',d:'Tap to bomb',w:1.7},frost:{n:'Frosting',d:'Fixes castle',w:1}};
let board=[],me3='AAA',lastRow=-1;
let G={ph:'menu'},fx=[],shots=[],time=0,shake=0,drag=null,btns=[],muted=false,saved=null,dirty=true,best=0,menuT=0;
try{best=+localStorage.getItem('fortcrumble.best')||0;muted=localStorage.getItem('fortcrumble.mute')==='1';me3=(localStorage.getItem('fortcrumble.me')||'AAA').replace(/[^A-Z]/g,'A').padEnd(3,'A').slice(0,3);board=(JSON.parse(localStorage.getItem('fortcrumble.board')||'null')||(best?[{n:'YOU',s:best,c:0}]:[])).filter(q=>q&&typeof q.n==='string'&&q.s>0).slice(0,5)}catch(e){}
const ranks=v=>board.length<5||v>board[board.length-1].s;
function saveScore(){const e={n:me3,s:G.score,c:G.taps};board.push(e);board.sort((a,b)=>b.s-a.s);board=board.slice(0,5);lastRow=board.indexOf(e);try{localStorage.setItem('fortcrumble.board',JSON.stringify(board));localStorage.setItem('fortcrumble.me',me3)}catch(_){}menu()}
const spin=(i,d)=>{const a=[...me3];a[i]=String.fromCharCode(65+(a[i].charCodeAt(0)-65+d+26)%26);me3=a.join('');SND.pick()};

/* ---------- sound ----------
   Effects: a tiny three-voice sound chip in the spirit of 1980s home computers.
   Pitch, pulse width and 4-bit volume change 50 times a second, noise comes from a shift register.
   Music: bed.mp3, a two-minute ambient loop made in Suno, with sleigh bells mixed in. */
let ac=null,out=null,bed=null,snd={},lastAt={};
function chip(N,prog){const L=882,o=new Float32Array(N*L),ph=[0,0,0],lf=[0x7ffff8,0x2f5a31,0x51c3a7],nz=[0,0,0];let lo=0,bd=0;
 for(let n=0;n<N;n++){const p=prog(n,n/N),c=2*Math.sin(Math.PI*Math.min(6800,p.c||6000)/44100),q=p.q||1;
  for(let i=0;i<L;i++){let y=0;for(let k=0;k<p.v.length;k++){const [w,f,a,pw]=p.v[k];if(a<=0)continue;let z;ph[k]+=f/44100*(w==='n'?16:1);
    if(w==='n'){while(ph[k]>=1){ph[k]-=1;let x=lf[k];x=((x<<1)|(((x>>22)^(x>>17))&1))&0x7fffff;lf[k]=x;nz[k]=(x&255)/127.5-1}z=nz[k]}
    else{ph[k]%=1;z=w==='p'?(ph[k]<(pw||.5)?1:-1):w==='s'?2*ph[k]-1:4*Math.abs(ph[k]-.5)-1}
    y+=z*Math.round(cl(a)*15)/15}
   lo+=c*bd;bd+=c*(y-lo-q*bd);o[n*L+i]=lo*.42}}
 for(let i=0;i<300;i++)o[o.length-1-i]*=i/300;return o}
const V=(c,...v)=>({c,v}),arp=(n,...f)=>f[n%f.length],D=(n,k)=>Math.pow(k,n);
// name: [level, shortest gap in seconds, one or more takes]
const FX={
 step:[.34,.05,[0,1,2].map(j=>()=>chip(6,n=>V(2300-n*260+j*300,['n',2600-n*330+j*260,n===1?.35:.8-n*.13])))],
 march:[.4,.05,[0,1].map(j=>()=>chip(6,n=>V(2600,['n',1700-n*200,.7-n*.13],['p',n<2?190+j*50:95,n<3?.5-n*.15:0,.25])))],
 clop:[.55,.05,[0,1].map(j=>()=>chip(8,n=>V(2200,['t',(230+j*60)*D(n,.8),.95-n*.12],['n',900,n<4?.55-n*.13:0])))],
 hop:[.36,.08,[0,1,2].map(j=>()=>chip(9,n=>V(3600,['p',(330+j*70)*(1+n*.16),n<5?.5-n*.08:0,.3],['n',2400,n>4?.8-(n-5)*.2:0])))],
 skitter:[.3,.05,[0,1,2].map(j=>()=>chip(5,n=>V(4200,['p',arp(n,980,1310,760)*(1+j*.12),n%2?.15:.5,.12])))],
 roll:[.36,.12,[0,1].map(j=>()=>chip(17,(n,u)=>{const e=Math.sin(Math.PI*u);return V(620+160*Math.sin(n*1.4+j),['n',260+90*(n%3),e*.9],['p',41+3*(n%2),e*.65,.3+.2*Math.sin(n*.8)])}))],
 grind:[.4,.1,[0,1,2].map(j=>()=>chip(12,n=>V(1900+500*(n%2),['n',900+700*((n*7+j*3)%4),n%3===2?.25:.8-n*.05],['s',62+9*(n%3),.4-n*.03])))],
 pew:[.44,.03,[
  ()=>chip(19,n=>V(6500,['p',2300*D(n,.83)+110,.85-n*.042,.5-.018*n],['s',3400*D(n,.83)+160,.35-n*.02])),
  ()=>chip(24,n=>{const m=n%8;return V(6500,['p',(2600-Math.floor(n/8)*450)*D(m,.68)+140,.85-Math.floor(n/8)*.18-m*.05,.25])}),
  ()=>chip(26,n=>V(5200,['t',(520+430*Math.sin(n*1.15))*D(n,.965)+90,.95-n*.034],['p',1900*D(n,.7)+90,n<9?.6-n*.06:0,.2])),
  ()=>chip(20,n=>V(500+2600*Math.sin(Math.PI*n/20),['s',470-13*n+26*(n%2),.95-n*.03],['p',236-6*n,.5-n*.02,.15])),
  ()=>chip(24,n=>V(6500,['p',n<11?500*D(n,1.17):2800*D(n-11,.76)+120,.75-n*.027,.4],['n',5200,n===11||n===12?.6:0]))]],
 split:[.4,.05,[()=>chip(16,n=>V(6500,['p',arp(n,1047,1568,2093)*(1+n*.02),.7-n*.043,.25],['n',4000,n<3?.7-n*.2:0]))]],
 cherry:[.42,.05,[()=>chip(20,n=>V(4600,['t',260+n*n*4,.95-n*.04],['p',130+n*n*2,.35-n*.017,.2]))]],
 pea:[.26,.04,[0,1,2,3].map(j=>()=>chip(5,n=>V(6500,['p',(1500+j*230)*D(n,.7),.7-n*.13,.2])))],
 tink:[.2,.04,[0,1].map(j=>()=>chip(6,n=>V(6500,['t',(2100+j*500)*(n%2?1.5:1),.7-n*.12],['n',6000,n<2?.4:0])))],
 fall:[.26,.1,[()=>chip(46,n=>V(6500,['t',2300*D(n,.968)+22*Math.sin(n*1.7),n<4?.2+n*.12:.62]))]],
 boom:[.85,.04,[
  // whizbang: rocket squeal, bang, spinning sparkles
  ()=>chip(62,n=>V(n<4?6500:5200*D(n,.955)+260,['n',n<3?5000:3200*D(n,.93)+70,n<3?.3:1-(n-3)*.0185],['t',190*D(n,.94)+27,1-n*.024],['p',n<4?700*D(n,1.5):arp(n,1760,2350,1320,2800)*D(n,.978),n<4?.7:n>9&&n<52?.34*(1-n/54):0,.25])),
  // ka-boing: bang on a spring
  ()=>chip(60,n=>V(4300*D(n,.96)+320,['n',2600*D(n,.92)+60,1-n*.024],['t',150*D(n,.95)+30,1-n*.022],['p',(230+n*3)*(1+.55*Math.sin(n*1.25)*D(n,.965)),n>5?.62*D(n,.968):0,.5])),
  // string of firecrackers
  ()=>chip(66,n=>{const k=(n*13)%17<5;return V(5800*D(n,.968)+300,['n',n<12?2900*D(n,.9)+90:(k?4200:1200),n<12?1-n*.05:(k?.75:.16)*(1-n/68)],['t',170*D(n,.92)+28,1-n*.03],['p',k?arp(n,900,1400,2000):200,n>12&&k?.4*(1-n/68):0,.2])}),
  // slide-whistle doom
  ()=>chip(62,n=>V(4800*D(n,.957)+280,['n',2400*D(n,.93)+60,1-n*.021],['t',160*D(n,.94)+27,1-n*.024],['p',1500*D(n,.952)+60*Math.sin(n*.9),n>3?.5*(1-n/64):0,.35]))]],
 pop:[.6,.03,[
  ()=>chip(26,n=>V(5200*D(n,.93)+300,['n',3000*D(n,.88)+110,1-n*.042],['t',240*D(n,.9)+40,1-n*.05],['p',arp(n,1200,1800),n>5?.3-n*.011:0,.2])),
  ()=>chip(26,n=>V(5000*D(n,.93)+300,['n',2400*D(n,.86)+130,1-n*.045],['t',300*D(n,.88)+42,1-n*.05],['p',420*(1+.5*Math.sin(n*1.4)),n>4?.4-n*.015:0,.5])),
  ()=>chip(28,n=>V(5400*D(n,.94)+300,['n',3600*D(n,.87)+120,1-n*.04],['t',200*D(n,.9)+40,1-n*.05],['p',700+n*90,n>5?.28-n*.01:0,.3]))]],
 splat:[.55,.05,[0,1].map(j=>()=>chip(18,n=>V(2600*D(n,.88)+220,['n',(1500+j*500)*D(n,.85)+80,1-n*.055],['p',(540-j*90)*D(n,.86)+50,.6-n*.035,.12])))],
 thud:[.6,.08,[()=>chip(12,n=>V(1600,['t',150*D(n,.82)+34,1-n*.08],['n',600,n<5?.7-n*.13:0]))]],
 bonk:[.6,.08,[()=>chip(24,n=>V(3800,['p',310*(1+.42*Math.sin(n*1.5)*D(n,.94)),.85*D(n,.91),.5],['t',150,n<5?.9-n*.18:0]))]],
 toss:[.45,.1,[()=>chip(32,n=>V(5600,['t',n<18?280*D(n,1.105):1690*D(n-18,.9)+100,.9-n*.022],['p',140+n*12,.25-n*.008,.2]))]],
 climb:[.42,.3,[()=>chip(46,(n,u)=>V(900+3600*u,['p',(70+n*4.5)*(n%4<2?1:1.5),.7,.2+.5*Math.abs(Math.sin(n*.35))],['n',500+n*40,n%3?.25:.5]))]],
 jet:[.24,.5,[()=>chip(215,(n,u)=>{const e=Math.sin(Math.PI*u);return V(700+2600*e,['s',118-34*u+3*(n%2),e*.8],['p',177-50*u,e*.5,.2+.1*Math.sin(n*.4)],['n',2600,e*.3])})]],
 deploy:[.4,.05,[()=>chip(12,n=>V(6000,['p',arp(n,392,523,659)*(1+Math.floor(n/3)*.25),.7-n*.05,.25]))]],
 pick:[.3,.03,[()=>chip(5,n=>V(6000,['p',n<2?660:990,.6-n*.11,.25]))]],
 turn:[.34,.1,[()=>chip(20,n=>V(5000,['p',n<7?523:n<13?659:784,.7-(n%7)*.07,.3],['t',n<13?131:196,.6-n*.028]))]],
 tick:[.3,.1,[()=>chip(3,n=>V(6500,['p',1568,.6-n*.2,.12]))]],
 time:[.45,.2,[()=>chip(24,n=>V(1800,['s',n<11?196:147,n%12<10?.8:0],['p',n<11?98:73,.5,.2]))]],
 fix:[.4,.1,[()=>chip(26,n=>V(6200,['p',[523,659,784,1047,1319,1568,2093][Math.min(6,n>>2)],.7-(n%4)*.12,.25],['t',[262,330,392,523][Math.min(3,n>>3)],.5]))]],
 flood:[.62,.5,[()=>chip(150,(n,u)=>{const e=Math.min(1,u*6)*(1-u);return V(350+1900*Math.sin(Math.PI*Math.min(1,u*1.5))+250*Math.sin(n*.7),['n',700+500*Math.sin(n*.21),e],['t',arp((n*5)%11,180,310,240,420,270)*(1+(n%4)*.16),n%4<3?.42*(1-u):0],['p',44,.5*e,.4])})]],
 soggy:[.45,.05,[()=>chip(26,n=>V(1500,['t',(200+(n%5)*85)*(1-n*.012),n%5<4?.9-n*.03:0]))]],
 chomp:[.5,.04,[0,1,2].map(j=>()=>chip(8,n=>V(n<4?3400:1300,['n',n<4?2300+j*500:1100,n===3?.2:.95-n*.1],['p',(170+j*25)-n*13,.6-n*.06,.3])))],
 burpS:[.65,.3,[()=>chip(26,n=>V(650+300*(n%3),['p',(104-n*1.3)*(n%2?1:.84),.95-n*.028,.25+.2*(n%3)/3],['s',52-n*.5,.7-n*.02]))]],
 burpL:[.75,.3,[()=>chip(78,(n,u)=>V(480+900*Math.sin(Math.PI*u)+260*(n%3),['p',(118-46*u)*(n%2?1:.82)+7*Math.sin(n*.5),u<.9?.95:.95*(1-u)*10,.2+.25*(n%3)/3],['s',(59-22*u),.75*(1-u*.7)],['n',300,.25*(n%2)]))]],
 rubble:[.4,.1,[0,1].map(j=>()=>chip(15,n=>V(2600-n*110,['n',arp(n*3+j,900,2100,500,1500),n%4===3?.2:.85-n*.045],['t',90-n*3,.5-n*.03])))],
 nib:[.4,.04,[0,1,2].map(j=>()=>chip(6,n=>V(n<3?2400:900,['n',1500+j*300,.7-n*.12],['p',260+j*40-n*20,.3-n*.05,.2])))],
 gob:[.52,.04,[0,1,2].map(j=>()=>chip(10,n=>V(n%5<2?3800:1100,['n',n%5<2?2600+j*400:800,.95-n*.07],['p',(n%5<2?210:125)+j*18,.7-n*.05,.35],['t',90,.5-n*.04])))],
 turbo:[.5,.04,[0,1,2].map(j=>()=>chip(9,n=>V(5200-n*300,['n',arp(n,4200,1300,3300),.95-n*.08],['s',(150+j*30)*(n%2?1.5:1),.7-n*.06],['p',620+n*60+j*90,.35-n*.035,.15])))],
 gulp:[.5,.2,[()=>chip(12,n=>V(1300,['t',n<5?210-n*22:120+(n-5)*48,.95-n*.06]))]],
 hic:[.5,.3,[()=>chip(9,n=>V(3600,['p',n<4?330*D(n,1.28):0,.85-n*.1,.35],['n',1800,n===4?.4:0]))]],
 grum:[.5,.8,[()=>chip(44,(n,u)=>V(420+160*Math.sin(n*.8),['p',58+14*Math.sin(n*.55)+(n%3)*3,.8*Math.sin(Math.PI*u),.3],['n',170,.3*Math.sin(Math.PI*u)]))]],
 tier:[.36,.1,[()=>chip(12,n=>V(6500,['p',523*D(n,1.075),.7-n*.05,.25],['t',262*D(n,1.075),.5-n*.03]))]],
 talk:[.3,.1,[0,1,2].map(j=>()=>chip(26,n=>V(900+700*Math.abs(Math.sin(n*.55+j)),['p',(128+j*14)*(1+.22*Math.sin(n*.42+j*2)),n%7<5?.7:.1,.3])))],
 burpX:[.85,.5,[()=>chip(125,(n,u)=>V(420+1100*Math.sin(Math.PI*u)+300*(n%3),['p',(132-70*u)*(n%2?1:.8)+10*Math.sin(n*.35),u<.92?.95:.95*(1-u)*12,.2+.28*(n%3)/3],['s',(66-32*u),.85*(1-u*.6)],['n',240+500*u,.3*(n%2)+(u>.93?.5:0)]))]],
 shell:[.4,.05,[0,1].map(j=>()=>chip(9,n=>V(6500,['t',arp(n,2600,3300,1900)*(1+j*.1),.8-n*.09],['n',6000,n<4?.5-n*.12:0])))],
 goo:[.5,.08,[0,1].map(j=>()=>chip(20,n=>V(900+500*Math.sin(n*.9),['p',(150+j*30)*(1+.35*Math.sin(n*.5)),.85-n*.04,.3],['n',420,n<6?.5-n*.08:0])))],
 drill:[.34,.1,[0,1].map(j=>()=>chip(14,n=>V(1500+900*(n%2),['s',(96+j*14)*(1+.05*(n%4)),.75-n*.04],['p',arp(n,310,390,350),.35-n*.02,.2])))],
 rocket:[.42,.06,[0,1].map(j=>()=>chip(26,n=>V(5200,['n',1400+n*150,.8-n*.03],['p',(240+j*40)*D(n,1.075),.55-n*.02,.25])))],
 star:[.34,.1,[()=>chip(20,n=>V(6500,['p',[784,988,1175,1568][Math.min(3,n>>2)],.7-(n%4)*.1-n*.015,.25]))]],
 win:[.42,.5,[()=>{const m=[523,523,659,784,659,784,1047,1047],b=[131,131,165,196,196,196,262,262];return chip(66,n=>{const k=Math.min(7,Math.floor(n/7)),e=n<49?.75-(n%7)*.06:.75*(1-(n-49)/18);return V(6000,['p',m[k]*(n>49?1+.006*Math.sin(n*1.6):1),e,.25+.12*Math.sin(n*.3)],['p',arp(n,m[k],m[k]*1.25,m[k]*1.5)/2,e*.55,.5],['t',b[k],e])})}]]};
function sfx(k,x,o={}){if(!ac||muted||!FX[k])return;const t=ac.currentTime,[g,gap,takes]=FX[k];if(t-(lastAt[k]??-9)<gap)return;lastAt[k]=t;
 const j=Math.floor(R()*takes.length),id=k+j;if(!snd[id]){const d=takes[j](),b=ac.createBuffer(1,d.length,44100);b.copyToChannel(d,0);snd[id]=b}
 const s=ac.createBufferSource(),v=ac.createGain();s.buffer=snd[id];s.playbackRate.value=(o.rate||1)*rr(.96,1.04);v.gain.value=g*(o.g||1);s.connect(v);
 if(x!=null&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=cl(((x-cam.x)*cam.z/GW*2-1)*.75,-.75,.75);v.connect(p).connect(out)}else v.connect(out);s.start();
 if(bed&&!quiet&&(k==='boom'||k==='flood')){const q=bed.gain;q.cancelScheduledValues(t);q.setTargetAtTime(BED*.5,t,.03);q.setTargetAtTime(BED,t+.7,.7)}}
// one loop for the title, school and Easy, one for Normal and two players, one for Hard
const BED=.62,TRACK=[['bed.mp3',120],['bed-normal.mp3',110.56250],['bed-hard.mp3',99.05500]],beds=[];let song=0;
async function startBed(){const k=song;if(!ac||beds[k])return;beds[k]='loading';try{const a=await(await fetch(TRACK[k][0])).arrayBuffer(),b=await new Promise((y,n)=>{const q=ac.decodeAudioData(a,y,n);q?.catch?.(n)});
 const s=ac.createBufferSource(),v=ac.createGain();v.gain.value=0;s.buffer=b;s.loop=true;s.loopStart=.6;s.loopEnd=.6+TRACK[k][1];s.connect(v).connect(master);s.start(0,.6);beds[k]=v;if(song===k){bed=v;v.gain.setTargetAtTime(BED,Math.max(ac.currentTime,quiet),1.2)}}catch(e){beds[k]=null}}
function music(k){if(k===song&&bed)return;song=k;if(!ac)return;const t=ac.currentTime;if(bed){bed.gain.cancelScheduledValues(t);bed.gain.setTargetAtTime(0,t,.5)}bed=null;if(beds[k]&&beds[k].gain){bed=beds[k];bed.gain.cancelScheduledValues(t);bed.gain.setTargetAtTime(BED,Math.max(t,quiet),.8)}else startBed()}
let master=null;
function wake(){if(ac){if(ac.state!=='running')ac.resume().catch(()=>{});startBed();return}
 try{ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=muted?0:1;const k=ac.createDynamicsCompressor();k.threshold.value=-12;k.ratio.value=5;k.attack.value=.003;k.release.value=.16;out=ac.createGain();out.gain.value=.85;out.connect(k).connect(master);master.connect(ac.destination);ac.resume?.().catch(()=>{});startBed()}catch(e){ac=null}}
document.addEventListener('visibilitychange',()=>{if(ac&&!filmOn)(document.hidden?ac.suspend():ac.resume()).catch(()=>{})});
/* Title jingle: an original tune in E flat, the relative major of the music loop.
   Three voices: lead, chord arpeggio, and a bass that shares its channel with sleigh-bell noise. */
const JB=72,JE=9,JL=[[70,0,67,70,75,0,74,72],[72,0,67,72,75,0,77,75],[80,0,79,77,75,0,72,68],[74,0,77,0,82,-1,82,82],[79,0,75,79,82,0,80,79],[77,0,75,72,74,0,70,74]],
 JC=[[51,55,58],[48,51,55],[44,48,51],[46,50,53],[51,55,58],[44,48,51]],hz=m=>440*Math.pow(2,(m-69)/12),JLEN=JB*6+88;
const jingleChip=()=>chip(JLEN,n=>{const b=Math.floor(n/JB);
 if(b>5){const q=n-JB*6,e=Math.max(0,1-q/86);return V(6500,['p',hz(q<6?75:q<12?79:q<18?82:87)*(1+(q>26?.007*Math.sin(q*.9):0)),.85*e,.25+.15*Math.sin(q*.2)],['p',hz(arp(q,63,67,70,75)),.5*e,.3],q%9<3&&q<54?['n',5400,.4*e]:['t',hz(39),.95*e])}
 const k=n%JB,i=Math.floor(k/JE),f=k%JE;let j=i;while(j>0&&JL[b][j]===0)j--;const m=JL[b][j],a=k-j*JE,ch=b===5&&i>3?JC[3]:JC[b];
 const lead=m<0?0:.85*Math.max(.25,1-a*.045),wob=a>7?1+.006*Math.sin(a*1.1):1;
 return V(6300,['p',hz(m<0?60:m)*wob*(a===0?1.03:1),lead,.5-.022*(a%14)],['p',hz(arp(n,...ch)+12),f<6?.42-f*.04:.12,.18],
  i%2?(f<4?['n',f%2?6200:4300,.5-f*.1]:['t',hz(ch[2]),.45]):['t',hz(ch[0]-(i===4?5:0))*(f===0?1.4:1),.95-f*.06])});
let jin=null,quiet=0,awake=false,jTimers=[];
function stopJingle(){jTimers.forEach(clearTimeout);jTimers=[];if(!jin||!ac)return;const t=ac.currentTime;jin.v.gain.setTargetAtTime(0,t,.06);jin.s.stop(t+.4);jin=null;quiet=0;if(bed){bed.gain.cancelScheduledValues(t);bed.gain.setTargetAtTime(BED,t,.5)}}
function jingle(){if(!ac)return;stopJingle();const nm=party?'bday':SK.tune?'tune-'+SK.id:'jingle';if(!snd[nm]){const d=party?partyChip():SK.tune?tuneChip(SK.tune):jingleChip(),b=ac.createBuffer(1,d.length,44100);b.copyToChannel(d,0);snd[nm]=b}
 const t=ac.currentTime+.05,z=ac.createBufferSource(),v=ac.createGain();z.buffer=snd[nm];v.gain.value=.44;z.connect(v).connect(out);z.start(t);jin={s:z,v};const len=snd[nm].duration;quiet=t+len-.8;
 if(bed){bed.gain.cancelScheduledValues(t);bed.gain.setTargetAtTime(.04,t,.15);bed.gain.setTargetAtTime(BED,quiet,1.4)}
 const tag=(ms,f)=>jTimers.push(setTimeout(()=>{if(G.ph==='menu')f()},ms));tag(party||SK.tune?len*1000-500:JB*6*20+360,()=>sfx('pop',null,{g:.7}));tag(len*1000+260,()=>{sfx('burpS',null,{g:.8,rate:1.15});jin=null;quiet=0})}
const SND={boom(x,r=62){r>=55?sfx('boom',x,{rate:r>90?.8:1}):sfx('pop',x)},thud(x){sfx('thud',x)},splat(x){sfx('splat',x)},pick(){sfx('pick')},turn(){sfx('turn')},flood(){sfx('flood')},fix(x){sfx('fix',x)},chomp(){sfx('chomp',wx())},burp(n){sfx(n>14?'burpL':'burpS',wx(),{rate:n>14?1.25-Math.min(.45,n*.008):1})},win(){sfx('win')},tick(){sfx('tick')}};
// footsteps and rolling, one per stretch of ground covered
const GAIT={roller:[46,'roll'],nut:[24,'march'],snow:[38,'hop'],crab:[17,'skitter'],moose:[30,'clop'],drill:[52,'drill']};
function foley(u,d){const g=GAIT[u.k];u.gt=(u.gt||0)+d;if(u.gt<g[0])return;u.gt=0;sfx(g[1],u.x);if(u.k==='nut'||u.k==='moose')sfx('step',u.x,{g:.7})}

/* ---------- terrain ---------- */
function world(w){WW=w;N=w/STEP+1;FOOT[1]=w-252;CX[1]=w-128;if(bg)resize()}
const mid=()=>cam.x+GW/2/cam.z;
const ix=x=>cl(Math.round(x/STEP),0,N-1);
const yAt=x=>{const u=cl(x/STEP,0,N-1.001),i=Math.floor(u);return lerp(G.h[i],G.h[i+1],u-i)};
const locked=x=>x<FOOT[0]||x>FOOT[1];
function gen(){const h=[],b=[],n=Math.round(WW/420)+Math.floor(R()*3);for(let i=0;i<n;i++)b.push([lerp(400,WW-400,(i+.5)/n)+rr(-50,50),rr(90,265),rr(55,115)]);const p=rr(0,9);
 for(let i=0;i<N;i++){const x=i*STEP;let y=PAD+22*Math.sin(x*.012+p)+8*Math.sin(x*.05+p);let m=0;for(const q of b){const d=(x-q[0])/q[2];m=Math.max(m,q[1]*Math.exp(-d*d*.8)+ .18*m)}y-=m;const e=ss(FOOT[0]+20,FOOT[0]+120,x)*ss(FOOT[0]+20,FOOT[0]+120,WW-x);h.push(cl(lerp(PAD,y,e),215,580))}return h}
function dig(x,y,r){for(let i=ix(x-r);i<=ix(x+r);i++){const X=i*STEP,d=X-x;if(locked(X)||Math.abs(d)>r)continue;const q=Math.sqrt(r*r-d*d);if(y-q<=G.h[i]+8&&y+q>G.h[i])G.h[i]=Math.min(598,y+q)}dirty=true}
const rampH=s=>PAD-G.h[ix(FOOT[s]+(s?-8:8))];// how high the snow is against castle s
function pile(s,a){const f=FOOT[s],d=s?-1:1;for(let i=0;i<N;i++){const X=i*STEP,u=(X-f)*d;if(u<0||u>150)continue;G.h[i]=Math.max(PAD-WALL-14,Math.min(G.h[i],PAD+8)-a*(1-u/150))}dirty=true}

/* ---------- a surprise, one day a year (add #candles to the address to see it early) ---------- */
let party=false;const partyDay=()=>{const d=new Date();return d.getMonth()===0&&d.getDate()===4||location.hash==='#candles'};
function candle(x,y,s,i,lit){const T=hold(time,2),k=1+.16*Math.sin(T*17+i*2.3);at(c,x,y,0,s,()=>{S(c,q=>q.roundRect(-7,-46,14,48,4),CAND[i%6],{lw:4,sh:[['rgba(255,255,255,.75)',q=>{for(let j=0;j<3;j++){q.moveTo(-9,-6-j*16);q.lineTo(9,-14-j*16);q.lineTo(9,-20-j*16);q.lineTo(-9,-12-j*16);q.closePath()}}]]});L(c,[[0,-46],[0,-53]],K.line,3);if(lit){for(const [w,h,col] of[[9,27,'#f48437'],[5,16,'#ffe27a']])S(c,q=>{q.moveTo(0,-51);q.quadraticCurveTo(w*1.5,-55-h*.3,Math.sin(T*13+i)*3,-52-h*k);q.quadraticCurveTo(-w*1.5,-55-h*.3,0,-51)},col,{lw:w>6?3:0})}else puff(c,Math.sin(T*3+i)*4,-66-((T*30+i*9)%22),7,i,.7)})}
// three-layer birthday cake; k is how much is left
function cake(x,y,k,lit){const tiers=[[128,58,'#ff9fc4'],[96,52,'#fffdf7'],[64,46,'#8fd3ee']];let b=y;const h=k*3;S(c,q=>q.ellipse(x,y+3,150,13,0,0,TAU),'#d5dfe7',{lw:5});tiers.forEach(([w,t,col],i)=>{const f=cl(h-i);if(f<=.02)return;const g=w*(.35+.65*f),tp=b-t;S(c,q=>q.roundRect(x-g,tp,g*2,t,8),i===1?'#8a4c2a':'#f3c765',{lw:6});drip(c,[x-g-5,tp+9],[x+g+5,tp+9],30,Math.max(3,Math.round(g/14)),i*7+2,4);for(let q=0;q<Math.floor(g/15);q++)lentil(c,x-g+16+q*30,b-14,7,CAND[(q+i)%6],0,1);S(c,q=>q.rect(x-g+3,b-8,g*2-6,6),col,{lw:0});b=tp;if(i===Math.ceil(h-.02)-1)for(let q=0;q<5;q++)candle(x+(q-2)*g*.36,tp+3,.8,q,lit)})}
const BD=[[60,.75],[60,.25],[62,1],[60,1],[65,1],[64,2],[60,.75],[60,.25],[62,1],[60,1],[67,1],[65,2],[60,.75],[60,.25],[72,1],[69,1],[65,1],[64,1],[62,1.4],[70,.75],[70,.25],[69,1],[65,1],[67,1],[65,2.6]],BQ=23,BC=[[53,57,60],[48,52,55],[48,52,58],[53,57,60],[53,57,60],[46,50,53],[53,57,60],[53,57,60]];
// a tune is {n:[[midi,beats],...], c:[chord per bar], bar:beats per bar, q:frames per beat, lead:beats before bar one}
const tuneChip=T=>{const q=T.q||21,lead=(T.lead||0)*q,bar=(T.bar||4)*q;let t=0;const e=T.n.map(([m,b])=>{const v=[m,Math.round(t),Math.round(b*q)];t+=b*q;return v});return chip(Math.ceil(t)+20,n=>{let v=e[0];for(const w of e)if(n>=w[1])v=w;const a=n-v[1],k=Math.max(0,1-a/(v[2]+10)),z=n-lead,ch=T.c[cl(Math.floor(z/bar),0,T.c.length-1)],bt=((z%q)+q)%q,on=((Math.floor(z/q)%(T.bar||4))+(T.bar||4))%(T.bar||4),off=T.bar===3?on>0:on%2;return V(6300,['p',hz(v[0]||60)*(a>9?1+.007*Math.sin(a*.9):1),v[0]?.8*Math.min(1,k*1.5):0,.45-.012*(a%16)],['p',hz(arp(n,...ch)+12),z<0?0:.33-bt*.01,.2],off?(bt<5?['n',5200,.42-bt*.08]:['t',hz(ch[1]),.4]):['t',hz(ch[on===2?2:0]-12),z<0?0:.95-bt*.025])})};
const partyChip=()=>{let t=0;const e=BD.map(([m,b])=>{const q=[m,Math.round(t),Math.round(b*BQ)];t+=b*BQ;return q}),N0=Math.ceil(t)+20;return chip(N0,n=>{let q=e[0];for(const v of e)if(n>=v[1])q=v;const a=n-q[1],k=Math.max(0,1-a/(q[2]+10)),bar=Math.max(0,Math.floor((n-BQ)/(BQ*3))),ch=BC[Math.min(7,bar)],bt=(n-BQ+BQ*3)%BQ,on=Math.floor((n-BQ+BQ*3)/BQ)%3;return V(6300,['p',hz(q[0]+12)*(a>8?1+.007*Math.sin(a*.9):1),.8*Math.min(1,k*1.5),.45-.012*(a%16)],['p',hz(arp(n,...ch)+12),n<BQ?0:.34-bt*.01,.2],on?(bt<5?['n',5200,.42-bt*.08]:['t',hz(ch[1]),.4]):['t',hz(ch[0]-12),n<BQ?0:.95-bt*.025])})};

/* ---------- fx ---------- */
const add=o=>{if(fx.length<260)fx.push(Object.assign({t:0,life:1.1,vx:0,vy:0,r:10,k:'puff',rot:R()*6,vr:rr(-8,8),s:Math.floor(R()*99),col:CAND[Math.floor(R()*6)]},o))};
function spray(x,y,n,p,kinds){for(let i=0;i<n;i++){const a=-Math.PI*R(),v=p*rr(.35,1);add({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,k:kinds[i%kinds.length],r:rr(7,17),life:rr(.8,1.5),g:900})}}
const say=(x,y,s,col='#fff',z=44)=>add({x:cl(x,Math.min(300,z*s.length*.31+20),WW-Math.min(300,z*s.length*.31+20)),y,vy:-50,k:'text',s,col,r:z,life:1.5});

/* ---------- rules ---------- */
const newCard=()=>{let t=0;const e=Object.entries(CARD);for(const q of e)t+=q[1].w;let u=R()*t;for(const [k,q] of e)if((u-=q.w)<0)return k;return 'cane'};
function fixHand(p){if(!p.hand.some(k=>k==='cane'||k==='gum'))p.hand[Math.floor(R()*3)]=R()<.65?'cane':'gum'}
function start(ai,dif=G.dif??1){awake=true;stopJingle();lastRow=-1;world(TUNE.w);music(ai===1?dif:1);G={ph:'turn',ai,dif,ww:WW,goo:[],h:gen(),cur:R()<.5?0:1,turn:0,units:[],p:[0,1].map(()=>({hp:100,shown:100,hand:[newCard(),newCard(),newCard()],flood:1})),t:TURN,ban:1.3,sel:0,taps:0};G.h0=G.h.slice();if(ai===1)G.p[1].hp=G.p[1].shown=DIF[dif].hp;G.p.forEach(fixHand);fx=[];shots=[];dirty=true;begin()}
const isAI=s=>G.ai===2||(G.ai===1&&s===1);
const name=s=>G.ai===1?(s?DIF[G.dif??1].n+' computer':'You'):(s?'Blueberry':'Cinnamon');
function begin(){G.ph='turn';G.t=rule().t;G.wind=rr(-1,1)*rule().wind;G.ban=1.2;drag=null;G.aiT=1.5;G.plan=null;const P=G.p[G.cur];fixHand(P);G.sel=Math.max(0,P.hand.findIndex(k=>CARD[k].shot));G.look=null;SND.turn();
 if(G.turn>=TUNE.late){for(const q of G.p)q.hp=Math.max(1,q.hp-6);if(G.turn%2===0)say(mid(),250,'Meltdown!','#ffe27a',64)}
 saved=JSON.parse(JSON.stringify(G))}
const mine=s=>G.units.filter(u=>u.s===s);
function hurt(s,d,x,y){const P=G.p[s];P.hp=Math.max(0,P.hp-d);say(x??CX[s],y??330,'-'+Math.round(d),TC[s],50);shake=Math.min(16,shake+d*.5)}
function useCard(i){if(G.tut)G.tut.auto=LES[G.tut.i].auto||0;const P=G.p[G.cur],k=P.hand[i];P.hand[i]=newCard();const st=P.st=P.st||{};G.star=st[k]=Math.min(3,(st[k]||0)+1);return k}
const nextStar=(s,k)=>Math.min(3,((G.p[s].st||{})[k]||0)+1);
function play(i){const s=G.cur,k=G.p[s].hand[i];if(CARD[k].shot){G.sel=i;SND.pick();return}
 if(k==='frost'){useCard(i);const P=G.p[s];P.hp=Math.min(100,P.hp+LV.frost[G.star-1]);say(CX[s],330,'+'+LV.frost[G.star-1],'#2fa866',50);for(let j=0;j<14;j++)add({x:CX[s]+rr(-100,100),y:PAD-rr(20,150),vy:-40,k:'puff',r:rr(10,22)});SND.fix(CX[s]);G.ph='settle';G.w=.7;return}
 if(k==='jet'){useCard(i);const d=s?-1:1;G.jet={s,x:s?WW+160:-160,y:175,n:LV.bombs[G.star-1],d,t:0,hp:G.star>2?2:1,lv:G.star};for(const u of G.units)u.ammo=u.k==='date'?u.lv||1:0;G.ph='jet';drag=null;sfx('jet');return}
 if(mine(s).length>=CAP){say(mid(),540,'Four units max','#fff',36);return}
 useCard(i);const d=s?-1:1;G.units.push({k,s,x:G.tut&&LES[G.tut.i].sx||FOOT[s]+d*(k==='date'?170+110*mine(s).filter(u=>u.k==='date').length:k==='roller'?100:k==='crab'||k==='moose'?75:30),y:PAD,hp:HP[k]||1,sh:G.tut||k==='drill'?0:TUNE.shell,lv:G.star,go:0,ph:R()*2,born:0});if(k==='drill'&&rampH(s)>10){for(let i=0;i<N;i++){const X=i*STEP;if(!locked(X)&&Math.abs(X-FOOT[s])<170&&G.h[i]<PAD)G.h[i]=lerp(G.h[i],PAD,.9)}dirty=true;say(FOOT[s],PAD-130,'Ramp drilled!','#fff',42)}sfx('deploy',FOOT[s]);G.ph='settle';G.w=.35}
const HP={roller:2,crab:2,moose:3,date:2};
const cy=u=>u.k==='drill'?u.y:u.y-(u.k==='crab'||u.k==='moose'?74:40),cr=u=>u.k==='crab'||u.k==='moose'?54:u.k==='roller'||u.k==='date'?56:u.k==='drill'?14:32;
function drop(){const j=G.jet;if(!j||j.hp<=0||j.n<=0||j.t<.25||j.x<FOOT[0]&&j.d>0||j.x>FOOT[1]&&j.d<0)return;j.n--;shots.push({k:'jaw',s:j.s,x:j.x,y:j.y+34,vx:j.d*300,vy:0,t:0});sfx('fall',j.x)}
const muzzle=s=>[CX[s]+(s?-1:1)*20,PAD-165];
function fire(vx,vy){const s=G.cur,k=useCard(G.sel),m=muzzle(s);shots.push({k,s,lv:G.star,x:m[0],y:m[1],vx,vy,t:0});sfx('pew',m[0]);for(let j=0;j<6;j++)add({x:m[0],y:m[1],vx:vx*.1+rr(-60,60),vy:vy*.1+rr(-60,60),k:'puff',r:rr(9,20),life:.6});G.ph='fly';drag=null}
function flood(){const P=G.p[G.cur];if(!P.flood)return;P.flood=0;const m=G.h.slice(ix(FOOT[0]+60),ix(FOOT[1]-60)).sort((a,b)=>a-b);G.lvl=cl(m[Math.floor(m.length*.55)]-6,430,540);G.ph='flood';G.w=0;G.fs=G.cur;SND.flood()}
function boom(x,y,r,d,s){if(G.tut)G.tut.x=x;SND.boom(x,r);shake=Math.min(18,shake+r*.16);add({x,y,k:'star',r:r*1.7,life:.28,vr:0});for(let i=0;i<8;i++){const a=i/8*TAU;add({x:x+Math.cos(a)*r*.6,y:y+Math.sin(a)*r*.5,vx:Math.cos(a)*90,vy:Math.sin(a)*70-30,k:'puff',r:r*rr(.3,.5),life:.8})}spray(x,y,16,560,['chunk','lentil','lentil']);dig(x,y,r);
 for(const u of G.units){if(Math.hypot(u.x-x,cy(u)-y)<r+cr(u))hit(u,d>=14?2:1)}G.units=G.units.filter(u=>u.hp>0);
 for(const q of[0,1]){const dx=Math.max(0,q?FOOT[1]-x:x-FOOT[0]),dy=Math.max(0,PAD-150-y);const e=Math.hypot(dx,dy);if(e<r)hurt(q,Math.round(d*(1-.6*e/r)),CX[q],PAD-190)}}
// a fresh unit wears a sugar shell that soaks up its first hit
function hit(u,n){if(u.dead)return;if(u.sh>0){u.sh-=n<1?.34:n>1?TUNE.strip:1;if(u.sh<.05){u.sh=0;sfx('shell',u.x);say(u.x,u.y-120,'Crack!','#fff',36);spray(u.x,u.y-50,9,360,['puff','chip'])}return}u.hp-=n;if(u.hp<=0)die(u)}
function die(u){if(u.dead)return;u.dead=1;u.hp=0;spray(u.x,u.y-40,'roller crab moose date'.includes(u.k)?26:12,620,u.k==='snow'?['puff','mallow']:['chunk','lentil','chunk','mint']);add({x:u.x,y:u.y-40,k:'star',r:u.k==='roller'?110:60,life:.25,vr:0});u.k==='roller'?SND.boom(u.x,100):u.soggy?sfx('soggy',u.x):SND.splat(u.x)}
function advance(){G.ph='adv';for(const u of mine(G.cur)){u.go=G.tut?{roller:235,nut:170,snow:350,crab:165,moose:190,drill:260,date:0}[u.k]:TUNE.move[u.k]*(u.k==='roller'?LV.roll[(u.lv||1)-1]:1);u.shot=0;u.wait=0;if(u.stuck>0){u.stuck--;u.go=0;say(u.x,u.y-120,'Stuck!','#ffe27a',40)}}G.w=.25}
function endTurn(){if(G.tut){schoolTurn();return}
 for(const s of[0,1])if(G.p[s].hp<=0){G.lose=G.p[0].hp<=0&&G.p[1].hp<=0?G.cur^1:s;G.ph='fall';G.w=0;G.units=[];return}G.turn++;G.cur^=1;begin()}
function moveUnit(u,dt){const e=u.s^1,d=u.s?-1:1,f=FOOT[e],left=()=>(f-u.x)*d;u.born+=dt;
 if(u.climb){u.climb+=dt*1.1;const q=u.climb-1;u.x=lerp(u.cx,CX[e],Math.min(1,q));u.y=PAD-Math.min(1,q*2.2)*WALL-Math.sin(Math.min(1,q)*Math.PI)*90;if(q>=1){hurt(e,TUNE.crush,CX[e],PAD-190);say(CX[e],PAD-260,'Crushed!','#ffe27a',60);u.hp=0;die(u);for(let i=0;i<40;i++)spray(CX[e]+rr(-90,90),PAD-rr(20,150),1,700,['chunk'])
   for(let i=0;i<N;i++){const X=i*STEP;if(!locked(X)&&Math.abs(X-f)<150&&G.h[i]<PAD)G.h[i]=lerp(G.h[i],PAD,.75)}dirty=true}return true}
 if(u.k==='nut'&&u.go<=0&&u.shot<LV.peas[(u.lv||1)-1]){u.wait-=dt;if(u.wait<=0){const tg=G.units.filter(v=>v.s===e&&v.k!=='drill'&&(v.x-u.x)*d>0&&Math.abs(v.x-u.x)<330).sort((a,b)=>Math.abs(a.x-u.x)-Math.abs(b.x-u.x))[0];if(tg||left()<470){const tx=tg?tg.x:CX[e]-d*40,ty=tg?tg.y-35:PAD-60,m=[u.x+d*36,u.y-62],T=.55+Math.abs(tx-m[0])/1100;shots.push({k:'pea',s:u.s,x:m[0],y:m[1],vx:(tx-m[0])/T+rr(-14,14),vy:(ty-m[1])/T-GRAV*T/2,t:0});sfx('pea',u.x);u.kick=.12;u.shot++;u.wait=.17}else u.shot=99}return true}
 if(u.k==='date'){if(u.shot<1){u.wait+=dt;if(u.wait>.25){u.shot=1;const tg=G.units.filter(v=>v.s===e&&v.k!=='drill'&&Math.abs(v.x-u.x)<900).sort((a,b)=>Math.abs(a.x-u.x)-Math.abs(b.x-u.x))[0];if(tg){shots.push({k:'choc',s:u.s,x:u.x,y:u.y-110,vx:d*60,vy:-380,t:0,tg});sfx('rocket',u.x);u.kick=.25}}return true}return false}
 if(u.k==='crab'&&u.go<=0&&u.shot<LV.cherry[(u.lv||1)-1]){u.wait+=dt;if(u.wait>.25){u.shot++;u.wait=0;if(left()<560){const m=[u.x,u.y-135],tx=CX[e]-d*30+rr(-50,50),T=1.15,ty=PAD-110;shots.push({k:'cherry',s:u.s,x:m[0],y:m[1],vx:(tx-m[0])/T,vy:(ty-m[1])/T-GRAV*T/2,t:0});sfx('cherry',u.x);u.kick=.25}}return true}
 if(u.go<=0)return false;const sp={roller:165,nut:135,snow:230,crab:120,moose:150,drill:190}[u.k]*(G.tut?1:1.8),st=sp*dt,near=left();
 if(u.k!=='drill')for(const g of G.goo||[])if(g.s!==u.s&&g.n>0&&Math.abs(g.x-u.x)<g.w/2){g.n--;u.go=0;u.stuck=g.lv>2?2:1;say(u.x,u.y-120,'Stuck!','#ffe27a',48);sfx('goo',u.x);G.goo=G.goo.filter(q=>q.n>0);return true}
 if(u.k==='drill'){const a=u.x;for(const v of G.units)if(v.s===e&&v.k!=='drill'&&v.hp>0&&(v.x-u.x)*d>-10&&Math.abs(v.x-u.x)<24){v.sh=0;erupt(u);hit(v,2);return true}
  if(near<=14){erupt(u);hurt(e,LV.drill[(u.lv||1)-1],CX[e],PAD-190);say(CX[e],PAD-260,'From below!','#ffe27a',50);return true}
  u.x+=d*st;u.y=lerp(u.y,yAt(u.x)+50,.2);for(let i=ix(Math.min(a,u.x))+1;i<=ix(Math.max(a,u.x));i++)if(!locked(i*STEP)&&G.h[i]<PAD){G.h[i]=lerp(G.h[i],PAD,.16);dirty=true}
  if(R()<.35)add({x:u.x,y:yAt(u.x),vx:rr(-90,90),vy:rr(-260,-90),k:R()<.5?'chunk':'puff',r:rr(6,13),g:800});u.go-=st;foley(u,st);return true}
 if(u.k==='roller'){const nose=92;for(const v of G.units){if(v===u||v.hp<=0||v.k==='crab'||v.k==='drill')continue;const gap=(v.x-u.x)*d;if(gap<=0)continue;if(v.k==='moose'&&v.s!==u.s){if(gap<nose+58){u.go=0;for(const q of[u,v])hit(q,1);sfx('bonk',v.x);shake=10;say(v.x,v.y-150,'Bonk!','#ffe27a',50);return true}continue}
   if(v.s===u.s){if(v.k==='roller'&&gap<185){u.go=0;return false}}else if(v.k==='roller'?gap<185:gap<nose+18){v.hp=0;die(v);if(v.k==='roller'){u.hp=0;die(u);dig((u.x+v.x)/2,(u.y+v.y)/2,60);say(u.x,u.y-120,'Crash!','#ffe27a',54)}else say(v.x,v.y-90,'Squash!','#ffe27a',44);return true}}
  if(near<=nose+4){if(rampH(e)>=WALL-6){u.climb=1;u.cx=u.x;sfx('climb',u.x)}else{hurt(e,8,CX[e],PAD-190);SND.thud(f);say(u.x,u.y-130,'Needs a ramp!','#fff',36);u.go=0}return true}
  u.x+=d*st;const zone=left()<250;const tgt=yAt(u.x);if(!zone){const L0=u.y,L=Math.max(yAt(u.x+d*nose),L0-.1*st);u.y=L>L0?Math.min(L,L0+st*.7):L;let cut=0;for(let X=u.x-30;X<=u.x+nose+6;X+=STEP){const i=ix(X*1);const Xd=d>0?X:2*u.x-X,j=ix(Xd);if(locked(j*STEP))continue;if(G.h[j]<u.y-2){cut=1;G.h[j]=Math.min(u.y,G.h[j]+Math.max(3,(u.y-G.h[j])*.35))}else if(G.h[j]>u.y+3)G.h[j]-=(G.h[j]-u.y)*.03}if(cut){dirty=true;if(R()<.35)add({x:u.x+d*nose,y:u.y-rr(10,90),vx:d*rr(40,260),vy:rr(-320,-60),k:R()<.5?'chunk':'puff',r:rr(8,18),g:800});if(R()<.2)sfx('grind',u.x)}}
  else u.y=lerp(u.y,Math.max(tgt,yAt(u.x+d*40)),.12);
  if(R()<.1)add({x:u.x+d*70,y:u.y,vx:-d*30,vy:-30,k:'puff',r:rr(10,20),life:.7})}
 else if(u.k==='moose'){for(const v of G.units){const gap=(v.x-u.x)*d;if(v.s===u.s||v.k==='drill'||v.hp<=0||gap<=0||gap>(v.k==='roller'?165:105))continue;u.go=0;u.kick=.35;hit(v,2);add({x:v.x,y:v.y-60,k:'star',r:80,life:.25,vr:0});say(v.x,v.y-150,'Tossed!','#ffe27a',50);sfx('toss',v.x);if(v.hp>0)v.x=cl(v.x+d*150,FOOT[0]+60,FOOT[1]-60),v.y=yAt(v.x);return true}
  if(near<=88){hurt(e,LV.butt[(u.lv||1)-1],CX[e],PAD-190);say(u.x-d*20,u.y-175,'Headbutt!','#ffe27a',44);sfx('bonk',f);u.kick=.35;u.go=0;return true}u.x+=d*st;u.y=lerp(u.y,Math.min((yAt(u.x-45)+yAt(u.x)+yAt(u.x+45))/3,yAt(u.x)+12),.16)}
 else if(u.k==='crab'){if(near<120){u.go=0;return true}u.x+=d*st;let y=0;for(let q=-60;q<=60;q+=20)y+=yAt(u.x+q)/7;u.y=lerp(u.y,Math.min(y,yAt(u.x)+14),.14)}
 else{if(u.k==='snow'&&near<16){pile(e,LV.pile[(u.lv||1)-1]);hurt(e,3,CX[e],PAD-190);say(f+(e?-60:60),PAD-120,rampH(e)>=WALL-6?'Ramp ready!':'Splat!','#fff',46);u.hp=0;spray(f,PAD-40,20,420,['puff','mallow']);SND.splat(f);return true}
  if(u.k==='nut'&&near<150){u.go=0;return true}u.x+=d*st;u.y=yAt(u.x)}
 u.go-=st;foley(u,st);return true}
function erupt(u){const y=yAt(u.x);u.hp=0;u.dead=1;add({x:u.x,y:y-20,k:'star',r:120,life:.28,vr:0});spray(u.x,y,26,820,['chunk','chip','lentil']);SND.boom(u.x,62);shake=14}
function stepShot(o,dt){o.t+=dt;
 if(o.jet||o.tg){const j=G.jet,q=o.jet?(j&&j.hp>0?j:0):(o.tg.hp>0?{x:o.tg.x,y:cy(o.tg)}:0);if(o.t>.22&&q){const l=Math.hypot(q.x-o.x,q.y-o.y)||1,sp=o.jet?980:620,k=Math.min(1,dt*(o.jet?9:5));o.vx=lerp(o.vx,(q.x-o.x)/l*sp,k);o.vy=lerp(o.vy,(q.y-o.y)/l*sp,k);if(o.jet&&l<60){o.dead=1;j.hp--;SND.boom(o.x,48);add({x:o.x,y:o.y,k:'star',r:110,life:.28,vr:0});spray(o.x,o.y,j.hp<=0?34:12,620,['chunk','lentil','mint','chunk']);if(j.hp<=0&&G.tut)G.tut.down=1;if(j.hp<=0)say(j.x,j.y-70,'Jet down!','#ffe27a',56);return}}else if(o.t>.22)o.vy+=GRAV*dt;if(o.t>4)o.dead=1;o.vy-=GRAV*dt}
 o.vy+=GRAV*dt;if(o.k==='cane'||o.k==='gum'||o.k==='toffee')o.vx+=(G.wind||0)*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;if(o.k==='gum'&&o.vy>-40&&!o.kid&&o.t>.15){o.dead=1;const n=LV.drops[(o.lv||1)-1];for(let i=0;i<n;i++){const q=(i-(n-1)/2)*(n>3?70:85);shots.push({k:'gum',kid:1,s:o.s,x:o.x,y:o.y,vx:o.vx+q,vy:o.vy-30,t:0,col:q})}sfx('split',o.x);return}
 if(o.x<-150||o.x>WW+150||o.y>GH+60){o.dead=1;return}
 const e=o.s^1,inC=q=>o.y>PAD-138&&(q?o.x>FOOT[1]:o.x<FOOT[0]);let hot1=o.t>.12&&(o.y>=yAt(o.x)||inC(e)||(o.vy>0&&inC(o.s)&&o.t>.4));
 if(!hot1)for(const u of G.units)if((u.s===e||o.k!=='pea')&&(o.k!=='cherry'||u.s===e)&&Math.hypot(u.x-o.x,cy(u)-o.y)<cr(u)&&o.t>.15&&u.k!=='drill'&&!((o.k==='choc')&&u.s===o.s)){hot1=1;if(o.k==='pea')hit(u,.5);if(o.k==='toffee'){u.stuck=1;say(u.x,u.y-120,'Stuck!','#ffe27a',48)}break}
 if(hot1&&o.k==='toffee'){o.dead=1;sfx('goo',o.x);spray(o.x,o.y,8,260,['goo']);if(!locked(o.x)){const lv=o.lv||1;G.goo=G.goo||[];G.goo.push({x:o.x,s:o.s,w:LV.goo[lv-1],n:lv>1?2:1,lv});if(G.goo.length>6)G.goo.shift()}return}
 if(hot1&&o.k==='lolly'){o.dead=1;return}
 if(hot1){o.dead=1;if(o.k==='pea'){if(inC(e)){hurt(e,2,CX[e]+rr(-70,70),PAD-150-rr(0,50))}spray(o.x,o.y,3,220,['lentil']);sfx('tink',o.x);G.units=G.units.filter(u=>u.hp>0)}else{const c3=LV.cane[(o.lv||1)-1];boom(o.x,o.y,o.k==='cane'?c3[0]:o.k==='jaw'?48:40,o.k==='cane'?c3[1]:o.k==='cherry'||o.k==='choc'?7:8,o.s);if(o.k==='cane'&&o.lv>2)for(const q of[-1,1])shots.push({k:'gum',kid:1,s:o.s,x:o.x,y:o.y-20,vx:q*190,vy:-330,t:0,col:q})}}}

/* ---------- computer player ---------- */
const DIF=[{n:'Easy',d:'Aim dots, no wind',er:.13,fog:18,x:1,hp:90,nap:.12,push:2,dots:9,wind:0,t:15},
 {n:'Normal',d:'Fewer dots, light wind',er:.07,fog:8,x:1.25,hp:110,nap:0,push:6,dots:4,wind:50,t:12,plan:1},
 {n:'Hard',d:'No dots, strong wind',er:.03,fog:3,x:1.5,hp:130,nap:0,push:12,dots:0,wind:120,t:10,plan:1}],SCHOOL={dots:9,wind:0,t:15},rule=()=>G.tut?SCHOOL:DIF[G.dif??1],dif=s=>DIF[G.dd?G.dd[s]:G.dif??1];
function simShot(s,vx,vy,k){const e=s^1;let [x,y]=muzzle(s),dt=1/50;for(let t=0;t<4;t+=dt){vy+=GRAV*dt;vx+=(G.wind||0)*dt;x+=vx*dt;y+=vy*dt;if(x<-50||x>WW+50)return -5;if(t<.15)continue;for(const u of G.units)if(u.k!=='drill'&&Math.hypot(u.x-x,cy(u)-y)<cr(u)-2)return k==='toffee'?(u.s===e?12:-20):u.s===e?('roller crab moose'.includes(u.k)?26:15)+(Math.abs(u.x-FOOT[s])<500?16:0):-30;if(y>PAD-138&&(e?x>FOOT[1]:x<FOOT[0]))return 17;if(y>=yAt(x)){if(k==='toffee'){let b=-5;for(const u of G.units)if(u.s===e&&u.k!=='date'&&u.k!=='drill'){const a=(u.x-x)*(s?-1:1);if(a>60&&a<620)b=Math.max(b,24-Math.abs(u.x-FOOT[s])/400)}return b}for(const u of G.units)if(u.k==='drill'&&u.s===e&&Math.abs(u.x-x)<44)return 24;const own=Math.abs(x-FOOT[s]);if(own<60)return -20;return rampH(s)>20&&own<150?14:Math.max(0,7-Math.abs(x-FOOT[e])/90)}}return 0}
function think(){if(R()<dif(G.cur).nap)return null;// an easy computer sometimes daydreams
 const s=G.cur,P=G.p[s],d=s?-1:1,n=mine(s).length,rp=rampH(s^1),low=u=>u.y>430;let bestV=-99,plan=null;const put=(v,q)=>{v+=R()*dif(s).fog;if(v>bestV){bestV=v;plan=q}};
 P.hand.forEach((k,i)=>{if(CARD[k].shot){let b=-99,a=null;for(let j=0;j<130;j++){const an=rr(.15,1.45),v=rr(.4,1)*VMAX,vx=d*Math.cos(an)*v,vy=-Math.sin(an)*v,q=simShot(s,vx,vy,k);if(q>b){b=q;a=[vx,vy]}}const w=dif(s).er,er=1+rr(-w,w);put(b,{i,v:[a[0]*er,a[1]*(1+rr(-w,w))]})}
  else if(k==='jet')put(17+4*G.units.filter(u=>u.s!==s).length-9*G.units.filter(u=>u.s!==s&&u.k==='date').length,{i});else if(k==='frost')put(P.hp<65?20:-20,{i});else if(n<CAP)put(dif(s).push+combo(k,s,rp)+(k==='crab'||k==='moose'||k==='nut'?3:0)+(k==='date'?(mine(s).some(u=>u.k==='date')?0:9+G.units.filter(u=>u.s!==s).length*3):k==='drill'?15+(rampH(s)>20?16:0):k==='roller'?15+(rp>=WALL-6?22:0):k==='snow'?(rp>=WALL-6?0:16+(mine(s).some(u=>u.k==='roller')?8:0)):16),{i})});
 if(P.flood){const v=G.units.filter(u=>u.s!==s&&low(u)).length-G.units.filter(u=>u.s===s&&low(u)).length;put(v>=2?40:-40,{fl:1})}return plan}
function combo(k,s,rp){if(!dif(s).plan)return 0;const m=mine(s),h=G.p[s].hand,ready=rp>=WALL-6,near=m.some(u=>u.k==='snow'),big=nextStar(s,'snow')>1;if(k==='snow')return ready?-20:(m.some(u=>u.k==='roller')||h.includes('roller')?12:3)+(rp>20?8:0)+(big?3:0);if(k==='roller')return ready?18:rp>20||near?6:-7;return 0}

/* ---------- walrus school ---------- */
const hump=(x,m,w,a)=>a*Math.exp(-(((x-m)/w)**2)),foe=(k,x)=>({k,s:1,x,y:0,hp:k==='roller'||k==='crab'?2:k==='moose'?3:1,go:0,ph:0,born:1}),noFoe=()=>!mine(1).length,fewer=n=>()=>mine(1).length<n;
const far=x=>q=>q.x==null?'Drag further back before you let go.':q.x<x?'A bit short. Pull back further.':'Too far. Don\u2019t pull back as much.';
const LES=[
 {t:'Aiming',seq:['cane'],h:x=>hump(x,560,90,60),foes:[['roller',860]],say:'Put a finger anywhere, drag back, then let go. Blow up that roller!',win:'Boom! In a real match the far castle is out of reach, so send units too.',ok:noFoe,miss:far(860)},
 {t:'Gumdrops',seq:['gum'],h:x=>hump(x,560,100,70),foes:[['nut',830],['nut',920],['nut',1010]],say:'Gumdrops split into three. Great against a crowd. Same aim: drag back, let go.',win:'In real matches, watch the wind arrow. It bends every shot you throw.',ok:fewer(3),miss:far(900)},
 {t:'Roller',seq:['roller'],sx:420,auto:2,h:x=>hump(x,760,120,190)+hump(x,1010,80,110),say:'Tap the roller. It squashes hills flat and rolls again on each of your turns.',win:'Play a card again and it earns a star. More stars, stronger unit!',ok:q=>q.auto<1&&mine(0).length>0},
 {t:'Snowman ramp',seq:['snow','snow','roller'],sx:1050,auto:4,h:()=>0,say:q=>['A snowman splats on the wall and makes a snow pile. Send one!','One more snowman makes it tall enough.','Now the roller can drive right up. Send it!'][q.k],win:'Crushed! Two snowmen, then a roller. That\u2019s the biggest hit in the game.',ok:()=>G.p[1].hp<70},
 {t:'Nutcracker',seq:['nut'],sx:780,auto:2,h:x=>hump(x,860,90,70),say:'Tap the nutcracker. He walks over hills, then peppers the castle with peanuts.',win:'Small bites, every single turn. Keep rollers away from him.',ok:()=>G.p[1].hp<98},
 {t:'Moose',seq:['moose'],sx:640,auto:3,h:x=>hump(x,560,80,40),foes:[['roller',930]],say:'The moose charges the first thing in his way. Tap him and stand back.',win:'Tossed! At the wall he headbutts instead. A tough one to stop.',ok:noFoe},
 {t:'Cupcrab',seq:['crab'],sx:640,auto:2,h:x=>hump(x,850,95,235),say:'The Cupcrab climbs anything and lobs cherry bombs. Send it over that mountain!',win:'Too tall for the cocoa flood, too. Only a direct hit stops it.',ok:()=>G.p[1].hp<100},
 {t:'Ribbon drill',seq:['drill'],sx:760,auto:3,h:x=>hump(x,930,120,170),say:'Hard ribbon candy drills under everything. Hills, ramps, whole armies.',win:'From below! It also flattens a ramp built against your own castle.',ok:()=>G.p[1].hp<100},
 {t:'Toffee trap',seq:['toffee'],h:x=>hump(x,560,90,50),foes:[['moose',980]],say:'Toffee is a sticky trap. Throw it on the ground in front of that moose.',win:'Whatever steps in it is stuck for a turn. Then hit it with a cane!',ok:()=>(G.goo||[]).some(g=>g.x>560&&g.x<960)||G.units.some(u=>u.stuck),miss:far(780)},
 {t:'Date square',seq:['date'],h:()=>0,raid:1,say:'Enemy jet coming! A date square fires lollipop rockets at jets.',win:'Jet down! It also fires chocolate rockets at anything that gets close.',ok:q=>q.down},
 {t:'\u00c9clair jet',seq:['jet'],h:x=>hump(x,700,90,60),foes:[['nut',620],['snow',800],['roller',1010]],say:'Tap the jet, then tap anywhere to drop bombs. They drift forward, so tap early!',win:'Bombs away! You get three each flight.',ok:fewer(3),miss:()=>'Tap a little before you\u2019re above them. Try again!'},
 {t:'Frosting',seq:['frost'],h:x=>hump(x,800,140,120),hp:42,say:'Your castle is crumbling! Frosting patches it up.',win:'Good as new. Well, good as cookie.',ok:()=>G.p[0].hp>42},
 {t:'Cocoa flood',seq:[],flood:1,h:x=>-hump(x,820,190,52),foes:[['roller',700],['nut',860],['snow',960]],say:'Enemies in the valley! Tap Flood. You only get it once per game.',win:'Soggy! Careful: it melts your own units and ramps too.',ok:noFoe,miss:()=>'Try that once more.'},
 {t:'Feeding me',seq:[],feast:1,h:()=>0,say:'Best part. When a castle falls, tap to feed me. The faster you tap, the wilder I get!',win:'You graduated! Now go crumble a castle.',ok:()=>false}];
function school(i,keep){party=partyDay();const L=LES[i];awake=true;stopJingle();world(GW);cam={x:0,z:1};music(0);const h=[];for(let j=0;j<N;j++)h.push(cl(PAD-L.h(j*STEP),215,585));
 G={ph:'turn',ai:3,h,cur:0,turn:0,units:(L.foes||[]).map(q=>foe(...q)),p:[{hp:L.hp||100,shown:L.hp||100,hand:L.seq.slice(0,1),flood:L.flood||0},{hp:100,shown:100,hand:[],flood:0}],t:TURN,ban:0,sel:0,taps:0,tut:{i,k:0,done:0,auto:0,x:null,msg:keep||''}};
 for(const u of G.units)u.y=yAt(u.x);G.h0=h.slice();fx=[];shots=[];drag=null;dirty=true;if(L.feast){G.ph='walrus';G.lose=1;G.w=-1.6;G.bite=0}sfx('talk',300)}
function schoolTurn(){const q=G.tut,L=LES[q.i];G.ph='turn';G.ban=0;drag=null;
 if(!q.done){if(L.ok(q)){q.done=1;q.msg='';SND.fix(CX[0]);sfx('talk',300)}
  else if(L.raid&&!q.raid&&mine(0).length){q.raid=1;for(const u of G.units)u.ammo=1;G.jet={s:1,x:WW+160,y:175,n:0,d:-1,t:0,hp:1};G.ph='jet';sfx('jet');return}
  else if(q.auto>0&&mine(0).length){q.auto--;advance();return}
  else if(q.k<L.seq.length-1){q.k++;q.msg='';sfx('talk',300)}
  else{school(q.i,(L.miss||(()=>'Let\u2019s try that again.'))(q));return}}
 G.p[0].hand=q.done?[]:[L.seq[q.k]].filter(Boolean);G.sel=0}
function wrap(t,w,z){c.font=`${z}px ${F}`;const o=[];let l='';for(const p of t.split(' ')){if(l&&c.measureText(l+' '+p).width>w){o.push(l);l=p}else l=l?l+' '+p:p}o.push(l);return o}
function schoolHud(){const q=G.tut,Z=LES[q.i],T=hold(time,2),msg=q.done?Z.win:q.msg||(typeof Z.say==='function'?Z.say(q):Z.say);if(G.ph==='turn'&&!q.done)drawAim();
 for(const s of[0,1])if(!Z.feast)tx(String(Math.ceil(G.p[s].shown)),CX[s],PAD-(s?185:-34),40,'#fff',{line:TD[s],lw:10});
 c.fillStyle='rgba(60,20,20,.3)';c.beginPath();c.roundRect(254,27,1050,150,30);c.fill();panel(250,18,1050,150,'#fffdf7',{r:30,lw:8,line:'#a53a78'});S(c,poly([[256,96],[208,118],[256,128]]),'#fffdf7',{lw:0});L_(c,[[251,94],[206,118],[251,130]]);
 tx(Z.t,284,52,31,'#a53a78',{al:'left',lw:0});tx(`${q.i+1} of ${LES.length}`,1268,52,25,'#8d6b58',{al:'right',lw:0});wrap(msg,970,30).slice(0,2).forEach((l,i)=>tx(l,284,94+i*39,30,K.line,{al:'left',lw:0}));
 if(!Z.feast||q.done||G.w<0)at(c,118,196,0,.225,()=>walrus(c,{t:T,badge:party?'18':0,open:.25+.5*Math.abs(Math.sin(T*9))*(calm?0:1),eyes:q.msg?'wide':0,sq:.1*Math.sin(T*4),armL:.1,armR:q.done?.8:.1}));
 panel(1500,24,72,68,K.red,{r:20});L(c,[[1522,44],[1550,72]],'#fff',10);L(c,[[1550,44],[1522,72]],'#fff',10);btn(1488,12,98,92,menu);
 if(!q.done&&q.i<LES.length-1){panel(1326,24,150,68,'#fffdf7',{r:20});tx('Skip',1401,60,34,TD[1],{lw:0});btn(1320,16,162,84,()=>school(q.i+1))}
 if(q.done){big(620,560,360,110,q.i<LES.length-1?'Next':'Play!',K.green,()=>q.i<LES.length-1?school(q.i+1):start(1,0),54);if(q.i<LES.length-1){big(380,574,200,86,'Again',K.blue,()=>school(q.i),36)}}
 else if(G.ph==='turn'){cards(666,682);const k=G.p[0].hand[0];if(Z.flood||k&&!CARD[k].shot)tx('Tap it!',800,560+(calm?0:7*Math.sin(time*7)),42,'#fff')}
 else if(G.ph==='jet'&&G.jet){}}
const L_=(c,p)=>L(c,p,'#a53a78',8);

/* ---------- update ---------- */
function update(dt){time+=dt;look(dt);shake*=Math.exp(-dt*7);
 for(const f of fx){f.t+=dt;f.vy+=(f.g||0)*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.rot+=f.vr*dt}fx=fx.filter(f=>f.t<f.life&&f.y<GH+90);
 if(G.ph==='menu')return;for(const P of G.p)P.shown=lerp(P.shown,P.hp,.08);
 if(G.ban>0)G.ban-=dt;
 for(const o of shots.slice())stepShot(o,dt);shots=shots.filter(o=>!o.dead);
 const T=G.ph;
 if(T==='turn'){if(G.ban>0)return;if(isAI(G.cur)){G.aiT-=dt;if(!G.plan&&G.aiT<1.1)G.plan=think()||{skip:1};if(G.aiT<=0){const p=G.plan;if(p.skip)advance();else if(p.fl)flood();else if(p.v){G.sel=p.i;fire(...p.v)}else play(p.i)}return}
  if(G.tut)return;const o=Math.ceil(G.t);G.t-=dt;if(G.t<5&&Math.ceil(G.t)!==o&&G.t>0)SND.tick();if(G.t<=0){const v=aim();if(v)fire(...v);else{say(mid(),300,'Time!','#ffe27a',64);sfx('time');advance()}}}
 else if(T==='fly'){if(!shots.length){G.ph='settle';G.w=.45}}
 else if(T==='jet'){const j=G.jet;j.t+=dt;if(j){j.x+=j.d*(G.tut?430:560)*dt;for(const u of G.units)if(u.k==='date'&&u.s!==j.s&&u.ammo>0&&j.t>.4&&Math.abs(j.x-u.x)<640){u.wait=(u.wait||0)-dt;if(u.wait<=0){u.ammo--;u.wait=.45;u.kick=.25;shots.push({k:'lolly',s:u.s,x:u.x,y:u.y-110,vx:0,vy:-420,t:0,jet:1});sfx('rocket',u.x)}}if(isAI(j.s)&&j.n>0){const x=j.x+j.d*290;const ok=G.units.some(u=>u.s!==j.s&&Math.abs(u.x-x)<26)||Math.abs(x-CX[j.s^1])<95;if(ok&&R()<.09)drop()}if(R()<.5)add({x:j.x-j.d*95,y:j.y+rr(-8,8),vx:-j.d*60,vy:rr(-10,20),k:'puff',r:rr(9,17),life:.7});if((j.hp<=0||(j.d>0?j.x>WW+140:j.x<-140))&&!shots.length){G.jet=null;G.ph='settle';G.w=.4}}}
 else if(T==='settle'){G.w-=dt;if(G.w<=0){if(G.p[0].hp<=0||G.p[1].hp<=0||(G.turn===0&&!G.tut))endTurn();else advance()}}
 else if(T==='adv'){let busy=false;for(const u of G.units.slice())if(u.s===G.cur&&u.hp>0)busy=moveUnit(u,dt)||busy;for(const u of G.units)if(u.kick>0)u.kick-=dt;G.units=G.units.filter(u=>u.hp>0);if(busy||shots.length)G.w=.3;else if((G.w-=dt)<=0)endTurn()}
 else if(T==='flood'){G.w+=dt;const X=waveX();for(const u of G.units)if(u.k!=='crab'&&u.k!=='drill'&&u.k!=='date'&&u.y>G.lvl+4&&(G.fs?u.x>X:u.x<X)&&!u.dead){u.soggy=1;die(u);say(u.x,u.y-90,'Soggy!','#fff',42)}G.units=G.units.filter(u=>u.hp>0);if(G.w>1.6&&!G.melt){G.melt=1;G.goo=[];for(let i=0;i<N;i++)if(!locked(i*STEP)&&G.h[i]<G.h0[i]-2&&G.h[i]>G.lvl-60)G.h[i]=lerp(G.h[i],G.h0[i],.6);dirty=true}if(G.w>3){G.melt=0;advance()}}
 else if(T==='fall'){if(G.w===0){SND.boom(CX[G.lose],100);SND.win()}G.w+=dt;if(R()<.5&&G.w<1.5){spray(CX[G.lose]+rr(-110,110),PAD-rr(10,170),2,600,['chunk','lentil']);shake=9;if(R()<.3)sfx('rubble',CX[G.lose])}if(G.w>2.2){G.ph='walrus';G.w=0;G.taps=0;G.bite=0}}
 else if(T==='walrus'){G.w+=dt;G.bite=Math.max(0,G.bite-dt*5);appetite(dt);if(G.ai===2&&G.w<9)G.w=9;if(G.w>7.2&&!G.burp){G.burp=1;if(G.taps<3)sfx('hic',wx());else if(G.taps<35)SND.burp(G.taps);else{sfx('burpX',wx());for(let i=0;i<4;i++)spray(wx()+(G.lose?-120:120),PAD-150,10,900,['chunk','lentil','puff'])}shake=calm?0:Math.min(30,6+G.taps*.5);const w=G.lose^1;G.score=Math.round((Math.min(100,G.p[w].hp)*10+100)*(1+G.taps/20)*(G.ai===1?DIF[G.dif??1].x:1));G.rec=!G.tut&&!(G.ai===1&&w===1)&&G.score>best;if(party)for(let i=0;i<40;i++)add({x:wx()+rr(-600,600),y:rr(-60,200),vx:rr(-60,60),vy:rr(60,160),k:'lentil',r:rr(12,22),life:3,g:60});if(G.rec){best=G.score;try{localStorage.setItem('fortcrumble.best',best)}catch(e){}}}if(G.w>9.2&&G.tut){G.tut.done=1;G.ph='turn';G.ban=0;SND.fix()}else if(G.w>9.2)G.ph=!(G.ai===1&&G.lose===0)&&G.ai!==2&&ranks(G.score)?'name':'over'}}
const waveX=()=>{const u=cl(G.w/1.7);return G.fs?lerp(WW+200,-300,u):lerp(-200,WW+300,u)};
const wx=()=>G.lose?WW-410:410;
// how fast the taps come sets how wild he gets: 0 nibble, 1 munch, 2 gobble, 3 turbo
const MOOD=['Nibble','Munch','Gobble!','Turbo chomp!'];
function feed(){const t=G.tp=G.tp||[];G.taps++;G.bite=1;t.push(G.w);G.idle=0;const k=G.tier||0;sfx(['nib','chomp','gob','turbo'][k],wx());spray(wx()+rr(-30,30),PAD-120,4+k*4,460+k*130,['chunk','lentil','chunk']);if(k>1)shake=Math.max(shake,calm?0:k*2.2);if(G.taps%12===0)sfx('gulp',wx())}
function appetite(dt){if(G.burp||G.w<.8)return;const t=G.tp=(G.tp||[]).filter(q=>G.w-q<.9),v=t.length/.9,k=v>=7.5?3:v>=5?2:v>=2.8?1:0;G.idle=(G.idle||0)+dt;G.tier=G.tier||0;
 if(k>G.tier){G.tier=k;G.low=0;sfx('tier',wx(),{rate:.8+k*.2});say(wx()+(G.lose?-300:300),PAD-190,MOOD[k],['#fff','#fff','#ffe27a','#ff9fc4'][k],44+k*8)}
 else if(k<G.tier){G.low=(G.low||0)+dt;if(G.low>.3){if(G.tier>1&&k===0){sfx('hic',wx());say(wx(),PAD-330,'Hic!','#fff',44)}G.tier=k;G.low=0}}else G.low=0;
 if(G.idle>1.5&&G.w<6.6){G.idle=.2;sfx('grum',wx());say(wx()+(G.lose?-260:260),PAD-150,'Rumble\u2026','#fff',38);G.sad=G.w+1}}

/* ---------- camera: follows the action, pulls back to show the whole field while you aim ---------- */
let mapBox=null,mapDrag=null;
function look(dt){let x=0,z=1;const full=GW/WW,p=G.ph;if(WW>GW&&p!=='menu'){
  if(p==='turn'){if(aim()||G.plan&&G.plan.v)z=full;else x=G.look!=null?G.look:G.cur?WW-GW:0}
  else if(p==='fly'||p==='flood'||p==='settle'&&cam.z<.95)z=full;
  else if(p==='jet'&&G.jet)x=G.jet.x-GW/2+G.jet.d*250;
  else if(p==='adv'||p==='settle'){const m=mine(G.cur).filter(u=>u.go>0||u.climb||u.kick>0||u.shot>0&&u.shot<9);if(m.length){const a=Math.min(...m.map(u=>u.x)),b=Math.max(...m.map(u=>u.x));z=Math.max(full,Math.min(1,GW/(b-a+700)));x=(a+b)/2-GW/2/z+(G.cur?-120:120)}else{x=cam.x;z=cam.z}}
  else if(['fall','walrus','over','name'].includes(p))x=G.lose?WW-GW:0}
 z=Math.max(full,z);x=cl(x,0,Math.max(0,WW-GW/z));const k=WW===GW?1:1-Math.exp(-dt*(mapDrag?16:5));cam.z=lerp(cam.z,z,k);cam.x=cl(lerp(cam.x,x,k),0,Math.max(0,WW-GW/cam.z))}
const inWorld=f=>{c.save();c.translate(0,AY);c.scale(cam.z,cam.z);c.translate(-cam.x,-AY);f();c.restore()};

/* ---------- input ---------- */
let VW={s:1,ox:0,oy:0,rot:false,w:1,h:1,d:1};
const toW=e=>{const b=cv.getBoundingClientRect();let x=e.clientX-b.left,y=e.clientY-b.top;if(VW.rot)[x,y]=[y,b.width-x];return [(x-VW.ox)/VW.s,(y-VW.oy)/VW.s]};
function aim(){if(!drag)return null;const dx=drag.x0-drag.x,dy=drag.y0-drag.y,l=Math.hypot(dx,dy);if(l<22)return null;const p=Math.min(1,l/250)*VMAX;return [dx/l*p,dy/l*p]}
const human=()=>!(G.tut&&G.tut.done)&&G.ph==='turn'&&G.ban<=0&&!isAI(G.cur);
cv.addEventListener('pointerdown',e=>{e.preventDefault();wake();const [x,y]=toW(e);if(mapBox&&x>mapBox.x-10&&x<mapBox.x+mapBox.w+10&&y>mapBox.y-12&&y<mapBox.y+mapBox.h+16&&human()){mapDrag=e.pointerId;pan(x);try{cv.setPointerCapture(e.pointerId)}catch(_){}return}
 for(const b of btns)if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){b.f();return}
 if(G.ph==='walrus'&&!G.burp&&G.w>.8){feed();return}
 if(G.ph==='jet'&&!isAI(G.jet.s)){drop();return}
 if(human()&&CARD[G.p[G.cur].hand[G.sel]]?.shot){drag={id:e.pointerId,x0:x,y0:y,x,y};try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
const pan=x=>G.look=(x-mapBox.x)/mapBox.w*WW-GW/2;
cv.addEventListener('pointermove',e=>{if(mapDrag===e.pointerId&&mapBox){pan(toW(e)[0]);return}if(drag&&e.pointerId===drag.id)[drag.x,drag.y]=toW(e)});
cv.addEventListener('pointerup',e=>{if(mapDrag===e.pointerId){mapDrag=null;return}if(!drag||e.pointerId!==drag.id)return;const v=aim();if(v&&human())fire(...v);drag=null});
cv.addEventListener('pointercancel',()=>drag=mapDrag=null);
addEventListener('keydown',e=>{if(e.key==='m')mute();if(e.key===' '&&G.ph==='jet'&&!isAI(G.jet.s))drop();if(G.ph==='name'&&e.key==='Enter'){saveScore();return}if(!human()){if(e.key==='Enter'&&(G.ph==='menu'||G.ph==='over')){e.preventDefault();wake();if(G.ph==='menu'&&!awake)hello();else start(G.ai??1)}return}if('123'.includes(e.key)&&G.p[G.cur].hand[+e.key-1])play(+e.key-1);if(e.key==='f')flood()});
const mute=()=>{muted=!muted;wake();if(master)master.gain.setTargetAtTime(muted?0:1,ac.currentTime,.02);try{localStorage.setItem('fortcrumble.mute',muted?'1':'0')}catch(e){}};

/* ---------- drawing ---------- */
const tx=(s,x,y,z,col='#fff',o={})=>{c.font=`${z}px ${F}`;c.textAlign=o.al||'center';c.textBaseline='middle';c.lineJoin='round';if(o.lw!==0){c.strokeStyle=o.line||K.line;c.lineWidth=o.lw||z*.2;c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y)};
const mk=(w,h)=>{const q=document.createElement('canvas');q.width=Math.max(1,Math.ceil(w));q.height=Math.max(1,Math.ceil(h));return q};
let maxD=2,slow=0;// slow phones drop to a lighter canvas
let bg,land,X0=0,X1=GW,Y0=0,Y1=GH,forts={};
const AY=590,LX0=-340,LY0=180,LY1=860;let LX1=GW+340,PX=0;// AY: the height that stays put when the camera zooms
const probe=document.getElementById('safe');function insets(){const q=getComputedStyle(probe),n=k=>parseFloat(q['padding'+k])||0;return{t:n('Top'),r:n('Right'),b:document.body.classList.contains('bar')?0:n('Bottom')*.6,l:n('Left')}}
function resize(){const w=cv.clientWidth,h=cv.clientHeight;VW.d=Math.min(maxD,devicePixelRatio||1);VW.rot=h>w*1.05&&matchMedia('(pointer:coarse)').matches;VW.w=VW.rot?h:w;VW.h=VW.rot?w:h;const q=insets(),[l,t,z,b0]=VW.rot?[q.t,q.r,q.b,q.l]:[q.l,q.t,q.r,q.b];document.body.classList.toggle('rot',VW.rot);VW.s=Math.min((VW.w-l-z)/GW,(VW.h-t-b0)/GH);VW.ox=l+(VW.w-l-z-GW*VW.s)/2;VW.oy=t+(VW.h-t-b0-GH*VW.s)/2;cv.width=Math.round(w*VW.d);cv.height=Math.round(h*VW.d);X0=-VW.ox/VW.s;X1=(VW.w-VW.ox)/VW.s;Y0=-VW.oy/VW.s;Y1=(VW.h-VW.oy)/VW.s;
 PX=(WW-GW)*.4;LX1=WW+340;bg=mk((VW.w+PX*VW.s)*VW.d,VW.h*VW.d);land=mk((LX1-LX0)*VW.s*VW.d,(LY1-LY0)*VW.s*VW.d);const b=bg.getContext('2d');b.fillStyle=(SK.sky||['#54bde8'])[0];b.fillRect(0,0,bg.width,bg.height);b.scale(VW.s*VW.d,VW.s*VW.d);b.translate(-X0,-Y0);b.save();b.translate(X0,-70);const k=(X1-X0+PX)/W;b.scale(k,1600/1920);sky(b,960,250);b.restore();
 cloud(b,330,170,.8);cloud(b,1050,130,.95);cloud(b,1390,250,.55);if(PX)cloud(b,1660,150,.8);for(let i=-2;i<(X1+PX)/250+1;i++)peak(b,i*250+20,560,260+rnd(i+9)*110,150+rnd(i+4)*110,i%3==1?'#ffe9ef':K.ice,i%3==1?'#efc3d6':'#c7e1f1');b.fillStyle=K.snow2;b.beginPath();b.moveTo(X0,GH);for(let x=X0;x<=X1+PX+20;x+=20)b.lineTo(x,505+16*Math.sin(x*.009));b.lineTo(X1+PX+20,GH);b.fill();b.fillStyle=K.snow2;b.fillRect(X0,GH-5,X1-X0+PX,Y1-GH+10);
 forts={};dirty=true}
// cake layers from the frosting down
const cakes=()=>SK.cake||['#d9ecf7','#ff9fc4','#fff4e4','#8a4c2a','#fff4e4','#f3c765','#fff4e4','#ff9fc4'];
function drawLand(){dirty=false;const b=land.getContext('2d');b.setTransform(1,0,0,1,0,0);b.clearRect(0,0,land.width,land.height);b.scale(VW.s*VW.d,VW.s*VW.d);b.translate(-LX0,-LY0);const h=G.h,h0=G.h0||h;
 const path=(a,o)=>{b.beginPath();b.moveTo(LX0,LY1+9);b.lineTo(LX0,a[0]+o);for(let i=0;i<N;i++)b.lineTo(i*STEP,a[i]+o);b.lineTo(LX1,a[N-1]+o);b.lineTo(LX1,LY1+9);b.closePath()};
 b.save();path(h,0);b.clip();b.fillStyle=SK.top?SK.top[0]:K.ice;b.fillRect(LX0,LY0,LX1-LX0,LY1-LY0+9);
 const soft=h0.map((y,i)=>lerp(y,PAD,.35)-0);for(const [o,col] of [20,30,72,82,128,138,190,200].map((o,i)=>[o,cakes()[i]])){path(h0,o);b.fillStyle=col;b.fill()}
 for(let i=0;i<WW/6;i++){const x=rnd(i)*WW,o=36+rnd(i+300)*230,y=h0[ix(x)]+o;b.fillStyle=i%3?'rgba(70,20,20,.16)':'rgba(255,255,255,.4)';b.beginPath();b.ellipse(x,y,5,3.4,rnd(i)*3,0,TAU);b.fill()}
 b.restore();b.lineJoin='round';b.lineCap='round';const ln=(col,w,o)=>{b.beginPath();b.moveTo(LX0,h[0]+o);for(let i=0;i<N;i++)b.lineTo(i*STEP,h[i]+o);b.lineTo(LX1,h[N-1]+o);b.strokeStyle=col;b.lineWidth=w;b.stroke()};ln(SK.top?SK.top[1]:'#a9c4da',5,-3);ln(SK.top?SK.top[0]:K.ice,11,4)}
function fortSprite(s,lv){const k=s+'-'+lv;if(forts[k])return forts[k];const z=VW.s*VW.d,q=mk(300*z,270*z),b=q.getContext('2d');b.scale(z,z);b.translate(28,240);b.scale(.235,.235);
 mug(b,560,-150,.86,{col:TC[s]});tower(b,110,0,470,TC[s]);tower(b,980,0,430,TC[s]);wall(b,150,940,-250,260);crenels(b,150,940,-250);
 S(b,c=>{c.moveTo(450,10);c.lineTo(450,-90);c.arc(545,-90,95,Math.PI,0);c.lineTo(640,10);c.closePath()},TD[s],{lw:18,line:K.ice});L(b,[[545,-180],[545,6]],K.line,7);
 for(let i=0;i<lv*4;i++){const x=80+rnd(i*3+s)*900,y=-40-rnd(i*7+s)*330,r=26+rnd(i)*34;if(y<-250&&x>200&&x<860)continue;S(b,blob(Array.from({length:8},(_,j)=>{const a=j/8*TAU;return [x+Math.cos(a)*r*(.7+.5*rnd(i+j)),y+Math.sin(a)*r*(.7+.5*rnd(i*2+j))]})),K.coD,{lw:8});L(b,[[x+r*.8,y],[x+r*1.5,y-16],[x+r*1.9,y+14]],K.coD,8)}
 return forts[k]=q}
function castle(s){const P=G.p?G.p[s]:{hp:100},lv=P.hp>75?0:P.hp>45?1:P.hp>20?2:3;const x=CX[s]-125;c.drawImage(fortSprite(s,lv),x-28,PAD-236,300,270);c.save();c.translate(x+(s?110:980)*.235,PAD-(s?640:600)*.235);c.scale(.42,.42);flag(c,0,-8,hold(time,2),s?TC[1]:'#fffdf7',s?'flake':'cane');c.restore();if(SK.fort){c.save();c.translate(x,PAD);c.scale(.235,.235);SK.fort(c,hold(time,2),s);c.restore()}if(party)for(let i=0;i<4;i++)candle(CX[s]+(s?-1:1)*(-62+i*40),PAD-66,.62,i+s*3,1)}
function snowGuy(x,y,s,o,col){at(c,x,y,o.rot||0,s,()=>{c.scale(o.flip||1,1);mallow(c,0,-34,52);mallow(c,0,-112,42,.06);S(c,c=>c.roundRect(-46,-158,92,24,12),col,{lw:5});mallow(c,0,-184,36,-.05);for(const k of[-1,1])S(c,circ(8+k*13,-190,5,8),'#2d1409',{lw:0});S(c,poly([[10,-180],[50,-172],[10,-166]]),K.or,{lw:4});const w=o.arm||0;L(c,[[-42,-118],[-86,-150-w]],K.ckD,9);L(c,[[42,-118],[86,-150+w]],K.ckD,9);gum(c,0,-210,20,col)})}
function nutGuy(x,y,s,o,col,dk){at(c,x,y,0,s,()=>{c.scale(o.flip||1,1);const w=o.walk||0;
 for(const k of[-1,1]){const l=k*w*18;L(c,[[k*17,-64],[k*17+l,-14]],K.line,34);L(c,[[k*17,-64],[k*17+l,-14]],'#fff5ee',24);S(c,c=>c.roundRect(k*17+l-19,-22,44,22,9),'#4a2c55',{lw:5})}
 S(c,c=>c.roundRect(-42,-142,84,88,16),col,{sh:[[dk,c=>c.rect(14,-160,60,120)]]});L(c,[[-26,-124],[26,-76]],K.ice,9);L(c,[[26,-124],[-26,-76]],K.ice,9);S(c,c=>c.rect(-42,-76,84,15),K.yel,{lw:5});
 S(c,c=>c.roundRect(-37,-212,74,76,18),'#f3c79a',{lw:6});const m=o.jaw||0;S(c,c=>c.roundRect(-20,-172,48,14+m*20,4),'#6d1238',{lw:4});S(c,c=>c.rect(-16,-170,40,9),'#fff',{lw:0});S(c,blob([[-24,-156+m*20],[30,-156+m*20],[24,-122+m*20],[2,-108+m*20],[-20,-124+m*20]]),'#fff',{lw:5,line:K.iceL});
 for(const k of[-1,1]){S(c,circ(6+k*13,-190,7,9),'#2d1409',{lw:0});L(c,[[6+k*22,-206],[6+k*6,-201]],'#fff',6)}
 S(c,c=>c.roundRect(-40,-290,80,84,12),dk,{sh:[['rgba(0,0,40,.2)',c=>c.rect(14,-300,50,100)]]});S(c,c=>c.roundRect(-46,-222,92,18,8),K.yel,{lw:5});mint(c,4,-254,19,0,col,4);gum(c,0,-290,20,K.pink);
 const rx=-(o.kick||0)*110;L(c,[[-30,-116],[14+rx,-94]],K.line,30);L(c,[[-30,-116],[14+rx,-94]],col,20);S(c,poly([[6+rx,-112],[82+rx,-120],[100+rx,-134],[100+rx,-74],[82+rx,-90],[6+rx,-86]]),K.yel,{sh:[[K.pur,c=>{c.rect(28+rx,-150,14,90);c.rect(62+rx,-150,14,90)}]]})})}
function crabGuy(x,y,s,o,col,dk){at(c,x,y,0,s,()=>{c.scale(o.flip||1,1);const w=o.walk||0;
 for(const [k,f] of[[-1,0],[1,0],[-1,1],[1,1],[-1,2],[1,2]]){const ph=Math.sin(w+f*2.1+(k>0?1.6:0)),lift=o.mv?Math.max(0,ph)*24:0,sw=o.mv?Math.cos(w+f*2.1+(k>0?1.6:0))*16:0;const a=[k*(34+f*8),-112],b=[k*(98+f*22),-150-f*8+lift*-.4],e=[k*(76+f*46)+sw,-6-lift];L(c,[a,b,e],K.line,25);L(c,[a,b,e],K.ice,15);c.save();c.beginPath();c.moveTo(...a);c.lineTo(...b);c.lineTo(...e);c.setLineDash([12,15]);c.lineCap='butt';c.lineWidth=15;c.strokeStyle=col;c.stroke();c.restore();gum(c,e[0],e[1]+6,13,dk,4)}
 const b=o.mv?Math.sin(w*2)*5:0;c.translate(0,b);
 S(c,poly([[-82,-172],[82,-172],[58,-78],[-58,-78]]),col,{sh:[[dk,c=>{for(let i=-2;i<3;i++)c.rect(i*34-6,-190,13,130)}],['rgba(60,0,60,.2)',c=>c.rect(34,-190,80,130)]]});
 for(let i=0;i<3;i++){const q=1-i*.27,yy=-172-i*34;S(c,c=>c.ellipse(0,yy-12,94*q,34*q+6,0,0,TAU),K.pink,{sh:[['#f07fb2',c=>c.ellipse(30*q,yy+6,94*q,34*q,0,0,TAU)]]})}
 for(let i=0;i<7;i++)lentil(c,-60+i*20,-188-(i%3)*24,8,CAND[i%6],i);
 S(c,circ(0,-276+(o.kick>0?-10:0),25),K.red,{sh:[['rgba(255,255,255,.6)',circ(-9,-285,6)]]});L(c,[[2,-300],[14,-322]],K.greenD,7);
 for(const k of[-1,1]){S(c,circ(20+k*24,-134,17,20),'#fff',{lw:5});S(c,circ(25+k*24,-131,8,10),'#2d1409',{lw:0})}S(c,c=>c.arc(22,-108,13,.2,Math.PI-.2),null,{lw:6,line:'#2d1409'})})}
function mooseGuy(x,y,s,o,col,dk){at(c,x,y,0,s,()=>{c.scale(o.flip||1,1);const w=o.walk||0,mv=o.mv,kick=o.kick>0;
 const leg=(hx,ph,far)=>{const sw=mv?Math.sin(w+ph)*26:0,up=mv?Math.max(0,Math.cos(w+ph))*20:0,p=[[hx,-122],[hx+sw*.4+7,-66-up*.6],[hx+sw,-14-up]];L(c,p,K.line,far?32:36);L(c,p,far?K.ckD:K.ck,far?21:25);S(c,c=>c.roundRect(hx+sw-17,-24-up,37,25,10),far?'#e8dccb':K.ice,{lw:5})};
 leg(-62,2.4,1);leg(52,5.4,1);
 // little tail, humped shoulders, round belly
 S(c,blob([[-98,-176],[-128,-190],[-134,-160],[-110,-146]]),K.ckD,{lw:6});
 S(c,blob([[-112,-168],[-92,-214],[-30,-212],[24,-246],[84,-236],[104,-180],[86,-122],[20,-100],[-60,-100],[-108,-122]]),K.ck,{lw:7,sh:[[K.ckD,c=>c.ellipse(-4,-92,130,44,0,0,TAU)],[K.ckL,c=>c.ellipse(36,-232,54,17,-.12,0,TAU)]]});
 // team blanket with icing hem
 S(c,blob([[-70,-216],[-8,-222],[8,-206],[4,-130],[-34,-120],[-72,-132]]),col,{lw:6,sh:[[dk,c=>c.rect(-90,-146,120,40)]]});L(c,[[-66,-152],[-50,-142],[-34,-152],[-18,-142],[-2,-152]],K.ice,7);lentil(c,-32,-180,13,K.yel,0,1);
 leg(-84,.2,0);leg(72,3.2,0);
 at(c,84,-206,kick?-.45:mv?Math.sin(w)*.05:0,1,()=>{
  // waffle antlers: broad palms with fingers
  const ant=(k,f)=>{const q=[[0,-46],[k*20,-74],[k*62,-78],[k*92,-62],[k*108,-100],[k*90,-104],[k*88,-138],[k*68,-116],[k*54,-154],[k*40,-118],[k*18,-140],[k*14,-104]].map(p=>[p[0]+34,p[1]]);S(c,poly(q),f?'#c98a3d':'#edb765',{lw:7,sh:f?0:[['#c98a3d',c=>{for(let i=-3;i<8;i++){c.moveTo(34+k*(i*22-40),-40);c.lineTo(34+k*(i*22+40),-170);c.lineTo(34+k*(i*22+46),-170);c.lineTo(34+k*(i*22-34),-40);c.closePath()}}]]})};
  ant(1,1);ant(-1,0);
  S(c,blob([[-34,10],[-16,-44],[30,-58],[54,-34],[34,16],[8,44]]),K.ck,{lw:7});
  S(c,blob([[34,34],[52,34],[56,72],[44,96],[32,72]]),K.ckD,{lw:6}); // the bell under the chin
  S(c,blob([[4,-48],[42,-60],[78,-40],[124,-14],[146,18],[128,44],[92,42],[52,26],[14,8]]),K.ck,{lw:7,sh:[[K.ckL,c=>c.ellipse(120,18,40,30,.4,0,TAU)]]});
  S(c,blob([[-2,-36],[-34,-52],[-40,-30],[-8,-18]]),K.ckD,{lw:6}); // ear
  S(c,circ(132,10,7,5),K.line,{lw:0});S(c,c=>{c.moveTo(136,32);c.quadraticCurveTo(110,42,88,24)},null,{lw:6});
  for(const k of[0,1])S(c,circ(46+k*23,-40-k*2,14,17),'#fff',{lw:5});S(c,circ(51,-37,6,8),'#2d1409',{lw:0});S(c,circ(73,-38,6,8),'#2d1409',{lw:0});
  S(c,c=>c.roundRect(-34,6,62,24,12),col,{lw:6});S(c,blob([[-20,20],[2,22],[-4,66],[-24,62]]),col,{lw:6});
  if(SK.moose)SK.moose(c,time);else gum(c,34,-56,14,K.red,4)})})}
function jetGuy(x,y,s,d,col,dk,t){at(c,x,y,Math.sin(t*5)*.03*d,s,()=>{c.scale(d,1);
 S(c,poly([[-30,-14],[40,-14],[-34,-92],[-78,-92]]),'#d99b4e',{sh:[['#b87b35',c=>{for(let i=0;i<5;i++)c.rect(-90,-86+i*17,150,5)}]]});
 S(c,poly([[-150,-6],[-96,-20],[-140,-78],[-176,-74]]),col);
 S(c,c=>c.roundRect(-165,-36,330,78,39),'#eab266',{sh:[['#c98a3d',c=>c.rect(-200,20,400,40)],['#fff4e4',c=>c.rect(-200,2,400,13)]]});
 S(c,c=>{c.moveTo(-150,-14);c.bezierCurveTo(-160,-50,150,-50,150,-12);c.quadraticCurveTo(120,2,96,-12);c.quadraticCurveTo(60,6,24,-10);c.quadraticCurveTo(-20,8,-60,-10);c.quadraticCurveTo(-110,4,-150,-14)},K.co,{sh:[[K.coL,c=>c.ellipse(-10,-36,110,6,0,0,TAU)]]});
 ginger(c,{x:62,y:92,s:.72,scarf:col,hat:1,hatc:dk,eye:'happy',mouth:'open',flap:1.2,aL:2.4,aR:2.4});
 S(c,c=>c.roundRect(-165,-10,330,52,26),'#eab266',{sh:[['#c98a3d',c=>c.rect(-200,24,400,40)],['#fff4e4',c=>c.rect(-200,2,400,12)]]});
 S(c,poly([[-20,22],[56,22],[-10,92],[-62,92]]),'#edb765',{sh:[['#b87b35',c=>{for(let i=0;i<5;i++)c.rect(-90,26+i*15,170,5)}]]});S(c,circ(168,8,19),K.red);lentil(c,-104,22,12,col,0,1);lentil(c,-72,22,12,K.yel,0,1)})}
const pip=(x,y,r,on)=>S(c,c=>{for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath()},on?K.yel:'#e9ddd0',{lw:Math.max(2,r*.26),line:on?K.line:'#b9a798'});
function goo(g){const T=hold(time,3),w=g.w/2,p=[];for(let i=0;i<=12;i++){const u=i/12*2-1,x=g.x+u*w;p.push([x,yAt(x)-7*(1-u*u)])}for(let i=12;i>=0;i--){const u=i/12*2-1,x=g.x+u*w;p.push([x,yAt(x)+9+7*Math.sin(i*1.7+g.x)])}S(c,blob(p),'#c9772b',{lw:5});for(const u of[-.5,.05,.55]){const x=g.x+u*w;S(c,circ(x,yAt(x)-3-2*Math.sin(T*4+u*9),7),'#eba64f',{lw:0})}const f=g.x+w*.75;L(c,[[f,yAt(f)],[f,yAt(f)-26]],K.line,5);S(c,poly([[f,yAt(f)-28],[f+(g.s?-20:20),yAt(f)-20],[f,yAt(f)-12]]),TC[g.s],{lw:3})}
// hard ribbon candy, folded back and forth, with a peppermint drill tip
function drillGuy(x,y,s,o,col,dk){at(c,x,y,o.rot||0,s,()=>{c.scale(o.flip||1,1);const t=o.t||0,rib=(w,k)=>{const p=[];for(let i=0;i<=40;i++){const u=i/40;p.push([-150+u*190,Math.sin(u*TAU*3-t*9)*34])}L(c,p,k,w)};rib(40,K.line);rib(29,col);rib(17,K.ice);rib(7,col==='#fff'?K.red:dk);
 S(c,poly([[34,-46],[128,0],[34,46]]),K.ice,{lw:7,sh:[[K.red,c=>{for(let i=0;i<5;i++){const q=((i*26-t*150)%130+130)%130;c.moveTo(20+q,-60);c.lineTo(32+q,-60);c.lineTo(20+q-10,60);c.lineTo(8+q-10,60);c.closePath()}}]]});S(c,circ(30,-14,13),'#fff',{lw:5});S(c,circ(34,-13,6),'#2d1409',{lw:0});L(c,[[16,-34],[42,-26]],K.line,7)})}
// date square on a baking tray, with a rack of lollipop rockets
function lolly2(x,y,rot,s,col,burn){at(c,x,y,rot,s,()=>{if(burn){burst(c,-52,0,24,7,'#f9b13c',time*20,.5);burst(c,-48,0,13,6,'#ffe27a',time*24,.5)}L(c,[[-40,0],[10,0]],K.line,13);L(c,[[-40,0],[10,0]],'#fff',6);S(c,poly([[-40,-4],[-56,-17],[-28,-4]]),col,{lw:4});S(c,poly([[-40,4],[-56,17],[-28,4]]),col,{lw:4});mint(c,24,0,25,0,col,5)})}
function dateGuy(x,y,s,o,col,dk){at(c,x,y,0,s,()=>{c.scale(o.flip||1,1);const n=o.n||1;
 S(c,c=>c.roundRect(-112,-20,224,24,9),'#9fb0bf',{lw:7,sh:[['#d5dfe7',c=>c.rect(-120,-20,240,8)]]});
 for(let i=0;i<n;i++)lolly2(-34+i*34+(3-n)*17,-128-(o.kick>0?14:0),-1.15,.95,col);
 S(c,c=>c.roundRect(-92,-104,184,86,10),'#d9a35c',{lw:7,sh:[['#5d3118',c=>c.rect(-100,-74,200,30)],['#b97f3d',c=>c.rect(50,-110,60,100)],['#4a2512',c=>c.rect(50,-74,60,30)]]});
 for(let i=0;i<11;i++)S(c,circ(-82+i*16.4,-104+5*Math.sin(i*2.1),9+3*rnd(i)),i%3?'#e8bb78':'#c98a3d',{lw:3});
 S(c,circ(20,-59,12,14),'#fff',{lw:4});S(c,circ(52,-59,12,14),'#fff',{lw:4});S(c,circ(24,-62,5,7),'#2d1409',{lw:0});S(c,circ(56,-62,5,7),'#2d1409',{lw:0});S(c,c=>c.rect(-92,-34,184,9),col,{lw:0})})}
const chocRocket=(x,y,rot,s,col)=>at(c,x,y,rot,s,()=>{burst(c,-46,0,24,7,'#f9b13c',time*20,.5);burst(c,-42,0,13,6,'#ffe27a',time*22,.5);S(c,poly([[-34,-18],[-52,-30],[-14,-18]]),col,{lw:4});S(c,poly([[-34,18],[-52,30],[-14,18]]),col,{lw:4});S(c,c=>c.roundRect(-36,-18,56,36,7),K.co,{lw:5,sh:[[K.coL,c=>c.rect(-40,-18,70,11)]]});S(c,c=>{c.moveTo(20,-18);c.quadraticCurveTo(50,-12,54,0);c.quadraticCurveTo(50,12,20,18);c.closePath()},K.ice,{lw:5});for(const q of[-22,-2])S(c,circ(q,4,5),K.yel,{lw:3})});
const toffee=(x,y,rot,s)=>at(c,x,y,rot,s,()=>{for(const k of[-1,1])S(c,poly([[k*20,0],[k*44,-18],[k*38,0],[k*44,18]]),K.yel,{lw:4});S(c,c=>c.roundRect(-24,-18,48,36,9),'#c9772b',{lw:5,sh:[['#eba64f',c=>c.rect(-30,-18,60,11)]]})});
function unit(u){if(u.k!=='drill'&&u.dead)return;unitArt(u);const h=u.k==='drill'?-64:u.k==='crab'||u.k==='moose'?-152:u.k==='roller'?-138:u.k==='date'?-104:-122;
 if(u.sh>0){const y=cy(u),w=u.k==='roller'?92:u.k==='crab'||u.k==='moose'?80:u.k==='date'?66:46,q=u.k==='nut'||u.k==='snow'?64:w*.86;c.save();c.globalAlpha=u.sh>1?.16:.08;c.fillStyle='#eafaff';c.beginPath();c.ellipse(u.x,y,w,q,0,0,TAU);c.fill();c.globalAlpha=u.sh>1?.95:.6;c.strokeStyle='#fff';c.lineWidth=5;if(u.sh<=1)c.setLineDash([16,11]);c.stroke();c.setLineDash([]);c.beginPath();c.ellipse(u.x,y,w*.8,q*.8,0,3.6,4.5);c.lineWidth=7;c.stroke();c.restore()}
 if(u.lv>1)for(let i=0;i<u.lv;i++)pip(u.x+(i-(u.lv-1)/2)*24,u.y+h-(u.sh>0?12:0),12,1);if(u.stuck>0)goo({x:u.x,w:90,s:u.s^1})}
function unitArt(u){const T=hold(time,2),d=u.s?-1:1,mv=u.go>0&&G.ph==='adv'&&u.s===G.cur,pop=Math.min(1,.4+u.born*0+1);
 if(u.k==='drill'){const y=u.y;drillGuy(u.x,y,.42,{flip:d,t:mv?T:T*.15,rot:0},TC[u.s],TD[u.s]);return}
 if(u.k==='date'){dateGuy(u.x,u.y+3,.5,{flip:d,n:u.lv||1,kick:u.kick},TC[u.s],TD[u.s]);if(u.hp<2)puff(c,u.x,u.y-70-8*Math.sin(T*5),12,3,.8);return}
 if(u.k==='roller'){const T3=hold(time,3);at(c,u.x,u.y+2,0,1,()=>{c.scale(-d*.172,.172);machine(c,{t:T3,roll:-d*u.x*.034*d,bob:mv?-14*Math.abs(Math.sin(T3*7)):0,noshadow:1,rec:0})});c.save();c.globalAlpha=1;S(c,poly([[u.x-d*34,u.y-88],[u.x-d*34,u.y-122],[u.x-d*66,u.y-105]]),TC[u.s],{lw:4});c.restore();if(u.hp<2)puff(c,u.x-d*30,u.y-100-10*Math.sin(T*5),12,3,.8)}
 else if(u.k==='moose'){mooseGuy(u.x-d*12,u.y+3,.45,{flip:d,mv,walk:T*10,kick:u.kick},TC[u.s],TD[u.s]);if(u.hp<3)puff(c,u.x-d*30,u.y-118-8*Math.sin(T*5),u.hp<2?15:9,3,.85)}
 else if(u.k==='crab'){crabGuy(u.x,u.y+4,.44,{flip:d,mv,walk:T*11,kick:u.kick},TC[u.s],TD[u.s]);if(u.hp<2)puff(c,u.x,u.y-130-8*Math.sin(T*5),12,3,.8)}
 else if(u.k==='nut')nutGuy(u.x,u.y+2,.36,{flip:d,walk:mv?Math.sin(T*14):0,jaw:u.kick>0?1:0,kick:u.kick},TC[u.s],TD[u.s]);
 else snowGuy(u.x,u.y+2-(mv?Math.abs(Math.sin(T*11))*22:0),.42,{flip:d,rot:mv?d*.16:0,arm:mv?30*Math.sin(T*22):0},TC[u.s])}
const shotArt=(k,x,y,rot,z,o={})=>k==='cane'?cane(c,x,y,rot,.52*z,o.col||K.red):k==='gum'?at(c,x,y,rot,1,()=>gum(c,0,6*z,18*z,CAND[o.i??3])):k==='toffee'?toffee(x,y,rot,.62*z):0;
function icon(k,x,y){const s=G.cur;if(k==='cane')cane(c,x-4,y+8,-.7,.72);else if(k==='gum'){gum(c,x-22,y+28,21,K.green);gum(c,x+22,y+28,21,K.pur);gum(c,x,y-4,21,K.yel)}else if(k==='roller')at(c,x+16,y+36,0,1,()=>{c.scale(-.115,.115);machine(c,{noshadow:1})});else if(k==='nut')nutGuy(x-4,y+45,.3,{flip:1},TC[s],TD[s]);else if(k==='moose')mooseGuy(x-8,y+44,.26,{flip:1},TC[s],TD[s]);else if(k==='crab')crabGuy(x,y+44,.28,{flip:1},TC[s],TD[s]);else if(k==='toffee'){S(c,blob([[x-40,y+34],[x-20,y+22],[x+22,y+24],[x+42,y+36],[x+10,y+46],[x-22,y+45]]),'#c9772b',{lw:4});toffee(x,y-6,-.35,.95)}else if(k==='drill')drillGuy(x+6,y+4,.34,{flip:1},TC[s],TD[s]);else if(k==='date')dateGuy(x,y+42,.4,{flip:1,n:nextStar(s,k)},TC[s],TD[s]);else if(k==='jet')jetGuy(x-2,y+6,.24,1,TC[s],TD[s],0);else if(k==='snow')snowGuy(x,y+42,.37,{},TC[s]);else{at(c,x,y+4,.5,1,()=>{c.scale(-.5,.5);cannon(c)})}}
const panel=(x,y,w,h,col,o={})=>S(c,c=>c.roundRect(x,y,w,h,o.r??20),col,{lw:o.lw||6,line:o.line||K.line});
const btn=(x,y,w,h,f)=>btns.push({x,y,w,h,f});
function minimap(){if(WW===GW)return;const x=590,y=104,w=420,h=44,q=w/WW,Y=v=>y+h-5-(PAD+70-v)*.092;mapBox={x,y,w,h};panel(x-6,y-5,w+12,h+10,'#a6e1f3',{r:14,lw:5});c.save();c.beginPath();c.roundRect(x-3,y-2,w+6,h+4,11);c.clip();c.beginPath();c.moveTo(x-9,y+h+9);for(let i=0;i<N;i+=4)c.lineTo(x+i*STEP*q,Y(G.h[i]));c.lineTo(x+w+9,Y(PAD));c.lineTo(x+w+9,y+h+9);c.closePath();c.fillStyle=K.ice;c.fill();
 for(const s of[0,1]){c.fillStyle=TC[s];c.fillRect(x+CX[s]*q-9,Y(PAD)-15,18,15)}for(const u of G.units)S(c,circ(x+u.x*q,Y(u.y)-(u.k==='drill'?-5:6),5.5),TC[u.s],{lw:2,line:'#fff'});c.restore();
 const a=x+cam.x*q,b=GW/cam.z*q;S(c,c=>c.roundRect(a-2,y-7,Math.min(b,w)+4,h+14,10),null,{lw:5,line:TD[G.cur]})}
function windHud(){if(!rule().wind||G.ph==='jet')return;const v=G.wind||0,n=Math.ceil(Math.abs(v)/40),d=v<0?-1:1,x=1104,y=126,T=hold(time,2);panel(x-70,y-27,150,54,'#fffdf7',{r:14,lw:5});tx('Wind',x-34,y+1,23,K.line,{lw:0});for(let i=0;i<3;i++){const q=x+22+i*18,on=d>0?i<n:i>=3-n;L(c,[[q-d*5,y-11],[q+d*5,y],[q-d*5,y+11]],on?(Math.sin(T*8-i*d)>0?K.red:'#ef6a5c'):'#e3d6ca',7)}}
function hud(){if(G.ph!=='jet')minimap();windHud();const P=G.p;for(const s of[0,1]){const x=s?1140:30,w=430,a=G.cur===s&&G.ph==='turn';panel(x,24,w,54,'#fffdf7',{lw:a?9:6,line:a?TD[s]:K.line});const q=(w-20)*Math.min(1,P[s].shown/(G.ai===1&&s?DIF[G.dif??1].hp:100));if(q>4){c.save();c.beginPath();c.roundRect(x+10,34,w-20,34,12);c.clip();const l=s?x+w-10-q:x+10;c.fillStyle=TC[s];c.fillRect(l,34,q,34);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(l,38,q,9);c.restore()}tx(`${name(s)}  ${Math.ceil(P[s].hp)}`,s?x+w-24:x+24,52,28,'#fff',{al:s?'right':'left',lw:7})}
 // mute
 panel(1070,24,58,54,'#fffdf7',{r:16});at(c,1099,51,0,1,()=>{S(c,poly([[-16,-7],[-7,-7],[4,-17],[4,17],[-7,7],[-16,7]]),K.line,{lw:2});if(muted)L(c,[[-18,-18],[18,18]],K.red,7);else for(const r of[11,18])S(c,c=>c.arc(4,0,r,-.8,.8),null,{lw:4})});btn(1062,16,74,72,mute);
 if(G.ph!=='turn')return;const me=human();if(!isAI(G.cur)){const u=G.t/rule().t;S(c,circ(800,56,40),'#fffdf7',{lw:6});c.beginPath();c.moveTo(800,56);c.arc(800,56,34,-Math.PI/2,-Math.PI/2+TAU*u);c.closePath();c.fillStyle=G.t<5?K.red:K.green;c.fill();tx(String(Math.max(0,Math.ceil(G.t))),800,58,36,'#fff',{lw:8})}else tx('Computer is thinking',800,56,32,'#fff',{lw:8});
 cards(250,1104)}
function cards(cx,fx){const P=G.p,me=human(),y=596,w=268,h=112;P[G.cur].hand.forEach((k,i)=>{const x=cx+i*(w+14),sel=CARD[k].shot&&G.sel===i,off=!CARD[k].shot&&k!=='frost'&&k!=='jet'&&mine(G.cur).length>=CAP,up=sel?-10:0;c.save();if(off||!me)c.globalAlpha=.55;c.fillStyle='rgba(60,20,20,.35)';c.beginPath();c.roundRect(x+3,y+8,w,h,20);c.fill();panel(x,y+up,w,h,sel?'#ffe27a':'#fffdf7',{line:sel?TD[G.cur]:K.line,lw:sel?8:6});c.save();c.beginPath();c.roundRect(x+4,y+up+4,96,h-8,16);c.clip();c.fillStyle=sel?'#fff1b8':'#cfeaf6';c.fillRect(x+4,y+up+4,96,h-8);icon(k,x+52,y+up+56);c.restore();const z=k==='nut'||k==='gum'?25:29;tx(CARD[k].n,x+182,y+up+31,k==='drill'||k==='date'?23:z,TD[G.cur],{lw:0});tx(CARD[k].d,x+182,y+up+59,20,K.line,{lw:0});const ns=nextStar(G.cur,k);for(let q=0;q<3;q++)pip(x+182+(q-1)*30,y+up+87,12,q<ns);c.restore();if(me)btn(x,y-8,w,h+16,()=>play(i))});
 if(P[G.cur].flood){const x=fx,W2=236;c.save();if(!me)c.globalAlpha=.55;c.fillStyle='rgba(60,20,20,.35)';c.beginPath();c.roundRect(x+3,y+8,W2,h,20);c.fill();panel(x,y,W2,h,K.co);mug(c,x+42,y+94,.115,{col:TC[G.cur]});tx('Flood!',x+161,y+42,31,'#fff',{lw:7});tx('Use it once',x+161,y+78,20,K.foam,{lw:0});c.restore();if(me)btn(x,y-8,W2,h+16,flood)}}
function drawAim(){const v=aim(),s=G.cur;if(!human()||!CARD[G.p[s].hand[G.sel]]?.shot)return;const m=muzzle(s),k=G.p[s].hand[G.sel];if(!v){inWorld(()=>{const u=hold(time,3);shotArt(k,m[0],m[1]+4*Math.sin(u*5),s?.7:-.7+Math.PI,1);if(!drag){const d=s?-1:1,q=(time*.7)%1,x=m[0]+d*70,y=m[1]-70;tx('Pull back and let go',cl(x+d*170,330,WW-330),m[1]-120,34,'#fff',{lw:9});const hx=x+d*150-d*120*q,hy=y+30+50*q;c.globalAlpha=q<.85?1:.3;L(c,[[x+d*150,y+30],[hx,hy]],'#fff',7);S(c,circ(hx,hy,16),'#fffdf7',{lw:5});c.globalAlpha=1}});return}
 inWorld(()=>{let x=m[0],y=m[1],vx=v[0],vy=v[1];const p=Math.hypot(vx,vy)/VMAX;for(let i=0;i<rule().dots;i++){for(let j=0;j<4;j++){vy+=GRAV/60;vx+=(G.wind||0)/60;x+=vx/60;y+=vy/60}S(c,circ(x,y,(10-i*.7)/cam.z),i%2?'#fff':TC[s],{lw:4})}
 shotArt(k,m[0]-v[0]*.03,m[1]-v[1]*.03,Math.atan2(vy,vx)+Math.PI,1);tx(Math.round(Math.hypot(...v)/VMAX*100)+'%',m[0],m[1]-64,32/cam.z,'#fff')});L(c,[[drag.x0,drag.y0],[drag.x,drag.y]],'rgba(255,255,255,.7)',8);S(c,circ(drag.x,drag.y,24),TC[s],{lw:6});}
function drawFx(f){const u=f.t/f.life,a=u>.7?(1-u)/.3:1;if(f.k==='puff')puff(c,f.x,f.y,f.r*(.6+u)*a,f.s);else if(f.k==='chunk')chunk(c,f.x,f.y,f.r*a+1,f.rot,f.s,f.s%2);else if(f.k==='lentil')lentil(c,f.x,f.y,f.r*.62*a+1,f.col,f.rot);else if(f.k==='mint')mint(c,f.x,f.y,f.r*1.2*a+1,f.rot,K.red,3);else if(f.k==='chip')S(c,poly([[f.x,f.y-f.r*.6*a],[f.x+f.r*.5*a,f.y],[f.x,f.y+f.r*.6*a],[f.x-f.r*.4*a,f.y]]),'#f2fcff',{lw:2,line:'#9fc6dd'});else if(f.k==='goo')S(c,circ(f.x,f.y,f.r*.6*a+1),'#c9772b',{lw:3});else if(f.k==='mallow')mallow(c,f.x,f.y,f.r*a+1,f.rot);else if(f.k==='star'){burst(c,f.x,f.y,f.r*(1+u*.4),11,u<.3?'#fff':'#f9b13c',f.s,.62);if(u>.2)burst(c,f.x,f.y,f.r*.66,10,'#ffe27a',f.s+1,.62)}else if(f.k==='text'){c.globalAlpha=a;tx(f.s,f.x,f.y,f.r*Math.min(1,.5+f.t*4),f.col);c.globalAlpha=1}}
function drawFlood(){const X=waveX(),up=ss(.0,.4,G.w)*(1-ss(2.1,3,G.w)),y=lerp(GH+190,G.lvl,up),d=G.fs?-1:1,T=hold(time,2);const a=G.fs?X:LX0,b=G.fs?LX1:X;if(b<=a)return;const f=x=>y+7*Math.sin(x*.02+T*5)-(Math.abs(x-X)<190?70*up*Math.cos((x-X)/190*Math.PI/2):0);c.beginPath();c.moveTo(a,G.fs?f(a):LY1+300);for(let x=a;x<=b;x+=14)c.lineTo(x,f(x));if(!G.fs){c.lineTo(b,f(b));c.quadraticCurveTo(b+70,y+20,b+150,LY1+300)}else c.lineTo(b,LY1+300);if(G.fs){c.lineTo(a-150,LY1+300);c.quadraticCurveTo(a-70,y+20,a,f(a))}c.closePath();c.fillStyle=K.co;c.fill();const p=[];for(let x=a;x<=b;x+=14)p.push([x,f(x)+4]);if(p.length>1)L(c,p,K.foam,12);for(let i=0;i<WW/104;i++){const x=i*104+30*Math.sin(T+i);if(x>a&&x<b)mallow(c,x,f(x),17+8*rnd(i),.3*Math.sin(T*4+i),i%3?'#fff5ee':'#ffdce4')}}
function rubble(s,k=1){if(party&&G.ph!=='fall')return;const n=Math.round(26*k);for(let i=0;i<n;i++){const u=rnd(i+s*50);chunk(c,CX[s]-105+u*210,PAD-6-rnd(i+80)*62*Math.sin(u*Math.PI),17+15*rnd(i+3),rnd(i)*6,i+20,i%2)}}
function finale(){const s=G.lose,w=s^1;if(G.ph==='fall'){const u=cl(G.w/1.6);c.save();c.beginPath();c.rect(LX0,-600,LX1-LX0,PAD+604);c.clip();c.translate((calm?0:Math.sin(G.w*70)*6),u*u*250);castle(s);c.restore();rubble(s,u);for(let i=0;i<7;i++)puff(c,CX[s]-110+i*36,PAD-20-20*rnd(i+Math.floor(G.w*12)),32*(1-u*.6),i);tx(G.ai===1?(w?'The computer wins!':'You win!'):`${name(w)} wins!`,mid(),200,92,TC[w],{line:'#fffdf7',lw:18});return}
 const left=1-cl(G.taps/70);rubble(s,.25+.75*left);const x=wx(),off=(1-eo(0,.9,G.w))*(s?700:-700),T=hold(time,2);
 const k=G.burp?0:G.tier||0,buzz=k>1&&!calm,fat=Math.min(.24,G.taps*.004),osc=.5+.5*Math.sin(G.w*(18+k*9)),bt=k>1?Math.max(G.bite,osc):G.bite,blow=G.burp&&G.w<8.6;
 if(k===3)for(let i=0;i<14;i++){const a2=i/14*TAU+Math.floor(time*12)*.4;L(c,[[x+Math.cos(a2)*250,PAD-170+Math.sin(a2)*215],[x+Math.cos(a2)*(320+30*(i%2)),PAD-170+Math.sin(a2)*(275+26*(i%2))]],i%2?'#fff':'#ffe27a',10)}
 at(c,x+off+(buzz?rr(-1,1)*k*2:0),PAD+34-(G.w<0?0:G.w<.9?Math.abs(Math.sin(G.w*16))*26:k>1?Math.abs(Math.sin(G.w*20))*k*5:0),0,.47,()=>walrus(c,{t:T,badge:party?'18':0,fat,puffy:k*.22+G.bite*.2,eyes:blow?'wide':k===3?'spiral':k===2?'wide':G.sad>G.w?'sad':0,open:G.burp?(blow?1:.1):bt>.5?.05:.35+.65*(1-bt),sq:G.burp?-.8:bt*.9-.2,tilt:(G.taps%2?1:-1)*(.05+k*.018),armL:k>1?osc:G.taps%2?1-G.bite:.1,armR:k>1?1-osc:G.taps%2?.1:1-G.bite,food:(q,h)=>{if(!G.burp)chunk(c,h[0]-q*46,h[1]-26,60,q+G.taps,G.taps%30+q+9,1)}}));
 if(party&&G.w>=0)cake(CX[s]+(s?-52:52),PAD+20,cl(1-G.taps/48),!G.burp);// the burp blows the candles out
 if(k>1)for(const q of[-1,1])for(let i=0;i<3;i++){const u=(time*(1.4+k*.4)+i/3)%1;puff(c,x+q*(120+u*90),PAD-290-u*80,(k===3?22:14)*(1-u)+4,i+q*3,1-u)}
 if(G.burp&&G.ph==='walrus'){const z=60+Math.min(130,G.taps*2.2);for(let i=0;i<4;i++){const u=((time*1.5+i/4)%1);c.globalAlpha=1-u;S(c,circ(x,PAD-150,60+u*z*4,40+u*z*2.6),null,{lw:12,line:'#fffdf7'});c.globalAlpha=1}tx(G.taps<3?'hic':G.taps<12?'burp':G.taps<35?'BURP!':'MEGA BURP!',x+(s?-1:1)*(G.taps<35?430:560),250,G.taps<35?z:118,K.yel,{lw:G.taps<35?z*.16:20})}
 else if(G.ph==='walrus'){const X=s?WW-1080:1080;if(G.w>.8){tx(party?'Tap to eat the cake!':'Tap to feed him!',X,220,70+(calm?0:5*Math.sin(time*10)),'#fff');tx(String(G.taps),X,320,100,K.yel);const q=cl(1-(G.w-.8)/6.4);panel(X-200,390,400,34,'#fffdf7',{r:14});c.fillStyle=K.pink;c.beginPath();c.roundRect(X-192,398,Math.max(1,384*q),18,8);c.fill();for(let i=0;i<4;i++){const on=i<=(G.tier||0)&&G.taps>0;S(c,c=>c.roundRect(X-192+i*98,446,90,26,10),on?[K.green,K.yel,K.or,K.red][i]:'rgba(255,253,247,.55)',{lw:5})}tx(G.taps?MOOD[G.tier||0]:'Tap faster, eat faster',X,506,38,'#fff')}else tx('Someone smells cookies',X,240,56,'#fff')}}
function big(x,y,w,h,s,col,f,z=46){c.fillStyle='rgba(60,20,20,.35)';c.beginPath();c.roundRect(x+4,y+11,w,h,30);c.fill();panel(x,y,w,h,col,{r:30,lw:8});c.fillStyle='rgba(255,255,255,.28)';c.beginPath();c.roundRect(x+18,y+12,w-36,h*.22,12);c.fill();tx(s,x+w/2,y+h/2+4,z,'#fff',{lw:9});btn(x,y,w,h,f)}
function draw(){if(dirty)drawLand();btns=[];c.setTransform(VW.d,0,0,VW.d,0,0);if(VW.rot){c.translate(VW.h,0);c.rotate(Math.PI/2)}{const q=PX*VW.s*cl(cam.x/Math.max(1,WW-GW));c.drawImage(bg,-q,0,VW.w+PX*VW.s,VW.h)}c.translate(VW.ox,VW.oy);c.scale(VW.s,VW.s);mapBox=null;if(SK.air)SK.air(c,calm?1.3:time,X0,X1);
 c.save();c.translate(0,AY);c.scale(cam.z,cam.z);c.translate(-cam.x,-AY);if(!calm&&shake>.4)c.translate(rr(-1,1)*shake*.6,rr(-1,1)*shake*.6);
 for(const s of[0,1])if(!((G.ph==='fall'||G.ph==='walrus'||G.ph==='over'||G.ph==='name')&&G.lose===s))castle(s);
 if(G.ph==='menu'){const T=hold(time,2);ginger(c,{x:488,y:PAD+4,s:.62,scarf:TC[0],hat:1,eye:'happy',mouth:'open',aL:2.3+.3*Math.sin(T*9),aR:.6})}
 c.drawImage(land,LX0,LY0,LX1-LX0,LY1-LY0);c.fillStyle=cakes()[7];c.fillRect(LX0-900,LY1-3,LX1-LX0+1800,1400);
 for(const g of G.goo||[])goo(g);
 for(const u of G.units||[])unit(u);
 if(G.ph==='menu'){const T=hold(time,2),T3=hold(time,3);at(c,1262,PAD+4,0,1,()=>{c.scale(.19,.19);machine(c,{t:T3,bob:-10*Math.abs(Math.sin(T3*4)),noshadow:1})});crabGuy(1110,PAD+4,.46,{flip:-1,mv:1,walk:T*6},TC[1],TD[1]);mooseGuy(335,PAD+4,.56,{flip:1,kick:Math.sin(time*2.2)>.8?1:0},TC[0],TD[0]);
  const u=(time*.11+.18)%1;jetGuy(lerp(X0-200,X1+200,u),calm?60:255+18*Math.sin(time*2),.5,1,TC[0],TD[0],time);for(let i=0;i<5;i++)puff(c,lerp(X0-200,X1+200,u)-105-i*24,255+18*Math.sin(time*2-i*.15),15-i*2.4,i)}
 if(['fall','walrus','over','name'].includes(G.ph))finale();
 if(G.ph==='flood')drawFlood();
 if(G.ph==='jet'&&G.jet){const j=G.jet;jetGuy(j.x,j.y+6*Math.sin(time*4),.52,j.d,TC[j.s],TD[j.s],time);}
 shots.forEach((o,i)=>{const T=hold(o.t,2);if(o.k==='lolly'||o.k==='choc'){for(let j=1;j<5;j++)puff(c,o.x-o.vx*.03*j,o.y-o.vy*.03*j,11-j*2,j);const a=Math.atan2(o.vy,o.vx);o.k==='lolly'?lolly2(o.x,o.y,a,.7,TC[o.s],1):chocRocket(o.x,o.y,a,.62,TC[o.s]);return}if(o.k==='jaw'||o.k==='cherry'){for(let j=1;j<4;j++)puff(c,o.x-o.vx*.02*j,o.y-o.vy*.02*j,9-j*2,j);if(o.k==='jaw')mint(c,o.x,o.y,21,T*9,TC[o.s],4);else{S(c,circ(o.x,o.y,15),K.red,{lw:4});L(c,[[o.x,o.y-14],[o.x+6,o.y-27]],K.greenD,5)}return}if(o.k==='pea')lentil(c,o.x,o.y,10,CAND[Math.floor(o.vx*7)%6<0?0:Math.abs(Math.floor(o.vx*7))%6],T*9);else{for(let j=1;j<5;j++)puff(c,o.x-o.vx*.022*j,o.y-o.vy*.022*j,12-j*2,j);shotArt(o.k,o.x,o.y,-T*14,1.1,{i:i+1})}});
 fx.forEach(drawFx);c.restore();if(SK.flake&&!calm&&!party)for(let i=0;i<16;i++){const s=.5+rnd(i)*.8,w=X1-X0+80;SK.flake(c,X0-40+(((rnd(i+7)*w-time*26*s+Math.sin(time*1.1+i)*24)%w)+w)%w,((rnd(i+3)*800+time*46*s)%780)-30,3+3*s,i,time)}
 if(G.ph==='jet'&&G.jet&&G.jet.s===G.cur&&!isAI(G.jet.s)){const j=G.jet;tx(j.n&&j.hp>0?'Tap to drop!':j.hp>0?'Bombs away!':'Shot down!',800,625,64);for(let i=0;i<j.n;i++)mint(c,800+(i-(j.n-1)/2)*50,686,20,time*2,TC[j.s],4)}
 if(G.ph==='menu')splash()
 else if(G.ph==='name')nameBox()
 else if(G.ph==='over'){c.fillStyle='rgba(75,37,18,.45)';c.fillRect(X0,Y0,X1-X0,Y1-Y0);panel(430,120,740,480,'#fffdf7',{r:40,lw:10});const w=G.lose^1;tx(G.ai===1?(w?'Computer wins':'You win!'):`${name(w)} wins!`,800,200,76,TC[w],{lw:12});tx(party?'Happy birthday!':`${G.taps} chomps`,800,285,party?52:40,party?K.pink:K.line,party?{lw:10}:{lw:0});tx(String(G.score),800,360,84,K.yel,{lw:16});tx(G.rec?'New best score!':`Best score ${best}`,800,428,34,G.rec?K.green:K.line,{lw:0});big(470,470,350,100,'Rematch',K.green,()=>start(G.ai));big(845,470,285,100,'Menu',K.or,()=>{menu()})}
 else if(G.tut)schoolHud();
 else if(G.ph!=='fall'&&G.ph!=='walrus'){if(G.ph==='turn')drawAim();hud();if(G.ban>0&&G.ph==='turn'){const u=ss(0,.2,1.2-G.ban)*ss(0,.2,G.ban);c.globalAlpha=u;tx(G.ai===1?(G.cur?'Computer\u2019s turn':'Your turn!'):`${name(G.cur)}\u2019s turn!`,800,230,96,TC[G.cur],{line:'#fffdf7',lw:20});c.globalAlpha=1}}}
let pick=false;
function hello(){awake=true;jingle()}
function partySplash(){const T=hold(time,2);for(let i=0;i<54;i++){const y=((rnd(i+60)*900+T*(60+70*rnd(i)))%860)-60;at(c,X0+rnd(i+20)*(X1-X0)+Math.sin(T*2+i)*22,y,T*3+i,1,()=>{c.fillStyle=CAND[i%6];c.fillRect(-9,-5,18,10)},Math.cos(T*5+i))}
 const p=q=>[X0+(X1-X0)*q,10+58*Math.sin(((q*4)%1)*Math.PI)],l=[];for(let i=0;i<=64;i++)l.push(p(i/64));L(c,l,K.line,6);for(let i=0;i<24;i++){const [x,y]=p((i+.5)/24);S(c,poly([[x-19,y],[x+19,y],[x,y+38]]),CAND[i%6],{lw:4})}
}
function partyRibbon(msg='Happy birthday!',col=K.pink,tail='#a53a78'){for(const k of[-1,1])S(c,poly([[800+k*330,186],[800+k*404,174],[800+k*376,216],[800+k*404,258],[800+k*330,246]]),tail,{lw:6});panel(456,180,688,76,col,{r:16,lw:7});tx(msg,800,220,54,'#fff',{lw:11})}
function splash(){if(skins){skinMenu();return}if(party)partySplash();splash2();if(party)partyRibbon();else if(SK.banner)partyRibbon(...SK.banner);
 if(awake){panel(30,30,190,58,'#fffdf7',{r:16});tx('Skins',160,60,29,'#a53a78',{lw:0});for(let i=0;i<3;i++)S(c,circ(58+i*17,59,13),[K.pink,K.green,K.or][i],{lw:4});btn(22,20,206,80,()=>{skins=true;SND.pick()})}}
// ---- skins: by date unless someone picks one
let skins=false;const skinPick=()=>keep('skin')||'auto',inSeason=()=>{const d=new Date();d.setHours(12,0,0,0);return SKINS.find(q=>q.when&&q.when(d))||SKINS[0]};
function wear(){const q=SKINS.find(v=>v.id===skinPick())||inSeason();if(q.id===wear.on)return;wear.on=q.id;putOn(q);document.documentElement.style.background=document.body.style.background=(SK.sky||['#54bde8'])[0];if(bg)resize()}
function skinMenu(){c.fillStyle='rgba(75,37,18,.5)';c.fillRect(X0,Y0,X1-X0,Y1-Y0);panel(120,30,1360,660,'#fffdf7',{r:40,lw:10});tx('Pick a skin',800,86,56,'#a53a78',{lw:0});panel(1392,52,62,62,K.red,{r:18});L(c,[[1412,72],[1434,94]],'#fff',9);L(c,[[1434,72],[1412,94]],'#fff',9);btn(1376,36,96,96,()=>skins=false);
 const now=skinPick(),all=[{id:'auto',name:'By date',swatch:inSeason().swatch},...SKINS];all.forEach((q,i)=>{const x=160+(i%4)*325,y=142+Math.floor(i/4)*175,on=q.id===now;panel(x,y,305,155,q.swatch[0],{r:24,lw:on?11:6,line:on?K.green:K.line});c.save();c.beginPath();c.roundRect(x+3,y+3,299,149,21);c.clip();c.fillStyle=q.swatch[1];c.beginPath();c.ellipse(x+150,y+165,230,72,0,0,TAU);c.fill();for(let k=0;k<3;k++)S(c,circ(x+226+k*26,y+30,10),q.swatch[2+k%Math.max(1,q.swatch.length-2)]||K.red,{lw:3});c.restore();tx(q.name,x+152,y+76,q.name.length>13?29:35,'#fff',{lw:9});if(q.id==='auto')tx(inSeason().name+' now',x+152,y+122,23,K.line,{lw:0});btn(x,y,305,155,()=>{keep('skin',q.id);SND.pick();skins=false;wear();menu()})})}
function splash2(){tx('Fort Crumble',800,92,132,'#e0314b',{line:'#fffdf7',lw:32});tx('Fort Crumble',800,92,132,'#e0314b',{lw:9});
 c.fillStyle='rgba(60,20,20,.35)';c.beginPath();c.roundRect(564,197,480,370,32);c.fill();panel(560,186,480,370,'#fffdf7',{r:32,lw:9});c.save();c.beginPath();c.roundRect(565,191,470,66,[28,28,0,0]);c.clip();c.fillStyle='#8a4c2a';c.fillRect(560,186,480,74);c.restore();tx('Top cookie chompers',800,226,37,'#fff',{lw:8});
 for(let i=0;i<5;i++){const q=board[i],y=290+i*55;if(i===lastRow&&q){c.fillStyle='#ffe27a';c.beginPath();c.roundRect(576,y-26,448,52,14);c.fill()}else if(i%2){c.fillStyle='#fbeadb';c.beginPath();c.roundRect(576,y-26,448,52,14);c.fill()}mint(c,608,y,19,0,CAND[i],4);tx(String(i+1),608,y+1,22,'#fff',{lw:6});tx(q?q.n:'\u2013',650,y+1,34,q?K.line:'#8d6b58',{al:'left',lw:0});if(q)tx(String(q.s),1004,y+1,34,TD[0],{al:'right',lw:0})}
 if(!awake)big(540,590,520,104,'Tap to start',K.red,hello,54);else{if(pick){big(36,598,170,92,'Back',K.or,()=>pick=false,38);DIF.forEach((q,i)=>big(236+i*400,590,380,104,q.n,[K.green,K.blue,K.red][i],()=>start(1,i),50));DIF.forEach((q,i)=>tx(q.d,426+i*400,574,25,'#fff',{lw:7}))}else{big(390,590,395,104,'1 player',K.green,()=>pick=true);big(815,590,395,104,'2 players',K.blue,()=>start(0,1));big(36,598,322,92,'How to play',K.pink,()=>school(0),38);big(1242,598,322,92,'Watch film',K.or,()=>filmNext=true,38)}}panel(1500,30,64,58,'#fffdf7',{r:16});at(c,1532,59,0,1,()=>{S(c,poly([[-16,-7],[-7,-7],[4,-17],[4,17],[-7,7],[-16,7]]),K.line,{lw:2});if(muted)L(c,[[-18,-18],[18,18]],K.red,7);else for(const r of[11,18])S(c,c=>c.arc(4,0,r,-.8,.8),null,{lw:4})});btn(1486,16,92,86,mute);if(!awake)btn(X0,Y0,X1-X0,Y1-Y0,hello)}
function nameBox(){c.fillStyle='rgba(75,37,18,.45)';c.fillRect(X0,Y0,X1-X0,Y1-Y0);panel(430,50,740,620,'#fffdf7',{r:40,lw:10});tx('You made the board!',800,115,56,TC[G.lose^1],{lw:11});tx(`${G.taps} chomps, ${G.score} points`,800,180,34,K.line,{lw:0});
 for(let i=0;i<3;i++){const x=570+i*160;for(const [y,d] of[[215,1],[448,-1]]){panel(x,y,140,76,K.blue,{r:22});S(c,poly(d>0?[[x+42,y+52],[x+98,y+52],[x+70,y+22]]:[[x+42,y+24],[x+98,y+24],[x+70,y+54]]),'#fff',{lw:0});btn(x-6,y-6,152,88,()=>spin(i,d))}panel(x,302,140,136,'#ffe27a',{r:22});tx(me3[i],x+70,374,100,'#fff',{lw:16})}
 big(620,552,360,94,'Save',K.green,saveScore)}
function menu(){party=partyDay();wear();const m=G.ai,df=G.dif;pick=false;world(GW);cam={x:0,z:1};music(0);G={ph:'menu',ai:m,dif:df,h:gen()};for(let i=0;i<N;i++){const x=i*STEP;G.h[i]=lerp(G.h[i],PAD,.55);G.h[i]=lerp(PAD,G.h[i],ss(560,680,x)*(1-ss(880,980,x))*.5)}G.h0=G.h.slice();fx=[];shots=[];dirty=true;if(ac)jingle()}

/* ---------- loop ---------- */
/* ---------- intro film: plays by itself on first open, until "skip at launch" is ticked ---------- */
const $=i=>document.getElementById(i),film=$('film'),vid=$('vid');let filmOn=false,filmNext=false;
const keep=(k,v)=>{try{if(v===undefined)return localStorage.getItem('fortcrumble.'+k);localStorage.setItem('fortcrumble.'+k,v)}catch(e){return null}};
function openFilm(byHand){filmOn=true;stopJingle();ac?.suspend().catch(()=>{});film.hidden=false;$('skipfilm').checked=keep('skipfilm')==='1';$('playfilm').hidden=true;$('soundfilm').hidden=true;const f=SK.film||'intro.mp4';if(!vid.src.endsWith('/'+f)){vid.src=f;vid.poster=SK.poster||'poster.jpg'}try{vid.currentTime=0}catch(e){}
 vid.muted=byHand?muted:false;vid.play().catch(()=>{if(!filmOn)return;if(byHand){$('playfilm').hidden=false;return}vid.muted=true;vid.play().then(()=>{if(filmOn)$('soundfilm').hidden=false}).catch(()=>{if(filmOn)$('playfilm').hidden=false})})}
function closeFilm(byHand){if(!filmOn)return;filmOn=false;vid.pause();film.hidden=true;last=performance.now();if(byHand||ac){wake();if(byHand&&!awake)hello()}}
const loud=()=>{vid.muted=false;vid.play().catch(()=>{});$('soundfilm').hidden=true;$('playfilm').hidden=true};
$('soundfilm').onclick=loud;$('playfilm').onclick=loud;vid.onclick=()=>{if(vid.muted||vid.paused)loud()};$('closefilm').onclick=()=>closeFilm(true);$('skipfilm').onchange=e=>keep('skipfilm',e.target.checked?'1':'0');vid.onended=()=>closeFilm(false);vid.onerror=()=>closeFilm(false);
// open on finger-up: opening on touch-down lets the same tap land on the film's own buttons
cv.addEventListener('click',()=>{if(filmNext){filmNext=false;openFilm(true)}});

/* ---------- home screen app ---------- */
const app=!!document.querySelector('link[rel=manifest]')&&self===top,installed=navigator.standalone||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches,ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;let ask=null,barOK=app&&!installed&&keep('bar')!=='off';
function bar(){const on=barOK&&G.ph==='menu'&&!filmOn&&(ios||ask||/Android/.test(navigator.userAgent));if(on===document.body.classList.contains('bar'))return;document.body.classList.toggle('bar',on);if(on){$('barios').hidden=!ios;$('barand').hidden=ios||!!ask;$('barask').hidden=!ask}}
new ResizeObserver(()=>document.body.style.setProperty('--bar',$('bar').offsetHeight+'px')).observe($('bar'));
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;document.body.classList.remove('bar')});
$('barask').onclick=()=>{ask?.prompt();ask=null;barOK=false};$('barx').onclick=()=>{barOK=false;keep('bar','off')};addEventListener('appinstalled',()=>barOK=false);
if(app&&'serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

let last=0,acc=0;function loop(t){requestAnimationFrame(loop);bar();if(filmOn){last=t;return}const dt=Math.min(.1,(t-last)/1000);last=t;acc+=dt;while(acc>1/60){update(1/60);acc-=1/60}const a=performance.now();draw();slow=lerp(slow,performance.now()-a,.05);if(slow>13&&maxD>1.25){maxD=Math.max(1.25,maxD-.4);slow=0;resize()}}
function boot(d){if(d&&d.G&&d.G.h){world(d.G.ww||GW);G=d.G;G.ban=1.2;G.t=rule().t;saved=d.G}else{menu();if(!calm&&keep('skipfilm')!=='1')openFilm(false)}new ResizeObserver(()=>{resize();draw()}).observe(cv);resize();requestAnimationFrame(loop)}
const hot=window.claude?.hot;hot?.snapshot?.(()=>['menu','over','name'].includes(G.ph)||G.tut||!saved?{}:{G:saved});
document.fonts?.load(`40px "Titan One"`).then(()=>{forts={}}).catch(()=>{});
if(hot?.ready)hot.ready(boot);else boot(hot?.data);
window.fortCrumble={get G(){return G},TUNE,LV,start,update,draw,play,jingleChip,FX,sfx,partyChip,get party(){return party},get skin(){return wear.on},wear,setSkin(id){keep('skin',id);wear();menu()},tuneChip,get audio(){return{ac,bed,snd,song}},get cam(){return cam},get btns(){return btns},get mapBox(){return mapBox},school,openFilm,closeFilm,feed,LES,get film(){return filmOn},drop,menu,get board(){return board},flood,fire,get aim(){return drag},set(o){Object.assign(G,o);dirty=true}};
}
