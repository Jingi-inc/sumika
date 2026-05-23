# SUMIKA ZEH LINE — Claude Code Handoff (v2)

## Overview
SUMIKA の ZEH住宅ブランドサイト `/sumika/zeh/` のリプレイス用 LP。1ページ完結。
v2 は **§ 04 Specification セクションを大幅リデザイン**（4列表 → エディトリアル形式の4カテゴリー）し、写真スロットを意図的に空けてあります。

- **タグライン**: 未来基準の、ちょうどいい。 / FUTURE STANDARD · BY SUMIKA
- **基調**: ドキュメント風 + 雑誌的エディトリアル
- **ターゲット**: 環境意識 × 経済性重視の子育て世代

## About the Design Files
このバンドルに含まれる `SUMIKA ZEH LINE.html` は **デザインリファレンス（HTMLプロトタイプ）** です。本番コードとしてそのまま使うものではありません。
タスクは、対象コードベース（Astro / Next.js / Nuxt 等）の既存パターンに沿って **再構築** すること。新規ならSUMIKA他ブランドサイトと同じスタックを採用してください（Astro想定）。

## Fidelity
**High-fidelity (hifi)** — カラー・タイポ・スペーシング・ブレークポイントは確定。
ただし2点は仮値:
- §07 PRICE の `XXX` 万円 — 客先①②返信後（CF-01/CF-02）に正式価格へ
- §04 SPEC の `PHOTO · A〜D` スロット — 4枚分の撮影 or 生成画像を後から流し込む

---

## Page Structure

| § | Section | 役割 |
|---|---|---|
| 01 | HERO | ダーク + 巨大ZEH + 4つのFIG.数値 |
| 02 | CONCEPT | Environment / Economy / Comfort 3軸 |
| 03 | GALLERY | 8枚 横スクロール |
| **04** | **SPECIFICATION** | **11項目を4カテゴリーで紹介（新レイアウト）** |
| 05 | EQUIPMENT | 標準設備 5点（行レイアウト） |
| 06 | ACCESSORIES | 標準装備 4点 |
| 07 | PRICE | 坪数別5プラン（PLAN·C 強調） |
| 08 | GUARANTEE | 7つの長期保証（ダーク背景 + バー） |
| 09 | DESIGN | 4つのデザインテーマ |
| 10 | CONTACT | LINE メインCTA |
| – | LINEUP | 他ブランド導線 4枚 |
| – | Footer | コピーライト / 戻りリンク |

---

## Design Tokens

```css
--bg-main:   #f5f1e8;   /* base paper */
--bg-paper:  #efeadd;   /* alt paper */
--bg-deep:   #1a1a1a;   /* dark sections */
--ink:       #1f1d18;
--ink-soft:  #5a5550;
--accent:    #5a7a5a;   /* deep green */
--accent-warm:#c9a36b;  /* warm gold */
--line:      #06c755;   /* LINE brand */
--rule:      rgba(31,29,24,0.15);
--rule-strong:rgba(31,29,24,0.40);

--f-jp:     'Noto Sans JP';
--f-mincho: 'Noto Serif JP';
--f-serif:  'Cormorant Garamond';
--f-mono:   'JetBrains Mono';
```

---

## § 04 SPECIFICATION — 新レイアウト詳細

### 全体構造
1. **Lead row**（リード + 11カウンター）: `1.4fr / 1fr`、底部に hairline border
2. **Category rows**（4つのカテゴリーカード縦積み）: A → B → C → D の順、A/C は `info-left | image-right`、B/D は `image-left | info-right`（`.alt` クラスで反転）
3. 背景に淡い "SPEC" 装飾セリフ（`opacity: .035`、`font-style: italic`、左下に配置）

### Lead Row
- 左: 明朝リード文（`max-width: 560px`）。「11の標準仕様」を `em` で強調（セリフ斜体、緑）
- 右: 巨大「**11**」カウンター（Cormorant Garamond, `clamp(7rem,11vw,10rem)`）+ 上に `— STANDARD INCLUDED` ラベル + 隣に明朝 `ITEMS`

### Category Card
- `min-height: 480px`、上下にも `1px solid var(--ink)`
- **Info側**:
  - Meta行: `A · 03 ITEMS` + 水平線 + `§ 04.1`
  - タイトル: セリフ `Structure.`（巨大）+ 明朝サブ `設計 / 構造`
  - desc: 明朝 1行 + リード文
  - リスト: 番号 `01` + 名前 + ホバー時に出る `→` 矢印
  - ホバーで行が左に 14px スライド + 薄緑背景
- **Image側**:
  - `data-empty` 属性 → 45°ストライプの薄い背景 + 内側に点線ボーダー
  - 左上にメタ `PHOTO · A — STRUCTURE`（緑ドット付き）
  - 中央に小さな「A」シンボル + カテゴリ名
  - 右下にコーナーラベル `TO BE FILLED · 1600×1200`
  - 写真が来たら: `data-empty` を削除して `style="background-image: url(...)"` を付与するだけ

### Items 配置
| カテゴリー | items |
|---|---|
| **A · Structure / 設計** | 01 自由設計, 02 パッシブ設計, 03 在来工法 |
| **B · Performance / 性能** | 04 ZEH水準, 05 長期優良住宅, 06 樹脂サッシ |
| **C · Systems / 設備** | 07 オール電化, 08 第三種換気 |
| **D · Assurance / 保証** | 09 瑕疵担保20年, 10 アフターサービス, 11 フラット35S |

### Mobile (≤640px)
- カテゴリーは `info` `image` を縦積み（`.alt` は image を上に）
- 巨大数値は `6rem` まで縮小
- 装飾セリフは `9rem` に
- 画像スロット `min-height: 220px` で表示維持
- リストはホバーアニメ無効

---

## 他セクションのレイアウト規約

### Hero
- `min-height: 100vh`、背景写真 `opacity: .55` + 上下グラデ + 縦12カラム格子
- 上部に DOC コード行、下部に FIG.01〜04 数値（断熱等級6 / UA値0.35 / C値0.3 / 耐震等級3）

### Concept (§02)
- 3カラム、各カードに SVG アイコン（地球 / グラフ / 家）+ 明朝H3 + 説明

### Gallery (§03)
- フルブリードの横スクロール、1枚目だけ大判 (`82vw mobile / 680px desktop`)、scroll-snap

### Equipment (§05)
- 5行 × `[ラベル|名前|説明|画像]` の grid。モバイルでは画像をフル幅で下に

### Price (§07)
- 5列カードグリッド、PLAN·C を黒背景で `RECOMMENDED` 強調
- モバイルは1列、行形式 `[PLAN|坪|価格]`
- `XXX` は暖色アクセント、TODOコメント残し

### Guarantee (§08)
- ダーク背景。7行 grid に進捗バー（35年=100%基準）。IntersectionObserverで .fill 付与

### Design (§09)
- 4カラム、画像 + セリフ名 + 説明。hover で `scale(1.02)`

### Contact (§10)
- 2カラムカード、左にコピー + LINE NOW ACCEPTING バッジ（緑ドット脈動）、右に LINE緑CTA + 資料請求 + TEL

### Sticky Mobile CTA Bar
- ≤640px のみ表示。`safe-area-inset-bottom` 対応

### Mobile Nav Drawer
- ハンバーガー → 全画面ダーク + セリフ大見出し項目

---

## Implementation Notes

1. **画像スロット**: `data-empty` 属性を取り除き `style="background-image: url(...)"` を入れるだけで写真が入る設計
2. **§04 のカテゴリー数 / アイテム数**: HTMLから配列化推奨
   ```ts
   const SPEC_CATEGORIES = [
     {
       id: 'A', code: '§ 04.1', en: 'Structure', jp: '設計 / 構造',
       desc: '敷地・暮らし方に応じて、間取りを自在に。...',
       items: ['自由設計', 'パッシブ設計', '在来工法'],
       imageSrc: null,  // null なら placeholder slot
     },
     ...
   ];
   ```
3. **`XXX` 価格**: `src/data/zeh-prices.ts` に外出し、未確定値は `null` または `'XXX'` 型で
4. **fonts**: Google Fonts 4ファミリーを `<head>` に `display=swap` で
5. **角丸**: 基本0。LINE CTA のみ `border-radius: 6-8px` 例外
6. **直線基調**: 罫線・点線を多用。要件外の `border-radius` を加えない
7. **アクセシビリティ**:
   - §08 のバーは `role="presentation" aria-hidden="true"`
   - 装飾 § 記号は `aria-hidden`、`aria-label="セクション 02"` で補完
8. **`scroll-margin-top: 60px`** を section に付与（固定ナビ分のオフセット）

---

## Tailwind Quickstart

```ts
// tailwind.config.ts
export default {
  theme: {
    screens: {
      'xs': '381px',
      'sm': '641px',
      'md': '769px',
      'lg': '881px',
      'xl': '1281px',
    },
    extend: {
      colors: {
        paper: '#f5f1e8',
        'paper-alt': '#efeadd',
        deep: '#1a1a1a',
        ink: '#1f1d18',
        'ink-soft': '#5a5550',
        accent: '#5a7a5a',
        'accent-warm': '#c9a36b',
        line: '#06c755',
      },
      fontFamily: {
        jp: ['Noto Sans JP', 'system-ui', 'sans-serif'],
        mincho: ['Noto Serif JP', 'serif'],
        serif: ['Cormorant Garamond', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
};
```

### § 04 Spec Category (Astro 例)
```astro
---
const { code, id, en, jp, desc, items, imageSrc, alt = false } = Astro.props;
---
<article class:list={['spec-cat', alt && 'alt']}>
  <div class="spec-cat-info">
    <header class="spec-cat-head">
      <div class="meta"><span>{id} · {String(items.length).padStart(2,'0')} ITEMS</span><i></i><span>{code}</span></div>
      <h3>{en}.<small>{jp}</small></h3>
      <p class="desc">{desc}</p>
    </header>
    <ol class="spec-cat-list">
      {items.map((it, i) => (
        <li>
          <span class="no">{String(i+1).padStart(2,'0')}</span>
          <span>{it}</span>
          <span class="arr">→</span>
        </li>
      ))}
    </ol>
  </div>
  {imageSrc ? (
    <div class="spec-cat-img" style={`background-image:url(${imageSrc})`} />
  ) : (
    <div class="spec-cat-img" data-empty>
      <span class="slot-meta">PHOTO · {id} — {en.toUpperCase()}</span>
      <span class="slot-corner">TO BE FILLED · 1600×1200</span>
      <span class="slot-center">
        <span class="sym">{id}</span>
        <span class="txt">{jp}</span>
      </span>
    </div>
  )}
</article>
```

---

## Files in This Handoff

```
design_handoff_zeh_v2/
├── README.md
├── SUMIKA ZEH LINE.html   ← デザインリファレンス（最新版、§04 リデザイン済み）
└── images/                ← 17枚の建築写真（仮素材）
```

### プレビュー
- ZIP 解凍 → `SUMIKA ZEH LINE.html` をダブルクリックで開く（ネット接続必要、CDN 経由 Fonts）
- DevTools (F12) → デバイスモードで PC / タブレット / iPhone を確認

---

## TODO (確認必要)

- [ ] §04 SPEC 用の写真4枚 — 撮影 or 生成（A:構造系 / B:性能系 / C:設備系 / D:保証系のイメージ）
- [ ] §07 PRICE の `XXX` を実価格に差し替え（CF-01/CF-02 待ち）
- [ ] LINE 公式 URL を `#` から実URLに
- [ ] 資料請求リンクの遷移先確認
- [ ] OG画像 / favicon / メタ情報の整備
