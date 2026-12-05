"""Une las capturas de una carpeta en un PDF.

Uso: python3 tools/make-pdf.py [carpeta] [salida.pdf]
"""
import glob
import sys

from PIL import Image

folder = sys.argv[1] if len(sys.argv) > 1 else 'assets'
out = sys.argv[2] if len(sys.argv) > 2 else 'presentacion.pdf'

files = sorted(glob.glob(f'{folder}/shot-*.png'))
if not files:
    raise SystemExit(f'No hay capturas en {folder}. Ejecuta primero: npm run shots')

imgs = [Image.open(f).convert('RGB') for f in files]
imgs[0].save(out, save_all=True, append_images=imgs[1:], resolution=150.0)
print(f'PDF generado con {len(imgs)} diapositivas → {out}')
