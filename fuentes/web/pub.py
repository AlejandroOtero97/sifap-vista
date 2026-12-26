# versión para compartir por link: mismas páginas, fotos agrupadas de a 9
import shutil,os,re,json
from PIL import Image
import tempfile
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')+'/';O=tempfile.mkdtemp(prefix='pub-')+'/';print(O)  # carpeta nueva cada vez: no borra nada
shutil.copytree(dirs_exist_ok=True,src=S,dst=O,ignore=lambda d,f:['p'] if d.endswith('/img') else ['README.md','fuentes','promocion','.git','.nojekyll','.htaccess','.gitignore'])
os.makedirs(O+'img/h')
P=[json.loads(l.rstrip(',\n')) for l in open(S+'js/productos.js') if l.startswith('{')]
P.sort(key=lambda p:(p['f'],p['n']));M={}
for k in range(0,len(P),9):
    W=Image.new('RGB',(1800,1800),'white')
    for j,p in enumerate(P[k:k+9]):
        W.paste(Image.open(f"{S}img/p/{p['id']}.webp").convert('RGB').resize((600,600),Image.LANCZOS),(j%3*600,j//3*600));M[p['id']]=k+j
    W.save(f'{O}img/h/{k//9}.webp',quality=80)
a=open(S+'js/app.js').read()
x=re.search(r"const foto = .*\n",a)[0]
a=a.replace(x,"const HOJA = "+json.dumps(M,separators=(',',':'))+";\nconst foto = (p, prisa) => { const k = HOJA[p.id], j = k % 9; return `<span class=\"foto${p.foto ? ' llena' : ''}\"><i role=\"img\" aria-label=\"${esc(p.n)}\" style=\"background-image:url(img/h/${k / 9 | 0}.webp);background-position:${j % 3 * 50}% ${(j / 3 | 0) * 50}%\"></i></span>`; };\n")
b="location.protocol === 'file:' ? 'https://www.sifap.com.ar/' : location.href.split('#')[0]";assert b in a;a=a.replace(b,"'https://www.sifap.com.ar/'")
open(O+'js/app.js','w').write(a)
open(O+'css/estilos.css','a').write("\n.foto{position:relative}.foto i{position:absolute;inset:16% 13% 10%;background-size:300%;mix-blend-mode:multiply;transition:transform .35s}.foto.llena i{inset:0;mix-blend-mode:normal}.ficha>.foto i{inset:4% 0;height:92%;aspect-ratio:1;margin:auto}@media(hover:hover){.prod:hover .foto:not(.llena) i{transform:scale(1.04)}}\n")

h=open(O+'index.html').read();os.makedirs(O+'img/p',exist_ok=True);[shutil.copy(S+f,O+f) for f in set(re.findall(r'img/p/\d+\.webp',h))];h=re.sub(r'<meta http-equiv="Content-Security-Policy".*?>\n','',h);open(O+'index.html','w').write(h)
# En la vista previa las descargas pasan por la función del visor
open(O+'js/taller.js','a').write("""
document.querySelector('#t-bajar').addEventListener('click', e => {
  if (!window.claude?.use) return; e.preventDefault(); const a = e.currentTarget, filename = a.download, s = atob(a.href.split(',')[1]), b = new Uint8Array(s.length); for (let k = 0; k < s.length; k++) b[k] = s.charCodeAt(k);
  baja ||= claude.use('downloads'); baja.then(d => d?.save({ filename, data: b })).catch(() => {});
});
let baja; if (window.claude?.use) baja = claude.use('downloads');
""")
