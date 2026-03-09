import os
from PIL import Image

images = [
    "Dean faculty of engineering.png",
    "Dean Faculty of management.png",
    "Dean Faculty of natural sciences.png",
    "Dean Faculty of environmental sciences.png"
]

for img_name in images:
    if os.path.exists(img_name):
        with Image.open(img_name) as img:
            print(f"{img_name}: {img.size}")
    else:
        print(f"Not found: {img_name}")
