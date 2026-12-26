"""Convierte el PDF del catálogo en la revista de la página.

Uso:  python3 fuentes/web/revista.py Catalogo2027_Enero.pdf 2027-01 "Catálogo enero 2027"
Necesita: poppler (pdftoppm, pdftotext) y la librería Pillow de Python.

Crea revista/<carpeta>/ con una imagen por página, las miniaturas y datos.js, donde quedan
el texto de cada página (para el buscador) y qué productos aparecen (los reconoce por el código EAN).
Después hay que poner el nombre de la carpeta en REVISTA, arriba de js/revista.js.
"""
import glob, html, json, os, re, subprocess, sys, tempfile, unicodedata
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

pdf, carpeta, titulo = sys.argv[1:4]
raiz = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sale = os.path.join(raiz, 'revista', carpeta)
os.makedirs(sale, exist_ok=True)
tmp = tempfile.mkdtemp()

# Imágenes
subprocess.run(['pdftoppm', '-scale-to-x', '1500', '-scale-to-y', '-1', '-jpeg', '-jpegopt', 'quality=95', pdf, tmp + '/p'], check=True)
fotos = sorted(glob.glob(tmp + '/p*.jpg'), key=lambda f: int(re.findall(r'\d+', os.path.basename(f))[-1]))
COL, MW = 10, 120
with Image.open(fotos[0]) as p1:
    ancho, alto = p1.size
MH = round(MW * alto / ancho)
def pagina(k):
    im = Image.open(fotos[k]).convert('RGB')
    im.save(f'{sale}/{k + 1}.webp', quality=74, method=4)
    return im.resize((MW, MH), Image.LANCZOS)
filas = -(-len(fotos) // COL)
hoja = Image.new('RGB', (COL * MW, filas * MH), 'white')
with ThreadPoolExecutor(4) as ex:
    for k, m in enumerate(ex.map(pagina, range(len(fotos)))):
        hoja.paste(m, (k % COL * MW, k // COL * MH))
hoja.save(f'{sale}/miniaturas.webp', quality=72)

# Texto y productos
llano = lambda s: unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode()
ean = {}
with open(os.path.join(raiz, 'js/productos.js'), encoding='utf-8') as f:
    for l in f:
        if l.startswith('{'):
            p = json.loads(l.rstrip().rstrip(','))
            if p.get('ean'):
                ean.setdefault(p['ean'], p['id'])
subprocess.run(['pdftotext', '-bbox-layout', pdf, tmp + '/t.html'], check=True)
with open(tmp + '/t.html', encoding='utf-8') as f:
    crudo = f.read().split('<page ')[1:]
numeros = lambda s: [float(v) for v in re.findall(r'"([\d.]+)"', s)]
texto = lambda s: ' '.join(html.unescape(w) for w in re.findall(r'<word[^>]*>(.*?)</word>', s))
paginas = []
for b in crudo:
    W, H = numeros(b.split('>')[0])[:2]
    zonas, visto = [], set()
    for caja, dentro in re.findall(r'<block (.*?)>(.*?)</block>', b, re.S):
        cod = [c for c in re.findall(r'\d{13}', texto(dentro)) if c in ean]
        partes = [(caja, cod)] if len(cod) == 1 else [(c, [x for x in re.findall(r'\d{13}', texto(d)) if x in ean]) for c, d in re.findall(r'<line (.*?)>(.*?)</line>', dentro, re.S)]
        for c, codigos in partes:
            if not codigos or ean[codigos[0]] in visto:
                continue
            visto.add(ean[codigos[0]])
            x0, y0, x1, y1 = numeros(c)[:4]
            y0 -= 11 if len(cod) == 1 else 1  # el nombre está en un bloque aparte, justo arriba
            zonas.append([ean[codigos[0]]] + [round(v, 1) for v in ((x0 - 4) / W * 100, y0 / H * 100, (x1 - x0 + 10) / W * 100, (y1 - y0 + 3) / H * 100)])
    palabras = sorted(set(re.findall(r'[a-z0-9]{2,}', llano(texto(b)))))
    paginas.append({'t': ' '.join(palabras), 'z': zonas})
with open(f'{sale}/datos.js', 'w', encoding='utf-8') as f:
    f.write('window.REVISTA_DATOS = ' + json.dumps({'titulo': titulo, 'ancho': ancho, 'alto': alto, 'paginas': paginas}, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(len(fotos), 'páginas,', sum(len(p['z']) for p in paginas), 'productos reconocidos')
