from PIL import Image
import sys

try:
    img = Image.open('src/assets/logo-latest.png')
    # Get top-left pixel color
    pixel = img.getpixel((0, 0))
    print(f"Top-left pixel: {pixel}")
    
    # Get top-right
    width, height = img.size
    pixel_tr = img.getpixel((width-1, 0))
    print(f"Top-right pixel: {pixel_tr}")

    # Convert to hex
    def rgb_to_hex(rgb):
        return '#{:02x}{:02x}{:02x}'.format(rgb[0], rgb[1], rgb[2])
    
    if len(pixel) >= 3:
         print(f"Hex: {rgb_to_hex(pixel[:3])}")

except Exception as e:
    print(f"Error: {e}")
