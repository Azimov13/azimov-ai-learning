# usage: python3 silent.py <moddir> <out.mp4> ; silent video: slide + burned caption per sentence
import sys,re,subprocess,os,textwrap
from PIL import Image,ImageDraw,ImageFont
d,out=sys.argv[1:3]
paras=[l for l in open(f'{d}/script.txt').read().split('\n') if l.strip()]
f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',40)
os.makedirs(f'{d}/cap',exist_ok=True);lst=[];n=0
for i,p in enumerate(paras):
    for s in [x for x in re.split(r'(?<=[.!?])\s+',p) if x]:
        im=Image.open(f'{d}/slides/s{i}.png').convert('RGB');dr=ImageDraw.Draw(im,'RGBA')
        lines=textwrap.wrap(s,70);h=len(lines)*54+40
        dr.rectangle([0,1080-h-20,1920,1080],fill=(0,0,0,215))
        for k,l in enumerate(lines):
            w=dr.textlength(l,font=f);dr.text(((1920-w)/2,1080-h+k*54),l,font=f,fill=(255,255,255))
        fn=f'cap/c{n:03}.png';im.save(f'{d}/{fn}');lst.append((fn,max(3.0,len(s)/13)));n+=1
with open(f'{d}/silent.txt','w') as o:
    for fn,t in lst:o.write(f"file '{fn}'\nduration {t:.2f}\n")
    o.write(f"file '{lst[-1][0]}'\n")
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-i','silent.txt','-c:v','libx264','-r','25','-pix_fmt','yuv420p','-tune','stillimage',out],cwd=d,check=True)
print(n,'captions',round(sum(t for _,t in lst)),'s')
