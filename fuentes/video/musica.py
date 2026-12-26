import numpy as np, wave
from scipy.signal import butter, sosfilt, fftconvolve
R=48000; VIEJO=int(3405/30*R); N=int(3705/30*R); SP=R//30; B=R//2          # 120 bpm: 15 cuadros por negra
rng=np.random.default_rng(7)
def f(m): return 440*2**((m-69)/12)
def flt(x,tipo,fc,o=2): return sosfilt(butter(o,fc,tipo,fs=R,output='sos'),x,axis=0)
def pon(D,x,t,g=1,pan=0):
    t=int(t)
    if t<0 or t>=len(D): return
    x=x[:len(D)-t]; D[t:t+len(x),0]+=x*g*np.cos((pan+1)*np.pi/4)*1.41; D[t:t+len(x),1]+=x*g*np.sin((pan+1)*np.pi/4)*1.41
def env(n,a,d): t=np.arange(n)/R; return np.minimum(t/a,1)*np.exp(-t/d)
def tt(s): return np.arange(int(s*R))/R
def bombo():
    t=tt(.34); return np.tanh(1.6*np.sin(2*np.pi*(48*t+ (150/34)*(1-np.exp(-34*t))))*np.exp(-t/.12))
def ruido(s): return rng.standard_normal(int(s*R))
def palma():
    x=np.zeros(int(.22*R)); n=flt(ruido(.22),'bandpass',(900,5200))
    for d in(0,.011,.022): k=int(d*R); x[k:]+=n[:len(x)-k]*np.exp(-np.arange(len(x)-k)/R/(.012 if d<.02 else .07))
    return x*.8
def hat(d): return flt(ruido(.16),'highpass',8000)*env(int(.16*R),.001,d)
def sierra(fr,s,n=8):
    t=tt(s); return sum(np.sin(2*np.pi*fr*k*t+k)/k for k in range(1,n+1) if fr*k<14000)
def pluck(m,s=.42):
    t=tt(s); fr=f(m); x=sum(np.sin(2*np.pi*fr*k*t)*np.exp(-t*(5+3.2*k))/k**.8 for k in range(1,8)); return x*np.minimum(t/.002,1)
def marimba(m,s=.6):
    t=tt(s); fr=f(m); return (np.sin(2*np.pi*fr*t)*np.exp(-t/.16)+.35*np.sin(2*np.pi*fr*3.93*t)*np.exp(-t/.035))*np.minimum(t/.001,1)
def bajo(m,s):
    t=tt(s); fr=f(m); x=np.tanh(1.5*(np.sin(2*np.pi*fr*t)+.45*np.sin(4*np.pi*fr*t)+.2*np.sin(6*np.pi*fr*t))); return x*np.minimum(t/.004,1)*np.minimum((s-t)/.02,1)*np.exp(-t/.5)
# --- música nueva, corre entera y se "tapa" cuando vuelve la vieja
AC=[(57,60,64,67),(53,57,60,64),(60,64,67,71),(55,59,62,66)]; AC=[(53,57,60,64),(55,59,62,65),(52,55,59,62),(57,60,64,67)]; RA=[41,43,40,45]
MEL=[[76,0,0,79,0,0,77,76],[74,0,0,77,0,0,76,74],[71,0,0,74,0,0,76,0],[72,0,76,0,79,0,81,0]]
D=np.zeros((N,2)); P=np.zeros((N,2)); INI=16*B; FIN=237*B; K,C,H,HO=bombo(),palma(),hat(.025),hat(.09); lado=np.ones(N)
for b in range(16,237):
    t=b*B; bar=(b-16)//4; q=(b-16)%4; a=bar%4; fr=b*15
    corte=2430<=fr<2490 or 3315<=fr<3435; alto=fr>=2490 or 360<=fr<1110 or 1485<=fr<1605 or 2040<=fr<2430; suave=3555<=fr
    if not corte:
        if not (suave and fr>=3615): pon(D,K,t,.8); e=np.arange(int(.3*R))/R; k=len(lado[t:t+len(e)]); lado[t:t+k]=np.minimum(lado[t:t+k],(.35+.65*np.minimum(e/.24,1)**1.5)[:k])
        if q%2==1 and not suave: pon(D,C,t,.6)
        if not suave:
            for s in range(4): pon(D,H,t+s*B//4,(.17,.09,.0,.12)[s],.3 if s%2 else -.3)
            pon(D,HO,t+B//2,.27)
        for s,m in((0,0),(.5,12),(.75,0)): pon(P,bajo(RA[a]+m,.24),t+s*B,.24)
    if q==0:
        pad=sum(sierra(f(m)*d,2.05,6) for m in AC[a] for d in(.997,1.004)); n=len(pad); pad=flt(pad,'lowpass',1700)*np.minimum(np.arange(n)/R/.04,1)*np.minimum((n-np.arange(n))/R/.05,1); pon(P,pad,t,.055)
    for s in(0,.75,1.5,2.5,3) :
        if int(s)==q and not corte:
            for i,m in enumerate(AC[a]): pon(P,pluck(m+12),t+(s-q)*B,.19,(i-1.5)/3)
    if alto:
        for s in(0,1):
            m=MEL[a][q*2+s]
            if m: pon(P,marimba(m),t+s*B//2,.46,.15); pon(P,marimba(m),t+s*B//2+int(.75*B),.14,-.5)
nueva=D+P*lado[:,None]
# --- música vieja: organito cansado, desafinado
V=np.zeros((N,2))
def org(m,s): t=tt(s); w=2*np.pi*f(m)*t+.35*np.sin(2*np.pi*4.6*t); return (np.sin(w)+.3*np.sin(2*w)+.12*np.sin(3*w))*np.minimum(t/.03,1)*np.minimum((s-t)/.06,1)
for b,(ra,ac) in enumerate([(48,(64,67)),(43,(62,65))]*3):
    if b*2*B>=165*SP: break
    for q in range(4):
        t=(b*4+q)*B
        if t>=165*SP: break
        if q%2==0: pon(V,org(ra if q==0 else ra-5,.4),t,.16)
        else: [pon(V,org(m-.15,.3),t,.07) for m in ac]
for i,m in enumerate([76,0,74,72,0,71,72,0,74,0,71,0]):
    if m and i*B<165*SP: pon(V,org(m-.2,.42),i*B,.09)
V=flt(flt(V,'lowpass',2100),'highpass',220)
for b in range(0,11): pon(V,flt(ruido(.03),'bandpass',(1500,3500))*env(int(.03*R),.001,.006),b*B,.12)
# tapada: cuando aparece la vieja, la música suena como detrás de una puerta
g=np.zeros(N)
for a,z in((600,690),(1110,1170),(1950,2040),(2430,2490)): g[a*SP:z*SP]=1
g=np.convolve(np.pad(g,240,'edge'),np.ones(480)/480,'same')[240:-240][:,None]
tap=flt(nueva,'lowpass',330,3); tap=tap.mean(1,keepdims=True).repeat(2,1)*.85
M=nueva*(1-g)+tap*g+V
# --- efectos
X=np.zeros((VIEJO,2))
def barrido(s,f0,f1,sube=True):
    n=int(s*R); x=ruido(s); out=np.zeros(n); k=24; w=np.hanning(2*(n//k)+2)
    for i in range(k):
        c=f0*(f1/f0)**(i/(k-1)); y=flt(x,'bandpass',(c*.7,min(c*1.4,20000)),1); a=max(0,(i-1)*(n//k)); z=min(n,a+len(w)); out[a:z]+=y[a:z]*w[:z-a]
    t=np.linspace(0,1,n); return out*(t**2 if sube else np.sin(np.pi*t))
def golpe():
    t=tt(1.5); x=np.sin(2*np.pi*(34*t+9*(1-np.exp(-9*t))))*np.exp(-t/.4); return np.tanh(1.8*x)+.5*flt(ruido(1.5),'lowpass',2600)*np.exp(-t/.13)+.22*flt(ruido(1.5),'highpass',5000)*np.exp(-t/.4)
def clic(): return flt(ruido(.02),'bandpass',(1800,6000))*env(int(.02*R),.0005,.004)
def pop(fr): t=tt(.12); return np.sin(2*np.pi*(fr*t+fr*.9*t*t*4))*np.exp(-t/.03)
def seco(): t=tt(.4); return np.tanh(2*np.sin(2*np.pi*(70*t+3*(1-np.exp(-30*t))))*np.exp(-t/.09))
SU,GO,PA=barrido(1.4,300,9000),golpe(),barrido(.34,700,5000,False)
fin=lambda x,F,g=1,p=0: pon(X,x,F*SP-len(x),g,p)
for F in(240,690,990,1740,2190,3135): pon(X,GO,F*SP,.62); fin(SU,F,.5)
for F in(1305,2280,3255): pon(X,GO,F*SP,.42); fin(PA,F+3,.5)
for F in(165,195,2130,2160,3015,3045,3075): pon(X,seco(),F*SP,.75)
for F in(600,930,1650):                                       # la vieja: freno de disco
    t=tt(.5); pon(X,np.sin(2*np.pi*(300*t-270*t*t))*np.exp(-t/.25)*.5+flt(ruido(.5),'bandpass',(400,1800))*np.exp(-t/.08)*.3,F*SP,.32)
for F in(360,417,477,537,1170,1500,1590,2565,2655,2805,2925): pon(X,PA,F*SP-len(PA)//2,.62,rng.uniform(-.4,.4))
for F in(1176,1214,1252,1290): pon(X,barrido(.3,1500,6000,False),F*SP,.42)
for F in range(706,742,3): pon(X,clic(),F*SP,.45)              # tecleo
for F in(1052,1109,1603,1634,2668,2680,2871,2941,2980): pon(X,clic(),F*SP,.8)
for i,F in enumerate((2200,2208,2216,2224,2232)): pon(X,pop(320+70*i),F*SP,.4)
for i in range(12): pon(X,pop(400+45*(i%6)),(2565+7.5*i)*SP,.3,(-1)**i*.3)
for k,n in enumerate((6,10,2,2,5)):                            # cada producto entra y suelta sus piezas
    F=2280+45*k; pon(X,PA,F*SP-len(PA)//3,.5,-.5)
    for j in range(n): pon(X,pop(300+55*j+60*k),(F+26+j*(1.2 if k==1 else 2.2))*SP,.34,.3)
for i in range(4): pon(X,seco(),(3135+30*i)*SP,.5)
for i,m in enumerate((77,81,84,88,93)): pon(X,marimba(m,1.2),(3265+i*2.5)*SP,.3,(i-2)/3)
fa=[pluck(m+12,2.4)*.5+marimba(m+12,2.4) for m in(53,57,60,64,69)]; [pon(X,x,3345*SP+i*500,.2,(i-2)/3) for i,x in enumerate(fa)]
# los efectos se corren para dejar lugar a los filtros y al catálogo
a,b=930*SP,1297*SP; X=np.concatenate([X[:a],np.zeros((180*SP,2)),X[a:b],np.zeros((120*SP,2)),X[b:]])
for F in(72,98,137,151,166,181,224,267,283,300): pon(X,clic(),(795+F)*SP,.8)
for F in(0,75,120,195,243): pon(X,PA,(795+F)*SP-len(PA)//2,.5,rng.uniform(-.4,.4))
for i in range(4): pon(X,pop(420+80*i),(1491+2*i)*SP,.34,.3)
pon(X,clic(),1547*SP,.9); pon(X,PA,1485*SP-len(PA)//2,.5); pon(X,PA,1550*SP-len(PA)//2,.6)
# sala corta
ir=np.random.default_rng(3).standard_normal((int(.9*R),2))*np.exp(-np.arange(int(.9*R))/R/.2)[:,None]; ir=flt(ir,'bandpass',(300,6500)); ir/=np.sqrt((ir**2).sum(0))
S=M*.75+X; S+=.13*np.stack([fftconvolve(S[:,c],ir[:,c])[:N] for c in(0,1)],1)
S=np.tanh(S*1.15); n=int(1.1*R); S[-n:]*=np.linspace(1,0,n)[:,None]**1.4; S*=.72/np.abs(S).max()
for a,z in((0,165),(165,240),(240,600),(600,690),(690,1110),(2040,2430),(2430,2490)): print(a,z,'rms dB',round(20*np.log10(np.sqrt((S[a*SP:z*SP]**2).mean())),1))
w=wave.open('musica.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((S*32767).astype('<i2').tobytes()); w.close(); print(len(S)/R)
