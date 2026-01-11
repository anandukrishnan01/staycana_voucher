from PIL import Image

def remove_bg():
    try:
        img = Image.open('src/assets/logo-latest.png')
        img = img.convert("RGBA")
        datas = img.getdata()
        
        # Get background color from top-left
        bg_color = datas[0] # (r, g, b, a)
        print(f"Background color detected: {bg_color}")
        
        new_data = []
        tolerance = 10 # variance for compression artifacts
        
        bg_r, bg_g, bg_b = bg_color[:3]

        for item in datas:
            # Check if pixel is close to background color
            r, g, b = item[:3]
            if (abs(r - bg_r) < tolerance and 
                abs(g - bg_g) < tolerance and 
                abs(b - bg_b) < tolerance):
                new_data.append((255, 255, 255, 0)) # Transparent
            else:
                new_data.append(item)

        img.putdata(new_data)
        img.save("src/assets/logo-transparent.png", "PNG")
        print("Successfully created src/assets/logo-transparent.png")
        
    except Exception as e:
        print(f"Error: {e}")

remove_bg()
