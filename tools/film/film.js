const A=require('./art.js');Object.assign(globalThis,A);const {spawn}=require('child_process');const fs=require('fs');
const lurch=(t,ph=0)=>{const u=((t+ph)%1.25)/1.25;return {bob:-16*Math.sin(Math.min(1,u*1.6)*Math.PI),adv:Math.floor((t+ph)/1.25)+ss(.05,.75,u),hit:u}};
const text=(c,s,x,y,z,col,a)=>{c.save();c.globalAlpha=a;c.font=`${z}px HelvB`;c.textAlign='center';c.fillStyle=col;c.fillText(s,x,y);c.restore()};
function mach(c,t,x,y,s,ph,o={}){const T=hold(t,3),l=lurch(T,ph);const v=o.v??70;const X=x-l.adv*v*s;
 at(c,X,y,0,s,()=>machine(c,{t:T,roll:o.sog?0:-l.adv*v/146*2.2,bob:l.bob,...o}));
 if(!o.nodust){trail(c,hold(t,2),X-330*s,y-10*s,{r:44*s,up:90*s,sp:190*s,vx:-60*s,rate:9});trail(c,hold(t,2)+3,X+380*s,y-6*s,{r:34*s,up:70*s,sp:60*s,vx:150*s,rate:7})}return X}
function backdrop(c,cam=0,t=0,yo=0){sky(c,1500-cam*.03,190+yo*.3);SK.air?.(c,t,0,W);cloud(c,300-cam*.05+t*6,170+yo*.4,1);cloud(c,1050-cam*.06+t*8,300+yo*.4,.7);cloud(c,1900-cam*.05+t*6,120+yo*.4,1.2);cloud(c,2500-cam*.05,250+yo*.4,.9);
 for(let i=0;i<9;i++)peak(c,i*420-120-cam*.22,690+yo+(i%2)*20,360+rnd(i)*160,200+rnd(i+4)*150,i%3==1?'#ffe9ef':K.ice,i%3==1?'#efc3d6':'#c7e1f1');
 hills(c,cam*.35,700+yo,26,330,K.snow3,1);hills(c,cam*.55,752+yo,22,260,K.snow2,2)}
function plain(c,cam,y){hills(c,cam,y,12,420,K.snow,4);c.strokeStyle=K.snow2;c.lineWidth=9;c.lineCap='round';for(let i=0;i<34;i++){const x=rnd(i)*4400-cam,yy=y+50+rnd(i+50)*260,w=60+rnd(i+9)*160;if(x<-300||x>W+100)continue;c.beginPath();c.moveTo(x,yy);c.quadraticCurveTo(x+w/2,yy-16,x+w,yy);c.stroke()}}
const canister=(c,t,t0,p0,p1,dur,h,s,k)=>{const u=(t-t0)/dur;if(u<0||u>1)return;const x=lerp(p0[0],p1[0],u),y=lerp(p0[1],p1[1],u)-h*4*u*(1-u);const T=hold(t,2);for(let i=1;i<6;i++){const v=u-i*.045;if(v>0)puff(c,lerp(p0[0],p1[0],v),lerp(p0[1],p1[1],v)-h*4*v*(1-v),(20-i*3)*s*1.6,i+k)}cane(c,x,y,-T*14+k,s,k%2?K.red:K.green)};

/* scenes: [duration, draw(c,t)] */
const caption=(c,t,a=1)=>{c.fillStyle='#000';c.fillRect(0,0,W,H);text(c,SK.open||'Somewhere in the Deep Freeze, December 24th',W/2,H/2+24,74,'#fff',ss(.4,1.3,t)*(1-ss(3.5,4.3,t))*a)};
function wide(c,t){const cam=2380*ss(1.3,6.2,t);backdrop(c,cam,t);
 for(let i=0;i<8;i++)tree(c,1500+i*330+rnd(i)*120-cam*.8,790,.5+rnd(i)*.25);
 plain(c,cam,800);fort(c,170-cam,930,.98,hold(t,2));
 // sentries
 for(let i=0;i<3;i++){}
 lolly(c,1420-cam,900,1,K.green);tree(c,1640-cam,950,1.15);
 mach(c,t,4290-cam,850,.42,.4,{v:80});mach(c,t,3850-cam,880,.5,.8,{v:80});mach(c,t,3560-cam,960,.66,0,{v:80});
 sparkle(c,t,26,800,1050);
 lolly(c,60-cam*1.5,1120,1.5,K.red);tree(c,2900-cam*1.5,1180,1.8);lolly(c,3200-cam*1.5,1130,1.6,K.pur);tree(c,5420-cam*1.5,1190,1.7);flakes(c,t)}
function hero(c,t){const l=lurch(hold(t,3),0),j=l.hit>.6&&l.hit<.8?Math.sin(t*90)*7:0;c.save();c.translate(0,j);const cam=t*46;
 backdrop(c,900+cam,t,40);tree(c,170-cam*.5,850,.7);tree(c,1840-cam*.5,850,.8);plain(c,cam,840);
 mach(c,t,1500,865,.5,.5,{v:60});mach(c,t,480,850,.42,.9,{v:50});
 // marshmallow snow figure gets flattened
 const T=hold(t,2),mx=lurch(hold(t,3),0).adv,X=1330-mx*95*1.22;const dr=X-300*1.22-120;const sx=430-0,near=dr<sx+75;const f=near?ss(0,1,(sx+75-dr)/90):0;
 if(f<1)at(c,sx,985,0,1+f*.8,()=>{const q=1;mallow(c,0,-34,52);mallow(c,0,-112,42,.06);mallow(c,0,-176,33,-.05);c.fillStyle='#2d1409';const w=near||dr<sx+260?8:5;for(const k of[-1,1]){c.beginPath();c.arc(k*11+4,-180,w,0,TAU);c.fill()}S(c,circ(4,-162,near||dr<sx+260?7:3),'#6d1238',{lw:0});L(c,[[-42,-118],[-88,-150-(dr<sx+260?50*Math.abs(Math.sin(T*16)):0)]],K.ckD,8);L(c,[[42,-118],[88,-150-(dr<sx+260?50*Math.abs(Math.cos(T*16)):0)]],K.ckD,8);gum(c,0,-198,17,K.green)},1-f*.88);
 mach(c,t,1330,1000,1.22,0,{v:95});
 if(f>=1)at(c,sx,1046,0,1.25,()=>{S(c,circ(0,4,115,17),'#ffd0dc',{lw:4,line:'#a07a6a'});c.fillStyle='#2d1409';for(const k of[-1,1]){L(c,[[k*20-7,-2],[k*20+7,6]],'#2d1409',4);L(c,[[k*20+7,-2],[k*20-7,6]],'#2d1409',4)}});
 sparkle(c,t,16,880,1060,5);c.restore();flakes(c,t)}
const SH=[.75,1.35,1.95];
function gun(c,t){backdrop(c,1500,t,170);const T=hold(t,2);let rec=0,q=0;for(const s of SH){if(T>=s-.25&&T<s)q=(T-s+.25)/.25;if(T>=s)rec=Math.max(rec,1-ss(s,s+.4,T))}
 const swing=lerp(.32,-.06,back(0,.6,T));
 at(c,1080,1090,Math.sin(T*8)*.004,2.0,()=>{ // rooftop
 S(c,poly([[-560,240],[-210,-150],[120,-150],[-120,240]]),K.ice,{lw:5,line:K.iceL,sh:[['#e4eff7',poly([[-420,240],[-330,160],[0,160],[-20,300]])]]});S(c,poly([[-120,240],[120,-150],[560,240]]),K.ck,{lw:6});drip(c,[-140,250],[120,-152],34,7,3,4);drip(c,[120,-152],[570,240],34,8,9,4);
 for(let i=0;i<7;i++)gum(c,-430+i*62+(i%2)*46,130-(i*47)%190,20,CAND[i%6],3);
 at(c,20,-190,0,1.35,()=>cannon(c,rec*1.2+q*.5,swing));});
 const tip=[1080+2*(20-1.35*100*Math.cos(swing)),1090+2*(-190-1.35*100*Math.sin(swing))];
 SH.forEach((s,i)=>{const u=T-s;if(u>=0&&u<.09)burst(c,tip[0]-50,tip[1],230,9,'#fff6c9',i);if(u>=0&&u<.17)burst(c,tip[0]-40,tip[1],150,8,i%2?K.yel:'#ff9db1',i+.3);
  if(u>=0&&u<.7){cane(c,tip[0]-60-u*2100,tip[1]-u*260+u*u*260,-u*15,2.1,i%2?K.green:K.red);for(let k=1;k<6;k++)puff(c,tip[0]-u*2100+k*95,tip[1]-u*220+k*8,(46-k*5)*(1-u),k+i)}
  if(u>.05&&u<1.1)for(let k=0;k<5;k++)puff(c,tip[0]-60-k*52*u-20*k,tip[1]-90*u*(k%3),(60-k*6)*(1-u/1.1),k+i*7)});flakes(c,t,24)}
const HIT=[[1.0,330,770],[1.55,985,745],[2.1,640,860]];
function rampart(c,t){let sh=0;for(const h of HIT)if(t>h[0]&&t<h[0]+.25)sh=Math.sin(t*110)*12*(1-(t-h[0])/.25);c.save();c.translate(sh*.5,sh);backdrop(c,500,t,-40);
 mach(c,t,1840,720,.22,0,{v:60});mach(c,t,1690,735,.26,.5,{v:60});mach(c,t,1560,752,.3,.8,{v:60});plain(c,300,742);
 const T=hold(t,2);const duck=x=>{let d=0;for(const h of HIT)d=Math.max(d,ss(h[0]-.4,h[0]-.15,T)*(1-ss(h[0]+.35,h[0]+.7,T)));return d};
 const d=duck();const guys=[[190,K.red,1,K.blue],[470,K.green,2,K.pur],[800,K.yel,1,K.red],[1120,K.pur,2,K.or]];
 guys.forEach(([x,sc,hat,hc],i)=>{const pt=ss(3.0,3.25,T);const cap=i==2;ginger(c,{x,y:760+d*150+Math.sin(T*8+i)*4,s:1.35,scarf:sc,hat,hatc:hc,sq:d*.1,eye:d>.4?(i%2?'shut':'wide'):(cap&&pt?'dot':'wide'),brow:cap?1:0,mouth:d>.4?'wavy':(cap&&pt?'open':'o'),aL:cap&&pt?lerp(.7,1.75,back(3,3.3,T)):lerp(.7,2.6,d),bL:d*.9,aR:lerp(.7,2.6,d),bR:d*.9,look:cap&&pt?-1:(pt?(i<2?1:-1):1),flap:.5+.5*Math.sin(T*16+i)})});
 wall(c,-20,1420,650,460);crenels(c,-20,1420,650,1.25);
 HIT.forEach((h,i)=>{canister(c,t,h[0]-.8,[1600,640],[h[1],h[2]],.8,330,1+.5*ss(h[0]-.8,h[0],t),i);const u=T-h[0];if(u>=0){const w=u<.5?Math.sin(u*50)*.14*(1-u*2):0;const inWall=h[2]>=600;
   if(u<.12)burst(c,h[1],h[2],170,9,'#fff6c9',i);cane(c,h[1]+34,h[2]-30,-.7+w+i*.25,1.5,i%2?K.red:K.green);S(c,circ(h[1]-14,h[2]+18,30,24),K.coD,{lw:5});for(let k=0;k<4;k++){const a=k*1.6+i;L(c,[[h[1]-14+Math.cos(a)*26,h[2]+18+Math.sin(a)*22],[h[1]-14+Math.cos(a+.2)*48,h[2]+18+Math.sin(a+.2)*42],[h[1]-14+Math.cos(a)*68,h[2]+18+Math.sin(a)*58]],K.coD,5)}
   if(u<1.1)for(let k=0;k<9;k++){const a=-Math.PI*rnd(k+i*9),v=300+400*rnd(k+3);chunk(c,h[1]+Math.cos(a)*v*u,h[2]+Math.sin(a)*v*u+750*u*u,14+12*rnd(k),u*9+k,k+i,k%3==0)}
   if(u<.6)for(let k=0;k<5;k++)puff(c,h[1]+Math.cos(k*1.3)*160*u,h[2]+Math.sin(k*1.3)*110*u,44*(1-u/.6),k)}});
 c.restore();flakes(c,t)}
function lever(c,t){const T=hold(t,2);c.fillStyle='#bfe6f4';c.fillRect(0,0,W,H);sky(c,250,120);
 at(c,1330,1010,0,1.75,()=>{mug(c,0,0,1,{b:Math.sin(T*6)*4})});wall(c,-20,860,520,420);crenels(c,-20,860,520,1.1);
 c.fillStyle=K.snow;c.fillRect(0,925,W,200);hills(c,0,935,10,300,K.snow,2);
 // candy pipe to gate
 L(c,[[640,900],[640,800],[1190,800]],K.line,46);L(c,[[640,900],[640,800],[1190,800]],K.ice,34);for(let i=0;i<8;i++)L(c,[[690+i*62,800],[712+i*62,800]],K.green,30);
 const ang=lerp(-.75,.85,T<1.0?.06*Math.sin(T*22)*ss(.4,.6,T):.05+.95*ss(1.35,1.6,T));const bx=640,by=945,len=430;
 S(c,c=>{c.moveTo(bx-150,960);c.lineTo(bx-110,890);c.lineTo(bx+110,890);c.lineTo(bx+150,960);c.closePath()},K.ck,{lw:7});drip(c,[bx-118,892],[bx+118,892],34,6,4);
 const hx=bx+Math.sin(ang)*len,hy=by-Math.cos(ang)*len;L(c,[[bx,by-30],[hx,hy]],K.line,52);L(c,[[bx,by-30],[hx,hy]],K.ice,38);c.save();c.lineCap='butt';c.beginPath();c.moveTo(bx,by-30);c.lineTo(hx,hy);c.setLineDash([26,28]);c.lineWidth=38;c.strokeStyle=K.red;c.stroke();c.restore();gum(c,hx,hy+30,58,K.yel,6);mint(c,bx,by-30,62,ang*1.5,K.green);
 // guy 1 pulls, guy 2 leaps on
 const run=eo(0,.45,T);const g1x=Math.min(hx+75,lerp(1100,hx+75,run)),g1y=T<1.35?965-Math.abs(Math.sin(T*13))*(1-run)*40:lerp(965,965,1);
 ginger(c,{x:T<1.6?lerp(g1x,960,ss(1.35,1.6,T)):960,y:g1y,s:1.3,flip:-1,scarf:K.red,hat:1,aR:2.25,aL:2.0,lean:T<1.35?.12*ss(.4,.7,T)+.03*Math.sin(T*24):-.1*(1-ss(1.6,1.9,T)),eye:T>1.8?'happy':'shut',mouth:T>1.8?'open':'wavy',lL:.3,lR:.2,look:0});
 const jp=ss(1.0,1.35,T);const jx=lerp(130,hx-10,jp),jy=lerp(965,hy-10,jp)-Math.sin(jp*Math.PI)*330;const ride=T>=1.35;const land=ss(1.35,1.62,T);
 if(T<1.0)ginger(c,{x:lerp(-120,130,eo(.3,.8,T)),y:965+(T>.8?14:0),s:1.3,sq:T>.8?.12:0,scarf:K.green,hat:2,hatc:K.pur,aL:T>.8?-.5:1,aR:T>.8?.9:.4,eye:'dot',brow:1,mouth:'smile',look:1});
 else ginger(c,{x:ride?hx+10:jx,y:ride?hy+20:jy,s:1.3,lean:ride?lerp(0,.5,land):jp*.3,scarf:K.green,hat:2,hatc:K.pur,aL:2.3,aR:2.2,lL:.8,lR:.7,eye:ride?'happy':'wide',mouth:'open',flap:1.3});
 if(T>=1.6&&T<2.1){const u=(T-1.6)/.5;for(let k=0;k<6;k++)puff(c,hx-150+k*60,955-30*u,50*(1-u),k);for(let k=0;k<8;k++){const a=k/8*TAU;L(c,[[bx+Math.cos(a)*(90+120*u),by-30+Math.sin(a)*(90+120*u)],[bx+Math.cos(a)*(120+170*u),by-30+Math.sin(a)*(120+170*u)]],'#fff',10*(1-u)+1)}}
 flakes(c,t,20)}
function gate(c,t){const T=hold(t,2),sh=T>.3?Math.sin(t*80)*(4+10*ss(.3,1.1,T))*(T<1.1?1:.4):0;const z=1+ss(0,1.1,t)*.12;c.save();c.translate(W/2+sh,H*.7);c.scale(z,z);c.translate(-W/2,-H*.7);sky(c,300,140);
 at(c,960,860,0,3.1,()=>mug(c,0,0,1,{nogate:1}));
 hills(c,0,905,10,300,K.snow,2);
 const g=T<1.1?.04*Math.abs(Math.sin(T*30))*ss(.3,1,T):1;const s=3.1;
 at(c,960,860,0,s,()=>{const arch=c=>{c.moveTo(-85,14);c.lineTo(-85,-90);c.arc(0,-90,85,Math.PI,0);c.lineTo(85,14);c.closePath()};S(c,arch,K.coD,{lw:16,line:K.ice});S(c,arch,K.coD,{lw:6});
  if(g<1){c.save();c.beginPath();arch(c);c.clip();c.translate(0,-g*300);S(c,arch,'#edb765',{lw:6});for(let i=-2;i<3;i++)L(c,[[i*30,-170],[i*30,14]],'#b87b35',7);for(let i=0;i<5;i++)L(c,[[-84,-10-i*36],[84,-10-i*36]],'#b87b35',7);c.restore()}});
 if(T>.35&&T<1.15)for(let k=0;k<7;k++){const u=((T*2.4+k*.31)%1),dx=(k-3)*80;L(c,[[960+dx,880],[960+dx*(1+u*.7),880+u*80-90*Math.sin(u*Math.PI)]],K.coL,16*(1-u)+3)}
 if(T>=1.1){const u=T-1.1,r=u*u*1500+u*620;const flow=(k,col)=>{c.fillStyle=col;c.beginPath();const n=22;for(let i=0;i<n;i++){const a=i/n*TAU,q=(240+r)*k*(1+.09*Math.sin(i*2.4+T*14));const x=960+Math.cos(a)*q*1.35,y=760+u*330+Math.sin(a)*q*(Math.sin(a)>0?.95:.75);const b=(i+.5)/n*TAU,q2=q*1.12;c[i?'quadraticCurveTo':'moveTo'](...(i?[960+Math.cos(a-TAU/n/2)*q*1.35*1.13,760+u*330+Math.sin(a-TAU/n/2)*q*(Math.sin(a)>0?.95:.75)*1.13,x,y]:[x,y]))}c.closePath();c.fill()};
  flow(1.06,K.foam);flow(1,K.coL);flow(.82,K.co);flow(.5,K.coD);
  // waffle shards & marshmallows flying at camera
  for(let k=0;k<16;k++){const a=k*2.4+.4,v=(400+900*rnd(k))*(u+u*u*1.2);const x=960+Math.cos(a)*v*1.3,y=760+Math.sin(a)*v*.8-120*u;if(k%3==0)at(c,x,y,u*7+k,1+u*4,()=>S(c,poly([[-26,-20],[24,-26],[30,18],[-18,26]]),'#edb765',{lw:4,sh:[['#b87b35',c=>{c.rect(-4,-40,6,90);c.rect(-40,-3,90,6)}]]}));else mallow(c,x,y,26+u*110*(.5+rnd(k)),u*5+k,k%2?'#fff5ee':'#ffdce4')}}
 c.restore()}
// cocoa surface layer
function sea(c,t,y,x0,x1,col,hi,amp=12,seed=0){const f=x=>y+amp*Math.sin(x*.012+t*4+seed)+amp*.5*Math.sin(x*.027-t*5+seed);c.beginPath();c.moveTo(x0,H+20);for(let x=x0;x<=x1;x+=20)c.lineTo(x,f(x));c.lineTo(x1,H+20);c.closePath();c.fillStyle=col;c.fill();const p=[];for(let x=x0;x<=x1;x+=20)p.push([x,f(x)+7]);if(p.length>1)L(c,p,hi,14);return f}
function wave(c,t,X,base,h,col){const T=t;const top=base-h;const crest=c=>{c.moveTo(-40,H+20);c.lineTo(-40,top+h*.55);c.bezierCurveTo(X-900,top+h*.5,X-520,top+h*.35,X-330,top+20);c.bezierCurveTo(X-220,top-h*.28,X-40,top-h*.24,X+30,top+h*.2);c.bezierCurveTo(X+44,top+h*.36,X+8,top+h*.44,X-28,top+h*.36);c.bezierCurveTo(X-90,top+h*.2,X-190,top+h*.5,X-120,top+h*.8);c.bezierCurveTo(X-60,base-10,X+40,base+10,X+130,base+34);c.bezierCurveTo(X+230,base+50,X+300,base+80,X+360,H+20);c.closePath()};
 S(c,crest,col||K.co,{lw:0,sh:[[K.coL,c=>{c.moveTo(X-420,top+h*.4);c.bezierCurveTo(X-240,top-h*.1,X-90,top-h*.1,X+10,top+h*.24);c.bezierCurveTo(X-100,top+h*.02,X-230,top+h*.2,X-420,top+h*.7)}],[K.coD,c=>{c.moveTo(X-160,top+h*.45);c.bezierCurveTo(X-240,top+h*.7,X-160,base+30,X+140,base+40);c.lineTo(X-100,base+200);c.lineTo(X-420,base+100);c.closePath()}]]});
 for(let i=0;i<13;i++){const u=i/12;const x=lerp(X-420,X+40,u),y=top+h*(.42*(1-u)**2-.13*Math.sin(u*Math.PI)*1.2+ .22*u*u);const r=(20+16*rnd(i))*(1+.2*Math.sin(T*20+i));c.fillStyle=i%2?K.foam:'#fbeedd';c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
 for(let i=0;i<9;i++)mallow(c,X-120-i*105+Math.sin(T*6+i)*14,top+h*(.18+.1*Math.min(i,4))+Math.sin(T*7+i*2)*18+(i<2?-20:0),26+12*rnd(i),Math.sin(T*5+i)*.5,i%3?'#fff5ee':'#ffdce4');
 for(let i=0;i<12;i++){const u=(T*1.6+rnd(i))%1;const x=X+10+u*170*(.4+rnd(i+2)),y=top+h*.1-120*u*(rnd(i+5)+.4)+260*u*u;S(c,circ(x,y,(13-9*u)*(.6+rnd(i))),K.coL,{lw:0})}}
function flood(c,t){const X=-250+ (t<1.1?t*640:704+(t-1.1)*760),T=hold(t,2);const x1=1250,x2=1560,x3=880;
 const cam=ss(.4,3.4,t)*160;c.save();c.translate(-cam*.0,0);backdrop(c,1500+cam,t);tree(c,120-cam*.4,810,.7);tree(c,1830-cam*.4,815,.8);plain(c,800+cam,810);
 const M=(x,y,s,ph)=>{const hit=(X-(x-420*s))/760;const w=ss(0,.45,hit);const l=lurch(hold(t,3),ph);return {hit,o:{alarm:X>x-1000*s-250?1:0,sog:.35*ss(.3,1.6,hit),v:hit>0?0:26,nodust:hit>0,noshadow:hit>0},lift:w*46*s,tilt:w*(.16*Math.sin(hold(t,3)*3.4+ph)+.05)}};
 const dm=(x,y,s,ph)=>{const m=M(x,y,s,ph);c.save();c.translate(x+m.lift*1.6,y-m.lift);c.rotate(m.tilt);c.translate(-x,-y);mach(c,m.hit>0?ph:t,x,y,s,ph,{...m.o,t:t});c.restore();return m};
 dm(x2+90,868,.4,.4);dm(x3-20,880,.43,.8);
 if(X>-150){c.save();c.translate(0,0);wave(c,T,X+60,885,250,'#6b391f');c.restore()}
 dm(x1,985,.78,0);
 if(X>-200)wave(c,T,X-90,1010,330);
 if(t<.35){ // brown wipe left from previous shot
  const u=t/.35;c.fillStyle=K.coL;c.beginPath();const e=-200+(1-u*u)*2300;c.moveTo(-10,-10);for(let y=-10;y<=H+20;y+=40)c.lineTo(e+60*Math.sin(y*.012+t*20)+ (y/H)*160,y);c.lineTo(-10,H+20);c.fill()}
 flakes(c,t,24);c.restore()}
function kaboom(c,x,y,u,s,seed){if(u<0)return;if(u<.09){burst(c,x,y,620*s,12,'#ffffff',seed);return}if(u<.3){const k=eo(.05,.3,u);burst(c,x,y,(470+260*k)*s,13,'#f9b13c',seed,.66);burst(c,x,y,(360+180*k)*s,12,'#ffe27a',seed+.4,.66);burst(c,x,y,(200+90*k)*s,10,'#fffbe6',seed+.9,.7)}
 if(u>.1&&u<1.5)for(let k=0;k<14;k++){const a=k/14*TAU+seed,q=(240+430*eo(.1,.9,u))*s;puff(c,x+Math.cos(a)*q,y+Math.sin(a)*q*.75-60*u,(110*(1-ss(.35,1.45,u)))*s*(.7+.6*rnd(k+seed)),k)}
 const fly=(k,v0,g)=>{const a=-Math.PI*(.04+.92*rnd(k*1.7+seed)),v=v0*(.45+.8*rnd(k*2.9+seed));return [x+Math.cos(a)*v*u*s,y+(Math.sin(a)*v*u+g*u*u)*s]};
 for(let k=0;k<34;k++){const p=fly(k,1500,1050);chunk(c,p[0],p[1],(26+58*rnd(k+3))*s*(1+u*.25),u*(4+6*rnd(k))*(k%2?1:-1),k+seed,k%2)}
 for(let k=0;k<64;k++){const p=fly(k+100,1750,1150);lentil(c,p[0],p[1],(17+13*rnd(k))*s*(1+u*.3),CAND[k%6],u*8+k)}
 for(let k=0;k<3;k++){const p=fly(k+300,1300,900);mint(c,p[0],p[1],78*s,u*10+k)}
 for(let k=0;k<7;k++){const p=fly(k+400,1500,1000);gum(c,p[0],p[1],28*s,CAND[k%6])}}
const B1=1.75,B2=2.35,B3=2.8;
function soggy(c,t){const sk=[B1,B2,B3].reduce((a,b,i)=>t>b&&t<b+.4?a+Math.sin(t*120)*(i?9:24)*(1-(t-b)/.4):a,0);c.save();c.translate(sk,sk*.6);const T=hold(t,2),T3=hold(t,3);backdrop(c,1700,t,-10);
 sea(c,T,800,-20,W+20,'#6b391f',K.coL,9,1);
 if(t<B2)at(c,1580,850+20*Math.sin(T3*3),.12*Math.sin(T3*4),.46,()=>machine(c,{t:T3,sog:.3+.2*t,alarm:1,noshadow:1}));
 if(t<B3)at(c,340,850+20*Math.sin(T3*3+2),-.1*Math.sin(T3*4+1),.46,()=>machine(c,{t:T3,sog:.3+.18*t,alarm:1,noshadow:1}));
 sea(c,T,850,-20,W+20,'#74401f',K.coL,11,3);kaboom(c,1580,720,hold(t-B2,2),.62,4);kaboom(c,340,720,hold(t-B3,2),.62,8);
 if(t<B1){const w=ss(B1-.45,B1,T)*Math.sin(t*95);at(c,960+w*12,985+16*Math.sin(T3*3.2)+t*22,.07*Math.sin(T3*3.6)+.03*t,1.18+.08*ss(B1-.3,B1,T),()=>machine(c,{t:T3*1.3,sog:.35+.42*t/B1,alarm:1,noshadow:1,cang:.05+t*.15}))}
 const f=sea(c,T,935,-20,W+20,K.co,K.coL,15,0);
 for(let i=0;i<12;i++){const x=(i*173+t*46)%2050-60;mallow(c,x,f(x)+4+Math.sin(T*6+i)*5,28+14*rnd(i),.25*Math.sin(T*4+i),i%3?'#fff5ee':'#ffdce4')}
 // foam rings and bubbles
 for(let i=0;i<8;i++){const u=(T*1.4+rnd(i))%1;S(c,circ(700+i*80,955+30*rnd(i),20*u+3),K.foam,{lw:0})}
 kaboom(c,960,700,hold(t-B1,2),1,1);
 sea(c,T,1010,-20,W+20,K.coD,'#74401f',10,5);c.restore()}
function floaters(c,T,y,n,seed){for(let i=0;i<n;i++){const x=rnd(i+seed)*W,yy=y+rnd(i*3+seed)*180+Math.sin(T*3+i)*4;if(i%4==0)mallow(c,x,yy,24,.2*Math.sin(T*2+i),i%3?'#fff5ee':'#ffdce4');else if(i%4==1)chunk(c,x,yy,30+16*rnd(i),rnd(i)*6,i+seed,1);else lentil(c,x,yy,18,CAND[i%6],0,.6)}}
function victory(c,t){const T=hold(t,2);backdrop(c,300,t,30);sea(c,hold(t,3),800,-20,W+20,K.co,K.coL,7,1);floaters(c,hold(t,3),825,22,3);
 const g=[[250,K.red,1,K.blue],[600,K.green,2,K.pur],[960,K.yel,1,K.red],[1320,K.pur,2,K.or],[1670,K.blue,1,K.green]];
 g.forEach(([x,sc,hat,hc],i)=>{const j=Math.abs(Math.sin(T*6.2+i*1.1));ginger(c,{x,y:985-j*85,s:1.3,sq:j<.2?.1:0,scarf:sc,hat,hatc:hc,aL:2.3+.35*Math.sin(T*12+i),aR:2.3-.35*Math.sin(T*12+i),lL:.15+j*.3,lR:.15+j*.3,eye:'happy',mouth:'open',flap:j})});
 wall(c,-20,W+20,890,220);crenels(c,-20,W+20,890,1.25);
 for(let i=0;i<46;i++){const x=rnd(i+20)*W+Math.sin(T*2+i)*20,y=((rnd(i+60)*1200+T*(210+170*rnd(i)))%1250)-60;lentil(c,x,y,10+9*rnd(i),CAND[i%6],T*4+i)}
 flakes(c,t);const a=ss(.7,1.5,t);
 for(const [s,y,z] of [[SK.greet||'Happy holidays to all cookie chompers',210,78],['Fort Crumble',330,100]]){c.save();c.globalAlpha=a;c.font=`${z}px HelvB`;c.textAlign='center';c.lineJoin='round';c.strokeStyle='#fffdf7';c.lineWidth=20;c.strokeText(s,W/2,y);c.fillStyle='#8c1730';c.fillText(s,W/2,y);c.restore()}}
const CH=.5;// chomp period
function feast(c,t){const T=hold(t,2),n=Math.floor(T/CH),u=(T%CH)/CH;backdrop(c,1100,t,60);plain(c,500,800);
 tree(c,180,850,.9);lolly(c,1760,850,1.2,K.green);
 // wreckage behind
 at(c,1600,900,.5,.62,()=>{S(c,c=>c.roundRect(-240,-110,480,220,110),'#e8bd80',{lw:9,sh:[['#cf9a5c',c=>c.rect(-300,30,600,120)]]});S(c,circ(-130,0,110),'#f0cb90',{lw:8});S(c,circ(-130,0,60),null,{lw:7,line:'#c48b4c'});S(c,circ(-130,0,32),'#d9483f',{lw:7})});
 at(c,330,900,-.22,1.1,()=>{S(c,poly([[-190,20],[-170,-170],[-60,-250],[-20,-190],[40,-215],[90,-90],[130,20]]),K.ck,{lw:7,sh:[[K.ckD,c=>c.rect(30,-300,200,400)]]});S(c,poly([[-120,-150],[-30,-120],[-34,-60],[-116,-66]]),K.yel,{lw:13,line:K.ice});drip(c,[-182,-168],[-60,-256],36,4,2)});mint(c,560,905,88,.5);mint(c,1430,925,70,1.2,K.green);cane(c,1290,870,-.9,1.3);
 // pile
 for(let i=0;i<26;i++)chunk(c,300+i*54+rnd(i)*30,930+rnd(i+8)*70,34+30*rnd(i+1),rnd(i)*6,i+50,i%2);
 const open=u<.5?ss(0,.4,u):1-ss(.5,.68,u),bite=u>=.6?1:0,sd=n%2;const munch=bite?Math.sin(T*50)*.12:0;
 const done=t>6.0;const o=done?.12+.1*Math.abs(Math.sin(T*18)):cl(open+Math.abs(munch));
 const reach=k=>{const mine=(k>0)==(sd==1);if(done)return .12;return mine?(u<.55?ss(0,.45,u):1-ss(.62,1,u)):.06};
 at(c,960,1010,0,1.12,()=>walrus(c,{t:T,open:o,sq:done?Math.abs(Math.sin(T*9))*.5:(u<.5?-.6*open:.9*(1-ss(.6,1,u))),tilt:done?.03*Math.sin(T*9):(sd?.05:-.05)*(u<.55?1:.4),armL:reach(-1),armR:reach(1),food:(k,h,a)=>{const mine=(k>0)==(sd==1);if(mine&&u>.58&&!done)return;chunk(c,h[0]-k*46,h[1]-26,64,k*.4+n,n+k+9,1);lentil(c,h[0]-k*62,h[1]-44,14,CAND[(n+k+6)%6]);lentil(c,h[0]-k*30,h[1]-6,12,CAND[(n+k+3)%6])}}));
 // crumbs burst each chomp
 if(!done)for(let m=Math.max(0,n-2);m<=n;m++){const v=T-(m*CH+CH*.58);if(v<0||v>1.1)continue;for(let k=0;k<20;k++){const a=-Math.PI*rnd(k+m*20),q=(330+620*rnd(k*3+m));const x=960+Math.cos(a)*q*v*1.25,y=590+Math.sin(a)*q*v+1150*v*v;if(k%3==0)lentil(c,x,y,11+9*rnd(k),CAND[k%6],v*9);else chunk(c,x,y,9+19*rnd(k+m),v*12+k,k+m*3,k%4==1)}
  if(v<.13)for(let k=0;k<10;k++){const a=k/10*TAU;L(c,[[960+Math.cos(a)*400,560+Math.sin(a)*330],[960+Math.cos(a)*520,560+Math.sin(a)*430]],'#fff',14)}}
 // front pile, settling lower as he eats
 for(let i=0;i<30;i++){const y=1010+rnd(i+4)*70+t*3;chunk(c,i*68-10+rnd(i)*30,y,38+30*rnd(i+2),rnd(i)*6,i+90,i%2);lentil(c,i*66+20*rnd(i),y-26+30*rnd(i+7),19,CAND[i%6],rnd(i))}
 // party confetti
 for(let i=0;i<30;i++){const y=((rnd(i+60)*1200+T*(150+110*rnd(i)))%1200)-60;at(c,rnd(i+20)*W+Math.sin(T*3+i)*26,y,T*4+i,1,()=>{c.fillStyle=CAND[i%6];c.fillRect(-10,-5,20,10)},Math.cos(T*6+i))}
 flakes(c,t,24)}
const tmp=createCanvas(480,270),tc=tmp.getContext('2d'),full=createCanvas(W,H),fc=full.getContext('2d');
function blur(c,fn,t,r){if(r<.4){fn(c,t);return}fc.clearRect(0,0,W,H);fn(fc,t);if(r<7){c.filter=`blur(${r}px)`;c.drawImage(full,-10,-10,W+20,H+20);c.filter='none'}else{tc.filter=`blur(${r/4}px)`;tc.imageSmoothingQuality='high';tc.drawImage(full,-6,-6,492,282);tc.filter='none';c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(tmp,-12,-12,W+24,H+24)}}
const SC={
 a:[11.2,(c,t)=>{if(t<4.0)caption(c,t);else{wide(c,t-4.0);const a=1-ss(4.0,5.3,t);if(a>0){c.globalAlpha=a;fc.globalAlpha=1;caption(fc,t);c.drawImage(full,0,0);c.globalAlpha=1}}}],
 b:[4.6,hero],c:[2.75,gun],d:[4.1,rampart],e:[2.5,lever],f:[2.1,gate],g:[3.25,flood],h:[4.2,soggy],
 i:[15.2,(c,t)=>{ // victory 0-6.6 blurs, feast from 5.9 sharpens, iris
  if(t<7.2)blur(c,victory,t,ss(5.7,7.4,t)*46);
  else{const a=ss(7.2,7.9,t);blur(c,feast,t-7.2,46*(1-ss(7.4,8.5,t)));if(a<1){const s=createCanvas(W,H),k=s.getContext('2d');blur(k,victory,t,44);c.globalAlpha=1-a;c.drawImage(s,0,0);c.globalAlpha=1}}
  if(t>13.2){const r=t<13.9?lerp(1250,330,eo(13.2,13.9,t)):t<14.35?330:lerp(330,0,ei(14.35,14.7,t));c.fillStyle='#000';c.beginPath();c.rect(0,0,W,H);if(r>0)c.arc(960,560,r,0,TAU,true);c.fill()}}]};
module.exports={SC,SH,HIT,B:[B1,B2,B3],CH};
if(require.main===module){const [,,mode,...a]=process.argv;const cv=createCanvas(W,H),c=cv.getContext('2d');const draw=(k,t)=>{c.reset?c.reset():0;c.fillStyle='#fff';c.fillRect(0,0,W,H);SC[k][1](c,t)};
 if(mode=='still'){const n=a.length,cols=3,o=createCanvas(640*cols,360*Math.ceil(n/cols)),x=o.getContext('2d');a.slice(1).forEach((q,i)=>{const k=q[0],t=+q.slice(1);draw(k,t);x.drawImage(cv,(i%cols)*640,Math.floor(i/cols)*360,640,360)});fs.writeFileSync(a[0],o.toBuffer('image/jpeg',88))}
 else (async()=>{for(const k of a){const N=Math.round(SC[k][0]*24);const f=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r','24','-i','-','-c:v','libx264','-crf','17','-preset','veryfast','-tune','animation','-pix_fmt','yuv420p','-threads','1',`${k}.tmp.mp4`],{stdio:['pipe','inherit','inherit']});
  for(let i=0;i<N;i++){draw(k,i/24);const b=Buffer.from(c.getImageData(0,0,W,H).data.buffer);if(!f.stdin.write(b))await new Promise(r=>f.stdin.once('drain',r))}f.stdin.end();const code=await new Promise(r=>f.on('close',r));if(code)process.exit(1);fs.renameSync(`${k}.tmp.mp4`,`${k}.mp4`);console.log(k,N)}})()}
