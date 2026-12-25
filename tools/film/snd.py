import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
SR=44100;rng=np.random.default_rng(4)
D=dict(a=11.2,b=4.6,c=2.75,d=4.1,e=2.5,f=2.1,g=3.25,h=4.2,i=15.2);O={};x=0
for k,v in D.items():O[k]=x/24;x+=int(v*24+.5)
T=x/24;N=int(T*SR);M=np.zeros((N,2))
tt=lambda d:np.arange(int(d*SR))/SR
def bp(s,lo,hi,o=2):return sosfilt(butter(o,[lo,min(hi,20000)],'band',fs=SR,output='sos'),s)
ns=lambda d:rng.standard_normal(int(d*SR))
def add(t,s,g=1,pan=0):
    i=int(t*SR);s=s[:max(0,N-i)];f=min(200,len(s)//4)
    if f:s=s.copy();s[-f:]*=np.linspace(1,0,f);s[:20]*=np.linspace(0,1,20)
    M[i:i+len(s),0]+=s*g*np.sqrt((1-pan)/2)*1.4;M[i:i+len(s),1]+=s*g*np.sqrt((1+pan)/2)*1.4
def sweep(f0,f1,d,p=1):
    t=tt(d);f=f0+(f1-f0)*(t/d)**p;return np.sin(2*np.pi*np.cumsum(f)/SR)
def env(d,a,k):t=tt(d);return np.minimum(t/a,1)*np.exp(-t*k)
def seg(d,pts):return np.interp(tt(d),*zip(*pts))
def thud(t,g=1,f=70,pan=0):add(t,sweep(f*1.7,f*.6,.4,.4)*env(.4,.003,10)+.5*bp(ns(.4),60,500)*env(.4,.002,16),g,pan)
def crunch(t,g=1,pan=0,lo=900,n=9,d=.2):
    s=np.zeros(int((d+.08)*SR))
    for j in range(n):
        q=bp(ns(.05),lo*rng.uniform(.7,1.6),6500)*env(.05,.0008,rng.uniform(50,120));i=int(rng.uniform(0,d)**1.3*SR*.8);s[i:i+len(q)]+=q*rng.uniform(.4,1)
    add(t,s,g,pan)
def tink(t,g=.1,pan=0,f=None):
    f=f or rng.uniform(1500,4200);u=tt(.18);add(t,(np.sin(2*np.pi*f*u)+.4*np.sin(2*np.pi*f*2.7*u))*np.exp(-u*32),g,pan)
def voice(t,d,f,vow,g=.2,pan=0,rough=0):
    u=tt(d);F=np.interp(u/d,np.linspace(0,1,len(f)),f)*(1+.02*np.sin(2*np.pi*7*u));ph=np.cumsum(F)/SR;s=2*(ph%1)-1+rough*rng.standard_normal(len(u))
    out=sum(bp(s,c*.86,c*1.16)*a for c,a in zip(vow,(1,.7,.35)));out*=np.minimum(1,np.minimum(u/.02,(d-u)/.05));add(t,out/(np.abs(out).max()+1e-9),g,pan)
A_,O_,E_,I_=(1000,1700,3000),(600,1100,2700),(700,2200,3100),(420,2700,3500)
# ambience
w=bp(ns(T),250,900)*(.6+.4*np.sin(2*np.pi*.13*np.arange(N)/SR))*seg(T,[(0,0),(3.8,0),(5.5,1),(O['i']+5,1),(O['i']+8,.6),(T-1,.5),(T-.6,0),(T,0)])[:N];add(0,w,.035)
# flag, steam bubbles
for k in range(8):add(4.4+k*.3,bp(ns(.12),300,1400)*env(.12,.02,25),.06*(1-k/9),.2)
def rumble(t,d,pts,pan=0):add(t,(bp(ns(d),35,130)*1.6+.25*bp(ns(d),200,700))*seg(d,pts)*(.75+.25*np.sin(2*np.pi*9*tt(d))),.5,pan)
rumble(7,O['b']-7,[(0,0),(O['b']-7,.45)],.4);rumble(O['b'],4.6,[(0,.8),(4.6,1)]);rumble(O['c'],2.75,[(0,.35),(2.75,.3)]);rumble(O['d'],4.1,[(0,.18),(4.1,.22)],.6)
def lumb(o,d,ph,g,pan):
    k=0
    while 1.25*k+.9-ph<d:
        t=1.25*k+.9-ph
        if t>0:
            thud(o+t,g,60,pan);crunch(o+t,g*.35,pan,500,8)
            add(o+max(0,t-.6),sweep(420,560,.28)*env(.28,.05,6)*np.sign(sweep(33,45,.28)),g*.05,pan)
        k+=1
lumb(4+3.2,O['b']-7.2,0,.35,.4);lumb(O['b'],4.6,0,1,.05);lumb(O['b'],4.6,.5,.35,.5)
b=O['b'];voice(b+2.2,.3,[900,1300,1200],I_,.12,-.5);voice(b+2.75,.4,[1200,1700],I_,.14,-.5);add(b+3.3,sweep(700,120,.22)*env(.22,.005,9),.3,-.5);add(b+3.32,bp(ns(.25),250,1500)*env(.25,.01,14),.35,-.5)
c=O['c'];add(c+.05,sweep(180,320,.5)*np.sign(sweep(24,38,.5))*env(.5,.1,2),.09)
def fire(t,g,pan):
    add(t,sweep(520,75,.28,.35)*env(.28,.002,9),.9*g,pan);add(t,bp(ns(.35),400,5000)*env(.35,.001,15),.5*g,pan);add(t+.02,sweep(1100,2100,.4)*env(.4,.03,6),.12*g,pan-.3)
for s in(.75,1.35,1.95):add(c+s-.25,sweep(200,700,.25)*env(.25,.1,1),.12);fire(c+s,1,-.1)
d=O['d']
for h,p in((1.0,-.5),(1.55,.2),(2.1,-.2)):
    fire(d+max(0,h-.8),.12,.7);add(d+h-.6,sweep(2300,700,.6)*seg(.6,[(0,0),(.55,1),(.6,0)]),.12,p);thud(d+h,1,110,p);crunch(d+h,.9,p,600,14,.3)
    add(d+h,sweep(260,230,.5)*np.sin(2*np.pi*22*tt(.5))*env(.5,.01,7),.25,p)
for t,p in((.35,-.5),(1.2,.3),(1.75,-.1)):voice(d+t,.22,[700,950,800],O_,.13,p)
for j,(q,f) in enumerate(((3.02,[620,760]),(3.2,[760,700]),(3.4,[700,1050,900]))):voice(d+q,.16 if j<2 else .35,f,A_ if j%2 else E_,.22,.1)
e=O['e']
for k in range(4):add(e+.05+k*.12,bp(ns(.06),500,2500)*env(.06,.002,50),.25,.1)
voice(e+.45,.5,[420,520,480],E_,.16,-.3,.3);add(e+.5,sweep(150,210,.5)*np.sign(sweep(18,30,.5)),.07,-.2)
add(e+1.0,sweep(260,900,.34)*env(.34,.02,3)*(1+.5*np.sin(2*np.pi*28*tt(.34))),.2,-.3);voice(e+1.05,.6,[700,1200,800],I_,.18,-.2)
thud(e+1.6,1.1,85);[add(e+1.42+k*.045,bp(ns(.02),1500,5000)*env(.02,.001,150),.5) for k in range(4)];voice(e+1.85,.45,[800,1100,1000],A_,.18,.1)
f=O['f']
for k in range(16):add(f+.3+k*.05,bp(ns(.05),200+k*20,2200)*env(.05,.002,60),.18+.03*k)
add(f+.1,sweep(45,110,1)*seg(1,[(0,0),(1,1)]),.35);crunch(f+1.1,1.4,0,500,26,.4);thud(f+1.1,1.4,75)
gd=1.0+3.25+.9
r=(bp(ns(gd),70,420)*1.5+.55*bp(ns(gd),600,2600)*(.6+.4*np.sin(2*np.pi*3.1*tt(gd))))*seg(gd,[(0,0),(.15,1),(1.0,.8),(2.8,1.1),(3.6,.7),(gd,0)]);add(f+1.1,r,.5)
g=O['g'];rumble(g,1.8,[(0,.4),(1.8,.2)],.4)
def bub(t0,t1,rate,G):
    for t in np.arange(t0,t1,1/rate):
        q=rng.uniform(180,620);dd=rng.uniform(.04,.1);add(t+rng.uniform(0,.05),sweep(q,q*2.2,dd)*env(dd,.008,12),G*rng.uniform(.4,1),rng.uniform(-.6,.6))
bub(g+.3,g+3.2,16,.16)
voice(g+1.5,.5,[210,300,250],O_,.3,.4);voice(g+1.95,.7,[260,360,190],O_,.32,.4);[thud(g+q,.8,55,p) for q,p in((1.9,-.2),(2.5,.3),(3.0,.6))]
h=O['h'];bub(h,h+4.2,14,.2);voice(h+.2,1.3,[230,190,300,240,380],O_,.26,0,.2)
for k in range(7):add(h+.1+k*.22,sweep(120+k*12,170+k*16,.2)*np.sign(sweep(30,40,.2)),.05+.01*k)
def boom(t,g,pan):
    add(t,sweep(130,32,1.1,.35)*env(1.1,.002,3.6),1.7*g,pan);add(t,bp(ns(1.2),60,1400)*env(1.2,.002,4.5),1.1*g,pan);crunch(t,1.5*g,pan,500,40,.6)
    for k in range(int(60*g)):tink(t+.35+rng.exponential(.5),.09*g,rng.uniform(-.8,.8))
boom(h+1.75,1,0);boom(h+2.35,.6,.5);boom(h+2.8,.6,-.5)
i=O['i'];V=M;C=np.zeros_like(M);M=C
for k in range(46):
    t=i+.02+k*.12+rng.uniform(0,.08);f0=rng.uniform(600,1050);voice(t,rng.uniform(.2,.5),[f0,f0*1.35,f0*1.1],(A_,E_,I_)[k%3],.085*(1 if k<30 else .7),rng.uniform(-.8,.8))
for k in range(55):tink(i+k*.12+rng.uniform(0,.1),.05,rng.uniform(-.8,.8))
for k in range(5):
    for j in range(5):thud(i+j*1.0+k*.17,.09,140,-.6+k*.3)
lo=sosfilt(butter(2,420,'low',fs=SR,output='sos'),C,axis=0);m=np.interp(np.arange(N)/SR,[i+5.7,i+7.2],[0,1])[:,None];out=np.interp(np.arange(N)/SR,[i+7.0,i+8.0],[1,0])[:,None]
M=V+(C*(1-m)+lo*m*1.3)*out
z=i+7.2
for n in range(12):
    t=z+n*.5+.29;G=np.interp(n,[0,3],[.3,1]);p=.12*(-1)**n
    crunch(t,1.25*G,p,700,16,.16);thud(t,.35*G,120,p);crunch(t+.12,.5*G,p,1200,8,.1)
    voice(t-.2,.17,[120,165],O_,.2*G,p,.15);voice(t+.0,.19,[170,115],(380,900,2300),.26*G,p,.15)
    for k in range(3):tink(t+.1+rng.uniform(0,.3),.05*G,rng.uniform(-.7,.7))
for k in range(5):crunch(z+6.05+k*.16,.4,0,900,6,.1)
voice(z+6.35,.55,[150,210,170,130],(320,800,2200),.3,0,.05)
add(z+7.15,sweep(300,900,.35)*env(.35,.05,2),.1);add(z+7.48,sweep(900,250,.09)*env(.09,.002,20),.6)
ir=rng.standard_normal((int(.5*SR),2))*np.exp(-np.arange(int(.5*SR))/SR*9)[:,None];wet=np.stack([fftconvolve(M[:,q],ir[:,q])[:N] for q in(0,1)],1)
M=M+wet*.012;M=np.tanh(M*.85);M/=np.abs(M).max()/.93
wavfile.write('fx.wav',SR,(M*32767).astype(np.int16));print(T,O)
