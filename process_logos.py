from PIL import Image
import os
import glob

def process_logo(input_path, output_path):
    # Open the image and convert to RGBA
    img = Image.open(input_path).convert("RGBA")
    datas = img.getdata()

    # Find the bounding box of non-black pixels and make black pixels transparent
    newData = []
    min_x, min_y = img.width, img.height
    max_x, max_y = 0, 0
    
    for y in range(img.height):
        for x in range(img.width):
            item = datas[y * img.width + x]
            # Check if pixel is black or very dark (e.g., RGB all < 30)
            if item[0] < 30 and item[1] < 30 and item[2] < 30:
                newData.append((255, 255, 255, 0)) # Transparent
            else:
                newData.append(item)
                # Update bounding box
                if x < min_x: min_x = x
                if x > max_x: max_x = x
                if y < min_y: min_y = y
                if y > max_y: max_y = y

    img.putdata(newData)

    # Crop to bounding box with a small padding (e.g., 5px)
    if max_x >= min_x and max_y >= min_y:
        padding = 5
        box = (
            max(0, min_x - padding),
            max(0, min_y - padding),
            min(img.width, max_x + padding + 1),
            min(img.height, max_y + padding + 1)
        )
        img = img.crop(box)

    # Save the processed image
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    img.save(output_path, "PNG")
    print(f"Processed {input_path} -> {output_path}")

# Process all logos
logos = glob.glob("LOGO/*.png")
for logo in logos:
    filename = os.path.basename(logo)
    output_path = f"public/images/logo/{filename}"
    process_logo(logo, output_path)

# Create favicon from icon_only.png
icon_path = "public/images/logo/icon_only.png"
if os.path.exists(icon_path):
    icon_img = Image.open(icon_path)
    # Resize to 32x32 for favicon
    icon_img = icon_img.resize((32, 32), Image.Resampling.LANCZOS)
    icon_img.save("public/favicon.ico", format="ICO")
    print("Created favicon.ico")
