# Claude Code 指示書 — G1（STANDARD LINE）画像差し替え

## 1. 背景・目的

`G1/src/data/g1.ts` の画像URLは全てWordPressメディアの**プレースホルダーURL**（`https://sumika-ltd.co.jp/wp-content/uploads/2026/05/g1_*.jpg`）を参照しており、現状アップロードされていないため画像が表示されていない可能性が高い。
このリポジトリにある **`img/G1【近藤様邸】/`** の15枚（実際の施工事例写真）を使って、G1ページの画像を全面的に差し替える。

## 2. 前提

- リポジトリルート：`/Users/tatemukai/Downloads/local/SUMIKA HP`
- 対象ディレクトリ：`/Users/tatemukai/Downloads/local/SUMIKA HP/G1`
- フレームワーク：Astro
- 編集対象ファイル：`G1/src/data/g1.ts`（画像URL定義）
- 元画像フォルダ：`/Users/tatemukai/Downloads/local/SUMIKA HP/img/G1【近藤様邸】/`
- 出力先（リサイズ後）：`G1/src/assets/g1/` を新設
- 近藤様邸はモダンスタイル一色のため、**カリフォルニア／北欧／ジャパンディの3スタイル画像は今回差し替え対象外**（プレースホルダーURLのまま残す）

## 3. 作業手順

### Step 1. 事前確認

```bash
cd "/Users/tatemukai/Downloads/local/SUMIKA HP/G1"
git status
```

未コミットの変更がある場合は一度コミット or stash しておく。

### Step 2. 画像のリサイズ・正立化・コピー

Python の Pillow を使って一括処理する。`G1/scripts/prepare_images.py` を新規作成し、以下のスクリプトを書いて実行する。

```python
# G1/scripts/prepare_images.py
import os, shutil
from PIL import Image, ImageOps

SRC = "/Users/tatemukai/Downloads/local/SUMIKA HP/img/G1【近藤様邸】"
DST = "/Users/tatemukai/Downloads/local/SUMIKA HP/G1/src/assets/g1"
MAX_W = 1600
QUALITY = 80

# 元ファイル名 → 出力ファイル名 のマッピング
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
    im = Image.open(src)
    im = ImageOps.exif_transpose(im)  # EXIF向きを正立化
    if im.mode != "RGB":
        im = im.convert("RGB")
    if im.width > MAX_W:
        ratio = MAX_W / im.width
        im = im.resize((MAX_W, int(im.height * ratio)), Image.LANCZOS)
    im.save(dst, "JPEG", quality=QUALITY, optimize=True)
    print(f"✓ {dst_name}  ({im.size[0]}x{im.size[1]})")
```

実行：

```bash
cd "/Users/tatemukai/Downloads/local/SUMIKA HP/G1"
pip install --break-system-packages Pillow
python3 scripts/prepare_images.py
```

### Step 3. `g1.ts` の修正

`G1/src/data/g1.ts` を以下のとおり書き換える。WordPress URL ベースから Astro の Image import ベースに変更する。

#### 3-1. 先頭の import 追加

```ts
import type { ImageMetadata } from 'astro';

// ── G1 施工事例（近藤様邸）画像 ─────────────
import heroMain        from '../assets/g1/g1_hero_main.jpg';
import conceptLiving   from '../assets/g1/g1_concept_living.jpg';
import conceptDetail   from '../assets/g1/g1_concept_living_detail.jpg';
import conceptFamily   from '../assets/g1/g1_concept_family_scene.jpg';
import eq01Highdoor    from '../assets/g1/g1_eq01_highdoor.jpg';
import kitchenSide     from '../assets/g1/g1_kitchen_side.jpg';
import voidviewAbove   from '../assets/g1/g1_voidview_above.jpg';
import bathEntrance    from '../assets/g1/g1_bath_entrance.jpg';
import lavatory        from '../assets/g1/g1_lavatory.jpg';
import bedroom         from '../assets/g1/g1_bedroom.jpg';
import ceilingDetail   from '../assets/g1/g1_ceiling_detail.jpg';
import stairHall       from '../assets/g1/g1_stair_hall.jpg';
import pendantDetail   from '../assets/g1/g1_pendant_detail.jpg';
import toiletInterior  from '../assets/g1/g1_toilet_interior.jpg';
import voidviewHand    from '../assets/g1/g1_voidview_handrail.jpg';
```

#### 3-2. `HERO_IMG` の差し替え

```ts
// 旧
// export const HERO_IMG = `${IMG}/g1_hero_main.jpg`;
// 新
export const HERO_IMG: ImageMetadata = heroMain;
```

#### 3-3. `CONCEPT_PHOTOS` の差し替え

```ts
export const CONCEPT_PHOTOS: { label: string; img: ImageMetadata; alt: string }[] = [
  { label: '// EXTERIOR  /  daylight', img: conceptLiving, alt: 'G1 のコンセプトを象徴するリビング' },
  { label: '// LIVING  /  detail',     img: conceptDetail, alt: 'G1 のリビングのディテール' },
  { label: '// FAMILY  /  scene',      img: conceptFamily, alt: 'G1 の暮らしのワンシーン' },
];
```

#### 3-4. `EQ_ITEMS` — EQ01 のみ差し替え

```ts
export const EQ_ITEMS = [
  {
    num: 'EQ / 01',
    ttl: 'ハイドア',
    cap: '天井までつながる扉で、空間に抜け感を。1Fの全建具に採用しています。',
    label: '// EQ01  /  high door',
    img: eq01Highdoor,           // ← 差し替え
  },
  // EQ02〜EQ05 は素材なし → 当面プレースホルダーURLのまま残す（要TODOコメント追加）
  {
    num: 'EQ / 02',
    ttl: 'アイカ工業の洗面(W.900mm)',
    cap: '朝のせわしい時間にゆとりが生まれる、ワイドな900mmサイズ。',
    label: '// EQ02  /  basin W900',
    img: `${IMG}/g1_eq02_washbasin.jpg`,  // TODO: 近藤様邸に該当写真なし。別案件素材または再撮影必要
  },
  // ...以下同様（cap・ttl は触らない）
];
```

> **重要**：`EQ_ITEMS` の `img` 型がプレースホルダーURL（string）と `ImageMetadata` の混在になるので、型を `string | ImageMetadata` に拡張するか、`Equipment.astro` 側で両対応する。Astroの `<Image>` コンポーネントは `ImageMetadata`、`<img>` タグは string を渡す。型エラーが出る場合は `EQ_ITEMS` の型定義を以下のように調整：

```ts
type EqItem = {
  num: string; ttl: string; cap: string; label: string;
  img: ImageMetadata | string;
};
export const EQ_ITEMS: EqItem[] = [ ... ];
```

#### 3-5. `DSN_TABS` — モダンタブのみ差し替え

```ts
{
  key: 'md',
  en: 'MODERN',
  ja: 'モダン',
  title: 'モダン\nスタイル',
  body: '直線とシャープな素材で構成された、きりっとした佇まい。凛とした空気感が、毎日に上品な余白を生みます。',
  photos: [
    { label: '// MODERN  /  exterior', img: conceptFamily },   // IMG_0016
    { label: '// MD  /  living',       img: conceptDetail },   // IMG_0022
    { label: '// MD  /  facade',       img: conceptLiving },   // IMG_0032
    { label: '// MD  /  bath',         img: stairHall },       // IMG_0114
    { label: '// MD  /  detail',       img: pendantDetail },   // IMG_0124
  ],
},
```

`DSN_TABS` の `photos[].img` 型も `string` から `ImageMetadata | string` に変更が必要。CA / ND / JP の3タブは現状の文字列URLのまま残す（TODOコメント明記）。

#### 3-6. ACC_ITEMS は触らない

`g1_ac0X_*.jpg` も該当素材なし → 現状の文字列URLのまま、TODOコメントを追加するに留める。

### Step 4. コンポーネント側（`.astro`）の型互換対応

`G1/src/components/` や `G1/src/pages/index.astro` で `EQ_ITEMS[i].img` を `<img src={...}>` で直接渡している箇所は、`ImageMetadata` 型が渡るとビルドが失敗する。

対応パターン：

```astro
---
import { Image } from 'astro:assets';
// ...
const isMeta = (v: unknown): v is ImageMetadata => typeof v === 'object' && v !== null && 'src' in v;
---

{isMeta(item.img) ? (
  <Image src={item.img} alt={item.ttl} widths={[640, 1280]} sizes="(max-width: 768px) 100vw, 50vw" />
) : (
  <img src={item.img} alt={item.ttl} loading="lazy" />
)}
```

これにより、新素材は最適化された `<Image>`、旧URLは従来の `<img>` で出し分ける。

### Step 5. ビルド確認

```bash
cd "/Users/tatemukai/Downloads/local/SUMIKA HP/G1"
npm run build
```

エラーが出た場合は型不整合の可能性が高い。`EQ_ITEMS` / `ACC_ITEMS` / `DSN_TABS` の `img` 型定義を確認する。

### Step 6. 動作確認

```bash
npm run preview
```

ブラウザで `http://localhost:4321/sumika/g1/`（または `base` 設定によって変動）を開き、Hero／Concept／EQ01／DSN モダンの画像が新素材になっていることを目視確認する。

## 4. 差し替えマッピング一覧表

| g1.ts キー | 旧 | 新（src/assets/g1/ 配下） | 元ファイル |
| --- | --- | --- | --- |
| HERO_IMG | g1_hero_main.jpg（URL） | g1_hero_main.jpg | 20260415_082336849_iOS.jpg |
| CONCEPT_PHOTOS[0] | g1_concept_living.jpg（URL） | g1_concept_living.jpg | IMG_0032.JPG |
| CONCEPT_PHOTOS[1] | g1_concept_living_detail.jpg（URL） | g1_concept_living_detail.jpg | IMG_0022.JPG |
| CONCEPT_PHOTOS[2] | g1_concept_family_scene.jpg（URL） | g1_concept_family_scene.jpg | IMG_0016.JPG |
| EQ_ITEMS[0] EQ01 ハイドア | g1_eq01_highdoor.jpg（URL） | g1_eq01_highdoor.jpg | IMG_0175.JPG |
| DSN_TABS[md] photos[0..4] | g1_design_md_*.jpg（URL） | （上記5枚を流用） | IMG_0016/0022/0032/0114/0124 |
| 未使用素材（ギャラリー追加候補） | — | g1_kitchen_side / g1_voidview_above / g1_bath_entrance / g1_lavatory / g1_bedroom / g1_ceiling_detail / g1_stair_hall / g1_toilet_interior / g1_voidview_handrail | IMG_0020/0040/0075/0081/0087/0103/0114/0157/0169 |

## 5. 残課題（TODO）

- EQ02 アイカ工業の洗面 W.900 → 近藤様邸に該当カットなし。**G2の青山様邸 `S__302694564_0.jpg` を流用するか、別案件で再撮影**するか要判断。
- EQ03 プラチナノバブル、EQ04 換気システム、EQ05 玄関ドア電子錠 → 機器単品カットなし。メーカー提供写真の手配が別途必要。
- DSN_TABS の CA（カリフォルニア）／ND（北欧）／JP（ジャパンディ）3スタイル → 別案件素材が必要。
- ACC_ITEMS 4枚（屋外物干し／ペーパーホルダー／クッションフロア／宅配箱） → 該当カットなし。

これらは `g1.ts` の該当行に `// TODO: 素材調達中` コメントを追加して可視化しておくこと。
