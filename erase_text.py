from PIL import Image, ImageDraw, ImageFont

# Image 3: text is at the bottom
img3 = Image.open('public/images/before-after-3.jpg')
draw3 = ImageDraw.Draw(img3)
# Draw white rectangle over the bottom area
draw3.rectangle([(0, 700), (img3.width, img3.height)], fill=(255, 255, 255))
img3.save('public/images/before-after-3.jpg')

# Image 4: text is at the top
img4 = Image.open('public/images/before-after-4.jpg')
draw4 = ImageDraw.Draw(img4)
# Draw white rectangle over the top area
draw4.rectangle([(0, 0), (img4.width, 210)], fill=(255, 255, 255))
img4.save('public/images/before-after-4.jpg')

print("Text erased!")
