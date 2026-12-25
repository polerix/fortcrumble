/* Seasonal skins. Each one dresses the same game, and tools/film/render.sh puts the same clothes on the film.
   A skin may set any of these; anything left out stays plain winter:
   K      colours to swap in art.js (snow, snow2, snow3, green, co ...). Never change K.red or K.blue: they are the teams.
   sky    six colours, top to bottom       sun(c,x,y)   draws the sun or moon
   cloud  [light, shade]                   peaks        [[main, shade], [alternate, shade]]
   peak(c,x,y,w,h,alt)  a whole new hill   tree(c,x,y,s)  film scenery
   cake   eight layer colours              top          [ground surface, edge line]
   flake(c,x,y,r,i,t)   what falls         air(c,t,x0,x1) moving sky behind everything, stage is 720 high
   hat(c,colour,kind)   head centre at 0,0, brim near y -30, about 52 either side
   walrusHat(c,t)       brim near y 14, about 90 either side, up to y -210
   moose(c,t)           head space, crown near 34,-56, nose near 130,16
   fort(c,t,side)       castle trim, 1080 wide, ground at 0, wall top -250, towers at 110 and 980
   banner [words, ribbon, tails]           tune         see tuneChip in game.js
   film, poster         file names         open, greet  words in the film
   when(d)              true in season     swatch       [sky, ground, dots...] for the menu */
const K0={...K},INK='#4b2512';
function putOn(q){Object.assign(K,K0,q.K||{});SK=q.id==='winter'?{}:q}
const md=(d,m1,d1,m2,d2)=>{const v=(d.getMonth()+1)*100+d.getDate();return v>=m1*100+d1&&v<=m2*100+d2};
// the week that ends on the nth given weekday of a month (0 is Sunday)
const weekTo=(d,month,nth)=>{const f=new Date(d.getFullYear(),month-1,1,12),day=1+(7-f.getDay())%7+(nth-1)*7,end=new Date(d.getFullYear(),month-1,day,12),gap=Math.round((end-d)/864e5);return gap>=0&&gap<7};
const starDots=(c,n,seed,y1=430)=>{c.fillStyle='#fff';for(let i=0;i<n;i++){const r=1.6+2.6*rnd(i+seed);c.globalAlpha=.45+.55*rnd(i*3+seed);c.beginPath();c.arc(rnd(i*2.1+seed)*1920,rnd(i*5.3+seed)*y1,r,0,TAU);c.fill()}c.globalAlpha=1};
const lights=(c,t,pts,n,cols,r=17)=>{for(let i=0;i<pts.length-1;i++){const [a,b]=[pts[i],pts[i+1]],sag=26,P=u=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)+sag*4*u*(1-u)],l=[];for(let k=0;k<=12;k++)l.push(P(k/12));L(c,l,INK,6);for(let k=0;k<n;k++){const [x,y]=P((k+.5)/n),on=(k+i+Math.floor(t*3))%3;S(c,q=>q.ellipse(x,y+r,r*.72,r,0,0,TAU),on?cols[(k+i)%cols.length]:'#fff6c9',{lw:5})}}};
const SKINS=[
 {id:'winter',name:'Winter',swatch:['#6cc9ec','#fffdf7','#e0314b','#3a8fdb']},

 {id:'xmas',name:'Christmas',when:d=>md(d,12,1,12,26),swatch:['#1f3f7a','#f4f8ff','#e0314b','#2fa866','#f8c630'],
  K:{snow:'#f4f8ff',snow2:'#c3d6f2',snow3:'#8fb0de'},
  sky:['#16305f','#1f3f7a','#2d5596','#4371b0','#6c96c9','#a6c3e2'],cloud:['#dfe9f8','#a9c0e0'],
  sun(c,x,y){starDots(c,90,3);for(const [r,a] of[[190,.14],[140,.22]]){c.fillStyle=`rgba(255,246,214,${a})`;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}c.fillStyle='#fff6d6';c.beginPath();c.arc(x,y,92,0,TAU);c.fill();c.fillStyle='#ecdcae';for(const q of[[-28,-22,18],[26,14,24],[-12,38,12]]){c.beginPath();c.arc(x+q[0],y+q[1],q[2],0,TAU);c.fill()}},
  peaks:[['#eef4ff','#a9c3e6'],['#d9e6fb','#8fabd6']],
  cake:['#cfe0f5','#c8283f','#fff4e4','#1f7d4e','#fff4e4','#c8283f','#fff4e4','#1f7d4e'],top:['#fbfdff','#8fb0de'],
  air(c,t,x0,x1){for(const [y,col,k,a] of[[150,'#5fe0b0',1,.2],[205,'#7fb8ff',1.4,.16],[110,'#c79bff',.8,.13]]){c.globalAlpha=a;c.fillStyle=col;c.beginPath();for(let x=x0;x<=x1+30;x+=30)c.lineTo(x,y+34*Math.sin(x*.005*k+t*.35)+16*Math.sin(x*.013+t*.5));for(let x=x1+30;x>=x0;x-=30)c.lineTo(x,y+92+34*Math.sin(x*.005*k+t*.35+.5));c.closePath();c.fill()}c.globalAlpha=1},
  hat(c,col){const h=col===K.blue?K.blue:K.red;S(c,blob([[-50,-26],[-46,-74],[-8,-100],[44,-88],[84,-60],[78,-44],[50,-54],[52,-26]]),h,{sh:[['rgba(40,0,30,.2)',q=>q.rect(8,-110,120,60)]]});S(c,q=>q.roundRect(-58,-42,116,26,13),'#fff',{line:K.iceL,lw:5});S(c,circ(82,-46,16),'#fff',{line:K.iceL,lw:5})},
  walrusHat(c,t){const w=8*Math.sin(t*3);S(c,blob([[-92,16],[-80,-80],[-16,-150],[64,-140],[142,-84+w],[132,-54+w],[78,-78],[92,16]]),K.red,{lw:8,sh:[['rgba(60,0,40,.2)',q=>q.rect(10,-170,160,110)]]});S(c,q=>q.roundRect(-108,-4,216,42,21),'#fff',{lw:7,line:K.iceL});S(c,circ(142,-60+w,30),'#fff',{lw:7,line:K.iceL})},
  moose(c,t){for(let i=0;i<12;i++){const a=i/12*TAU;S(c,circ(-2+Math.cos(a)*34,34+Math.sin(a)*24,12),i%2?K.green:K.greenD,{lw:4})}for(const q of[[-28,48],[2,60],[28,42]])S(c,circ(q[0],q[1],8),K.red,{lw:3});gum(c,34,-56,14,K.red,4)},
  fort(c,t,s){lights(c,t,[[150,-262],[345,-262],[545,-262],[745,-262],[940,-262]],4,[K.red,K.green,K.yel,K.blue]);S(c,circ(545,-206,46),K.greenD,{lw:7});S(c,circ(545,-206,24),'#8c4f25',{lw:6});for(let i=0;i<7;i++){const a=i/7*TAU;S(c,circ(545+Math.cos(a)*35,-206+Math.sin(a)*35,7),K.red,{lw:3})}S(c,poly([[545,-168],[512,-188],[516,-150]]),K.red,{lw:5});S(c,poly([[545,-168],[578,-188],[574,-150]]),K.red,{lw:5})},
  banner:['Merry Christmas!','#c8283f','#1f7d4e'],
  // Deck the Halls, traditional
  tune:{q:19,bar:4,n:[[72,1.5],[70,.5],[69,1],[67,1],[65,1],[67,1],[69,1],[65,1],[67,.5],[69,.5],[70,.5],[67,.5],[69,1.5],[67,.5],[65,1],[64,1],[65,2],[72,1.5],[70,.5],[69,1],[67,1],[65,1],[67,1],[69,1],[65,1],[74,.5],[74,.5],[74,.5],[74,.5],[72,1.5],[70,.5],[69,1],[67,1],[65,2.5]],c:[[53,57,60],[53,57,60],[48,52,58],[48,52,55],[53,57,60],[53,57,60],[46,50,53],[48,52,58],[53,57,60]]},
  film:'film-xmas.mp4',poster:'poster-xmas.jpg',open:'Somewhere in the Deep Freeze, December 24th',greet:'Merry Christmas to all cookie chompers'},

 {id:'newyear',name:'New Year',when:d=>md(d,12,27,12,31)||md(d,1,1,1,3),swatch:['#2a1650','#f8e7b0','#f8c630','#ff9fc4','#7fd8ff'],
  K:{snow:'#fff6dc',snow2:'#ecd9f2',snow3:'#b79bd6'},
  sky:['#1b0f3a','#2a1650','#432470','#653a91','#8f5cab','#c491bd'],cloud:['#b9a0d8','#8a6cb4'],
  sun(c,x,y){starDots(c,120,9)},
  peaks:[['#fff2cf','#d8b56e'],['#f3d3ea','#b98bc4']],
  cake:['#f3dfa3','#5a2f86','#fff1cd','#d8a53a','#fff1cd','#5a2f86','#fff1cd','#d8a53a'],top:['#fffaf0','#c9a349'],
  air(c,t,x0,x1){const col=['#ffe27a','#ff9fc4','#7fd8ff','#a8f0b4','#ffb37a'];for(let i=0;i<6;i++){const u=((t*.34+i/6)%1),n=Math.floor(t*.34+i/6)+i*17,x=lerp(x0+120,x1-120,rnd(n*3.1)),y=95+190*rnd(n*7.7),q=col[Math.floor(rnd(n*2.3)*5)];if(u<.22){const v=u/.22;L(c,[[x,lerp(520,y,v)+44],[x,lerp(520,y,v)]],'rgba(255,240,190,.8)',5)}else{const v=(u-.22)/.78,R=(50+80*rnd(n))*(1-(1-v)**3);c.globalAlpha=v>.6?(1-v)/.4:1;for(let k=0;k<14;k++){const a=k/14*TAU+n,g=v*v*46;L(c,[[x+Math.cos(a)*R*.55,y+Math.sin(a)*R*.55+g*.6],[x+Math.cos(a)*R,y+Math.sin(a)*R+g]],k%2?q:'#fff',6);if(v>.3){c.fillStyle=q;c.beginPath();c.arc(x+Math.cos(a+.2)*R*.5,y+Math.sin(a+.2)*R*.5+g,4,0,TAU);c.fill()}}c.globalAlpha=1}}},
  flake(c,x,y,r,i,t){at(c,x,y,t*3+i,1,()=>{c.fillStyle=['#f8c630','#fff1cd','#ff9fc4','#7fd8ff'][i%4];c.fillRect(-r*1.1,-r*.6,r*2.2,r*1.2)},Math.cos(t*4+i))},
  hat(c,col,k){if(k==1){S(c,poly([[-44,-30],[4,-128],[46,-30]]),col,{sh:[['#fff1cd',q=>{for(let i=0;i<3;i++){q.moveTo(-60,-34-i*30);q.lineTo(60,-54-i*30);q.lineTo(60,-42-i*30);q.lineTo(-60,-22-i*30);q.closePath()}}]]});S(c,circ(4,-130,13),K.yel,{lw:5})}else{S(c,q=>q.roundRect(-36,-108,72,80,6),'#3a2160',{sh:[[K.yel,q=>q.rect(-40,-50,80,16)],['rgba(255,255,255,.16)',q=>q.rect(-28,-110,14,90)]]});S(c,q=>q.roundRect(-62,-38,124,18,9),'#3a2160')}},
  walrusHat(c,t){S(c,q=>q.roundRect(-66,-168,132,176,10),'#3a2160',{lw:8,sh:[[K.yel,q=>q.rect(-70,-44,140,34)],['rgba(255,255,255,.16)',q=>q.rect(-50,-170,24,180)]]});S(c,q=>q.roundRect(-116,-4,232,34,17),'#3a2160',{lw:8});S(c,q=>{for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,z=i%2?13:29;q.lineTo(Math.cos(a)*z,-90+Math.sin(a)*z)}q.closePath()},K.yel,{lw:5})},
  moose(c,t){S(c,poly([[6,-52],[34,-128],[62,-52]]),K.pur,{lw:6,sh:[[K.yel,q=>{q.rect(0,-80,70,10);q.rect(0,-104,70,9)}]]});S(c,circ(34,-130,11),K.yel,{lw:4});L(c,[[134,30],[176,24]],INK,13);L(c,[[134,30],[176,24]],K.or,6);S(c,circ(184,23,9),K.yel,{lw:4})},
  fort(c,t,s){lights(c,t,[[150,-262],[345,-262],[545,-262],[745,-262],[940,-262]],4,[K.yel,K.pink,'#7fd8ff']);S(c,circ(545,-212,50),'#fffdf7',{lw:9,line:INK});for(let i=0;i<12;i++){const a=i/12*TAU;L(c,[[545+Math.cos(a)*36,-212+Math.sin(a)*36],[545+Math.cos(a)*41,-212+Math.sin(a)*41]],INK,5)}L(c,[[545,-212],[545,-240]],INK,8);L(c,[[545,-212],[540,-246]],K.red,5)},
  banner:['Happy New Year!','#d8a53a','#5a2f86'],
  // Auld Lang Syne, traditional
  tune:{q:22,bar:4,lead:1,n:[[60,1],[65,1.5],[65,.5],[65,1],[69,1],[67,1.5],[65,.5],[67,1],[69,1],[65,1.5],[65,.5],[69,1],[72,1],[74,3],[74,1],[72,1.5],[69,.5],[69,1],[65,1],[67,1.5],[65,.5],[67,1],[69,1],[65,1.5],[62,.5],[62,1],[60,1],[65,3]],c:[[53,57,60],[48,52,58],[53,57,60],[46,50,53],[53,57,60],[48,52,58],[46,50,53],[53,57,60]]},
  film:'film-newyear.mp4',poster:'poster-newyear.jpg',open:'Somewhere in the Deep Freeze, December 31st',greet:'Happy New Year to all cookie chompers'},
];
