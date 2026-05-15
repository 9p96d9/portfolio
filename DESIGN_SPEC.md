# INO Portfolio — 全体デザイン仕様書

> バナーページ（banner/index.html）で確立したデザイン言語を全ページへ拡張する。  
> 作者名を **INO** に統一し、エディトリアル調のポートフォリオサイトとして再設計する。

---

## 0. 前提

| 項目 | 内容 |
|---|---|
| スタイル方針 | LIONS GOOD NEWS 2020 風 エディトリアルデザイン |
| 作者名 | **INO**（旧: テシロギ / TESHIROGI） |
| 技術制約 | vanilla CSS + JS のみ（ライブラリ追加禁止） |
| 参照実装 | `banner/index.html`（2025年5月 実装済み） |
| ページ構成 | root / site（01） / banner（02）/ javascript（03） / other（04） |

---

## 1. デザインシステム

### 1.1 カラーパレット

#### 背景・中立色
```
off-white  #fafaf8  全ページ共通ベース
white      #ffffff  カード・パネル内
ink        #1a1a1a  テキスト強調
border     #e8e8e4  罫線・区切り
muted      #999999  補助テキスト
secondary  #555555  本文
```

#### ページアクセント色（セクション識別色）
各セクションページのヒーロー・アクティブ状態・journal progress に使用する。

| セクション | -100（薄地） | -600（アクティブ） | 色名 |
|---|---|---|---|
| site        | `#e0e7ff` | `#4f46e5` | Indigo |
| banner      | `#fce7f3` | `#db2777` | Pink（バナー代表色） |
| javascript  | `#d1fae5` | `#059669` | Emerald |
| other       | `#f5f5f4` | `#78716c` | Stone |

#### バナー内カテゴリ色（banner/ 内のみ使用）

表示順: food → drink → life → other

```
food   amber  #fef3c7 / #d97706   食品 (24件)
drink  teal   #ccfbf1 / #0d9488   飲料 (30件)
life   gray   #f3f4f6 / #4b5563   生活 (24件) ← 旧 other の大部分
other  pink   #fce7f3 / #db2777   その他 (15件) ← 旧 cosme 全9件 + ウェルネス系6件
```

移動したアイテム (旧 other → new other):
dorieru / suimin / ethical / peach / hisho / top5

---

### 1.2 タイポグラフィ

#### Google Fonts（全ページ共通）
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Noto+Sans+JP:wght@400;500&family=Noto+Serif+JP:wght@400;700&family=Playfair+Display:ital,wght@0,700;1,400&display=swap" rel="stylesheet">
```

#### フォントの割り当て
| 用途 | フォント指定 | 特徴 |
|---|---|---|
| 大見出し（英） | `'Playfair Display', Georgia, serif` italic 700 | ページタイトル |
| 副題・和見出し | `'Noto Serif JP', serif` | 日本語タイトル・副題 |
| UI・本文 | `'Inter', 'Noto Sans JP', sans-serif` | nav・ラベル・本文 |
| 番号・カウンタ | `'Courier New', Courier, monospace` | 01/02/03… 等幅表示 |

#### タイプスケール
```
大見出し（英セリフ） : clamp(5rem, 11vw, 9.5rem) / line-height 1
副題（和）           : 1.0rem / line-height 1.9
副題（英）           : 0.78rem / letter-spacing 0.06em
本文                 : 0.875rem / line-height 1.75
ラベル（ALL CAPS）   : 0.6rem / font-weight 600 / letter-spacing 0.22em
カウンタ（等幅）     : 0.75rem
```

---

### 1.3 レイアウトルール

```
コンテナ幅   : width: min(94%, 1240px); margin: 0 auto;
セクション余白: padding: 64px 0 52px （PC）/ 36px 0 28px （SP）
背景         : off-white 単色。背景画像・グラデ・紙テクスチャ禁止
装飾         : border のみ（1px solid #e8e8e4）。shadow・glow・ネオン禁止
```

#### ヒーローセクション（全ページ共通パターン）
```
.hero
  .hero__inner  ← grid: 1fr 1fr / gap 48px / align-items center
    .hero__left
      h2.hero__title    ← 英セリフ大見出し（Playfair italic）
      p.hero__sub       ← 和副題 + 英副題（Noto Serif JP）
    .hero__right
      ul.hero__points   ← 制作ポイント3行（Inter / — リスト）
```

---

### 1.4 共通 Journal フッター

全セクションページのフッター右端に等幅フォントで進度を表示する。

```
01 / 04 — site
02 / 04 — banner   ← 実装済み
03 / 04 — javascript
04 / 04 — other
```

```css
.journal-progress {
  font-family: 'Courier New', Courier, monospace;
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  color: #999;
}
.footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 40px;
}
```

---

## 2. ページ別仕様

### 2.0 ルートページ `index.html` — 「表紙」

**役割**: 4セクションへの入口。ポートフォリオの表紙。

#### 現状の問題点

| 要素 | 現状 | 変更方針 |
|---|---|---|
| ヘッダーロゴ | `img/name.gif` | テキスト「INO」（Playfair Display italic）に変更 |
| ヒーロー背景 | `hero.webp` 画像 | off-white 単色に変更 |
| プロフィール名 | "AI Taro" | "INO" に変更（実情報に書き換え） |
| 訓練校テキスト | AI生成フィラー | 実際のプロフィール文に書き換え ★要確認A |
| スキル画像 | skill.png / ai.png | 使用継続 or テキスト化 ★要確認B |

#### 新レイアウト（PC）

```
[HEADER]
  ロゴ: "INO" （Playfair italic） + "— portfolio"（Inter small）
  ナビ: Web Site / Banner / JavaScript / Other（右寄せ）
  border-bottom: 1px solid #e8e8e4

[HERO]
  左: "Portfolio"（Playfair italic 大） + "Webデザイン・コーディング作品集"（Noto Serif）
  右: 強み3行（Inter ダッシュリスト）

[SECTION INDEX]（4カード、横並び）
  ┌────────────────────┐
  │ 01  Web Site       │  bg: --site-100  border-left: --site-600
  │ 02  Banner         │  bg: --banner-100
  │ 03  JavaScript     │  bg: --js-100
  │ 04  Other          │  bg: --other-100
  └────────────────────┘
  各カードは <a> でセクションページにリンク

[PROFILE]
  プロフィール写真 or 動画 + 氏名 INO + 経歴テキスト ★要確認A

[FOOTER]
  Copyright + （journal進度なし or "00 / 04 — index"）
```

#### モバイル
- HEROは1カラム
- SECTION INDEXは縦積み

---

### 2.1 `site/index.html` — 「01 Web Site」

**役割**: Webサイト制作ポートフォリオ（約22件）。

#### 変更点

| 要素 | 変更内容 |
|---|---|
| hero セクション | 新規追加（共通パターン適用） |
| 大見出し（英） | "Web Site" （Playfair italic） |
| 副題 | "ウェブサイト制作アーカイブ / Web Design Archive" |
| カラーテーマ | Indigo（--site-100 / --site-600） |
| journal-progress | `01 / 04 — site` |
| 作者名 | `'by TESHIROGI'` → `'by INO'`（site/css/style.css:61） |
| フォント | Google Fonts 追加 |

#### サムネイルグリッド
- 現状の構造を維持
- ホバー: border-left に --site-600 アクセント or subtle pop

---

### 2.2 `banner/index.html` — 「02 Banner」✓ 実装済み

2025年5月に実装完了。このページのデザインが全体の基準。

#### カテゴリ構成（2025-05-15 更新）

旧: cosme / food / drink / other → 新: **food / drink / life / other**

- cosme(9件) が少なく最下段に不向きなため整理
- 旧 cosme は全件 new other に統合、ウェルネス系6件（旧 other）も合流
- 旧 other の残り24件は life として独立

---

### 2.3 `javascript/index.html` — 「03 JavaScript」

**役割**: JavaScript演習作品（約15件）。

#### 変更点

| 要素 | 変更内容 |
|---|---|
| hero セクション | 新規追加 |
| 大見出し（英） | "JavaScript" （Playfair italic） |
| 副題 | "インタラクション演習 / Interactive Archive" |
| カラーテーマ | Emerald（--js-100 / --js-600） |
| journal-progress | `03 / 04 — javascript` |
| 作者名 | `'by TESHIROGI'` → `'by INO'`（javascript/css/style.css:61） |
| フォント | Google Fonts 追加 |

#### SVGウェーブ + グリッド
- 現状コンテンツ構造を維持
- SVGウェーブのカラーを --js-600 に変更 ★要確認C

---

### 2.4 `other/index.html` — 「04 Other」

**役割**: WordPress・PHP 学習成果。

#### 変更点

| 要素 | 変更内容 |
|---|---|
| hero セクション | 新規追加 |
| 大見出し（英） | "Other" （Playfair italic） |
| 副題 | "WordPress & PHP 演習 / Other Works Archive" |
| カラーテーマ | Stone（--other-100 / --other-600） |
| journal-progress | `04 / 04 — other` |
| 作者名 | `'by TESHIROGI'` → `'by INO'`（other/css/style.css:64） |
| フォント | Google Fonts 追加 |

---

## 3. 即時実施事項（すぐ実装できる変更）

### 3.1 作者名変更（全4ファイル）

変更箇所一覧:

| ファイル | 行 | 変更前 | 変更後 |
|---|---|---|---|
| `site/css/style.css` | 61 | `content: 'by TESHIROGI'` | `content: 'by INO'` |
| `banner/css/style.css` | 61 | `content: 'by TESHIROGI'` | `content: 'by INO'` |
| `javascript/css/style.css` | 61 | `content: 'by TESHIROGI'` | `content: 'by INO'` |
| `other/css/style.css` | 64 | `content: 'by TESHIROGI'` | `content: 'by INO'` |

### 3.2 Google Fonts 追加（全ページ）

`site/index.html`, `javascript/index.html`, `other/index.html`, `index.html` の `<head>` に追加:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Noto+Sans+JP:wght@400;500&family=Noto+Serif+JP:wght@400;700&family=Playfair+Display:ital,wght@0,700;1,400&display=swap" rel="stylesheet">
```

---

## 4. 実装ロードマップ

| フェーズ | 作業 | 対象ファイル | 状態 |
|---|---|---|---|
| Phase 1 | 作者名 TESHIROGI → INO | 4× css/style.css | ✅ 完了 |
| Phase 1 | Google Fonts 全ページ追加 | 4× index.html | ✅ 完了 |
| Phase 2 | site/ ヒーロー + Indigo テーマ | site/index.html, site/css/style.css | ✅ 完了 |
| Phase 2 | javascript/ ヒーロー + Emerald テーマ | javascript/index.html, javascript/css/style.css | ✅ 完了 |
| Phase 2 | other/ ヒーロー + Stone テーマ | other/index.html, other/css/style.css | ✅ 完了 |
| Phase 3 | ルート header: INO テキスト化・hero.webp 除去 | index.html, css/style.css | ✅ 完了 |
| Phase 3 | banner カテゴリ再編 food/drink/life/other | banner/index.html, js, css | ✅ 完了 |
| Phase 4 | ルート プロフィール実コンテンツ | index.html | ⏳ 素材待ち |

---

## 5. 未決定事項（要確認）

実装前に確認が必要な項目。

| # | 項目 | 選択肢 / 備考 |
|---|---|---|
| A | プロフィール本文 | INO の実際の経歴・強みを書き下ろし。現状の "AI Taro" テキストは全置換 |
| B | プロフィール写真・動画 | `face.mp4` / `face.png` を使用継続する？ or 新素材に差し替え？ |
| C | スキル画像 | `skill.png` / `ai.png` を使用継続する？ or テキストベース表現に変換？ |
| D | ロゴ方針 | テキスト "INO"（Playfair italic）のみ？ or SVG ロゴを別途作成？ |
| E | Copyright 文言 | `&copy; 2025 INO` に変更する？ or `Webデザインの勉強` 維持？ |
| F | JavaScript SVGウェーブ色 | Emerald（#059669）に変更する？ or 現状維持？ |
| G | title タグ | `ポートフォリオ` → `INO Portfolio` に変更する？ |

---

## 6. 実装済みページとの整合確認

banner/index.html 実装済み要素のうち、他ページへ横展開するもの:

```css
/* これらを各ページの CSS に追加する */
:root {
  --{section}-100: ...;
  --{section}-600: ...;
  --off-white: #fafaf8;
}
body { background: var(--off-white); font-family: 'Inter', 'Noto Sans JP', sans-serif; }
.hero { background: var(--off-white); border-bottom: 1px solid #e8e8e4; padding: 64px 0 52px; }
.hero__inner { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; ... }
.hero__title { font-family: 'Playfair Display', serif; font-style: italic; ... }
.hero__sub { font-family: 'Noto Serif JP', serif; ... }
.hero__points { ... }
.journal-progress { font-family: 'Courier New', monospace; ... }
.footer { display: flex; justify-content: space-between; ... }
```

---

*最終更新: 2025-05-15 — Phase 1〜3 完了、バナーカテゴリ再編完了*
