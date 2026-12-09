"""Generate responsive blog covers. Run with Python + Pillow when artwork changes."""
from pathlib import Path
from PIL import Image
root = Path(__file__).resolve().parent.parent / 'public/images/blog'
count = 0
for source in sorted(root.glob('*.webp')):
    if source.stem.endswith(('-600', '-1000')):
        continue
    with Image.open(source) as image:
        for width in (600, 1000):
            if width >= image.width:
                continue
            target = source.with_name(f'{source.stem}-{width}.webp')
            size = (width, round(image.height * width / image.width))
            image.convert('RGB').resize(size, Image.Resampling.LANCZOS).save(target, 'WEBP', quality=85, method=6)
            count += 1
print(f'Generated {count} responsive blog covers.')
