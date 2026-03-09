import os
from PIL import Image

images = [
    "Dean faculty of engineering.png",
    "Dean Faculty of management.png",
    "Dean Faculty of natural sciences.png",
    "Dean Faculty of environmental sciences.png"
]

def auto_crop_bottom(img_path):
    if not os.path.exists(img_path):
        print(f"Skipping {img_path}, not found.")
        return

    with Image.open(img_path) as img:
        img = img.convert("RGB")
        width, height = img.size
        pixels = img.load()
        
        # Scan from the bottom up. We are looking for the transition from the white/grey text area
        # to the actual photo.
        # We'll check the average "brightness" of a row. The text area is mostly white/paper color.
        # So we look for a row where the average brightness drops (i.e. we hit the dark suit/gown/background).
        
        transition_y = height - 1
        
        for y in range(height - 1, 0, -1):
            brightness_sum = 0
            for x in range(width):
                r, g, b = pixels[x, y]
                brightness = (r + g + b) / 3
                brightness_sum += brightness
                
            avg_brightness = brightness_sum / width
            
            # The paper background is usually > 200, though might have shadows.
            # If the average brightness drops below 180, we likely hit the image.
            if avg_brightness < 180:
                # Add a small buffer to avoid cutting the actual photo too tightly
                transition_y = y + int(height * 0.02)
                break
                
        # If we didn't find a clear transition, fallback to 15% crop from bottom
        if transition_y >= height * 0.98 or transition_y < height * 0.5:
            transition_y = int(height * 0.82)
            
        print(f"Cropping {img_path}: {width}x{height} -> {width}x{transition_y}")
        
        cropped_img = img.crop((0, 0, width, transition_y))
        
        # Save over the original or as a new file. Let's save as new file ending with _cropped.png
        # wait, the prompt says "the image attached to the Dean of the faculty of Engineering should be @[Dean faculty of engineering.png]"
        # meaning we should probably replace the original or just save as same name to keep the project clean.
        # Let's overwrite the original since we are committing this to git and we don't need the uncropped one.
        cropped_img.save(img_path)

for img_path in images:
    auto_crop_bottom(img_path)
