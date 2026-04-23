from PIL import Image
import glob

for file in glob.glob('public/images/before-after-*.jpg'):
    img = Image.open(file).convert('L')
    pixels = img.load()
    w, h = img.size
    
    # find rows that are NOT completely white (> 250)
    top = 0
    bottom = h - 1
    for y in range(h):
        is_white = True
        for x in range(w):
            if pixels[x, y] < 250:
                is_white = False
                break
        if not is_white:
            top = y
            break
            
    for y in range(h-1, -1, -1):
        is_white = True
        for x in range(w):
            if pixels[x, y] < 250:
                is_white = False
                break
        if not is_white:
            bottom = y
            break
            
    print(f"{file}: photo is between y={top} and y={bottom}")
