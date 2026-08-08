from PIL import Image
import os
import glob
import shutil

# Clear old processed logos
if os.path.exists("public/images/logo"):
    shutil.rmtree("public/images/logo")
os.makedirs("public/images/logo", exist_ok=True)

def process_logo(input_path, output_name):
    try:
        img = Image.open(input_path).convert("RGBA")
        datas = img.getdata()

        newData = []
        min_x, min_y = img.width, img.height
        max_x, max_y = 0, 0
        
        # Check if the image has a predominantly white background instead of black
        # Sample corners
        corners = [
            img.getpixel((0,0)), 
            img.getpixel((img.width-1, 0)),
            img.getpixel((0, img.height-1)),
            img.getpixel((img.width-1, img.height-1))
        ]
        
        is_white_bg = sum([1 for c in corners if c[0]>200 and c[1]>200 and c[2]>200]) >= 3

        for y in range(img.height):
            for x in range(img.width):
                item = datas[y * img.width + x]
                if is_white_bg:
                    if item[0] > 240 and item[1] > 240 and item[2] > 240:
                        newData.append((255, 255, 255, 0))
                        continue
                else:
                    if item[0] < 30 and item[1] < 30 and item[2] < 30:
                        newData.append((255, 255, 255, 0))
                        continue
                
                newData.append(item)
                if x < min_x: min_x = x
                if x > max_x: max_x = x
                if y < min_y: min_y = y
                if y > max_y: max_y = y

        img.putdata(newData)

        if max_x >= min_x and max_y >= min_y:
            padding = 10
            box = (
                max(0, min_x - padding),
                max(0, min_y - padding),
                min(img.width, max_x + padding + 1),
                min(img.height, max_y + padding + 1)
            )
            img = img.crop(box)

        output_path = f"public/images/logo/{output_name}"
        img.save(output_path, "PNG")
        print(f"Processed: {output_name} (Size: {img.width}x{img.height})")
        return img
    except Exception as e:
        print(f"Failed {input_path}: {e}")
        return None

# Process all PNGs in LOGO
logos = glob.glob("LOGO/*.png")
logos.sort() # sort chronologically or alphabetically

square_count = 1
wide_count = 1

for logo in logos:
    # Just to analyze aspect ratio before cropping, we'll let process_logo return cropped image
    # and then rename it properly, but since process_logo saves it, we can rename after.
    # Actually, we can process in memory, determine aspect ratio, then save.
    
    img = Image.open(logo).convert("RGBA")
    datas = img.getdata()
    min_x, min_y = img.width, img.height
    max_x, max_y = 0, 0
    is_white_bg = False
    if len(datas) > 0:
        c = datas[0]
        if c[0]>200 and c[1]>200 and c[2]>200: is_white_bg = True
        
    for y in range(img.height):
        for x in range(img.width):
            item = datas[y * img.width + x]
            is_bg = (item[0] > 240 and item[1] > 240 and item[2] > 240) if is_white_bg else (item[0] < 30 and item[1] < 30 and item[2] < 30)
            if not is_bg:
                if x < min_x: min_x = x
                if x > max_x: max_x = x
                if y < min_y: min_y = y
                if y > max_y: max_y = y

    w = max_x - min_x
    h = max_y - min_y
    if w <= 0 or h <= 0: continue
    
    ratio = w / h
    if ratio > 1.5:
        name = f"logo-horizontal-{wide_count}.png"
        wide_count += 1
    else:
        name = f"logo-icon-{square_count}.png"
        square_count += 1
        
    process_logo(logo, name)

# Also create favicon
try:
    if os.path.exists("public/images/logo/logo-icon-1.png"):
        icon_img = Image.open("public/images/logo/logo-icon-1.png")
        icon_img = icon_img.resize((32, 32), Image.Resampling.LANCZOS)
        icon_img.save("public/favicon.ico", format="ICO")
        print("Updated favicon.ico with logo-icon-1.png")
except Exception as e:
    print(f"Favicon error: {e}")

