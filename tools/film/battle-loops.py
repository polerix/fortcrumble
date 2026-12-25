# Loop a rhythmic track: find the bar-aligned length whose tail best matches its head, then crossfade there.
import numpy as np,subprocess,sys
SR=48000
def load(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float)
def loop(src,dst,bpm,rms):
    x=load(src);m=x.mean(1);bar=240/bpm
    a=int(4*bar*SR) # start after the intro bars
    # onset envelope at 400 Hz; whole-track self-similarity finds the true beat, then only whole 4-bar lengths compete
    h=SR//400;e=np.sqrt(np.add.reduceat(m**2,np.arange(0,len(m)-h,h)));o=np.maximum(0,np.diff(e));o=o-np.convolve(o,np.ones(400)/400,'same')
    f=np.fft.rfft(o,2*len(o));ac=np.fft.irfft(np.abs(f)**2)[:len(o)];ac/=np.maximum(1,len(o)-np.arange(len(o)))
    b4=bar*4*400;beat=bar/4*400
    # tempo refinement: comb over many bars
    cand=np.linspace(.985,1.015,1201);sc=[sum(ac[int(round(bar*400*c*k))] for k in range(1,33) if bar*400*c*k<len(ac)) for c in cand];c=cand[int(np.argmax(sc))];bar*=c
    best=(-9,0,0)
    top=max(n for n in range(4,20) if a/SR+bar*4*n+1<len(m)/SR)
    for n4 in(top,):
        L=bar*4*n4*400
        if L/400<56 or a/SR+L/400+1>len(m)/SR:continue
        for d in range(-12,13):
            k=int(round(L))+d;v=len(o)-k;q=(o[:v]*o[k:]).sum()/np.sqrt((o[:v]**2).sum()*(o[k:]**2).sum())
            # sound match right at the join as well
            A=a//h;w=1600
            if A+k+w<len(o):j=(o[A:A+w]*o[A+k:A+k+w]).sum()/np.sqrt((o[A:A+w]**2).sum()*(o[A+k:A+k+w]**2).sum()+1e-12);q=.4*q+.6*j
            if q>best[0]:best=(q,k,n4)
    P=best[1]*h;print(src,'tempo',round(240/bar,2),'bars',best[2]*4,'match',round(best[0],2))
    F=int(.35*SR);u=np.linspace(0,np.pi/2,F)[:,None];y=x[a:a+P].copy();t=x[a+P:a+P+F];y[:F]=y[:F]*np.sin(u)+t*np.cos(u)
    y*=rms/np.sqrt((y**2).mean());pk=np.abs(y).max()
    if pk>.9:y=np.tanh(y/pk*1.2)*.85
    out=np.concatenate([y,y[:int(1.5*SR)]])
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ac','2','-ar',str(SR),'-i','-','-c:a','libmp3lame','-b:a','96k','-map_metadata','-1',dst],input=out.astype(np.float32).tobytes())
    print(dst,'loop',round(P/SR,4),'s bars',round(P/SR/bar,3),'match',round(best[0],2),'peak',round(pk,2),'seam',np.abs(y[0]-y[-1]).max().round(3));return P/SR
import json;json.dump({'n':loop('n.mp3','bed-normal.mp3',95.5,.075),'h':loop('h.mp3','bed-hard.mp3',126.1,.085)},open('loops.json','w'))
