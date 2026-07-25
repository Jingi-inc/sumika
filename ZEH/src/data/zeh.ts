/*
  ZEHページ データ層 — SUMIKA ZEH LINE
  価格の未確定値（XXX）と画像の割り当てを一元管理。
*/
import type { ImageMetadata } from 'astro';

import img0001 from '../assets/zeh/0001.jpg';
import img0009 from '../assets/zeh/0009.jpg';
import heroHouse3 from '../assets/zeh/hero_house3.png';
import img0013 from '../assets/zeh/0013.jpg';
import img0015 from '../assets/zeh/0015.jpg';
import img0016 from '../assets/zeh/0016.jpg';
import img0022 from '../assets/zeh/0022.jpg';
import img0027 from '../assets/zeh/0027.jpg';
import img0033 from '../assets/zeh/0033.jpg';
import img0036 from '../assets/zeh/0036.jpg';
import img0038 from '../assets/zeh/0038.jpg';
import img0045 from '../assets/zeh/0045.jpg';
import img0050 from '../assets/zeh/0050.jpg';
import img0058 from '../assets/zeh/0058.jpg';
import img0061 from '../assets/zeh/0061.jpg';
import img0066 from '../assets/zeh/0066.jpg';
import img0069 from '../assets/zeh/0069.jpg';
import img0070 from '../assets/zeh/0070.jpg';

// ── デザインテーマ画像（4テーマ） ───────
import themeCalifornia   from '../assets/themes/theme_california.jpg';
import themeModern       from '../assets/themes/theme_modern.jpg';
import themeScandinavian from '../assets/themes/theme_scandinavian.jpg';
import themeJapandi      from '../assets/themes/theme_japandi.jpg';

// ── Specification 4カテゴリ画像 ──────────
import specImgA from '../assets/zeh/spec_a_structure.png';
import specImgB from '../assets/zeh/spec_b_performance.png';
import specImgC from '../assets/zeh/spec_c_systems.png';
import specImgD from '../assets/zeh/spec_d_assurance.png';

// § 01 Hero — 背景写真
export const heroImage = heroHouse3;

// § 01 Hero — 上部メタ3列
export const heroMeta = [
  'SUMIKA.LTD  DOC · ZEH-01 / 2026',
  'FUTURE STANDARD · BY SUMIKA',
  'AKITA — MIYAGI',
] as const;

// § 01 Hero — 4項目の数値（FIG.01〜FIG.04）
export const heroFigs = [
  { key: 'INSULATION GRADE', label: '断熱等級', value: '5',    unit: '以上' },
  { key: 'UA VALUE',         label: 'UA値',    value: '0.46', unit: '以下' },
  { key: 'AIRTIGHTNESS',     label: 'C値',     value: '0.6',  unit: '以下' },
  { key: 'SEISMIC GRADE',    label: '耐震等級', value: '—',    unit: '' },
] as const;

// § 02 Concept — 3軸（Environment / Economy / Comfort）
export const conceptCards = [
  {
    key: '01 — Environment',
    title: '環境への、\n負荷を減らす。',
    desc: '高断熱・高気密の家は、冷暖房に使うエネルギーが少なくて済みます。それは、地球環境への小さな貢献の積み重ね。',
    icon: 'globe',
  },
  {
    key: '02 — Economy',
    title: '光熱費を、\n家ごと抑える。',
    desc: '省エネ設備で、暮らしの光熱費を大きく削減。住み続けるほど、効果が積み上がる経済性。',
    icon: 'graph',
  },
  {
    key: '03 — Comfort',
    title: '家族の、\n健康と快適。',
    desc: '温度差の少ない室内、新鮮な空気、結露の少ない壁。ヒートショックや健康リスクを、住まいから減らせる。',
    icon: 'house',
  },
] as const;

// § 03 Gallery — 横スクロール8枚（1枚目のみ大判）
export const galleryImages: ImageMetadata[] = [
  img0036, img0033, img0038, img0050, img0058, img0045, img0022, img0001,
];

// § 04 Specification — 4カテゴリ × 全11項目（editorial layout）
export const specCategories = [
  {
    code: 'A',
    en: 'Structure',
    jp: '設計 / 構造',
    sectionRef: '§ 04.1',
    desc: '敷地・暮らし方に応じて、間取りを自在に。在来工法の柔軟さと、パッシブ設計の知恵で。',
    items: ['自由設計', 'パッシブ設計', '在来工法'],
    image: specImgA,
  },
  {
    code: 'B',
    en: 'Performance',
    jp: '性能',
    sectionRef: '§ 04.2',
    desc: 'ZEH水準、樹脂サッシ。建物自体の数値性能で、長く快適に。',
    items: ['ZEH水準', '高断熱玄関ドア（K2仕様）', '樹脂サッシ'],
    image: specImgB,
  },
  {
    code: 'C',
    en: 'Systems',
    jp: '設備 / システム',
    sectionRef: '§ 04.3',
    desc: 'オール電化と第三種換気で、エネルギー効率と空気の質を両立。',
    items: ['オール電化（フルオートタイプエコキュート・IH・寒冷地エアコン）', '第三種換気'],
    image: specImgC,
  },
  {
    code: 'D',
    en: 'Assurance',
    jp: '保証 / アフター',
    sectionRef: '§ 04.4',
    desc: '建てたあとも、ずっと一緒に。長期保証と、フラット35S対応の安心。',
    items: ['瑕疵担保20年', 'シロアリ保証10年', '地盤保証35年', '設備保証10年', 'アフターサービス対応', '安心サポートダイヤル', 'フラット35S'],
    image: specImgD,
  },
] as const;

export const specLeadCopy =
  'ZEH住宅としての性能を最大限に引き出すための、<em>11の標準仕様</em>。設計の自由度、性能、設備、保証—4つの軸で、暮らしの質を内側から底上げします。';

// § 05 Equipment — 5項目（G2デザインと同じ）
const EQIMG = `${import.meta.env.BASE_URL}img`;
export const EQ_ITEMS = [
  {
    num: 'EQ / 01',
    ttl: 'ハイドア',
    cap: '1F・2Fともに天井までつながる扉で、空間に深い抜けを。家全体に統一された縦のリズムを生みます。',
    img: `${EQIMG}/g2_eq01_highdoor.png`,
  },
  {
    num: 'EQ / 02',
    ttl: 'アイカ工業の洗面',
    sub: 'W.900mm',
    cap: '朝のせわしい時間にゆとりが生まれる、ワイドな900mmサイズ。',
    img: `${EQIMG}/g2_eq02_washbasin.png`,
  },
  {
    num: 'EQ / 03',
    ttl: 'プラチナノバブル',
    cap: '微細な気泡で、お肌にやさしく、水回りのお手入れもラクに。',
    img: `${EQIMG}/g2_eq03_platinum_bubble.png`,
  },
  {
    num: 'EQ / 04',
    ttl: '第一種熱交換\n換気システム',
    cap: '外気の温度差を抑えながら、家中の空気を入れ替えます。',
    img: `${EQIMG}/g2_eq04_ventilation.png`,
  },
  {
    num: 'EQ / 05',
    ttl: '玄関ドア電子錠',
    cap: '荷物が多い日も手ぶらで開錠、鍵の閉め忘れも防ぎます。',
    img: `${EQIMG}/g2_eq05_smartlock.png`,
  },
];

export const EQ_LEAD =
  '高断熱省エネの設置水準仕様に加え、照明・カーテンを標準装備。住み始めてから「あれも必要だった」を減らし、安心して新生活を始められる仕様です。';

// § 06 Accessories — 標準装備品リスト + 代表写真（G2デザインと同じ）
export const ACC_LIST = [
  { num: '01', name: '屋内物干し',        sub: '天候を気にせず洗濯できる' },
  { num: '02', name: 'タオルバー',        sub: '洗面・浴室の標準装備' },
  { num: '03', name: 'ペーパーホルダー',  sub: 'トイレ標準装備' },
  { num: '04', name: 'カーテンレール',    sub: '全居室の窓に標準装備' },
  { num: '05', name: 'カーテン',          sub: '全居室の窓に標準装備' },
  { num: '06', name: 'トイレ収納棚',      sub: '空間を有効活用するスッキリ収納' },
  { num: '07', name: 'クッションフロア',  sub: '水回りに採用' },
  { num: '08', name: '食洗機(深型)',      sub: '毎日の家事をぐっと軽く' },
];

export const ACC_FRAMES = [
  { cap: 'AC / 01', img: `${EQIMG}/g2_ac01_indoor_dryer.png` },
  { cap: 'AC / 02', img: `${EQIMG}/g2_ac02_towel_bar.png`    },
  { cap: 'AC / 05', img: `${EQIMG}/g2_ac03_curtain.png`      },
  { cap: 'AC / 08', img: `${EQIMG}/g2_ac04_movable_shelf.png` },
];

// § 07 Price — 価格は家の大きさで分かりやすく設定（25→45坪／税込）
export const priceLead = '価格は家の大きさで分かりやすく設定。';

// 上段の代表4プラン（G1 と同フォーマット）
export const priceCards = [
  { tsubo: 'SIZE / 25', size: '25', yen: '2,312.2', metaA: '2LDK〜', metaB: 'STANDARD' },
  { tsubo: 'SIZE / 30', size: '30', yen: '2,579.5', metaA: '3LDK〜', metaB: 'POPULAR'  },
  { tsubo: 'SIZE / 35', size: '35', yen: '2,830.3', metaA: '4LDK〜', metaB: 'FAMILY'   },
  { tsubo: 'SIZE / 40', size: '40', yen: '3,091.0', metaA: '4LDK+',  metaB: 'SPACIOUS' },
];

// 詳細価格表（25 → 40 坪／1坪刻み）
export const priceTable = [
  { tsubo: 25, yen: '2,312.2' },
  { tsubo: 26, yen: '2,366.1' },
  { tsubo: 27, yen: '2,413.4' },
  { tsubo: 28, yen: '2,467.3' },
  { tsubo: 29, yen: '2,515.7' },
  { tsubo: 30, yen: '2,579.5' },
  { tsubo: 31, yen: '2,626.8' },
  { tsubo: 32, yen: '2,679.6' },
  { tsubo: 33, yen: '2,726.9' },
  { tsubo: 34, yen: '2,777.5' },
  { tsubo: 35, yen: '2,830.3' },
  { tsubo: 36, yen: '2,887.5' },
  { tsubo: 37, yen: '2,934.8' },
  { tsubo: 38, yen: '2,993.1' },
  { tsubo: 39, yen: '3,041.5' },
  { tsubo: 40, yen: '3,091.0' },
];

export const priceNotes = [
  '施工面積（ポーチ等含む）の価格です。',
  '施工エリアにより付帯工事が別途かかります。',
  '本価格表は税込価格です。',
  '太陽光発電・蓄電池・補助金活用により総額は変動します。',
  '詳しい見積もりはLINEまたはお問い合わせフォームよりご相談ください。',
];

// § 08 Guarantee — 7項目（years=null は年数非表示）
// バーの幅は 35年=100% を基準に算出。
export const guarantees = [
  { en: 'Defect Liability',   jp: '瑕疵担保保険', years: 20 },
  { en: 'Ground',             jp: '地盤保証',     years: 35 },
  { en: 'Termite',            jp: 'シロアリ',     years: 10 },
  { en: 'Equipment',          jp: '設備保証',     years: 10 },
  { en: 'Exterior Coat',      jp: '外壁塗膜',     years: 15 },
  { en: 'Roof',               jp: '屋根穴あき',   years: 25 },
  { en: 'Construction Ins.',  jp: '工事中保険',   years: null, note: '※ 保険の内容につきまして、詳しくはお問い合わせ下さい' },
] as const;

// § 09 Design — 4タブ × 5枚（G1と同じデザインを移植）
const DSNIMG = `${import.meta.env.BASE_URL}img`;
export const DSN_TABS = [
  {
    key: 'ca',
    en: 'CALIFORNIA',
    ja: 'カリフォルニア',
    title: 'カリフォルニア\nスタイル',
    body: '白を基調とした明るい外観に、木の温もりを重ねるカリフォルニアスタイル。ゆるやかな自然光と、開放的なつながりが心地よい暮らしを支えます。',
    photos: [
      { label: '// CALIFORNIA  /  exterior', img: 'https://sumika-ltd.co.jp/wp-content/uploads/2024/09/california_slide1.jpg' },
      { label: '// CA  /  living',           img: `${DSNIMG}/g1_design_ca_living.jpg` },
      { label: '// CA  /  detail',           img: `${DSNIMG}/g1_design_ca_detail.jpg` },
      { label: '// CA  /  kitchen',          img: `${DSNIMG}/g1_design_ca_kitchen.jpg` },
      { label: '// CA  /  facade',           img: `${DSNIMG}/g1_design_california.jpg` },
    ],
  },
  {
    key: 'md',
    en: 'MODERN',
    ja: 'モダン',
    title: 'モダン\nスタイル',
    body: '直線とシャープな素材で構成された、きりっとした佇まい。凛とした空気感が、毎日に上品な余白を生みます。',
    photos: [
      { label: '// MODERN  /  exterior', img: `${DSNIMG}/g1_design_modern.jpg` },
      { label: '// MD  /  living',       img: `${DSNIMG}/g1_design_md_living.jpg` },
      { label: '// MD  /  facade',       img: `${DSNIMG}/g1_design_md_facade.jpg` },
      { label: '// MD  /  bath',         img: `${DSNIMG}/g1_design_md_bath.jpg` },
      { label: '// MD  /  detail',       img: `${DSNIMG}/g1_design_md_detail.jpg` },
    ],
  },
  {
    key: 'nd',
    en: 'NORDIC',
    ja: '北欧',
    title: '北欧\nスタイル',
    body: '明るい木目と、やわらかなテキスタイル。家族の時間がゆったり流れる、北欧の住まい方を取り入れたデザインです。',
    photos: [
      { label: '// NORDIC  /  exterior', img: `${DSNIMG}/g1_design_nordic.jpg` },
      { label: '// ND  /  living',       img: `${DSNIMG}/g1_design_nd_living.jpg` },
      { label: '// ND  /  dining',       img: `${DSNIMG}/g1_design_nd_dining.jpg` },
      { label: '// ND  /  detail',       img: `${DSNIMG}/g1_design_nd_detail.jpg` },
      { label: '// ND  /  bedroom',      img: `${DSNIMG}/g1_design_nd_bedroom.jpg` },
    ],
  },
  {
    key: 'jp',
    en: 'JAPANDI',
    ja: 'ジャパンディ',
    title: 'ジャパンディ\nスタイル',
    body: '日本の侘び寂びと、北欧の機能美を重ねる折衷スタイル。陰翳と素材感が、住まう時間に深みをもたらします。',
    photos: [
      { label: '// JAPANDI  /  exterior', img: `${DSNIMG}/g1_design_japandi.jpg` },
      { label: '// JP  /  living',        img: `${DSNIMG}/g1_design_jp_living.jpg` },
      { label: '// JP  /  detail',        img: `${DSNIMG}/g1_design_jp_detail.jpg` },
      { label: '// JP  /  facade',        img: `${DSNIMG}/g1_design_jp_facade.jpg` },
      { label: '// JP  /  tatami',        img: `${DSNIMG}/g1_design_jp_tatami.jpg` },
    ],
  },
];

// 旧 designThemes 互換（未使用にして残置）
export const designThemes = [
  { en: 'California',   jp: 'CALIFORNIA · カリフォルニア',  desc: '開放感と自然素材。西海岸の風を感じる家。',     image: themeCalifornia,   lab: 'D.01' },
  { en: 'Modern',       jp: 'MODERN · モダン',              desc: 'シンプルで機能的。直線と余白の美学。',         image: themeModern,       lab: 'D.02' },
  { en: 'Scandinavian', jp: 'SCANDINAVIAN · 北欧',          desc: '明るく温かな木の空間。北欧の暮らしの知恵。',   image: themeScandinavian, lab: 'D.03' },
  { en: 'Japandi',      jp: 'JAPANDI · ジャパンディ',       desc: '和と北欧の融合。静謐で洗練された住まい。',     image: themeJapandi,      lab: 'D.04' },
] as const;

// § 10 CTA & Footer
export const LINE_URL = 'https://liff.line.me/2008686048-LrVawtrE?refCode=6a3f7c691f8e3&basicId=%40536jbibi';
export const CATALOG_URL = 'https://sumika-ltd.co.jp/catalog/';
export const LINE_QR = `${import.meta.env.BASE_URL}line-qr.png`;
export const MAIN_SITE_URL = 'https://sumika-ltd.co.jp/';

// § LINEUP — 他ライン
// 平屋(Compact) / 猫(With Cat) は一旦非表示。復活させたい時はコメントアウトを外す。
const LINEUP_IMG = `${import.meta.env.BASE_URL}lineup`;
export const REL_ITEMS = [
  { code: 'LINE · G1',      en: 'G1',        sub: 'スタンダードライン',   href: 'https://sumika-ltd.co.jp/g1/',            img: `${LINEUP_IMG}/g1.jpg` },
  { code: 'LINE · G2',      en: 'G2',        sub: 'ハイグレードライン',   href: 'https://sumika-ltd.co.jp/g2/',            img: `${LINEUP_IMG}/g2.jpg` },
  // { code: 'LINE · COMPACT', en: 'Compact',   sub: 'コンパクト平屋',       href: 'https://sumika-ltd.co.jp/compact-house/', img: `${LINEUP_IMG}/hiraya.jpg` },
  // { code: 'LINE · WITH CAT',en: 'With Cat',  sub: '猫と暮らす家',         href: 'https://sumika-ltd.co.jp/neko/',          img: `${LINEUP_IMG}/neko.jpg` },
] as const;
