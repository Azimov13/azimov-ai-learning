# usage: python3 gemini_tts.py <script.txt> <out.mp3>   (key: env GEMINI_API_KEY or proxy-injected)
import sys,os,json,base64,subprocess,urllib.request
src,out=sys.argv[1:3]
text=open(src).read().strip()
url='https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash-tts:generateContent'
body={"contents":[{"parts":[{"text":text}]}],
 "generationConfig":{"responseModalities":["AUDIO"],
  "speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":os.environ.get("VOICE","Alnilam")}}}}}
h={'Content-Type':'application/json'}
k=os.environ.get('GEMINI_API_KEY')
if k: h['x-goog-api-key']=k
req=urllib.request.Request(url,json.dumps(body).encode(),h)
try: r=json.load(urllib.request.urlopen(req,timeout=600))
except urllib.error.HTTPError as e: print('HTTP',e.code,e.read()[:600].decode()); sys.exit(1)
p=r['candidates'][0]['content']['parts'][0]['inlineData']
pcm=out+'.pcm'; open(pcm,'wb').write(base64.b64decode(p['data'])); print(p.get('mimeType'))
fmt=[] if 'wav' in p.get('mimeType','') else ['-f','s16le','-ar','24000','-ac','1']
subprocess.run(['ffmpeg','-y','-loglevel','error']+fmt+['-i',pcm,'-b:a','160k',out],check=True); os.remove(pcm)
