# Claude Code 指示書 — G2（HIGH-GRADE LINE）画像差し替え

## 1. 背景・目的

`G2/src/data/g2.ts` は `${import.meta.env.BASE_URL}img` という**ローカルFTPパス**を参照しているが、`G2/public/img/` ディレクトリが存在せず実画像未配置の状態。
このリポジトリにある **`img/G2【青山様邸】/`** の10枚（実際の施工事例写真）を使って、G2ページの画像を全面的に差し替える。

**特殊事情**：
- HEICファイルが1枚あり、JPEGに変換が必要（`IMG_1548.HEIC`）。
- 一部画像はEXIFの向き情報で横倒し表示されている可能性があり、正立化が必要。

## 2. 前提

- リポジトリルート：`/Users/tatemukai/Downloads/local/SUMIKA HP`
- 対象ディレクトリ：`/Users/tatemukai/Downloads/local/SUMIKA HP/G2`
- フレームワーク：Astro
- 編集対象ファイル：`G2/src/data/g2.ts` は**書き換え不要**（`BASE_URL/img/...` を参照しているため、`public/img/` に正しいファイル名で配置すれば自動で繋がる）
- 元画像フォルダ：`/Users/tatemukai/Downloads/local/SUMIKA HP/img/G2【青山様邸】/`
- 出力先：`G2/public/img/` を新設
- 青山様邸は北欧・モダン・ジャパンディ寄りの素材構成。**スタイル別画像はすべて青山様邸で揃う**

## 3. 作業手順

### Step 1. 事前確認

```bash
cd "/Users/tatemukai/Downloads/local/SUMIKA HP/G2"
git status
ls public/  # img/ が存在しないことを確認
```

### Step 2. 画像のリサイズ・HEIC変換・正立化・コピー

`G2/scripts/prepare_images.py` を新規作成。

```python
# G2/scripts/prepare_images.py
import os
from PIL import Image, ImageOps
from pillow_heif import register_heif_opener

register_heif_opener()  # HEICサポートを有効化

SRC = "/Users/tatemukai/Downloads/local/SUMIKA HP/img/G2【青山様邸】"
DST = "/Users/tatemukai/Downloads/local/SUMIKA HP/G2/public/img"
MAX_W = 1600
QUALITY = 80

# 元ファイル名 → 出力ファイル名（g2.ts で参照されているファイル名に合わせる）
RENAME = {
    "S__302694572_0.jpg":                        "g2_hero_main.png",
    "IMG_1548.HEIC":                             "g2_concept_living.png",
    "S__302694566_0.jpg":                        "g2_eq01_highdoor.png",
    "S__302694564_0.jpg":                        "g2_eq02_washbasin.png",
    "EPYD3762.PNG":                              "g2_ac01_indoor_dryer.png",
    "S__302694520_0.jpg":                        "g2_ac02_towel_bar.png",
    "3D51D99F-E856-4300-B291-F86C6151F9A8_0.jpg":"g2_ac03_curtain.png",
    "CB9EEF0E-EF05-40FF-9275-3271B545082C_0.jpg":"g2_ac04_movable_shelf.png",
    "B5B9FED5-09AF-42A2-9246-9E2155645A03_0.jpg":"g2_design_nordic.png",
    # 同じファイルを複数用途に使うパターン
}

# 追加コピー（同一画像を複数キーで使う）
EXTRA_COPY = [
    ("g2_concept_living.png",  "g2_design_california.png"),  # IMG_1548
    ("g2_eq01_highdoor.png",   "g2_design_modern.png"),      # S__302694566
    ("g2_eq02_washbasin.png",  None),  # placeholder, no extra
]

os.makedirs(DST, exist_ok=True)

def save_image(src_path, dst_path):
    im = Image.open(src_path)
    im = ImageOps.exif_transpose(im)  # 向き情報を正立化
    if im.mode != "RGB":
        im = im.convert("RGB")
    if im.width > MAX_W:
        ratio = MAX_W / im.width
        im = im.resize((MAX_W, int(im.height * ratio)), Image.LANCZOS)
    # g2.ts は .png 拡張子で参照しているが、写真はJPEGで保存（拡張子だけ.png）
    # → Astroの dev server はバイナリで返すので拡張子ミスマッチでも表示自体は動くが、
    #   厳密には拡張子と中身を合わせる方が安全。ここでは .png 拡張子のままJPEG保存にする。
    #   ※ 必要に応じて、g2.ts 側を .jpg に変える方針も検討可（後述）。
    im.save(dst_path, "JPEG", quality=QUALITY, optimize=True)
    print(f"✓ {os.path.basename(dst_path)}  ({im.size[0]}x{im.size[1]})")

for src_name, dst_name in RENAME.items():
    src = os.path.join(SRC, src_name)
    dst = os.path.join(DST, dst_name)
    save_image(src, dst)

# 同じ画像を別ファイル名で複製
import shutil
for base, copy_to in EXTRA_COPY:
    if copy_to:
        shutil.copy(os.path.join(DST, base), os.path.join(DST, copy_to))
        print(f"  ↳ copy: {copy_to}")

# 追加でジャパンディ用に S__302694565 を確保
src_jp = os.path.join(SRC, "S__302694565_0.jpg")
dst_jp = os.path.join(DST, "g2_design_japandi.png")
save_image(src_jp, dst_jp)
```

実行：

```bash
cd "/Users/tatemukai/Downloads/local/SUMIKA HP/G2"
pip install --break-system-packages Pillow pillow-heif
python3 scripts/prepare_images.py
```

### Step 3. （任意）拡張子の整合性

`g2.ts` 側は `.png` で参照しているが、中身はJPEGで保存している。完全に整合させたい場合は `g2.ts` の `.png` を `.jpg` に一括置換し、上記スクリプトの保存ファイル名も `.jpg` に揃える方が望ましい。判断基準：

- そのままでも動くが、Network タブで Content-Type が `image/jpeg` で返るのに拡張子が `.png` という見た目の不整合が発生する。
- 厳密にやるなら `.jpg` に統一すること。

Claude Code 側で判断し、**`.jpg` に統一する場合は `g2.ts` 内の `.png` 参照を全て `.jpg` に置換**してから保存スクリプトのファイル名も合わせる。

### Step 4. ビルド確認

```bash
cd "/Users/tatemukai/Downloads/local/SUMIKA HP/G2"
npm run build
```

### Step 5. 動作確認

```bash
npm run preview
```

ブラウザで開き、以下を目視確認：
- Hero に外観（白基調＋杉板アクセント）が出ているか
- Concept Image にアイランドキッチン＋木目天井の写真が出ているか
- Equipment 5枚スライダーの EQ01（ハイドア）／EQ02（モルタル造作洗面）が出ているか
- Design 4タブ（California / Modern / Nordic / Japandi）すべてに写真が出ているか
- Accessories 4枚（食洗機／パントリー／天井／玄関）が表示されるか

## 4. 差し替えマッピング一覧表

| g2.ts キー | 出力ファイル名 | 元ファイル | 内容 |
| --- | --- | --- | --- |
| HERO_IMG | g2_hero_main.png | S__302694572_0.jpg | 外観（白＋杉板） |
| CONCEPT_IMG | g2_concept_living.png | IMG_1548.HEIC | アイランドキッチン＋木目天井 |
| EQ_ITEMS[0] EQ01 ハイドア | g2_eq01_highdoor.png | S__302694566_0.jpg | LDK＋スケルトン階段 |
| EQ_ITEMS[1] EQ02 鋳物洗面 | g2_eq02_washbasin.png | S__302694564_0.jpg | モルタル造作洗面 |
| EQ_ITEMS[2] EQ03 プラチナノバブル | （未差し替え） | — | TODO：機器単品カットなし |
| EQ_ITEMS[3] EQ04 換気 | （未差し替え） | — | TODO：機器単品カットなし |
| EQ_ITEMS[4] EQ05 電子錠 | （未差し替え） | — | TODO：機器単品カットなし |
| ACC_FRAMES[0] AC01 屋内物干し | g2_ac01_indoor_dryer.png | EPYD3762.PNG | ビルトイン食洗機（要キャプ調整※） |
| ACC_FRAMES[1] AC02 タオルバー | g2_ac02_towel_bar.png | S__302694520_0.jpg | アーチ型パントリー（要キャプ調整※） |
| ACC_FRAMES[2] AC05 カーテン | g2_ac03_curtain.png | 3D51D99F...jpg | 折り上げ天井（要キャプ調整※） |
| ACC_FRAMES[3] AC08 可動棚 | g2_ac04_movable_shelf.png | CB9EEF0E...jpg | 玄関ホール（要キャプ調整※） |
| DSN_ITEMS[0] カリフォルニア | g2_design_california.png | IMG_1548.HEIC（複製） | アイランドキッチン |
| DSN_ITEMS[1] モダン | g2_design_modern.png | S__302694566_0.jpg（複製） | LDK＋階段 |
| DSN_ITEMS[2] 北欧 | g2_design_nordic.png | B5B9FED5...jpg | 明るい木目LDK |
| DSN_ITEMS[3] ジャパンディ | g2_design_japandi.png | S__302694565_0.jpg | 格子壁＋木目 |

> ※ Accessories のキャプション（`ACC_LIST` の `name`）と画像の内容がズレるため、**ACC_FRAMES の cap（"AC / 01" など）と紐付く番号を見直す**こと。
> 候補：`cap: 'AC / 09'`（食洗機 → 家具に近い）など、`ACC_LIST` 側の番号と整合させる。または `ACC_FRAMES` のキャプションを内容に合わせて書き換える。

## 5. 残課題（TODO）

- EQ03 プラチナノバブル／EQ04 換気システム／EQ05 玄関ドア電子錠 → 機器単品カットなし。メーカー提供画像の手配要。
- ACC_FRAMES のキャプション番号の整合性（4. の表 ※ 参照）。
- HEIC変換した画像（`g2_concept_living.png` / `g2_design_california.png`）の画質を目視確認すること。

これらは `g2.ts` の該当行に `// TODO: ...` コメントを追加して可視化しておく。
