from PIL import Image
import os
import glob

def strip_top_label(image_path):
    try:
        img = Image.open(image_path).convert("RGBA")
        
        # Find horizontal empty rows
        empty_rows = []
        for y in range(img.height):
            is_empty = True
            for x in range(img.width):
                if img.getpixel((x,y))[3] > 0:
                    is_empty = False
                    break
            if is_empty:
                empty_rows.append(y)
                
        # Find the first large gap (e.g. > 15 pixels)
        gap_start = -1
        gap_end = -1
        current_gap = 0
        current_start = -1
        
        for y in range(img.height):
            if y in empty_rows:
                if current_start == -1:
                    current_start = y
                current_gap += 1
            else:
                if current_gap > 15 and current_start < img.height / 2: # gap in top half
                    gap_start = current_start
                    gap_end = y
                    break
                current_gap = 0
                current_start = -1
                
        if gap_end != -1:
            # Crop everything below the gap
            box = (0, gap_end, img.width, img.height)
            img = img.crop(box)
            
            # Now tightly crop again
            datas = img.getdata()
            min_x, min_y = img.width, img.height
            max_x, max_y = 0, 0
            for y in range(img.height):
                for x in range(img.width):
                    if img.getpixel((x,y))[3] > 0:
                        if x < min_x: min_x = x
                        if x > max_x: max_x = x
                        if y < min_y: min_y = y
                        if y > max_y: max_y = y
            if max_x >= min_x and max_y >= min_y:
                img = img.crop((min_x, min_y, max_x + 1, max_y + 1))
            
            img.save(image_path, "PNG")
            print(f"Stripped label from {image_path}")
            return True
        return False
    except Exception as e:
        print(f"Error {image_path}: {e}")
        return False

files = glob.glob("public/images/logo/*.png")
for f in files:
    strip_top_label(f)

# Recreate favicon
icon_img = Image.open("public/images/logo/logo-icon-1.png")
icon_img = icon_img.resize((32, 32), Image.Resampling.LANCZOS)
icon_img.save("public/favicon.ico", format="ICO")
print("Recreated favicon.ico")
