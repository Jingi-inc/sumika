// G2 — SUMIKA High-Grade Line  (Beyond Balance · cinematic edition)
// 2026-05-10 初版

export const BRAND = {
  name: 'G2',
  reading: 'ジーツー',
  series: '2026 HIGH-GRADE LINE',
  tagline: 'ベストバランスのその先へ。',
  subCopy: 'Beyond Balance · by SUMIKA',
};

export const LINE_URL = 'https://liff.line.me/2008686048-LrVawtrE?refCode=6a3f7c2c93e36&basicId=%40536jbibi';
export const CATALOG_URL = 'https://sumika-ltd.co.jp/catalog/';
export const LINE_QR = `${import.meta.env.BASE_URL}line-qr.png`;
export const MAIN_SITE_URL = 'https://sumika-ltd.co.jp';

// ── Image URLs (FTP-hosted /img/ folder under this site's base path) ──
// 例: テスト → /sumika/g2/img/...  /  本番 → /g2/img/...
//   FTP 側でデプロイ先ディレクトリ直下に img/ フォルダを作成し、
//   ここに記載のファイル名でアップロードしてください。
const IMG = `${import.meta.env.BASE_URL}img`;
export const HERO_IMG    = `${IMG}/g2_hero_main.png`;
export const CONCEPT_IMG = `${IMG}/g2_concept_living.png`;

// ── HERO 数値バッジ（G2 は最高水準性能）─────
export const HERO_BADGES = [
  { en: 'Insulation Grade', ja: '断熱等級',         val: '6',    unit: '以上' },
  { en: 'UA Value',         ja: '外皮平均熱貫流率', val: '0.28', unit: '以下' },
  { en: 'Airtightness · C', ja: '気密性能',         val: '0.3',  unit: '以下' },
  { en: 'Seismic Grade',    ja: '耐震等級',         val: '3',    unit: ''     },
];

// ── SPEC（共通仕様 20項目／feature: ブラスでハイライト）──
export const SPEC_ITEMS: { num: string; ttl: string; sub?: string; feature?: boolean }[] = [
  { num: '01', ttl: '自由設計' },
  { num: '02', ttl: 'HEAT20 G2', feature: true },
  { num: '03', ttl: 'オール電化' },
  { num: '04', ttl: '在来工法' },
  { num: '05', ttl: '高性能樹脂サッシ', sub: '（トリプルガラス）', feature: true },
  { num: '06', ttl: '構造・防水保証20年' },
  { num: '07', ttl: '地盤保証35年', sub: '※エリアによる' },
  { num: '08', ttl: '白アリ保証10年' },
  { num: '09', ttl: '住宅設備機器保証10年' },
  { num: '10', ttl: '安心サポートダイヤル' },
  { num: '11', ttl: '第一種熱交換換気システム', feature: true },
  { num: '12', ttl: 'W断熱仕様', sub: 'アクアフォーム + 外張り断熱材', feature: true },
  { num: '13', ttl: '基礎断熱' },
  { num: '14', ttl: 'ハイドア（1F・2F）' },
  { num: '15', ttl: '全館空調', sub: 'オプション' },
  { num: '16', ttl: '照明器具' },
  { num: '17', ttl: 'カーテン' },
  { num: '18', ttl: '室内物干し' },
  { num: '19', ttl: '家具' },
  { num: '20', ttl: 'プラチナノバブル', feature: true },
];

// ── EQUIPMENT（標準設備 5枚スライダー）──
export const EQ_ITEMS = [
  {
    num: 'EQ / 01',
    ttl: 'ハイドア',
    cap: '1F・2Fともに天井までつながる扉で、空間に深い抜けを。家全体に統一された縦のリズムを生みます。',
    img: `${IMG}/g2_eq01_highdoor.png`,
  },
  {
    num: 'EQ / 02',
    ttl: 'アイカ工業の洗面',
    sub: 'W.900mm',
    cap: '朝のせわしい時間にゆとりが生まれる、ワイドな900mmサイズ。',
    img: `${IMG}/g2_eq02_washbasin.png`,
  },
  {
    num: 'EQ / 03',
    ttl: 'プラチナノバブル',
    cap: '微細な気泡で、お肌にやさしく、水回りのお手入れもラクに。',
    img: `${IMG}/g2_eq03_platinum_bubble.png`,
  },
  {
    num: 'EQ / 04',
    ttl: '第一種熱交換\n換気システム',
    cap: '外気の温度差を抑えながら、家中の空気を入れ替えます。',
    img: `${IMG}/g2_eq04_ventilation.png`,
  },
  {
    num: 'EQ / 05',
    ttl: '玄関ドア電子錠',
    cap: '荷物が多い日も手ぶらで開錠、鍵の閉め忘れも防ぎます。',
    img: `${IMG}/g2_eq05_smartlock.png`,
  },
];

// ── ACCESSORIES（標準装備品）─────────
// 9 項目のリスト + 4 枚の代表写真（リスト番号と紐付くキャプション付き）
export const ACC_LIST = [
  { num: '01', name: '屋内物干し',              sub: '天候を気にせず洗濯できる' },
  { num: '02', name: 'タオルバー',              sub: '洗面・浴室の標準装備' },
  { num: '03', name: 'ペーパーホルダー',        sub: 'トイレ標準装備' },
  { num: '04', name: 'カーテンレール',          sub: '全居室の窓に標準装備' },
  { num: '05', name: 'カーテン',                sub: '全居室の窓に標準装備' },
  { num: '06', name: 'トイレ収納棚',            sub: '空間を有効活用するスッキリ収納' },
  { num: '07', name: 'Pタイル / クッションフロア', sub: '水回りに採用' },
  { num: '08', name: '可動棚',                  sub: '収納の自由度を高める' },
  { num: '09', name: '家具（定価50万円分）',    sub: '入居後も快適に暮らせる' },
  { num: '10', name: '食洗機（フロントオープン）',    sub: '毎日の家事をぐっと軽く' },
];

export const ACC_FRAMES = [
  { cap: 'AC / 01', img: `${IMG}/g2_ac01_indoor_dryer.png` },
  { cap: 'AC / 02', img: `${IMG}/g2_ac02_towel_bar.png`    },
  { cap: 'AC / 05', img: `${IMG}/g2_ac03_curtain.png`      },
  { cap: 'AC / 08', img: `${IMG}/g2_ac04_movable_shelf.png` },
];

// ── COMPARISON（他社との比較 11項目）──
export const CMP_ITEMS: { item: string; a: string; b: string }[] = [
  { item: '地盤調査費用',         a: '別途', b: '○'    },
  { item: 'ハイドア（1F・2F）',   a: '別途', b: '別途' },
  { item: 'プラチナノバブル',     a: '別途', b: '○'    },
  { item: '宅配箱',               a: '別途', b: '○'    },
  { item: '照明器具',             a: '別途', b: '別途' },
  { item: '食洗機',               a: '別途', b: '別途' },
  { item: '鋳物 W900 洗面',       a: '別途', b: '別途' },
  { item: 'カーテンレール',       a: '別途', b: '○'    },
  { item: 'カーテン',             a: '別途', b: '○'    },
  { item: '室内物干し',           a: '別途', b: '別途' },
  { item: 'W断熱仕様',            a: '別途', b: '○'    },
];

// ── PRICE（カード4枚／G2 価格・税込）──
export const PRICE_CARDS = [
  { tag: 'Standard', tsubo: 'SIZE / 25', size: '25', yen: '2,836.2', ldk: '2 LDK 〜' },
  { tag: 'Popular',  tsubo: 'SIZE / 30', size: '30', yen: '3,122.2', ldk: '3 LDK 〜' },
  { tag: 'Family',   tsubo: 'SIZE / 35', size: '35', yen: '3,393.9', ldk: '4 LDK 〜' },
  { tag: 'Spacious', tsubo: 'SIZE / 40', size: '40', yen: '3,674.4', ldk: '4 LDK +'  },
];

// ── PRICE 詳細表（25→40坪、4×4 グリッド）──
export const PRICE_TABLE = [
  { tsubo: '25 坪', yen: '2,836.2' },
  { tsubo: '26 坪', yen: '2,893.4' },
  { tsubo: '27 坪', yen: '2,945.1' },
  { tsubo: '28 坪', yen: '3,003.4' },
  { tsubo: '29 坪', yen: '3,055.1' },
  { tsubo: '30 坪', yen: '3,122.2' },
  { tsubo: '31 坪', yen: '3,175.0' },
  { tsubo: '32 坪', yen: '3,231.1' },
  { tsubo: '33 坪', yen: '3,282.8' },
  { tsubo: '34 坪', yen: '3,336.7' },
  { tsubo: '35 坪', yen: '3,393.9' },
  { tsubo: '36 坪', yen: '3,454.4' },
  { tsubo: '37 坪', yen: '3,506.1' },
  { tsubo: '38 坪', yen: '3,568.8' },
  { tsubo: '39 坪', yen: '3,620.5' },
  { tsubo: '40 坪', yen: '3,674.4' },
];

// ── GUARANTEE（保証 8項目）──
export const GNT_ITEMS = [
  { yrs: '20',   unit: 'Years', ttl: '瑕疵担保保険20年' },
  { yrs: '35',   unit: 'Years', ttl: '地盤保証35年' },
  { yrs: '10',   unit: 'Years', ttl: 'シロアリ保証10年' },
  { yrs: '10',   unit: 'Years', ttl: '設備10年保証' },
  { yrs: '30',   unit: 'Years', ttl: '外壁塗膜30年保証' },
  { yrs: '25',   unit: 'Years', ttl: '屋根穴あき25年保証' },
  { yrs: '10',   unit: 'Years', ttl: 'バルコニー防水保証10年' },
  { yrs: 'Full', unit: 'Cover', ttl: '工事中保険', note: '※ 保険の内容につきまして、詳しくはお問い合わせ下さい' },
];

// ── DESIGN — 4タブ × 5枚（G1と同じデザインを移植）
export const DSN_TABS = [
  {
    key: 'ca',
    en: 'CALIFORNIA',
    ja: 'カリフォルニア',
    title: 'カリフォルニア\nスタイル',
    body: '白を基調とした明るい外観に、深い色味の木材を重ねる大人のカリフォルニアスタイル。落ち着いた光とゆるやかな開放感が、上質な暮らしを支えます。',
    photos: [
      { label: '// CALIFORNIA  /  exterior', img: 'https://sumika-ltd.co.jp/wp-content/uploads/2024/09/california_slide1.jpg' },
      { label: '// CA  /  living',           img: `${IMG}/g1_design_ca_living.jpg` },
      { label: '// CA  /  detail',           img: `${IMG}/g1_design_ca_detail.jpg` },
      { label: '// CA  /  kitchen',          img: `${IMG}/g1_design_ca_kitchen.jpg` },
      { label: '// CA  /  facade',           img: `${IMG}/g1_design_california.jpg` },
    ],
  },
  {
    key: 'md',
    en: 'MODERN',
    ja: 'モダン',
    title: 'モダン\nスタイル',
    body: '直線とシャープな素材で構成された、静謐な佇まい。研ぎ澄まされた静謐さが、毎日に深い余白を生みます。',
    photos: [
      { label: '// MODERN  /  exterior', img: `${IMG}/g1_design_modern.jpg` },
      { label: '// MD  /  living',       img: `${IMG}/g1_design_md_living.jpg` },
      { label: '// MD  /  facade',       img: `${IMG}/g1_design_md_facade.jpg` },
      { label: '// MD  /  bath',         img: `${IMG}/g1_design_md_bath.jpg` },
      { label: '// MD  /  detail',       img: `${IMG}/g1_design_md_detail.jpg` },
    ],
  },
  {
    key: 'nd',
    en: 'NORDIC',
    ja: '北欧',
    title: '北欧\nスタイル',
    body: '深い木目とテクスチャを重ねるラグスタイル。家族の時間が穏やかに流れる、洗練された北欧の住まい方を表現したデザインです。',
    photos: [
      { label: '// NORDIC  /  exterior', img: `${IMG}/g1_design_nordic.jpg` },
      { label: '// ND  /  living',       img: `${IMG}/g1_design_nd_living.jpg` },
      { label: '// ND  /  dining',       img: `${IMG}/g1_design_nd_dining.jpg` },
      { label: '// ND  /  detail',       img: `${IMG}/g1_design_nd_detail.jpg` },
      { label: '// ND  /  bedroom',      img: `${IMG}/g1_design_nd_bedroom.jpg` },
    ],
  },
  {
    key: 'jp',
    en: 'JAPANDI',
    ja: 'ジャパンディ',
    title: 'ジャパンディ\nスタイル',
    body: '日本の侘び寂びと、北欧の機能美を重ねる折衷スタイル。深い陰翳と素材の質感が、住まう時間に静謐な深みをもたらします。',
    photos: [
      { label: '// JAPANDI  /  exterior', img: `${IMG}/g1_design_japandi.jpg` },
      { label: '// JP  /  living',        img: `${IMG}/g1_design_jp_living.jpg` },
      { label: '// JP  /  detail',        img: `${IMG}/g1_design_jp_detail.jpg` },
      { label: '// JP  /  facade',        img: `${IMG}/g1_design_jp_facade.jpg` },
      { label: '// JP  /  tatami',        img: `${IMG}/g1_design_jp_tatami.jpg` },
    ],
  },
];

// ── DESIGN（旧2×2カード - 互換のため残置）──
export const DSN_ITEMS = [
  {
    en: 'California',
    ja: 'カリフォルニア',
    body:
      '白を基調とした明るい外観に、深い色味の木材を重ねる大人のカリフォルニアスタイル。落ち着いた光とゆるやかな開放感が、上質な暮らしを支えます。',
    img: `${IMG}/g2_design_california.png`,
  },
  {
    en: 'Modern',
    ja: 'モダン',
    body:
      '直線とシャープな素材で構成された、静謐な佇まい。研ぎ澄まされた静謐さが、毎日に深い余白を生みます。',
    img: `${IMG}/g2_design_modern.png`,
  },
  {
    en: 'Nordic',
    ja: '北欧',
    body:
      '深い木目とテクスチャを重ねるラグスタイル。家族の時間が穏やかに流れる、洗練された北欧の住まい方を表現したデザインです。',
    img: `${IMG}/g2_design_nordic.png`,
  },
  {
    en: 'Japandi',
    ja: 'ジャパンディ',
    body:
      '日本の侘び寂びと、北欧の機能美を重ねる折衷スタイル。深い陰翳と素材の質感が、住まう時間に静謐な深みをもたらします。',
    img: `${IMG}/g2_design_japandi.png`,
  },
];

// ── LINEUP（関連商品 4枚／4サイト共通）─────
// G2 が自分なので、それ以外の 4 商品ラインへのリンク。
// 本番URL: sumika-ltd.co.jp 配下。
const LINEUP_IMG = `${import.meta.env.BASE_URL}lineup`;
// 平屋(HIRAYA) / 猫(NEKO) は一旦非表示。復活させたい時はコメントアウトを外す。
export const REL_ITEMS = [
  { en: 'G1',     ja: 'スタンダードライン',     href: 'https://sumika-ltd.co.jp/g1/',            img: `${LINEUP_IMG}/g1.jpg` },
  { en: 'ZEH',    ja: 'ゼロ・エネルギー住宅',   href: 'https://sumika-ltd.co.jp/zeh/',           img: `${LINEUP_IMG}/zeh.jpg` },
  // { en: 'HIRAYA', ja: 'コンパクト平屋',         href: 'https://sumika-ltd.co.jp/compact-house/', img: `${LINEUP_IMG}/hiraya.jpg` },
  // { en: 'NEKO',   ja: '猫と暮らす家',           href: 'https://sumika-ltd.co.jp/neko/',          img: `${LINEUP_IMG}/neko.jpg` },
];
