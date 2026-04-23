from PIL import Image

def analyze_margins(file):
    img = Image.open(file).convert('L')
    pixels = img.load()
    w, h = img.size
    
    # Check top margin (0 to 100)
    top_non_white = False
    for y in range(150):
        for x in range(w):
            if pixels[x, y] < 240:
                top_non_white = True
                break
                
    # Check bottom margin (h-150 to h)
    bottom_non_white = False
    for y in range(h-150, h):
        for x in range(w):
            if pixels[x, y] < 240:
                bottom_non_white = True
                break

    print(f"{file}: top_has_text={top_non_white}, bottom_has_text={bottom_non_white}")

analyze_margins('public/images/before-after-3.jpg')
analyze_margins('public/images/before-after-4.jpg')
