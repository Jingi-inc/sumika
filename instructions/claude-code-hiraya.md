# Claude Code 指示書 — コンパクト平屋（HIRAYA）画像差し替え

## 1. 背景・目的

コンパクト平屋ページは既に `HIRAYA/public/img/h001.jpg` 〜 `h160.jpg` の24枚が配置済みであり、これは `img/平屋施工事例/平屋①` から厳選された素材で構成されている。**現状で完成度が高いため、原則として差し替えは不要**。

ただし、`img/平屋施工事例/平屋②` フォルダには別案件の写真47枚（白基調＋ナチュラルウッドの明るい雰囲気）が眠っており、これを追加事例として活用する場合の手順を本指示書で示す。

**実行判断**：本指示書の作業は**ユーザーが明示的に「平屋②を追加してほしい」と要望した場合のみ実施**すること。ユーザーから追加要望がない場合は、本指示書の Step 0（前提確認）まで読んで終了して構わない。

## 2. 前提

- リポジトリルート：`/Users/tatemukai/Downloads/local/SUMIKA HP`
- 対象ディレクトリ：`/Users/tatemukai/Downloads/local/SUMIKA HP/HIRAYA`
- フレームワーク：Astro
- 元画像フォルダ：`/Users/tatemukai/Downloads/local/SUMIKA HP/img/平屋施工事例/平屋②/`（47枚）
- 出力先：`HIRAYA/public/img/case2/` を新設（既存 `h001.jpg` 系と衝突させない）

## 3. Step 0. 実施可否の判定

ユーザーから「平屋②を追加して」「別案件の写真を増やして」等の明示的な要望があった場合のみ Step 1 以降に進む。なければここで終了。

## 4. 作業手順（オプション実施時）

### Step 1. 事前確認

```bash
cd "/Users/tatemukai/Downloads/local/SUMIKA HP/HIRAYA"
git status
ls public/img/  # h001.jpg〜h160.jpg, plans/, case2/ が存在しないことを確認
```

### Step 2. 平屋②素材の選定

47枚から代表的な10〜12枚をピックアップ。推奨セレクション（実物確認のうえ調整可）：

| 元ファイル名 | 出力ファイル名 | 内容 |
| --- | --- | --- |
| 20坪10×P_A.jpg | c2_exterior_render.jpg | 外観CGパース |
| 2S3A1465.jpg | c2_living.jpg | 明るいリビング全景 |
| 2S3A1473.jpg | c2_kitchen.jpg | キッチン全景 |
| 2S3A1480.jpg | c2_toilet.jpg | トイレ |
| 2S3A1469.jpg | c2_dining.jpg | ダイニング |
| 2S3A1475-2.jpg | c2_lifestyle_1.jpg | 暮らしのシーン |
| 2S3A1482.jpg | c2_lifestyle_2.jpg | 暮らしのシーン |
| 2S3A1486.jpg | c2_bedroom.jpg | ベッドルーム |
| 2S3A1489.jpg | c2_bath.jpg | 浴室 |
| 2S3A1494.jpg | c2_facade.jpg | 外観（実物） |

実物を見て、よりインパクトのある10枚を選び直してよい。

### Step 3. 画像のリサイズ・正立化・コピー

`HIRAYA/scripts/prepare_case2.py` を新規作成：

```python
# HIRAYA/scripts/prepare_case2.py
import os
from PIL import Image, ImageOps

SRC = "/Users/tatemukai/Downloads/local/SUMIKA HP/img/平屋施工事例/平屋②"
DST = "/Users/tatemukai/Downloads/local/SUMIKA HP/HIRAYA/public/img/case2"
MAX_W = 1600
QUALITY = 80

RENAME = {
    "20坪10×P_A.jpg":   "c2_exterior_render.jpg",
    "2S3A1465.jpg":     "c2_living.jpg",
    "2S3A1473.jpg":     "c2_kitchen.jpg",
    "2S3A1480.jpg":     "c2_toilet.jpg",
    "2S3A1469.jpg":     "c2_dining.jpg",
    "2S3A1475-2.jpg":   "c2_lifestyle_1.jpg",
    "2S3A1482.jpg":     "c2_lifestyle_2.jpg",
    "2S3A1486.jpg":     "c2_bedroom.jpg",
    "2S3A1489.jpg":     "c2_bath.jpg",
    "2S3A1494.jpg":     "c2_facade.jpg",
}

os.makedirs(DST, exist_ok=True)

for src_name, dst_name in RENAME.items():
    src = os.path.join(SRC, src_name)
    dst = os.path.join(DST, dst_name)
    if not os.path.exists(src):
        print(f"! SKIP {src_name} (not found)")
        continue
    im = Image.open(src)
    im = ImageOps.exif_transpose(im)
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
cd "/Users/tatemukai/Downloads/local/SUMIKA HP/HIRAYA"
pip install --break-system-packages Pillow
python3 scripts/prepare_case2.py
```

### Step 4. データ層へ「Case 2 ギャラリー」を追加

`HIRAYA/src/data/site.ts` に新規エクスポートを追加：

```ts
// § Case 2 — 別案件の施工事例ギャラリー
export const CASE2_GALLERY = [
  { id: 'c2-1', en: 'Facade',    ja: '外観',         img: 'c2_facade.jpg',       alt: '平屋②の外観' },
  { id: 'c2-2', en: 'Living',    ja: 'リビング',     img: 'c2_living.jpg',       alt: '平屋②のリビング' },
  { id: 'c2-3', en: 'Kitchen',   ja: 'キッチン',     img: 'c2_kitchen.jpg',      alt: '平屋②のキッチン' },
  { id: 'c2-4', en: 'Dining',    ja: 'ダイニング',   img: 'c2_dining.jpg',       alt: '平屋②のダイニング' },
  { id: 'c2-5', en: 'Bedroom',   ja: 'ベッドルーム', img: 'c2_bedroom.jpg',      alt: '平屋②のベッドルーム' },
  { id: 'c2-6', en: 'Bath',      ja: '浴室',         img: 'c2_bath.jpg',         alt: '平屋②の浴室' },
  { id: 'c2-7', en: 'Toilet',    ja: 'トイレ',       img: 'c2_toilet.jpg',       alt: '平屋②のトイレ' },
  { id: 'c2-8', en: 'Lifestyle', ja: '暮らし',       img: 'c2_lifestyle_1.jpg',  alt: '平屋②の暮らしのシーン' },
] as const;
```

### Step 5. ページに Case 2 セクションを追加

`HIRAYA/src/pages/index.astro` か `plan.astro` のどちらに置くかはユーザーに確認。デフォルトは `index.astro` の Lifestyle Mosaic セクションの直後に配置。

```astro
---
import { BASE } from '../data/site';  // 既存の import
import { CASE2_GALLERY } from '../data/site';  // 追加
---

<section class="c-case2">
  <h2>もうひとつの事例</h2>
  <p>白基調＋ナチュラルウッドの明るい平屋。コンパクト平屋のもう一つの表情をご覧ください。</p>
  <div class="c-case2__grid">
    {CASE2_GALLERY.map(c => (
      <figure>
        <img src={`${BASE}img/case2/${c.img}`} alt={c.alt} loading="lazy" />
        <figcaption>
          <span class="c-case2__en">{c.en}</span>
          <span class="c-case2__ja">{c.ja}</span>
        </figcaption>
      </figure>
    ))}
  </div>
</section>
```

スタイル（CSS）の追加箇所と命名規則は既存セクションに合わせて、`HIRAYA/src/styles/global.css` または同等のスタイルファイルに `.c-case2` ブロックを新設。実装方針は既存の `.c-lineup` セクションなどを参考にする。

### Step 6. ビルド確認

```bash
cd "/Users/tatemukai/Downloads/local/SUMIKA HP/HIRAYA"
npm run build
```

### Step 7. 動作確認

```bash
npm run preview
```

ブラウザで開き、Case 2 グリッドが既存ライフスタイルセクションの直後に表示されることを確認。

## 5. 差し替えマッピング一覧表（オプション実施時）

| 配置先 | ファイル | 元ファイル |
| --- | --- | --- |
| HIRAYA/public/img/case2/c2_exterior_render.jpg | 新規 | 平屋②/20坪10×P_A.jpg |
| HIRAYA/public/img/case2/c2_living.jpg | 新規 | 平屋②/2S3A1465.jpg |
| HIRAYA/public/img/case2/c2_kitchen.jpg | 新規 | 平屋②/2S3A1473.jpg |
| HIRAYA/public/img/case2/c2_dining.jpg | 新規 | 平屋②/2S3A1469.jpg |
| HIRAYA/public/img/case2/c2_toilet.jpg | 新規 | 平屋②/2S3A1480.jpg |
| HIRAYA/public/img/case2/c2_lifestyle_1.jpg | 新規 | 平屋②/2S3A1475-2.jpg |
| HIRAYA/public/img/case2/c2_lifestyle_2.jpg | 新規 | 平屋②/2S3A1482.jpg |
| HIRAYA/public/img/case2/c2_bedroom.jpg | 新規 | 平屋②/2S3A1486.jpg |
| HIRAYA/public/img/case2/c2_bath.jpg | 新規 | 平屋②/2S3A1489.jpg |
| HIRAYA/public/img/case2/c2_facade.jpg | 新規 | 平屋②/2S3A1494.jpg |

## 6. 残課題（TODO）

- セクションの配置場所（index.astro の何セクション目に挿入するか）の最終確認。
- セクション名（「もうひとつの事例」など）のユーザー確認。
- 既存の `h001.jpg`〜`h160.jpg` との文脈整合（同じ商品の事例として並べるのか、別商品としてカードで分けるのか）。

これらは作業着手前にユーザーへ確認すること。
