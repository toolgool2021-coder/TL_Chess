"""Regenerate the small WebP copies used by the board. Requires Pillow."""
from pathlib import Path
from PIL import Image

for category, size in (("pieces", 256), ("moves", 96)):
    source = Path("image") / category
    target = Path("image/optimized") / category
    target.mkdir(parents=True, exist_ok=True)
    for path in source.glob("*.png"):
        with Image.open(path) as image:
            image = image.convert("RGBA")
            image.thumbnail((size, size), Image.Resampling.LANCZOS)
            image.save(target / (path.stem + ".webp"), "WEBP", quality=88, method=6)
