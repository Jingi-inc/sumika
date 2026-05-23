import os
import shutil
from PIL import Image, ImageOps
from pillow_heif import register_heif_opener

register_heif_opener()

SRC = "/Users/tatemukai/Downloads/local/SUMIKA HP/img/G2【青山様邸】"
DST = "/Users/tatemukai/Downloads/local/SUMIKA HP/G2/public/img"
MAX_W = 1600
QUALITY = 80

RENAME = {
    "S__302694572_0.jpg":                          "g2_hero_main.png",
    "IMG_1548.HEIC":                               "g2_concept_living.png",
    "S__302694566_0.jpg":                          "g2_eq01_highdoor.png",
    "S__302694564_0.jpg":                          "g2_eq02_washbasin.png",
    "EPYD3762.PNG":                                "g2_ac01_indoor_dryer.png",
    "S__302694520_0.jpg":                          "g2_ac02_towel_bar.png",
    "3D51D99F-E856-4300-B291-F86C6151F9A8_0.jpg":  "g2_ac03_curtain.png",
    "CB9EEF0E-EF05-40FF-9275-3271B545082C_0.jpg":  "g2_ac04_movable_shelf.png",
    "B5B9FED5-09AF-42A2-9246-9E2155645A03_0.jpg":  "g2_design_nordic.png",
    "S__302694565_0.jpg":                          "g2_design_japandi.png",
}

EXTRA_COPY = [
    ("g2_concept_living.png", "g2_design_california.png"),
    ("g2_eq01_highdoor.png",  "g2_design_modern.png"),
]

os.makedirs(DST, exist_ok=True)

def save_image(src_path, dst_path):
    im = Image.open(src_path)
    im = ImageOps.exif_transpose(im)
    if im.mode != "RGB":
        im = im.convert("RGB")
    if im.width > MAX_W:
        ratio = MAX_W / im.width
        im = im.resize((MAX_W, int(im.height * ratio)), Image.LANCZOS)
    im.save(dst_path, "JPEG", quality=QUALITY, optimize=True)
    print(f"OK {os.path.basename(dst_path)}  ({im.size[0]}x{im.size[1]})")

for src_name, dst_name in RENAME.items():
    src = os.path.join(SRC, src_name)
    dst = os.path.join(DST, dst_name)
    if not os.path.exists(src):
        print(f"! SKIP {src_name}")
        continue
    save_image(src, dst)

for base, copy_to in EXTRA_COPY:
    src = os.path.join(DST, base)
    dst = os.path.join(DST, copy_to)
    if os.path.exists(src):
        shutil.copy(src, dst)
        print(f"  copy -> {copy_to}")
