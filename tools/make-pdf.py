"""Genera un PDF a partir de las capturas de assets/shot-*.png."""
import glob
from PIL import Image

files = sorted(glob.glob('assets/shot-*.png'))
if not files:
    raise SystemExit('No hay capturas. Ejecuta primero: npm run shots')
imgs = [Image.open(f).convert('RGB') for f in files]
imgs[0].save(
    'Capitan-America-y-el-Soldado-del-Invierno.pdf',
    save_all=True,
    append_images=imgs[1:],
    resolution=150.0,
)
print(f'PDF generado con {len(imgs)} diapositivas.')
