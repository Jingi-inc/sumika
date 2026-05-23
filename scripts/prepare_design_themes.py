import os
from PIL import Image, ImageOps

REPO = "/Users/tatemukai/Downloads/local/SUMIKA HP"
SRC_ROOT = os.path.join(REPO, "img", "選べる4つのデザインテーマ")
MAX_W = 1600
QUALITY = 80

CA = "カリフォルニアスタイルの家"
MD = "モダン"
ND = "北欧"
JP = "ジャパンディ"

TASKS = [
    # ── G1 (20枚) ──
    (CA, "3Y1A3178.jpg",      "G1/src/assets/themes/g1_design_california.jpg"),
    (CA, "3Y1A3175.jpg",      "G1/src/assets/themes/g1_design_ca_living.jpg"),
    (CA, "3Y1A3185.jpg",      "G1/src/assets/themes/g1_design_ca_detail.jpg"),
    (CA, "3Y1A3162.jpg",      "G1/src/assets/themes/g1_design_ca_kitchen.jpg"),
    (CA, "3Y1A3180.jpg",      "G1/src/assets/themes/g1_design_ca_facade.jpg"),
    (MD, "S__3260466.jpg",    "G1/src/assets/themes/g1_design_modern.jpg"),
    (MD, "16184285061229.jpg","G1/src/assets/themes/g1_design_md_living.jpg"),
    (MD, "S__3260477.jpg",    "G1/src/assets/themes/g1_design_md_facade.jpg"),
    (MD, "S__3260476.jpg",    "G1/src/assets/themes/g1_design_md_bath.jpg"),
    (MD, "16184285845445.jpg","G1/src/assets/themes/g1_design_md_detail.jpg"),
    (ND, "1225002001.jpg",    "G1/src/assets/themes/g1_design_nordic.jpg"),
    (ND, "1225002078.jpg",    "G1/src/assets/themes/g1_design_nd_living.jpg"),
    (ND, "1225002100.jpg",    "G1/src/assets/themes/g1_design_nd_dining.jpg"),
    (ND, "1225002111.jpg",    "G1/src/assets/themes/g1_design_nd_detail.jpg"),
    (ND, "1225002115.jpg",    "G1/src/assets/themes/g1_design_nd_bedroom.jpg"),
    (JP, "2S3A0628.jpg",      "G1/src/assets/themes/g1_design_japandi.jpg"),
    (JP, "2S3A0708.jpg",      "G1/src/assets/themes/g1_design_jp_living.jpg"),
    (JP, "2S3A0758.jpg",      "G1/src/assets/themes/g1_design_jp_detail.jpg"),
    (JP, "2S3A0662.jpg",      "G1/src/assets/themes/g1_design_jp_facade.jpg"),
    (JP, "2S3A0764.jpg",      "G1/src/assets/themes/g1_design_jp_tatami.jpg"),
    # ── G2 (4枚) ──
    (CA, "3Y1A3168.jpg",      "G2/public/img/g2_design_california.png"),
    (MD, "16184285061229.jpg","G2/public/img/g2_design_modern.png"),
    (ND, "1225002078.jpg",    "G2/public/img/g2_design_nordic.png"),
    (JP, "2S3A0708.jpg",      "G2/public/img/g2_design_japandi.png"),
    # ── ZEH (4枚) ──
    (CA, "3Y1A3173.jpg",      "ZEH/src/assets/themes/theme_california.jpg"),
    (MD, "S__3260473.jpg",    "ZEH/src/assets/themes/theme_modern.jpg"),
    (ND, "1225002100.jpg",    "ZEH/src/assets/themes/theme_scandinavian.jpg"),
    (JP, "2S3A0726.jpg",      "ZEH/src/assets/themes/theme_japandi.jpg"),
]

def save_image(src, dst):
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    im = Image.open(src)
    im = ImageOps.exif_transpose(im)
    if im.mode != "RGB":
        im = im.convert("RGB")
    if im.width > MAX_W:
        ratio = MAX_W / im.width
        im = im.resize((MAX_W, int(im.height * ratio)), Image.LANCZOS)
    im.save(dst, "JPEG", quality=QUALITY, optimize=True)

missing = []
for folder, name, rel in TASKS:
    src = os.path.join(SRC_ROOT, folder, name)
    dst = os.path.join(REPO, rel)
    if not os.path.exists(src):
        print(f"! SKIP {folder}/{name}")
        missing.append((folder, name))
        continue
    save_image(src, dst)
    print(f"OK {rel}")

if missing:
    print("\nMissing files:")
    for f, n in missing:
        print(f"  {f}/{n}")
