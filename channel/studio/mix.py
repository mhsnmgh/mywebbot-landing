# usage (from channel/studio): python3 mix.py <episode>
# needs ../episodes/<ep>/vo.wav (voice lines back to back) and sfx.json (written by render.js)
# writes ../episodes/<ep>/mix.wav : voice placed on the video timeline + music (ducked) + synth SFX
import numpy as np, wave, json, sys, subprocess, os
ep=sys.argv[1];E=f'../episodes/{ep}/';SR=48000
def rd(p):
    w=wave.open(p);n=w.getnframes();ch=w.getnchannels();a=np.frombuffer(w.readframes(n),dtype=np.int16).astype(np.float32)/32768
    return a.reshape(-1,ch).mean(1) if ch>1 else a
J=json.load(open(E+'sfx.json'));TOT=J['total'];L=J['L'];D=J['D']
N=int(TOT*SR)+SR
vo=rd(E+'vo.wav');V=np.zeros(N);o=0.0
for k,d in enumerate(D):
    a=int(o*SR);b=int((o+d)*SR) if k<len(D)-1 else len(vo);seg=vo[a:b]
    s=int(L[k]*SR);V[s:s+len(seg)]+=seg;o+=d
F=np.zeros(N);t=lambda n:np.arange(n)/SR
def add(at,x,g):
    s=max(0,int(at*SR));e=min(N,s+len(x));F[s:e]+=x[:e-s]*g
def pop(f0=500,f1=1100,dur=.09):
    tt=t(int(dur*SR));f=np.linspace(f0,f1,len(tt));return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*30)
def chime():
    tt=t(int(1.2*SR));return sum(np.sin(2*np.pi*f*tt)*np.exp(-tt*(4+i))*(0.5**i) for i,f in enumerate([1568,2093,2637,3136]))*0.6
def sparkle():
    out=np.zeros(int(1.0*SR))
    for i,f in enumerate([2093,2349,2637,3136,3520,4186]):
        tt=t(int(.5*SR));s=int(i*.07*SR);out[s:s+len(tt)]+=np.sin(2*np.pi*f*tt)*np.exp(-tt*9)*.35
    return out
rng=np.random.default_rng(1)
def whoosh(d=.55):
    n=int(d*SR);x=rng.standard_normal(n);y=np.zeros(n);a=0
    for i in range(1,n):
        c=0.02+0.25*np.sin(np.pi*i/n);a+=c*(x[i]-a);y[i]=a
    return y*np.sin(np.pi*np.arange(n)/n)**2*1.2
LIB={'pop':pop(),'chime':chime(),'sparkle':sparkle(),'whoosh':whoosh()}
for at,kind,g in J['sfx']: add(at,LIB[kind],g)
mw='music.wav'
if not os.path.exists(mw): subprocess.run(['ffmpeg','-v','error','-y','-i','music.mp3','-ac','1','-ar',str(SR),mw],check=True)
m=rd(mw);off=int(float(os.environ.get('MUSIC_OFFSET','0'))*SR);m=m[off:];M=np.zeros(N);M[:min(N,len(m))]=m[:N]
env=np.ones(N);fo=int((TOT-2.0)*SR);env[fo:]=np.linspace(1,0,N-fo).clip(0);env[:int(.4*SR)]=np.linspace(0,1,int(.4*SR))
vabs=np.convolve(np.abs(V),np.ones(4800)/4800,'same');duck=np.where(vabs>0.01,0.22,0.42)
duck=np.convolve(duck,np.ones(9600)/9600,'same')
out=(V+F+M*env*duck)[:int(TOT*SR)]
out=out/np.max(np.abs(out))*0.95
w=wave.open(E+'mix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes());w.close()
print('ok',TOT)
