# Arma index.html a partir de index.tpl y los textos legales. Uso: python3 fuentes/web/armar.py
import os;A=os.path.dirname(os.path.abspath(__file__));W=os.path.join(A,'..','..','index.html')
import re,html
t=open(A+'/empresa-original.html',encoding='utf-8',errors='replace').read()
t=re.sub(r'(?s)<!--.*?-->|<(script|style).*?</\1>','',t);t=t[t.find('LEGALES</h1>')+12:]
out='';n=0
for m in re.finditer(r'(?s)<h2[^>]*>(.*?)</h2>(.*?)(?=<h2|<footer|$)',t):
    ti=re.sub(r'\s+',' ',re.sub('<[^>]+>','',m[1])).strip();b=re.sub(r'(?i)</p>|<br ?/?>','\n',m[2]);b=html.unescape(re.sub('<[^>]+>','',b))
    ps=[re.sub(r'\s+',' ',x).strip() for x in b.split('\n')];ps=[x for x in ps if x]
    print(ti,len(ps),sum(map(len,ps)))
    k={'PRIVACIDAD':'Privacidad','CONDICIONES':'Condiciones de uso','TEMPERA':'Cualidades de la témpera sólida'}.get(ti.split()[0].upper() if ti else '')
    if k: out+=f'    <details><summary>{k}</summary>'+''.join(f'<p>{html.escape(x)}</p>' for x in ps).replace('PAVIR','SIFAP').replace('ver certificado adjunto','<a href="https://www.sifap.com.ar/Solid_Poster_Paint_certificate.pdf" target="_blank" rel="noopener">ver certificado</a>')+'</details>\n'
import re as _r
out,k=_r.subn(r' \(<a href="[^"]*Solid_Poster[^>]*>ver certificado</a>\)','',out);assert k==1 # el PDF no existe (404)
s=open(A+'/index.tpl').read().replace('<!--LEGALES-->\n',out);open(W,'w').write(s);print(len(s))
