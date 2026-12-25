import numpy as np,subprocess
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','take1.mp3','-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float)
r=[np.sqrt((x[i*4*SR:(i+1)*4*SR]**2).mean()) for i in range(len(x)//(4*SR))]
print('dB per 4s',np.round(20*np.log10(np.array(r)+1e-9),1))
P=120*SR;a=int(1.0*SR);F=6*SR                      # take 1s..127s, 6s equal-power crossfade => 120s period
y=x[a:a+P].copy();tail=x[a+P:a+P+F];F=min(F,len(tail));u=np.linspace(0,np.pi/2,F)[:,None]
y[:F]=y[:F]*np.sin(u)+tail[:F]*np.cos(u)
rng=np.random.default_rng(12);bells=np.zeros((P,2))
def hit(t,g,pan):
    n=int(.35*SR);q=np.arange(n)/SR;s=np.zeros(n)
    for f in rng.uniform(3200,8800,7):s+=np.sin(2*np.pi*f*q+rng.uniform(0,6))*np.exp(-q*rng.uniform(14,34))
    i=(int(t*SR)+np.arange(n))%P;bells[i,0]+=s*g*np.sqrt((1-pan)/2);bells[i,1]+=s*g*np.sqrt((1+pan)/2)
# five slow passes of a sleigh, each at its own distance, never on a fixed beat
for t0,d,g,p0,p1 in((7,9,.8,-.7,.3),(31,7,.5,.6,-.2),(53,11,.9,.7,-.6),(82,7,.45,-.4,.5),(108,11,.75,-.6,.6)):
    t=0
    while t<d:
        e=np.sin(np.pi*t/d)**2
        for k in range(3):hit(t0+t+k*.021+rng.normal(0,.006),g*e*rng.uniform(.5,1),p0+(p1-p0)*t/d)
        t+=.62 if int(t/.62)%2==0 else .60
ir=rng.standard_normal((int(2.6*SR),2))*np.exp(-np.arange(int(2.6*SR))/SR*2.6)[:,None]
b2=np.concatenate([bells,bells]);wet=np.stack([fftconvolve(b2[:,k],ir[:,k])[P:2*P] for k in(0,1)],1)
bells=bells/np.abs(bells).max()*.35+wet/np.abs(wet).max()*.65
bells=sosfilt(butter(1,6500,'low',fs=SR,output='sos'),bells,axis=0)
m=np.sqrt((y**2).mean());y=y/m*.075+bells*.045      # bed about -22 dBFS, bells tucked under
print('peak',np.abs(y).max(),'rms',20*np.log10(np.sqrt((y**2).mean())))
seam=np.abs(np.diff(np.concatenate([y[-3:],y[:3]]),axis=0)).max();print('seam step',seam,'typical max',np.abs(np.diff(y,axis=0)).max())
out=np.concatenate([y,y[:int(1.5*SR)]])             # repeats 1.5s so the loop points sit clear of mp3 padding
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ac','2','-ar',str(SR),'-i','-','-c:a','libmp3lame','-b:a','96k','-map_metadata','-1','bed.mp3'],input=np.clip(out,-1,1).astype(np.float32).tobytes())
