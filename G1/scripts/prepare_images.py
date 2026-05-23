import os
from PIL import Image, ImageOps

SRC = "/Users/tatemukai/Downloads/local/SUMIKA HP/img/G1【近藤様邸】"
DST = "/Users/tatemukai/Downloads/local/SUMIKA HP/G1/src/assets/g1"
MAX_W = 1600
QUALITY = 80

RENAME = {
    "20260415_082336849_iOS.jpg": "g1_hero_main.jpg",
    "IMG_0032.JPG":               "g1_concept_living.jpg",
    "IMG_0022.JPG":               "g1_concept_living_detail.jpg",
    "IMG_0016.JPG":               "g1_concept_family_scene.jpg",
    "IMG_0175.JPG":               "g1_eq01_highdoor.jpg",
    "IMG_0020.JPG":               "g1_kitchen_side.jpg",
    "IMG_0040.JPG":               "g1_voidview_above.jpg",
    "IMG_0075.JPG":               "g1_bath_entrance.jpg",
    "IMG_0081.JPG":               "g1_lavatory.jpg",
    "IMG_0087.JPG":               "g1_bedroom.jpg",
    "IMG_0103.JPG":               "g1_ceiling_detail.jpg",
    "IMG_0114.JPG":               "g1_stair_hall.jpg",
    "IMG_0124.JPG":               "g1_pendant_detail.jpg",
    "IMG_0157.JPG":               "g1_toilet_interior.jpg",
    "IMG_0169.JPG":               "g1_voidview_handrail.jpg",
}

os.makedirs(DST, exist_ok=True)

for src_name, dst_name in RENAME.items():
    src = os.path.join(SRC, src_name)
    dst = os.path.join(DST, dst_name)
    if not os.path.exists(src):
        print(f"! SKIP {src_name}")
        continue
    im = Image.open(src)
    im = ImageOps.exif_transpose(im)
    if im.mode != "RGB":
        im = im.convert("RGB")
    if im.width > MAX_W:
        ratio = MAX_W / im.width
        im = im.resize((MAX_W, int(im.height * ratio)), Image.LANCZOS)
    im.save(dst, "JPEG", quality=QUALITY, optimize=True)
    print(f"OK {dst_name}  ({im.size[0]}x{im.size[1]})")
