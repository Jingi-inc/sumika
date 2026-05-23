# Claude Code 指示書 — 4つのデザインテーマ画像差し替え（G1 / G2 / ZEH 共通）

## 1. 背景・目的

各サイトの「Design / DESIGN（4つのデザインテーマから選べる）」セクションは、現状すべてプレースホルダーURLや画像未配置の状態。
`img/選べる4つのデザインテーマ/` 配下に、テーマ別の実素材が以下のように揃っているので、これを使って3サイトのデザインテーマ枠を一括で差し替える。

| テーマフォルダ | 写真枚数 |
| --- | --- |
| カリフォルニアスタイルの家 | 35 |
| モダン | 12 |
| 北欧 | 156 |
| ジャパンディ | 74 |

**対象サイト・必要枚数の内訳**：

| サイト | 該当データキー | スロット構成 | 必要枚数 |
| --- | --- | --- | --- |
| G1 | `DSN_TABS` | 4タブ × 5枚（exterior + 4サブ） | **20枚** |
| G2 | `DSN_ITEMS` | 4テーマ × 1枚 | **4枚** |
| ZEH | `designThemes` | 4テーマ × 1枚 | **4枚** |

> ※ コンパクト平屋（HIRAYA）には 4 デザインテーマ枠がないため対象外。

## 2. 前提

- リポジトリルート：`/Users/tatemukai/Downloads/local/SUMIKA HP`
- 元画像フォルダ：`/Users/tatemukai/Downloads/local/SUMIKA HP/img/選べる4つのデザインテーマ/`
- 編集対象ファイル：
  - `G1/src/data/g1.ts`（DSN_TABS）
  - `G2/src/data/g2.ts`（DSN_ITEMS）
  - `ZEH/src/data/zeh.ts`（designThemes）
- 出力先：
  - G1 → `G1/src/assets/themes/` を新設（Astroの `import` 経由で利用）
  - G2 → `G2/public/img/`（既存ディレクトリ、`${BASE_URL}img/` 参照）
  - ZEH → `ZEH/src/assets/zeh/` または `ZEH/src/assets/themes/` を新設

## 3. 画像選定マッピング

> 各テーマフォルダから事前に厳選した代表カット。Claude Code 側で**ここで指定した元ファイルを必ずそのまま使う**こと（別ファイルを勝手に選ばない）。

### 3-1. G1（DSN_TABS — 4タブ × 5枚＝20枚）

| タブ | スロット | 元ファイル（テーマフォルダ） | 出力名 |
| --- | --- | --- | --- |
| ca (カリフォルニア) | exterior | カリフォルニアスタイルの家/3Y1A3178.jpg | g1_design_california.jpg |
| ca | living | カリフォルニアスタイルの家/3Y1A3175.jpg | g1_design_ca_living.jpg |
| ca | detail | カリフォルニアスタイルの家/3Y1A3185.jpg | g1_design_ca_detail.jpg |
| ca | kitchen | カリフォルニアスタイルの家/3Y1A3162.jpg | g1_design_ca_kitchen.jpg |
| ca | facade | カリフォルニアスタイルの家/3Y1A3180.jpg | g1_design_ca_facade.jpg |
| md (モダン) | exterior | モダン/S__3260466.jpg | g1_design_modern.jpg |
| md | living | モダン/16184285061229.jpg | g1_design_md_living.jpg |
| md | facade | モダン/S__3260477.jpg | g1_design_md_facade.jpg |
| md | bath | モダン/S__3260476.jpg | g1_design_md_bath.jpg |
| md | detail | モダン/16184285845445.jpg | g1_design_md_detail.jpg |
| nd (北欧) | exterior | 北欧/1225002001.jpg | g1_design_nordic.jpg |
| nd | living | 北欧/1225002078.jpg | g1_design_nd_living.jpg |
| nd | dining | 北欧/1225002100.jpg | g1_design_nd_dining.jpg |
| nd | detail | 北欧/1225002111.jpg | g1_design_nd_detail.jpg |
| nd | bedroom | 北欧/1225002034.jpg | g1_design_nd_bedroom.jpg |
| jp (ジャパンディ) | exterior | ジャパンディ/2S3A0628.jpg | g1_design_japandi.jpg |
| jp | living | ジャパンディ/2S3A0708.jpg | g1_design_jp_living.jpg |
| jp | detail | ジャパンディ/2S3A0758.jpg | g1_design_jp_detail.jpg |
| jp | facade | ジャパンディ/2S3A0662.jpg | g1_design_jp_facade.jpg |
| jp | tatami | ジャパンディ/2S3A0737.jpg | g1_design_jp_tatami.jpg |

> **補足**：北欧の `bedroom` は厳密なベッドルームカットではなく「木目キッチン（明るい）」の代替。ジャパンディの `tatami` も厳密な畳カットではなく「ベッドルーム＋間接照明」の代替。これらは別案件素材でいずれ差し替えるとよい（TODOコメント明記）。

### 3-2. G2（DSN_ITEMS — 4テーマ × 1枚）

| テーマ | 元ファイル | 出力名 |
| --- | --- | --- |
| California | カリフォルニアスタイルの家/3Y1A3168.jpg | g2_design_california.png |
| Modern | モダン/16184285061229.jpg | g2_design_modern.png |
| Nordic | 北欧/1225002078.jpg | g2_design_nordic.png |
| Japandi | ジャパンディ/2S3A0708.jpg | g2_design_japandi.png |

> ※ `g2.ts` は `.png` 拡張子で参照しているが、保存はJPEGでよい（既出の `claude-code-g2.md` 指示書と同じ運用）。完全に整合させたい場合は `g2.ts` 側を `.jpg` に置換。

### 3-3. ZEH（designThemes — 4テーマ × 1枚）

| テーマ | 元ファイル | 出力名 |
| --- | --- | --- |
| California | カリフォルニアスタイルの家/3Y1A3173.jpg | theme_california.jpg |
| Modern | モダン/S__3260473.jpg | theme_modern.jpg |
| Scandinavian | 北欧/1225002100.jpg | theme_scandinavian.jpg |
| Japandi | ジャパンディ/2S3A0708.jpg | theme_japandi.jpg |

> 既存の `0033 / 0036 / 0050 / 0058` を上書きせず、新規ファイルとして配置すること（既存の写真は別の役割を持つ可能性があるため）。

## 4. 作業手順

### Step 1. 事前確認

```bash
cd "/Users/tatemukai/Downloads/local/SUMIKA HP"
git status
```

### Step 2. 画像のリサイズ・正立化・コピー（全サイト一括）

リポジトリルート直下に `scripts/prepare_design_themes.py` を新規作成。

```python
# scripts/prepare_design_themes.py
import os, shutil
from PIL import Image, ImageOps

REPO = "/Users/tatemukai/Downloads/local/SUMIKA HP"
SRC_ROOT = os.path.join(REPO, "img", "選べる4つのデザインテーマ")
MAX_W = 1600
QUALITY = 80

# (テーマフォルダ名, 元ファイル名) → (出力先絶対パス)
TASKS = [
    # ── G1 (20枚) ────────────────────────────────
    ("カリフォルニアスタイルの家", "3Y1A3178.jpg", "G1/src/assets/themes/g1_design_california.jpg"),
    ("カリフォルニアスタイルの家", "3Y1A3175.jpg", "G1/src/assets/themes/g1_design_ca_living.jpg"),
    ("カリフォルニアスタイルの家", "3Y1A3185.jpg", "G1/src/assets/themes/g1_design_ca_detail.jpg"),
    ("カリフォルニアスタイルの家", "3Y1A3162.jpg", "G1/src/assets/themes/g1_design_ca_kitchen.jpg"),
    ("カリフォルニアスタイルの家", "3Y1A3180.jpg", "G1/src/assets/themes/g1_design_ca_facade.jpg"),
    ("モダン",                       "S__3260466.jpg",     "G1/src/assets/themes/g1_design_modern.jpg"),
    ("モダン",                       "16184285061229.jpg", "G1/src/assets/themes/g1_design_md_living.jpg"),
    ("モダン",                       "S__3260477.jpg",     "G1/src/assets/themes/g1_design_md_facade.jpg"),
    ("モダン",                       "S__3260476.jpg",     "G1/src/assets/themes/g1_design_md_bath.jpg"),
    ("モダン",                       "16184285845445.jpg", "G1/src/assets/themes/g1_design_md_detail.jpg"),
    ("北欧",                         "1225002001.jpg", "G1/src/assets/themes/g1_design_nordic.jpg"),
    ("北欧",                         "1225002078.jpg", "G1/src/assets/themes/g1_design_nd_living.jpg"),
    ("北欧",                         "1225002100.jpg", "G1/src/assets/themes/g1_design_nd_dining.jpg"),
    ("北欧",                         "1225002111.jpg", "G1/src/assets/themes/g1_design_nd_detail.jpg"),
    ("北欧",                         "1225002034.jpg", "G1/src/assets/themes/g1_design_nd_bedroom.jpg"),
    ("ジャパンディ",                 "2S3A0628.jpg", "G1/src/assets/themes/g1_design_japandi.jpg"),
    ("ジャパンディ",                 "2S3A0708.jpg", "G1/src/assets/themes/g1_design_jp_living.jpg"),
    ("ジャパンディ",                 "2S3A0758.jpg", "G1/src/assets/themes/g1_design_jp_detail.jpg"),
    ("ジャパンディ",                 "2S3A0662.jpg", "G1/src/assets/themes/g1_design_jp_facade.jpg"),
    ("ジャパンディ",                 "2S3A0737.jpg", "G1/src/assets/themes/g1_design_jp_tatami.jpg"),

    # ── G2 (4枚) ─────────────────────────────────
    ("カリフォルニアスタイルの家", "3Y1A3168.jpg",       "G2/public/img/g2_design_california.png"),
    ("モダン",                       "16184285061229.jpg", "G2/public/img/g2_design_modern.png"),
    ("北欧",                         "1225002078.jpg",     "G2/public/img/g2_design_nordic.png"),
    ("ジャパンディ",                 "2S3A0708.jpg",       "G2/public/img/g2_design_japandi.png"),

    # ── ZEH (4枚) ────────────────────────────────
    ("カリフォルニアスタイルの家", "3Y1A3173.jpg", "ZEH/src/assets/themes/theme_california.jpg"),
    ("モダン",                       "S__3260473.jpg", "ZEH/src/assets/themes/theme_modern.jpg"),
    ("北欧",                         "1225002100.jpg", "ZEH/src/assets/themes/theme_scandinavian.jpg"),
    ("ジャパンディ",                 "2S3A0708.jpg", "ZEH/src/assets/themes/theme_japandi.jpg"),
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

for theme_folder, src_name, rel_dst in TASKS:
    src = os.path.join(SRC_ROOT, theme_folder, src_name)
    dst = os.path.join(REPO, rel_dst)
    if not os.path.exists(src):
        print(f"! SKIP {theme_folder}/{src_name}")
        continue
    save_image(src, dst)
    print(f"✓ {rel_dst}")
```

実行：

```bash
cd "/Users/tatemukai/Downloads/local/SUMIKA HP"
pip install --break-system-packages Pillow
python3 scripts/prepare_design_themes.py
```

### Step 3. G1 (`g1.ts`) の `DSN_TABS` を差し替え

`G1/src/data/g1.ts` の先頭の `import` セクションに以下を追加：

```ts
// ── デザインテーマ画像（4テーマ×5枚） ────────
import dsnCaExterior  from '../assets/themes/g1_design_california.jpg';
import dsnCaLiving    from '../assets/themes/g1_design_ca_living.jpg';
import dsnCaDetail    from '../assets/themes/g1_design_ca_detail.jpg';
import dsnCaKitchen   from '../assets/themes/g1_design_ca_kitchen.jpg';
import dsnCaFacade    from '../assets/themes/g1_design_ca_facade.jpg';
import dsnMdExterior  from '../assets/themes/g1_design_modern.jpg';
import dsnMdLiving    from '../assets/themes/g1_design_md_living.jpg';
import dsnMdFacade    from '../assets/themes/g1_design_md_facade.jpg';
import dsnMdBath      from '../assets/themes/g1_design_md_bath.jpg';
import dsnMdDetail    from '../assets/themes/g1_design_md_detail.jpg';
import dsnNdExterior  from '../assets/themes/g1_design_nordic.jpg';
import dsnNdLiving    from '../assets/themes/g1_design_nd_living.jpg';
import dsnNdDining    from '../assets/themes/g1_design_nd_dining.jpg';
import dsnNdDetail    from '../assets/themes/g1_design_nd_detail.jpg';
import dsnNdBedroom   from '../assets/themes/g1_design_nd_bedroom.jpg';
import dsnJpExterior  from '../assets/themes/g1_design_japandi.jpg';
import dsnJpLiving    from '../assets/themes/g1_design_jp_living.jpg';
import dsnJpDetail    from '../assets/themes/g1_design_jp_detail.jpg';
import dsnJpFacade    from '../assets/themes/g1_design_jp_facade.jpg';
import dsnJpTatami    from '../assets/themes/g1_design_jp_tatami.jpg';
import type { ImageMetadata } from 'astro';
```

そして `DsnPhoto` 型を文字列から `ImageMetadata` に変更：

```ts
type DsnPhoto = { label: string; img: ImageMetadata };
```

`DSN_TABS` の中身を以下に置き換える：

```ts
export const DSN_TABS: {
  key: string; en: string; ja: string; title: string; body: string;
  photos: DsnPhoto[];
}[] = [
  {
    key: 'ca', en: 'CALIFORNIA', ja: 'カリフォルニア',
    title: 'カリフォルニア\nスタイル',
    body: '白を基調とした明るい外観に、木の温もりを重ねるカリフォルニアスタイル。ゆるやかな自然光と、開放的なつながりが心地よい暮らしを支えます。',
    photos: [
      { label: '// CALIFORNIA  /  exterior', img: dsnCaExterior },
      { label: '// CA  /  living',           img: dsnCaLiving },
      { label: '// CA  /  detail',           img: dsnCaDetail },
      { label: '// CA  /  kitchen',          img: dsnCaKitchen },
      { label: '// CA  /  facade',           img: dsnCaFacade },
    ],
  },
  {
    key: 'md', en: 'MODERN', ja: 'モダン',
    title: 'モダン\nスタイル',
    body: '直線とシャープな素材で構成された、きりっとした佇まい。凛とした空気感が、毎日に上品な余白を生みます。',
    photos: [
      { label: '// MODERN  /  exterior', img: dsnMdExterior },
      { label: '// MD  /  living',       img: dsnMdLiving },
      { label: '// MD  /  facade',       img: dsnMdFacade },
      { label: '// MD  /  bath',         img: dsnMdBath },
      { label: '// MD  /  detail',       img: dsnMdDetail },
    ],
  },
  {
    key: 'nd', en: 'NORDIC', ja: '北欧',
    title: '北欧\nスタイル',
    body: '明るい木目と、やわらかなテキスタイル。家族の時間がゆったり流れる、北欧の住まい方を取り入れたデザインです。',
    photos: [
      { label: '// NORDIC  /  exterior', img: dsnNdExterior },
      { label: '// ND  /  living',       img: dsnNdLiving },
      { label: '// ND  /  dining',       img: dsnNdDining },
      { label: '// ND  /  detail',       img: dsnNdDetail },
      { label: '// ND  /  bedroom',      img: dsnNdBedroom },  // TODO: 厳密なベッドルームでない
    ],
  },
  {
    key: 'jp', en: 'JAPANDI', ja: 'ジャパンディ',
    title: 'ジャパンディ\nスタイル',
    body: '日本の侘び寂びと、北欧の機能美を重ねる折衷スタイル。陰翳と素材感が、住まう時間に深みをもたらします。',
    photos: [
      { label: '// JAPANDI  /  exterior', img: dsnJpExterior },
      { label: '// JP  /  living',        img: dsnJpLiving },
      { label: '// JP  /  detail',        img: dsnJpDetail },
      { label: '// JP  /  facade',        img: dsnJpFacade },
      { label: '// JP  /  tatami',        img: dsnJpTatami },   // TODO: 厳密な畳カットでない
    ],
  },
];
```

> **重要**：`DSN_TABS` を消費している `Design.astro` 等のコンポーネントが `<img src={photo.img}>` のように **string 前提**で受け取っている場合、`ImageMetadata` を渡すとビルドエラーになる。Astro の `<Image src={photo.img}>` または `<img src={photo.img.src}>` のように **`.src` プロパティ経由で参照**する形に修正すること。

### Step 4. G2 (`g2.ts`) の `DSN_ITEMS` の差し替え

実画像を `G2/public/img/` に配置済み（Step 2 で完了）なので、`g2.ts` 側は**書き換え不要**。
ただし `IMG_1548.HEIC` などを既に `g2_design_california.png` として使う既存指示書（`claude-code-g2.md`）と**衝突する**ので、整合性ルール：

- 本指示書（デザインテーマ専用カット使用）を**最終的に優先**する。
- もし `claude-code-g2.md` が先に実行されている場合は、本指示書 Step 2 で `g2_design_*.png` を**上書き**して問題ない。

確認：

```bash
ls "G2/public/img/" | grep design
# g2_design_california.png / g2_design_modern.png / g2_design_nordic.png / g2_design_japandi.png
```

### Step 5. ZEH (`zeh.ts`) の `designThemes` を差し替え

`ZEH/src/data/zeh.ts` の `import` セクションに追加：

```ts
import themeCalifornia   from '../assets/themes/theme_california.jpg';
import themeModern       from '../assets/themes/theme_modern.jpg';
import themeScandinavian from '../assets/themes/theme_scandinavian.jpg';
import themeJapandi      from '../assets/themes/theme_japandi.jpg';
```

`designThemes` を以下に置き換え：

```ts
export const designThemes = [
  { en: 'California',   jp: 'CALIFORNIA · カリフォルニア',  desc: '開放感と自然素材。西海岸の風を感じる家。',     image: themeCalifornia,   lab: 'D.01' },
  { en: 'Modern',       jp: 'MODERN · モダン',              desc: 'シンプルで機能的。直線と余白の美学。',         image: themeModern,       lab: 'D.02' },
  { en: 'Scandinavian', jp: 'SCANDINAVIAN · 北欧',          desc: '明るく温かな木の空間。北欧の暮らしの知恵。',   image: themeScandinavian, lab: 'D.03' },
  { en: 'Japandi',      jp: 'JAPANDI · ジャパンディ',       desc: '和と北欧の融合。静謐で洗練された住まい。',     image: themeJapandi,      lab: 'D.04' },
] as const;
```

旧来 `img0033 / img0036 / img0050 / img0058` を `designThemes.image` に充てていたが、これらは Gallery 等で再活用しても良いし、未使用になっても import を残しておく分には害はない。

### Step 6. ビルド確認

3サイトすべてでビルドし、エラーが出ないか確認：

```bash
cd "/Users/tatemukai/Downloads/local/SUMIKA HP/G1"  && npm run build
cd "/Users/tatemukai/Downloads/local/SUMIKA HP/G2"  && npm run build
cd "/Users/tatemukai/Downloads/local/SUMIKA HP/ZEH" && npm run build
```

### Step 7. 動作確認

3サイトを順次起動し、デザインタブの4テーマすべてに画像が出ているか目視確認：

```bash
cd "/Users/tatemukai/Downloads/local/SUMIKA HP/G1"  && npm run preview  # ブラウザで Design セクション確認
# Ctrl+C で停止後
cd "/Users/tatemukai/Downloads/local/SUMIKA HP/G2"  && npm run preview
cd "/Users/tatemukai/Downloads/local/SUMIKA HP/ZEH" && npm run preview
```

## 5. 差し替えマッピング 早見表

### G1（DSN_TABS）

| キー | 出力名（`G1/src/assets/themes/`） | 元ファイル |
| --- | --- | --- |
| ca exterior | g1_design_california.jpg | カリフォルニア/3Y1A3178.jpg |
| ca living | g1_design_ca_living.jpg | カリフォルニア/3Y1A3175.jpg |
| ca detail | g1_design_ca_detail.jpg | カリフォルニア/3Y1A3185.jpg |
| ca kitchen | g1_design_ca_kitchen.jpg | カリフォルニア/3Y1A3162.jpg |
| ca facade | g1_design_ca_facade.jpg | カリフォルニア/3Y1A3180.jpg |
| md exterior | g1_design_modern.jpg | モダン/S__3260466.jpg |
| md living | g1_design_md_living.jpg | モダン/16184285061229.jpg |
| md facade | g1_design_md_facade.jpg | モダン/S__3260477.jpg |
| md bath | g1_design_md_bath.jpg | モダン/S__3260476.jpg |
| md detail | g1_design_md_detail.jpg | モダン/16184285845445.jpg |
| nd exterior | g1_design_nordic.jpg | 北欧/1225002001.jpg |
| nd living | g1_design_nd_living.jpg | 北欧/1225002078.jpg |
| nd dining | g1_design_nd_dining.jpg | 北欧/1225002100.jpg |
| nd detail | g1_design_nd_detail.jpg | 北欧/1225002111.jpg |
| nd bedroom | g1_design_nd_bedroom.jpg | 北欧/1225002034.jpg |
| jp exterior | g1_design_japandi.jpg | ジャパンディ/2S3A0628.jpg |
| jp living | g1_design_jp_living.jpg | ジャパンディ/2S3A0708.jpg |
| jp detail | g1_design_jp_detail.jpg | ジャパンディ/2S3A0758.jpg |
| jp facade | g1_design_jp_facade.jpg | ジャパンディ/2S3A0662.jpg |
| jp tatami | g1_design_jp_tatami.jpg | ジャパンディ/2S3A0737.jpg |

### G2（DSN_ITEMS）

| テーマ | 出力名（`G2/public/img/`） | 元ファイル |
| --- | --- | --- |
| California | g2_design_california.png | カリフォルニア/3Y1A3168.jpg |
| Modern | g2_design_modern.png | モダン/16184285061229.jpg |
| Nordic | g2_design_nordic.png | 北欧/1225002078.jpg |
| Japandi | g2_design_japandi.png | ジャパンディ/2S3A0708.jpg |

### ZEH（designThemes）

| テーマ | 出力名（`ZEH/src/assets/themes/`） | 元ファイル |
| --- | --- | --- |
| California | theme_california.jpg | カリフォルニア/3Y1A3173.jpg |
| Modern | theme_modern.jpg | モダン/S__3260473.jpg |
| Scandinavian | theme_scandinavian.jpg | 北欧/1225002100.jpg |
| Japandi | theme_japandi.jpg | ジャパンディ/2S3A0708.jpg |

## 6. 残課題（TODO）

- G1 北欧タブの `bedroom` カットは厳密な「ベッドルーム」写真がないため、暫定で木目キッチン（1225002034）を割当。北欧フォルダ内（156枚）を改めて精査し、ベッドルームカットがあれば差し替え。
- G1 ジャパンディタブの `tatami` カットも畳カットなし。暫定で寝室+間接照明（2S3A0737）を割当。
- G2 と ZEH の Japandi カットが同じファイル（2S3A0708）を共有している。トーンを揃えたい場合はそのままでもOK、別カットにしたい場合は ジャパンディ/2S3A0708 を G2 専用に、ZEH は 2S3A0726（黒キッチン＋ダイニング） に差し替えるなど検討。
- `Design.astro` 等のコンポーネント側で `photo.img` が **string 前提のまま**になっている場合は `photo.img.src` 参照に修正、または `<Image>` コンポーネントへ書き換えが必要。

これらは `g1.ts` / `g2.ts` / `zeh.ts` の該当行に `// TODO: ...` コメントを追加して可視化しておくこと。

## 7. 既存指示書との関係

本指示書は **`claude-code-g1.md` / `claude-code-g2.md` / `claude-code-zeh.md` のデザインタブ部分を上書き・補完**する位置付け。実行順序：

1. まず `claude-code-g1.md` / `claude-code-g2.md` / `claude-code-zeh.md` を実行（外観・コンセプト・設備など）
2. その後、本指示書を実行（デザインタブのみ差し替え）

もし本指示書を**単独実行**する場合：

- G1 → `src/assets/themes/` ディレクトリの新設と `g1.ts` への import 追加のみで完結
- G2 → `public/img/` への画像配置のみで完結（`g2.ts` 書き換え不要）
- ZEH → `src/assets/themes/` ディレクトリの新設と `zeh.ts` への import 追加・差し替え
