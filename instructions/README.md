# SUMIKA HP — 画像差し替え指示書（Claude Code 用）

作成日：2026-05-11
対象リポジトリ：`/Users/tatemukai/Downloads/local/SUMIKA HP`

このフォルダには、各サイトごとの画像差し替え作業を Claude Code に依頼するための指示書を分割して格納しています。1サイトずつ Claude Code に渡してください。

## ファイル一覧

| ファイル | 対象サイト | 優先度 | 概要 |
| --- | --- | --- | --- |
| `claude-code-g1.md` | G1（STANDARD LINE） | **最優先** | 全画像がプレースホルダーURLのため、近藤様邸15枚で割り当て直し |
| `claude-code-g2.md` | G2（HIGH-GRADE LINE） | **最優先** | 全画像が未配置のため、青山様邸10枚で割り当て直し（HEIC変換・向き補正あり） |
| `claude-code-zeh.md` | ZEH（ゼロエネルギー住宅） | 中 | 既に大半は配置済み。未使用4枚（特に造作洗面）を活用 |
| `claude-code-hiraya.md` | コンパクト平屋 | 低 | 現状維持が基本。平屋②の新規追加を希望する場合のみ実施 |
| `claude-code-design-themes.md` | G1 + G2 + ZEH 共通（デザインタブ） | **最優先** | 4つのデザインテーマ枠（カリフォルニア／モダン／北欧／ジャパンディ）の画像差し替えを一括処理 |

## 共通ルール

1. **作業前に必ず `git status` を確認し、未コミットの変更がない状態から開始する**こと。
2. 画像変換や大量コピーを伴う作業は **`outputs/` フォルダや一時ディレクトリ**ではなく、各サイトの規定パス（`src/assets/...` または `public/img/...`）に直接配置すること。
3. 画像変換にあたっては Python の Pillow + pillow-heif を利用すること（venv または `--break-system-packages`）。
4. すべての画像は **横幅最大 1600px、JPEG quality 80** にリサイズすること（容量削減のため）。
5. EXIF の向き情報（Orientation タグ）はリサイズ時に「正立化して保存」する。`ImageOps.exif_transpose()` を使えば1行で対応可能。
6. 作業完了後は **`npm run build`** で各サイトをビルドし、エラーが出ないか確認すること。
7. 差し替え対象のファイル一覧と、新旧マッピング表は各指示書に詳述してある。
