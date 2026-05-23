# Claude Code 指示書 — ZEH 画像差し替え

## 1. 背景・目的

ZEHページは既に `ZEH/src/assets/zeh/` に17枚の写真が配置済みだが、**`zeh.ts` で参照されているのは13枚**で、**4枚（`0022.jpg` / `0027.jpg` / `0069.jpg` / `0070.jpg`）が未使用**になっている。
特に、現在 `equipment[1] Vanity（洗面）` には**ダイニング全景の `0061.jpg`** が割り当てられており、洗面台が映っていない違和感が大きい。これを造作洗面そのものが映る `0069.jpg` または `0070.jpg` に差し替えるのが本指示書の主目的。
あわせて、`galleryImages` 配列にヘリンボーン床のキッチン全景 `0022.jpg` を追加して見栄えを強化する。

## 2. 前提

- リポジトリルート：`/Users/tatemukai/Downloads/local/SUMIKA HP`
- 対象ディレクトリ：`/Users/tatemukai/Downloads/local/SUMIKA HP/ZEH`
- フレームワーク：Astro
- 編集対象ファイル：`ZEH/src/data/zeh.ts`
- 元画像は既に `ZEH/src/assets/zeh/` に配置済み（**新規ファイルコピー不要**）

## 3. 作業手順

### Step 1. 事前確認

```bash
cd "/Users/tatemukai/Downloads/local/SUMIKA HP/ZEH"
git status
ls src/assets/zeh/  # 0001/0009/0013/0015/0016/0022/0027/0033/0036/0038/0045/0050/0058/0061/0066/0069/0070 が並ぶことを確認
```

### Step 2. `zeh.ts` の修正

#### 2-1. import 追加

`ZEH/src/data/zeh.ts` の先頭の import 群に以下を追加：

```ts
import img0022 from '../assets/zeh/0022.jpg';
import img0027 from '../assets/zeh/0027.jpg';
import img0069 from '../assets/zeh/0069.jpg';
import img0070 from '../assets/zeh/0070.jpg';
```

#### 2-2. `equipment[1]` の image を差し替え

旧：
```ts
{ en: 'Vanity', jp: '洗面', desc: '造作洗面台でオリジナリティのある水まわり。', image: img0061 },
```

新：
```ts
{ en: 'Vanity', jp: '洗面', desc: '造作洗面台でオリジナリティのある水まわり。', image: img0069 },
```

> **判断ポイント**：`img0069` と `img0070` はどちらもモルタル造作洗面のカット。`img0069` は籐カゴ収納＋洗濯機が見える「暮らし感」のある引きカット、`img0070` は洗面台単体のシンプルなカット。Equipmentセクションは設備紹介なので**`img0069` を第一推奨**とするが、構図の好みで `img0070` でも可。

#### 2-3. `galleryImages` に `img0022` を追加

旧：
```ts
export const galleryImages: ImageMetadata[] = [
  img0036, img0033, img0038, img0050, img0058, img0045, img0009, img0001,
];
```

新（`img0022` を末尾近くに追加して9枚に。または `img0009` と差し替え）：
```ts
export const galleryImages: ImageMetadata[] = [
  img0036, img0033, img0038, img0050, img0058, img0045, img0022, img0001,
];
```

> **判断ポイント**：Galleryセクションは「§ 03 Gallery — 横スクロール8枚（1枚目のみ大判）」と定義されている。**枚数は8枚固定が望ましい**ため、`img0009`（外観カット）を `img0022`（ヘリンボーン床のキッチン全景）に差し替える方針が安全。

### Step 3. 任意：浮いた `img0061` の活用

`equipment[1].image` を差し替えた結果、`img0061`（ダイニング全景）が `zeh.ts` 上で未使用になる。以下のいずれかで活用するか、当面はそのまま import を残してもよい：

- 案A：`galleryImages` の末尾に追加して9枚構成にする（コンポーネント側のCSSグリッドが8枚前提なら不可）。
- 案B：`designThemes` のいずれかの `image` を `img0061` に差し替える（北欧 or ジャパンディの候補）。
- 案C：何もしない。`import` 文だけ残るのは無害だが、未使用警告が出る場合は import 削除。

**推奨は案C（何もしない）**。ガイドラインの一貫性を最優先するならビルドエラーにならない限り変更を最小化する。

### Step 4. ビルド確認

```bash
cd "/Users/tatemukai/Downloads/local/SUMIKA HP/ZEH"
npm run build
```

未使用 import の警告は出るかもしれないが、エラーにはならないはず。

### Step 5. 動作確認

```bash
npm run preview
```

ブラウザで開き、以下を確認：
- §05 Equipment スライダーの Vanity（洗面）の写真が、洗面台そのものが映ったカットになっているか
- §03 Gallery にヘリンボーン床のキッチンが含まれているか

## 4. 差し替えマッピング一覧表

| zeh.ts キー | 旧 | 新 | 元ファイル |
| --- | --- | --- | --- |
| equipment[1].image（Vanity 洗面） | img0061（ダイニング） | **img0069**（造作洗面 引き） | 0069.jpg |
| galleryImages（8枚配列の7番目） | img0009（外観） | **img0022**（ヘリンボーン床キッチン） | 0022.jpg |
| （任意）designThemes[2] Scandinavian | img0050 | 検討候補：img0027 | 0027.jpg |

## 5. 残課題（TODO）

- `img0027`（ヘリンボーン床のリビング）と `img0070`（造作洗面 シンプル）は今回未使用。将来的に Gallery 増枠や Design 差し替えに活用検討。
- 価格表 `prices` の `XXX` プレースホルダーは別途確定値の差し替えが必要（本指示書のスコープ外）。
