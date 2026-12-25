/* Fort Crumble vector art: everything is drawn in code on a 2D canvas. */
const W=1920,H=1080,TAU=Math.PI*2;
const K={line:'#4b2512',ck:'#cd8644',ckD:'#a8642f',ckL:'#e3a563',ice:'#fffdf7',iceD:'#cfe2f0',iceL:'#a9c4da',
 snow:'#fdfaf4',snow2:'#dcebf6',snow3:'#bcd8ec',co:'#7d4426',coL:'#a2623d',coD:'#59301b',foam:'#e9c7a2',red:'#e0314b',redD:'#ae1f3a',green:'#2fa866',greenD:'#1f7d4e',yel:'#f8c630',blue:'#3a8fdb',or:'#f48437',pur:'#9a5fd0',pink:'#ff9fc4'};
let SK={};// the skin being worn; skins.js fills it, and an empty one is plain winter
const CAND=[K.red,K.green,K.yel,K.blue,K.or,K.pur];
const rnd=n=>{let x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,t)=>a+(b-a)*t;
const ss=(a,b,t)=>{t=cl((t-a)/(b-a));return t*t*(3-2*t)};
const eo=(a,b,t)=>{t=cl((t-a)/(b-a));return 1-(1-t)**3};
const ei=(a,b,t)=>{t=cl((t-a)/(b-a));return t*t*t};
const back=(a,b,t)=>{t=cl((t-a)/(b-a))-1;return t*t*(2.7*t+1.7)+1};
const hold=(t,n)=>Math.floor(t*24/n+1e-6)*n/24;
const poly=p=>c=>{p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath()};
const blob=p=>c=>{const n=p.length;const m=i=>[(p[i%n][0]+p[(i+1)%n][0])/2,(p[i%n][1]+p[(i+1)%n][1])/2];let a=m(0);c.moveTo(a[0],a[1]);for(let i=1;i<=n;i++){const q=p[i%n],b=m(i);c.quadraticCurveTo(q[0],q[1],b[0],b[1])}c.closePath()};
const circ=(x,y,r,ry)=>c=>c.ellipse(x,y,Math.max(.1,r),Math.max(.1,ry??r),0,0,TAU);
function S(c,path,fill,o={}){c.beginPath();path(c);if(fill){c.fillStyle=fill;c.fill()}
 if(o.sh){c.save();c.clip();for(const [col,p] of o.sh){c.beginPath();p(c);c.fillStyle=col;c.fill()}c.restore();c.beginPath();path(c)}
 if(o.lw!==0){c.strokeStyle=o.line||K.line;c.lineWidth=o.lw||6;c.lineJoin='round';c.lineCap='round';c.stroke()}}
const at=(c,x,y,r,s,f,sy)=>{c.save();c.translate(x,y);if(r)c.rotate(r);if(s!==undefined)c.scale(s,sy??s);f();c.restore()};
function L(c,pts,col,w){c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()}
// icing with drips from a to b
function drip(c,a,b,h,n,seed=1,lw=5){const p=(u,v)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)+v];
 S(c,c=>{let q=p(0,-h*.45);c.moveTo(...q);q=p(1,-h*.45);c.lineTo(...q);for(let i=n;i>0;i--){const d=h*(.35+.75*rnd(seed+i)),u1=i/n,u0=(i-1)/n;let q0=p(u1,h*.12);c.lineTo(...q0);const A=p(u1-.01/n,d),B=p(u0+.01/n,d),E=p(u0,h*.12);c.bezierCurveTo(A[0],A[1]+h*.2,B[0],B[1]+h*.2,E[0],E[1])}c.closePath()},K.ice,{lw,line:K.iceL})}
function gum(c,x,y,r,col,lw=4){at(c,x,y,0,1,()=>{S(c,c=>{c.moveTo(-r,0);c.bezierCurveTo(-r*.95,-r*1.7,r*.95,-r*1.7,r,0);c.quadraticCurveTo(0,r*.35,-r,0)},col,{lw,sh:[['rgba(60,0,60,.22)',c=>{c.moveTo(r*.15,-r*1.6);c.quadraticCurveTo(r*.7,-r*.5,r*.1,r*.5);c.lineTo(r*2,r);c.lineTo(r*2,-r*2)}]]});
 c.fillStyle='rgba(255,255,255,.8)';for(const [a,b] of [[-.5,-.5],[-.25,-.95],[.1,-.6],[-.1,-.2],[.45,-.35]]){c.beginPath();c.arc(a*r,b*r,r*.075,0,TAU);c.fill()}})}
function mint(c,x,y,r,rot,col=K.red,lw=5){at(c,x,y,rot,1,()=>{S(c,circ(0,0,r),K.ice,{lw:0});c.fillStyle=col;for(let i=0;i<6;i++){const a=i*TAU/6;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(r*.6*Math.cos(a-.5),r*.6*Math.sin(a-.5),r*Math.cos(a),r*Math.sin(a));c.arc(0,0,r,a,a+TAU/12);c.quadraticCurveTo(r*.6*Math.cos(a+.02),r*.6*Math.sin(a+.02),0,0);c.fill()}S(c,circ(0,0,r),null,{lw})})}
function cane(c,x,y,rot,s,col=K.red){at(c,x,y,rot,s,()=>{const p=c=>{c.beginPath();c.moveTo(75,0);c.lineTo(-45,0);c.arc(-45,-30,30,Math.PI/2,Math.PI*1.45)};
 c.lineCap='round';p(c);c.strokeStyle=K.line;c.lineWidth=32;c.stroke();p(c);c.strokeStyle=K.ice;c.lineWidth=22;c.stroke();c.lineCap='butt';p(c);c.setLineDash([14,16]);c.strokeStyle=col;c.stroke();c.setLineDash([])})}
function lentil(c,x,y,r,col,rot=0,sq=.75){at(c,x,y,rot,1,()=>{S(c,circ(0,0,r,r*sq),col,{lw:Math.max(2,r*.16),sh:[['rgba(40,0,40,.2)',circ(r*.35,r*.35,r,r*sq)]].slice(0,0)});c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(-r*.32,-r*.32*sq,r*.28,r*.15,-.5,0,TAU);c.fill()})}
function mallow(c,x,y,r,rot=0,col='#fff5ee'){at(c,x,y,rot,1,()=>S(c,c=>c.roundRect(-r,-r*.8,r*2,r*1.6,r*.5),col,{lw:4,line:'#a07a6a',sh:[['rgba(190,120,130,.25)',c=>c.rect(-r,r*.25,r*2,r)]]}))}
function chunk(c,x,y,r,rot,seed,ice){const n=5+Math.floor(rnd(seed)*3),p=[];for(let i=0;i<n;i++){const a=i/n*TAU,q=r*(.65+.5*rnd(seed+i*3.3));p.push([Math.cos(a)*q,Math.sin(a)*q])}
 at(c,x,y,rot,1,()=>{S(c,poly(p.map(q=>[q[0]+r*.12,q[1]+r*.16])),K.ckD,{lw:4});S(c,poly(p),K.ck,{lw:4,sh:[[K.ckL,c=>c.ellipse(-r*.4,-r*.4,r*.6,r*.35,.4,0,TAU)]]});if(ice)L(c,[p[0],p[1],p[2]].map(q=>[q[0]*.72,q[1]*.72]),K.ice,r*.2);c.fillStyle=K.ckD;for(let i=0;i<3;i++){c.beginPath();c.arc((rnd(seed+i)-.5)*r*.8,(rnd(seed+i+9)-.5)*r*.8,r*.06,0,TAU);c.fill()}})}
function puff(c,x,y,r,seed,a=1){if(r<2)return;c.save();c.globalAlpha*=a;const b=[[0,0,1],[-.8,.25,.65],[.8,.3,.7],[-.35,-.55,.6],[.45,-.5,.62]];c.fillStyle=K.snow3;for(const q of b){c.beginPath();c.arc(x+q[0]*r+r*.12,y+q[1]*r+r*.16,r*q[2]*(.9+.2*rnd(seed+q[0])),0,TAU);c.fill()}c.fillStyle='#ffffff';for(const q of b){c.beginPath();c.arc(x+q[0]*r,y+q[1]*r,r*q[2]*(.85+.2*rnd(seed+q[0])),0,TAU);c.fill()}c.restore()}
// trail of puffs: emitter at rate, drift velocity
function trail(c,t,x,y,o){const rate=o.rate||8,life=o.life||.9;for(let k=Math.floor((t-life)*rate);k<=t*rate;k++){const te=k/rate;if(te<(o.t0??-99)||te>(o.t1??1e9))continue;const a=(t-te)/life;if(a<0||a>1)continue;const px=(typeof x==='function'?x(te):x),py=(typeof y==='function'?y(te):y);puff(c,px+(o.vx||0)*a+(rnd(k)-.5)*(o.sp||30),py-(o.up||60)*a*(.6+.8*rnd(k+5)),(o.r||30)*(.5+a)*(.7+.6*rnd(k+2))*(a>.7?(1-a)/.3:1),k)}}
function burst(c,x,y,r,n,col,rot=0,k=.55){c.beginPath();for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n,q=i%2?r*k:r*(.85+.3*rnd(i));c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fillStyle=col;c.fill()}
function sky(c,sx=1500,sy=190){const b=SK.sky||['#54bde8','#6cc9ec','#88d5f0','#a6e1f3','#c5ecf5','#e2f5f4'];b.forEach((k,i)=>{c.fillStyle=k;c.beginPath();const y=i*120-10;if(i==0){c.rect(0,0,W,H)}else{c.moveTo(0,y);c.quadraticCurveTo(W*.5,y-70,W,y);c.lineTo(W,H);c.lineTo(0,H)}c.fill()});
 if(SK.sun){SK.sun(c,sx,sy);return}
 for(const [r,a] of [[230,.25],[165,.4],[105,1]]){c.fillStyle=`rgba(255,250,214,${a})`;c.beginPath();c.arc(sx,sy,r,0,TAU);c.fill()}}
function cloud(c,x,y,s){at(c,x,y,0,s,()=>{for(const [dx,dy,k] of [[8,12,SK.cloud?SK.cloud[1]:'#d3ecf6'],[0,0,SK.cloud?SK.cloud[0]:'#ffffff']]){c.fillStyle=k;for(const q of [[0,0,60],[70,-25,75],[150,0,60],[-60,18,38],[210,18,36]]){c.beginPath();c.arc(q[0]+dx,q[1]+dy,q[2],0,TAU);c.fill()}c.fillRect(-60+dx,10+dy,270,46)}})}
// swirled frosting peak
function peak(c,x,y,w,h,col=K.ice,sh='#c7e1f1'){const alt=col!==K.ice;if(SK.peak){SK.peak(c,x,y,w,h,alt);return}if(SK.peaks)[col,sh]=SK.peaks[alt?1:0];for(let i=0;i<4;i++){const u=i/4,ww=w*(1-u*.82),yy=y-h*u,hh=h*.34;S(c,c=>{c.moveTo(x-ww/2,yy);c.bezierCurveTo(x-ww*.62,yy-hh*.9,x-ww*.2,yy-hh*1.1,x+(i==3?ww*.35:0),yy-hh*(i==3?1.9:1.05));c.bezierCurveTo(x+ww*.4,yy-hh,x+ww*.62,yy-hh*.6,x+ww/2,yy);c.quadraticCurveTo(x,yy+hh*.35,x-ww/2,yy)},col,{lw:0,sh:[[sh,c=>{c.moveTo(x+ww*.12,yy-hh*2);c.quadraticCurveTo(x+ww*.3,yy-hh*.3,x-ww*.1,yy+hh);c.lineTo(x+ww,yy+hh);c.lineTo(x+ww,yy-hh*2)}]]})}}
function hills(c,off,y,amp,wl,col,seed=0){c.fillStyle=col;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=24){const u=(x+off)/wl;c.lineTo(x,y-amp*(Math.sin(u+seed)+.45*Math.sin(u*2.3+seed*2)))}c.lineTo(W,H);c.fill()}
function tree(c,x,y,s,k=0){if(SK.tree){SK.tree(c,x,y,s);return}at(c,x,y,0,s,()=>{c.fillStyle='rgba(120,175,215,.45)';c.beginPath();c.ellipse(70,4,120,16,0,0,TAU);c.fill();S(c,c=>c.rect(-14,-40,28,44),K.ckD,{lw:5});for(let i=0;i<3;i++){const w=110-i*28,yy=-30-i*62;S(c,blob([[-w,yy],[-w*.4,yy-60],[0,yy-112],[w*.4,yy-60],[w,yy],[0,yy+14]]),K.green,{lw:5,line:'#17573a',sh:[[K.greenD,c=>{c.moveTo(12,yy-130);c.lineTo(24,yy+30);c.lineTo(w+30,yy+30);c.lineTo(w,yy-130)}]]});L(c,[[-w*.68,yy-5],[-w*.35,yy-16],[0,yy-4],[w*.35,yy-16],[w*.68,yy-5]],K.ice,11)}
 lentil(c,-30,-58,10,K.red);lentil(c,24,-104,10,K.yel);lentil(c,-10,-150,9,K.blue);gum(c,0,-228,14,K.yel,3)})}
function lolly(c,x,y,s,col){at(c,x,y,0,s,()=>{S(c,c=>c.rect(-6,-150,12,152),K.ice,{lw:4,line:'#9bb3c6'});mint(c,0,-180,46,.4,col)})}
function sparkle(c,t,n,y0,y1,seed=0){c.fillStyle='#fff';const f=Math.floor(t*8);for(let i=0;i<n;i++){const p=(f+Math.floor(rnd(i+seed)*12))%12;if(p>3)continue;const r=[5,11,14,7][p],x=rnd(i*2.3+seed)*W,y=lerp(y0,y1,rnd(i*5.1+seed));c.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,q=k%2?r*.25:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.fill()}}
function flakes(c,t,n=40){c.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<n;i++){const s=.4+rnd(i)*.9,x=((rnd(i+7)*2100-t*60*s+Math.sin(t*1.3+i)*25)%2000+2000)%2000-40,y=(rnd(i+3)*1100+t*95*s)%1120-20;if(SK.flake)SK.flake(c,x,y,3+3*s,i,t);else{c.beginPath();c.arc(x,y,3+3*s,0,TAU);c.fill()}}}

/* ---- rolling-pin steamroller, faces left. ground y=0 ---- */
function cannon(c,rec=0,ang=0){at(c,0,0,ang,1,()=>{
 S(c,circ(20,34,34),K.ckD);at(c,rec*34,0,0,1,()=>{
 S(c,c=>{c.moveTo(-20,-34);c.bezierCurveTo(50,-62-rec*18,120,-44,150,-14);c.lineTo(190,-34);c.lineTo(182,0);c.lineTo(192,32);c.lineTo(150,14);c.bezierCurveTo(120,44,50,62+rec*18,-20,34);c.closePath()},'#f3ede0',{sh:[['#ff9db1',c=>{for(let i=0;i<4;i++)c.rect(6+i*42,-90,17,180)}],['rgba(80,40,90,.2)',c=>c.rect(-40,12,260,80)]]});
 S(c,c=>c.roundRect(143,-20,18,40,8),K.red);
 S(c,poly([[-14,-38],[-96,-20],[-86,-11],[-98,-4],[-86,4],[-98,12],[-88,20],[-14,38]]),'#c3d2df',{sh:[['#eef5fa',c=>c.rect(-110,-26,120,12)],['#8ea5b9',c=>c.rect(-110,12,120,40)]]})})})}
function machine(c,o){const t=o.t||0,s=o.sog||0,roll=o.roll||0,bob=o.bob||0;
 const P=(x,y)=>[x+s*(26*Math.sin(y*.012+t*3)+ (x-80)*.10*(1-Math.abs(y)/480)),y*(1-.2*s*cl(-y/400))+s*18*Math.sin(x*.02+t*2)*cl(-y/300)+bob*cl(-y/60)];
 const D=[-105,-58],q=(x,y,d=0)=>{const a=P(x,y);return [a[0]+D[0]*d,a[1]+D[1]*d]};
 if(!o.noshadow){c.fillStyle='rgba(110,170,215,.5)';c.beginPath();c.ellipse(130,6,480,34,0,0,TAU);c.fill()}
 // far wheel, wheels
 mint(c,230+D[0]*.8,-78+D[1]*.8,74,-roll,K.redD);
 // pin (far handle, drum)
 const A=[-270,-152+bob*.3],R=146,B=[A[0]+D[0]*1.5,A[1]+D[1]*1.5];
 const st=(a,b,w,col)=>L(c,[a,b],col,w);
 const fh=[B[0]-78,B[1]-43];st(B,fh,66,K.line);st(B,fh,54,'#d9483f');
 st(A,B,R*2+12,K.line);st(A,B,R*2,'#e8bd80');
 c.save();c.beginPath();c.lineWidth=1;const nn=Math.atan2(D[1],D[0]);c.arc(A[0],A[1],R,nn-Math.PI/2+Math.PI,nn-Math.PI/2+Math.PI+Math.PI,true);c.arc(B[0],B[1],R,nn-Math.PI/2,nn+Math.PI/2,false);c.closePath();c.restore();
 for(let i=0;i<14;i++){const a=i*TAU/14-roll,w=(i%3?6:13);const x=Math.cos(a),y=Math.sin(a);const n=[D[1],-D[0]];const vis=(x*D[0]+y*D[1]);if(vis<-6)continue;/*front half only*/const e=[A[0]+x*(R-6),A[1]+y*(R-6)],f=[B[0]+x*(R-6),B[1]+y*(R-6)];}
 // surface grain: clip to capsule minus near cap
 c.save();c.beginPath();{const l=Math.hypot(...D),nx=-D[1]/l*R,ny=D[0]/l*R;c.moveTo(A[0]+nx,A[1]+ny);c.lineTo(B[0]+nx,B[1]+ny);c.arc(B[0],B[1],R,Math.atan2(ny,nx),Math.atan2(-ny,-nx),true);c.lineTo(A[0]-nx,A[1]-ny);c.closePath();c.clip();
  c.fillStyle='#f6d9a6';c.beginPath();c.ellipse(A[0]-90,A[1]-150,240,70,.5,0,TAU);c.fill();c.fillStyle='#cf9a5c';c.beginPath();c.ellipse(A[0]-60,A[1]+110,300,75,.5,0,TAU);c.fill();
  for(let i=0;i<9;i++){const a=((i/9*Math.PI+roll*.5)%Math.PI);const k=-Math.cos(a);const e=[A[0]+nx*k*.97,A[1]+ny*k*.97],f=[B[0]+nx*k*.97,B[1]+ny*k*.97];L(c,[[lerp(e[0],f[0],-.1),lerp(e[1],f[1],-.1)],[lerp(e[0],f[0],i%2?.55:1.3),lerp(e[1],f[1],i%2?.55:1.3)]],i%3?'#c48b4c':'#fff3dc',i%3?6:12)}}
 c.restore();
 S(c,circ(A[0],A[1],R),'#f0cb90',{lw:7,sh:[['#d6a263',c=>c.ellipse(A[0]+50,A[1]+60,R,R*.95,0,0,TAU)],['#f0cb90',circ(A[0]-12,A[1]-14,R*.86)]]});
 for(const k of [.72,.5])S(c,c=>c.arc(A[0],A[1],R*k,roll*-1,roll*-1+4.6),null,{lw:5,line:'#c48b4c'});
 for(let i=0;i<5;i++){const a=i*TAU/5-roll;gum(c,A[0]+Math.cos(a)*112,A[1]+Math.sin(a)*112+8,13,CAND[i],3)}
 // body front face, side, roof
 const y0=-92,y1=-330,yp=-470,x0=-40,x1=390,xm=175;
 S(c,poly([q(x0,y0),q(x0,y1),q(x0,y1,1),q(x0,y0,1)]),K.ckL,{lw:7});
 L(c,[q(x0,y0-14,.15),q(x0,y1+30,.15)],K.ice,8);L(c,[q(x0,y0-14,.85),q(x0,y1+30,.85)],K.ice,8);
 lentil(c,...q(x0,-150,.5),17,K.yel,0,1);lentil(c,...q(x0,-205,.5),17,K.red,0,1);lentil(c,...q(x0,-260,.5),17,K.blue,0,1);
 S(c,poly([q(x0,y0),q(x0,y1),q(xm,yp),q(x1,y1),q(x1,y0)]),K.ck,{lw:7,sh:[[K.ckD,poly([q(x0,y0+20),q(x0,y0-36),q(xm,y0-22),q(x1-60,y0-60),q(x1-40,yp),q(x1+60,yp),q(x1+60,y0+20)])]]});
 // crumbs suggestion
 c.fillStyle=K.ckD;for(let i=0;i<16;i++){const p=q(lerp(x0+20,x1-70,rnd(i+3)),lerp(y0-50,y1,rnd(i+40)));c.beginPath();c.ellipse(p[0],p[1],5,3.5,rnd(i)*3,0,TAU);c.fill()}
 // glaring candy windows
 const wd=(pts,col,hi)=>{S(c,poly(pts.map(p=>q(...p))),K.ice,{lw:20,line:K.ice});S(c,poly(pts.map(p=>q(...p))),col,{lw:5,sh:[[hi,poly(pts.map(p=>q(p[0]-24,p[1]-22)))]]})};
 const al=o.alarm||0;
 if(al){for(const x of [70,215]){const p=q(x,-270);S(c,circ(p[0],p[1],44),K.ice,{lw:16,line:K.ice});S(c,circ(p[0],p[1],42),K.yel,{lw:5});S(c,circ(p[0]-8,p[1]+4,13),K.line,{lw:0})}}
 else{wd([[25,-325],[130,-285],[125,-215],[30,-225]],K.yel,'#ffe58a');wd([[275,-325],[170,-285],[175,-215],[270,-225]],K.yel,'#ffe58a')}
 // grille mouth of icing
 {const m=al?1:0;const a=q(75,-150),b=q(235,-150);S(c,c=>{c.moveTo(...a);c.quadraticCurveTo((a[0]+b[0])/2,a[1]+(m?-60:-26),...b);c.quadraticCurveTo((a[0]+b[0])/2,a[1]+(m?70:22),...a)},K.coD,{lw:9,line:K.ice})}
 // rivets
 for(let i=0;i<6;i++)gum(c,...q(5+i*68,-96),17,CAND[i%6]);
 // soak
 if(s>0){c.save();c.beginPath();poly([q(x0,y0,1),q(x0,y1,1),q(x0,y1),q(xm,yp),q(x1,y1),q(x1,y0)])(c);c.clip();c.fillStyle='rgba(75,35,18,.55)';c.beginPath();const h=y0-s*330;c.moveTo(-300,50);for(let i=0;i<=16;i++)c.lineTo(-200+i*45,h+22*Math.sin(i*1.7+t*4));c.lineTo(600,50);c.fill();c.restore()}
 // roof near and far slope
 S(c,poly([q(x0-34,y1+16),q(xm,yp-22),q(xm,yp-22,1.12),q(x0-34,y1+16,1.12)]),K.ice,{lw:6,line:K.iceL,sh:[['#e4eff7',poly([q(x0-34,y1+16),q(x0+20,y1-20),q(x0+20,y1-20,1.2),q(x0-34,y1+16,1.2)])]]});
 for(let i=0;i<3;i++)for(let j=0;j<2;j++){const u=.22+i*.28;const p=q(lerp(x0-34,xm,u),lerp(y1+16,yp-22,u),.3+j*.45);gum(c,p[0],p[1]+4,15,CAND[(i*2+j)%6],3)}
 drip(c,q(x0-36,y1+18),q(xm,yp-22),40,6,3);drip(c,q(xm,yp-22),q(x1+34,y1+18),40,6,11);
 // chimney
 {const p=q(300,-452);at(c,p[0],p[1],s*.3,1,()=>{S(c,c=>c.rect(-26,-60,52,96),K.ckD);drip(c,[-34,-58],[34,-58],26,3,5)})}
 // cannon on ridge
 {const p=q(xm-10,yp-46,.4);at(c,p[0],p[1],0,.86,()=>cannon(c,o.rec||0,(o.cang??.05)+s*.7))}
 // arm to pin
 const e=q(70,-128);st(e,A,44,K.line);st(e,A,32,K.ckL);L(c,[[lerp(e[0],A[0],.2),lerp(e[1],A[1],.2)],[lerp(e[0],A[0],.72),lerp(e[1],A[1],.72)]],K.ice,8);
 S(c,circ(A[0],A[1],34),'#d9483f',{lw:6});const nh=[A[0]+34,A[1]+30];st(A,nh,60,K.line);st(A,nh,48,'#d9483f');S(c,circ(nh[0],nh[1],24),'#ef6a5c',{lw:0});
 gum(c,e[0],e[1]+10,20,K.green);
 mint(c,85,-66,66,-roll*1.8);mint(c,300,-82,82,-roll*1.5);S(c,circ(300,-82,14),K.yel);S(c,circ(85,-66,12),K.yel)}

/* ---- gingerbread rebel ---- */
function ginger(c,o){const a=Object.assign({x:0,y:0,s:1,aL:.6,aR:.6,bL:0,bR:0,lL:.12,lR:.12,lean:0,sq:0,mouth:'smile',scarf:K.red,hat:0,eye:'dot',look:0,flip:1},o);
 at(c,a.x,a.y,a.lean,a.s*(1+a.sq*.5)*1,()=>{c.scale(a.flip,1);
 const sh=k=>[k*30,-112],hip=k=>[k*20,-52];
 const limb=(p,k,an,len,bend)=>{const m=[p[0]+k*Math.sin(an)*len*.5,p[1]+Math.cos(an)*len*.5],e=[m[0]+k*Math.sin(an+bend)*len*.5,m[1]+Math.cos(an+bend)*len*.5];return [p,m,e]};
 const LA=limb(sh(-1),-1,a.aL,80,a.bL),RA=limb(sh(1),1,a.aR,80,a.bR),LL=limb(hip(-1),-1,a.lL,54,a.kL||0),RL=limb(hip(1),1,a.lR,54,a.kR||0);
 const hd=[a.hx||0,-184+(a.hy||0)];
 for(const [w,col,dx] of [[52,K.line,0],[41,K.ck,0]]){for(const l of [LA,RA,LL,RL])L(c,l,col,w);L(c,[[0,-104],[0,-66]],col,w+38);S(c,circ(hd[0],hd[1],w==52?63:57.5,w==52?58:52.5),col,{lw:0})}
 // cel shade right
 c.save();c.beginPath();c.ellipse(hd[0],hd[1],57,52,0,0,TAU);c.clip();c.fillStyle=K.ckD;c.beginPath();c.rect(-200,-400,400,600);c.ellipse(hd[0]-12,hd[1]-8,58,52,0,0,TAU,true);c.fill('evenodd');c.restore();
 c.save();c.beginPath();c.roundRect(-39,-143,78,118,38);c.clip();c.fillStyle=K.ckD;c.beginPath();c.rect(24,-160,60,160);c.fill();c.restore();
 const cuff=l=>{const [,m,e]=l,d=Math.atan2(e[1]-m[1],e[0]-m[0]),n=[-Math.sin(d)*17,Math.cos(d)*17],p=[lerp(m[0],e[0],.72),lerp(m[1],e[1],.72)];const u=[Math.cos(d)*6,Math.sin(d)*6];L(c,[[p[0]-n[0],p[1]-n[1]],[p[0]-n[0]*.4+u[0],p[1]-n[1]*.4+u[1]],[p[0]+n[0]*.4-u[0],p[1]+n[1]*.4-u[1]],[p[0]+n[0],p[1]+n[1]]],K.ice,7)};[LA,RA,LL,RL].forEach(cuff);
 lentil(c,0,-92,9,K.green,0,1);lentil(c,0,-66,9,K.yel,0,1);
 // scarf
 S(c,c=>c.roundRect(-44,-146,88,25,12),a.scarf,{lw:5});const fl=a.flap||0;S(c,blob([[24,-134],[50,-126],[66+fl*22,-96-fl*30],[56+fl*26,-76-fl*34],[34+fl*16,-92-fl*20],[14,-122]]),a.scarf,{lw:5});
 // face
 const fx=hd[0]+a.look*9,fy=hd[1];c.fillStyle='rgba(240,95,95,.55)';for(const k of[-1,1]){c.beginPath();c.ellipse(fx+k*34,fy+14,11,8,0,0,TAU);c.fill()}
 if(a.eye=='dot')for(const k of[-1,1]){S(c,circ(fx+k*18,fy-5,8,11),'#2d1409',{lw:0});S(c,circ(fx+k*18-2,fy-9,3),'#fff',{lw:0})}
 else if(a.eye=='wide')for(const k of[-1,1]){S(c,circ(fx+k*20,fy-8,15,18),'#fff',{lw:4});S(c,circ(fx+k*20+a.look*5,fy-6,6,7),'#2d1409',{lw:0})}
 else if(a.eye=='happy')for(const k of[-1,1])S(c,c=>c.arc(fx+k*20,fy-2,11,Math.PI*1.1,Math.PI*1.9),null,{lw:6,line:'#2d1409'});
 else if(a.eye=='shut')for(const k of[-1,1])L(c,[[fx+k*28,fy-14],[fx+k*12,fy-6],[fx+k*28,fy+2]],'#2d1409',6);
 if(a.eye!='happy'&&a.brow)for(const k of[-1,1])L(c,[[fx+k*30,fy-28-a.brow*2],[fx+k*11,fy-24+a.brow*6]],K.ice,7);
 if(a.mouth=='smile')S(c,c=>c.arc(fx,fy+10,17,.25,Math.PI-.25),null,{lw:6,line:K.ice});
 else if(a.mouth=='open')S(c,c=>{c.moveTo(fx-19,fy+13);c.quadraticCurveTo(fx,fy+9,fx+19,fy+13);c.quadraticCurveTo(fx+13,fy+40,fx,fy+40);c.quadraticCurveTo(fx-13,fy+40,fx-19,fy+13)},'#5b1520',{lw:5,line:K.ice,sh:[['#f0687d',circ(fx,fy+40,12,9)]]});
 else if(a.mouth=='o')S(c,circ(fx,fy+22,9,11),'#5b1520',{lw:5,line:K.ice});
 else L(c,[[fx-14,fy+22],[fx-5,fy+17],[fx+5,fy+23],[fx+14,fy+18]],K.ice,6);
 // hat
 at(c,hd[0],hd[1],0,1,()=>{const hc=a.hatc||K.blue;if(a.hat&&SK.hat){SK.hat(c,hc,a.hat);return}if(a.hat==1){S(c,c=>{c.moveTo(-50,-26);c.bezierCurveTo(-48,-92,48,-92,50,-26);c.closePath()},hc,{sh:[['rgba(0,0,40,.2)',c=>c.rect(16,-100,60,100)]]});S(c,c=>c.roundRect(-57,-40,114,24,12),K.ice,{line:K.iceL,lw:5});S(c,circ(0,-82,15),K.ice,{line:K.iceL,lw:5})}
  else if(a.hat==2){S(c,c=>{c.moveTo(-54,-24);c.bezierCurveTo(-56,-84,56,-84,54,-24);c.closePath()},K.ice,{line:K.iceL,lw:5});gum(c,0,-64,16,hc);for(const k of[-1,1])lentil(c,k*33,-42,9,k>0?K.green:K.red,0,1)}});
 if(a.post)a.post(LA[2],RA[2])})}

/* ---- fort + mug ---- */
function mug(c,x,y,s,o={}){at(c,x,y,0,s,()=>{const w=250,h=520;
 S(c,c=>c.ellipse(w+30,-300,120,150,0,0,TAU),null,{lw:74});S(c,c=>c.ellipse(w+30,-300,120,150,0,0,TAU),null,{lw:60,line:K.ice});
 const body=c=>{c.moveTo(-w,-h);c.lineTo(-w+14,-20);c.quadraticCurveTo(0,40,w-14,-20);c.lineTo(w,-h);c.closePath()};
 S(c,body,o.col||'#e23a50',{lw:8,sh:[[K.ice,c=>{for(let i=0;i<4;i++){c.moveTo(-300,-430+i*120);c.quadraticCurveTo(0,-370+i*120,300,-430+i*120);c.lineTo(300,-375+i*120);c.quadraticCurveTo(0,-315+i*120,-300,-375+i*120);c.closePath()}}],['rgba(70,20,90,.2)',c=>c.rect(90,-700,300,900)],['rgba(255,255,255,.25)',c=>c.rect(-205,-700,40,900)]]});
 S(c,circ(0,-h,w,58),K.ice,{lw:8});S(c,circ(0,-h+4,w-28,42),K.co,{lw:5,sh:[[K.coL,circ(-40,-h-14,w-60,26)]]});
 mallow(c,-90,-h-12+(o.b||0),36,.2);mallow(c,20,-h+4-(o.b||0),40,-.15,'#ffdce4');mallow(c,120,-h-14+(o.b||0),34,.3);
 if(!o.nogate){S(c,c=>{c.moveTo(-85,14);c.lineTo(-85,-90);c.arc(0,-90,85,Math.PI,0);c.lineTo(85,14);c.closePath()},'#edb765',{lw:16,line:K.ice});S(c,c=>{c.moveTo(-85,14);c.lineTo(-85,-90);c.arc(0,-90,85,Math.PI,0);c.lineTo(85,14);c.closePath()},'#edb765',{lw:6});for(let i=-2;i<3;i++){L(c,[[i*30,-160+Math.abs(i)*22],[i*30,8]],'#b87b35',7)}for(let i=0;i<4;i++)L(c,[[-74,-10-i*36],[74,-10-i*36]],'#b87b35',7)}})}
function steam(c,t,x,y,s){for(let i=0;i<3;i++){const p=[];for(let k=0;k<8;k++)p.push([x+(i-1)*90*s+Math.sin(k*.9+t*2.2+i)*20*s,y-k*26*s]);L(c,p,'rgba(255,255,255,.65)',16*s)}}
function tower(c,x,y,h,col){S(c,c=>c.rect(x-70,y-h,140,h+10),K.ck,{lw:7,sh:[[K.ckD,c=>c.rect(x+22,y-h-10,80,h+40)]]});S(c,c=>{c.moveTo(x-26,y-h+130);c.lineTo(x-26,y-h+80);c.arc(x,y-h+80,26,Math.PI,0);c.lineTo(x+26,y-h+130);c.closePath()},K.yel,{lw:12,line:K.ice});
 S(c,poly([[x-96,y-h+6],[x,y-h-190],[x+96,y-h+6]]),'#eab25f',{lw:7,sh:[['#c98a3d',poly([[x+14,y-h-220],[x+30,y-h+30],[x+120,y-h+30]])]]});c.save();c.beginPath();poly([[x-96,y-h+6],[x,y-h-190],[x+96,y-h+6]])(c);c.clip();for(let i=-6;i<7;i++){L(c,[[x+i*34-80,y-h+20],[x+i*34+60,y-h-200]],'#b87b35',4);L(c,[[x+i*34+80,y-h+20],[x+i*34-60,y-h-200]],'#b87b35',4)}c.restore();drip(c,[x-104,y-h+2],[x+104,y-h+2],38,7,x);gum(c,x,y-h-178,22,col)}
function wall(c,x0,x1,y,h){S(c,c=>c.rect(x0,y,x1-x0,h),K.ck,{lw:7,sh:[[K.ckD,c=>c.rect(x0,y+h-46,x1-x0,60)]]});
 c.save();c.beginPath();c.rect(x0,y,x1-x0,h);c.clip();for(let r=0;r*74<h;r++){L(c,[[x0,y+r*74],[x1,y+r*74]],'#f7e6cf',6);for(let k=0;k*150<x1-x0+150;k++)L(c,[[x0+k*150+(r%2)*75,y+r*74],[x0+k*150+(r%2)*75,y+r*74+74]],'#f7e6cf',6)}c.restore()}
function crenels(c,x0,x1,y,s=1){const n=Math.floor((x1-x0)/(120*s));for(let i=0;i<n;i++){const x=x0+(i+.5)*(x1-x0)/n;S(c,c=>c.roundRect(x-34*s,y-56*s,68*s,62*s,8*s),K.ice,{line:K.iceL,lw:5,sh:[[K.iceD,c=>c.rect(x+12*s,y-80*s,40*s,100*s)]]})}drip(c,[x0-14,y+4],[x1+14,y+4],52*s,Math.round((x1-x0)/70),x0+2)}
function flag(c,x,y,t,col=K.green,em){L(c,[[x,y],[x,y-150]],K.line,14);L(c,[[x,y],[x,y-150]],K.ice,7);const f=u=>Math.sin(t*9-u*3)*12*u;S(c,c=>{c.moveTo(x+4,y-150);for(let i=1;i<=6;i++)c.lineTo(x+i*20,y-150+f(i/6));for(let i=6;i>=0;i--)c.lineTo(x+4+i*20,y-78+f(i/6));c.closePath()},col,{lw:5});const hx=x+64,hy=y-114+f(.5);
 if(em==='cane')cane(c,hx-4,hy+12,-.95,.62);
 else if(em==='flake')for(let i=0;i<3;i++)at(c,hx,hy,i*Math.PI/3+.52,1,()=>{for(const [k,w] of[[K.line,13],['#fff',7]]){L(c,[[-29,0],[29,0]],k,w);for(const q of[-1,1])L(c,[[q*26,-10],[q*17,0],[q*26,10]],k,w-1)}});
 else S(c,c=>{c.moveTo(hx,hy+20);c.bezierCurveTo(hx-38,hy-10,hx-14,hy-32,hx,hy-12);c.bezierCurveTo(hx+14,hy-32,hx+38,hy-10,hx,hy+20)},K.ckL,{lw:4})}
function fort(c,x,y,s,t){at(c,x,y,0,s,()=>{mug(c,560,-150,1.05,{b:Math.sin(t*2)*4});steam(c,t,560,-770,1);tower(c,110,0,470,K.red);tower(c,980,0,430,K.pur);wall(c,150,940,-250,260);crenels(c,150,940,-250);
 S(c,c=>{c.moveTo(450,10);c.lineTo(450,-90);c.arc(545,-90,95,Math.PI,0);c.lineTo(640,10);c.closePath()},'#8c4f25',{lw:18,line:K.ice});S(c,c=>{c.moveTo(450,10);c.lineTo(450,-90);c.arc(545,-90,95,Math.PI,0);c.lineTo(640,10);c.closePath()},null,{lw:6});L(c,[[545,-180],[545,6]],K.line,5);lentil(c,522,-70,10,K.yel,0,1);lentil(c,568,-70,10,K.yel,0,1);
 flag(c,980,-640,t);for(let i=0;i<5;i++){gum(c,205+i*48,6,22,CAND[i]);gum(c,690+i*48,6,22,CAND[(i+3)%6])};SK.fort?.(c,t,0)})}

/* ---- cotton-candy walrus ---- */
function walrus(c,o){const {t=0,open=.5,sq=0,armL=0,armR=0,tilt=0}=o;const P1='#ffa9cf',P2='#f07fb2',P3='#ffcfe4',PL='#a53a78';
 const fluff=(x,y,rx,ry,n,ph)=>c=>{for(let i=0;i<n;i++){const a=i/n*TAU+ph,a2=(i+1)/n*TAU+ph,m=(a+a2)/2;if(!i)c.moveTo(x+Math.cos(a)*rx,y+Math.sin(a)*ry);c.quadraticCurveTo(x+Math.cos(m)*rx*1.17,y+Math.sin(m)*ry*1.17,x+Math.cos(a2)*rx,y+Math.sin(a2)*ry)}c.closePath()};
 const curl=(x,y,r,d=1)=>S(c,c=>{for(let i=0;i<=18;i++){const a=i*.42*d,q=r*(1-i/22);c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}},null,{lw:9,line:P2});
 at(c,0,0,0,1+sq*.05+(o.fat||0),()=>{const wob=Math.sin(t*24)*.012;
 // tail flippers
 S(c,blob([[430,-60],[560,-150],[660,-120],[600,-50],[680,10],[560,30],[430,10]]),P2,{lw:8,line:PL});
 S(c,fluff(40,-210,430,250,17,.1+wob),P1,{lw:9,line:PL,sh:[[P2,c=>{c.rect(-700,-800,1500,1100);c.ellipse(-20,-255,430,250,0,0,TAU,true)}]]});S(c,circ(20,-120,250,130),P3,{lw:0});
 curl(330,-250,44);curl(-300,-210,40,-1);curl(270,-110,30,-1);
 },1-sq*.06);
 at(c,0,-440+sq*22,tilt,1,()=>{
 S(c,fluff(0,0,290,235,14,.2),P1,{lw:9,line:PL,sh:[[P2,c=>{c.rect(-600,-600,1200,1200);c.ellipse(-26,-24,292,232,0,0,TAU,true)}]]});curl(205,-90,36);curl(-215,-80,30,-1);
 // eyes happy
 for(const k of[-1,1]){const E='#4d1638';
  if(o.eyes==='wide'){S(c,circ(k*98,-74,44,50),'#fff',{lw:10,line:E});S(c,circ(k*98-k*10,-70,17,20),E,{lw:0});S(c,circ(k*98-k*10-6,-79,6),'#fff',{lw:0})}
  else if(o.eyes==='spiral'){S(c,circ(k*98,-74,48,52),'#fff',{lw:10,line:E});S(c,c=>{for(let i=0;i<24;i++){const a=i*.62+t*14*k,r=i*1.65;c.lineTo(k*98+Math.cos(a)*r,-74+Math.sin(a)*r)}},null,{lw:8,line:E})}
  else if(o.eyes==='sad'){S(c,circ(k*98,-66,15,18),E,{lw:0});L(c,[[k*138,-98],[k*66,-120]],E,13)}
  else S(c,c=>c.arc(k*98,-62,38,Math.PI*1.08,Math.PI*1.92),null,{lw:15,line:E});c.fillStyle='#ff6f9f';c.beginPath();c.ellipse(k*205,20,38*(1+(o.puffy||0)),25*(1+(o.puffy||0)*1.4),0,0,TAU);c.fill()}
 // mouth
 const o2=open*120;S(c,c=>{c.moveTo(-122,58);c.quadraticCurveTo(0,40,122,58);c.bezierCurveTo(118,90+o2*1.3,-118,90+o2*1.3,-122,58)},'#6d1238',{lw:9,line:PL,sh:[['#ff7d92',circ(0,100+o2*.95,78,42)]]});
 // tusks
 for(const k of[-1,1]){at(c,k*92,72,0,1,()=>{const tk=c=>{c.moveTo(-28,0);c.quadraticCurveTo(-26,90,k*-16,152);c.quadraticCurveTo(32,90,28,0);c.closePath()};S(c,tk,K.ice,{lw:7,sh:[[K.red,c=>{for(let i=0;i<5;i++){c.moveTo(-50,8+i*36);c.lineTo(50,-14+i*36);c.lineTo(50,4+i*36);c.lineTo(-50,26+i*36);c.closePath()}}]]})})}
 // muzzle
 for(const k of[-1,1]){const pu=(1-open)*10;S(c,circ(k*72,40-open*12,92+pu,66),P3,{lw:8,line:PL});c.fillStyle='#c95a92';for(const p of[[-20,-10],[14,-22],[34,8],[-4,14]]){c.beginPath();c.arc(k*(78+p[0]),40-open*12+p[1],6,0,TAU);c.fill()}for(let i=0;i<3;i++)L(c,[[k*140,34+i*16-open*12],[k*(215+i*4),18+i*30-open*22]],'#fff',6)}
 S(c,blob([[-46,-28],[0,-40],[46,-28],[28,8],[0,18],[-28,8]]),'#8a2c63',{lw:6,line:'#4d1638',sh:[['#c95a92',circ(-12,-22,16,7)]]});
 // party hat
 at(c,60,-205,.24+tilt*1.5,1,()=>{if(SK.walrusHat&&!o.badge){SK.walrusHat(c,t);return}S(c,poly([[-92,14],[0,-205],[92,14]]),K.yel,{lw:8,sh:[[K.blue,c=>{for(let i=0;i<4;i++){c.moveTo(-140,-10-i*62);c.lineTo(140,-60-i*62);c.lineTo(140,-34-i*62);c.lineTo(-140,16-i*62);c.closePath()}}],['rgba(80,0,60,.18)',c=>c.rect(22,-250,100,300)]]});for(let i=0;i<6;i++)S(c,circ(-80+i*32,16,20),K.ice,{lw:5,line:K.iceL});if(o.badge){S(c,circ(0,-58,50),K.ice,{lw:7});c.font='58px "Titan One",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=K.red;c.fillText(o.badge,0,-55)}S(c,fluff(0,-212,30,30,8,t),K.red,{lw:6})})});
 // flippers with cookie
 for(const [k,a] of[[-1,armL],[1,armR]]){const h=[lerp(k*330,k*150,a),lerp(-190,-330,a)],sh=[k*330,-300];L(c,[sh,[k*430,lerp(-210,-240,a)],h],PL,112);L(c,[sh,[k*430,lerp(-210,-240,a)],h],P1,95);if(a>=0){if(o.food)o.food(k,h,a);L(c,[[h[0]-k*4,h[1]+8],[h[0]+k*46,h[1]+18]],PL,84);L(c,[[h[0]-k*4,h[1]+8],[h[0]+k*50,h[1]+18]],P1,68)}}}
