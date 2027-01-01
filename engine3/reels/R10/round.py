import cv2,numpy as np,sys
d=sys.argv[1]
def fit(g,c,r,lo=-205,hi=25):
    P=[]
    for a in np.radians(np.arange(lo,hi,2.0)):
        rr=np.arange(r*1.14,r*0.9,-1.0)
        x=c[0]+rr*np.cos(a);y=c[1]+rr*np.sin(a)
        ok=(x>2)&(x<1077)&(y>2)&(y<1917)
        if ok.sum()<len(rr)*.9: continue
        v=cv2.remap(g,x[None].astype('f4'),y[None].astype('f4'),1)[0]
        k=max(3,int(r*.015)); s=np.array([v[i-k:i].mean()-v[i:i+k].mean() for i in range(k,len(v)-k)])
        i=int(np.argmax(s)); 
        if s[i]>18: P.append((x[i+k],y[i+k]))
    P=np.array(P,'f4')
    if len(P)<25: return None
    for _ in range(4):
        (cx,cy),(A,B),an=cv2.fitEllipse(P)
        t=np.radians(an);q=P-[cx,cy];u=q@[np.cos(t),np.sin(t)];w=q@[-np.sin(t),np.cos(t)]
        e=np.abs(np.hypot(u/(A/2),w/(B/2))-1)*(A+B)/4
        keep=e<max(1.5,2.5*np.median(e))
        if keep.sum()<20: break
        last=(cx,cy,(A+B)/4,min(A,B)/max(A,B),np.median(e),len(P)); P=P[keep]
    return last
for name,c,r in(('near',(541,745),432),('far',(541,692),139)):
    print(name)
    for n in range(1,122):
        g=cv2.GaussianBlur(cv2.imread(f'{d}/{n:04d}.jpg',0),(3,3),0).astype('f4')
        b=None
        for k in(1,1.02,1.04,1.07):
            f=fit(g,c,r*k)
            if f and (b is None or f[4]/f[2]<b[4]/b[2]) and abs(f[2]/r-1)<.12: b=f
        if not b: print('lost',n);break
        c,r=b[:2],b[2]
        if n%8==1: print(n,'c %.0f,%.0f r %.0f  short/long %.3f  err %.1f pts %d'%b)
