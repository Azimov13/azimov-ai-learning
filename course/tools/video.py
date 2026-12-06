# usage: python3 video.py <moddir> <voice.mp3> <out.mp4> ; paragraphs of script.txt == slides
import sys,re,subprocess
d,voice,out=sys.argv[1:4]
paras=[l for l in open(f'{d}/script.txt').read().split('\n') if l.strip()]
D=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',voice]))
log=subprocess.run(['ffmpeg','-i',voice,'-af','silencedetect=noise=-35dB:d=0.4','-f','null','-'],capture_output=True,text=True).stderr
sil=[(float(a)+float(b))/2 for a,b in zip(re.findall(r'silence_start: ([\d.]+)',log),re.findall(r'silence_end: ([\d.]+)',log))]
L=[len(p) for p in paras];T=sum(L);c=0;cuts=[]
for l in L[:-1]:
    c+=l;e=c/T*D;s=min(sil,key=lambda x:abs(x-e)) if sil else e
    if abs(s-e)>4: s=e
    cuts.append(s)
b=[0]+cuts+[D]
with open(f'{d}/list.txt','w') as f:
    for i in range(len(paras)): f.write(f"file 'slides/s{i}.png'\nduration {b[i+1]-b[i]:.2f}\n")
    f.write(f"file 'slides/s{len(paras)-1}.png'\n")
def ts(t):return f"{int(t//3600):02}:{int(t%3600//60):02}:{int(t%60):02},{int((t%1)*1000):03}"
o=[];n=1
for i,p in enumerate(paras):
    ss=[x for x in re.split(r'(?<=[.!?])\s+',p) if x];tot=sum(len(x) for x in ss);t=b[i];dur=b[i+1]-b[i]-0.3
    for x in ss:
        dd=len(x)/tot*dur;o.append(f"{n}\n{ts(t)} --> {ts(t+dd)}\n{x}\n");n+=1;t+=dd
open(f'{d}/subs.srt','w').write('\n'.join(o))
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-i','list.txt','-i',voice,'-i','subs.srt','-map','0:v','-map','1:a','-map','2:s','-c:v','libx264','-r','25','-pix_fmt','yuv420p','-tune','stillimage','-c:a','aac','-b:a','160k','-c:s','mov_text','-metadata:s:s:0','language=rus','-shortest',out],cwd=d,check=True)
print('cuts',[round(x,1) for x in cuts],'dur',D)
