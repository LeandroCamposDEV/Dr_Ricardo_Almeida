from PIL import Image

def find_text_lines(file):
    img = Image.open(file).convert('L')
    pixels = img.load()
    w, h = img.size
    
    print(f"--- {file} ---")
    for y in range(0, h, 5):
        has_dark = False
        for x in range(w):
            if pixels[x, y] < 200:
                has_dark = True
                break
        if has_dark:
            print(f"Dark pixels at y={y}")

find_text_lines('public/images/before-after-3.jpg')
find_text_lines('public/images/before-after-4.jpg')
