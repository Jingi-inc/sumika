// G1 — SUMIKA Standard Line  (product page content)
// Design Handoff (G1 Product Page) 準拠 ／ 2026-05-10 修正反映
//
// ⚠️ 価格データは「dwell元価格 + 370万円」の暫定値。
//    客先確認（CF-01 / CF-02）後に PRICE_CARDS / PRICE_TABLE_LEFT / PRICE_TABLE_RIGHT を差し替えること。
//    最終確認日：2026-05-10

import type { ImageMetadata } from 'astro';

// ── G1 施工事例（近藤様邸）画像 ─────────────
import heroMain        from '../assets/g1/g1_hero_new.png';
import conceptLiving   from '../assets/g1/g1_concept_living.jpg';
import conceptDetail   from '../assets/g1/g1_concept_living_detail.jpg';
import conceptFamily   from '../assets/g1/g1_concept_family_scene.jpg';
// eq01Highdoor は廃止（G2 と同じ public/img/g2_eq01_highdoor.png を使用）
import stairHall       from '../assets/g1/g1_stair_hall.jpg';
import pendantDetail   from '../assets/g1/g1_pendant_detail.jpg';

// ── デザインテーマ画像（4テーマ×5枚） ───────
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

export const BRAND = {
  name: 'G1',
  reading: 'ジーワン',
  series: '2026 STANDARD LINE',
  tagline: '住むほど、納得が深まる家。',
  subCopy: 'JUST ENOUGH HOUSE · FOR OUR FIRST ONE',
  signoff: '— Best Balance House by SUMIKA',
};

export const LINE_URL = 'https://liff.line.me/2008686048-LrVawtrE?refCode=6a0d087f446ce&basicId=%40536jbibi';
export const CATALOG_URL = 'https://sumika-ltd.co.jp/catalog/';
export const LINE_QR = `${import.meta.env.BASE_URL}line-qr.png`;
export const MAIN_SITE_URL = 'https://sumika-ltd.co.jp';

// ── Image URLs ───────────────
// EQ02–EQ05 / ACC / DSN(CA・ND・JP) は素材未調整のため、WordPressメディアの
// プレースホルダーURLを維持。素材が揃い次第、近藤様邸の import 同様に差し替える。
// TODO: 素材調達中
const IMG = `${import.meta.env.BASE_URL}img`;
export const HERO_IMG: ImageMetadata = heroMain;

// CONCEPT 写真（メイン1枚）
export const CONCEPT_PHOTOS: { label: string; img: ImageMetadata; alt: string }[] = [
  { label: '// EXTERIOR  /  daylight', img: conceptLiving, alt: 'G1 のコンセプトを象徴するリビング' },
];

// ── HERO 数値バッジ ─────────────────────────
export const HERO_BADGES = [
  { en: 'INSULATION GRADE', ja: '断熱等級',         val: '6',    unit: '',     note: false },
  { en: 'UA VALUE',         ja: '外皮平均熱貫流率', val: '0.38', unit: '以下', note: false },
  { en: 'AIRTIGHTNESS  C',  ja: '気密性能',         val: '0.3',  unit: '以下', note: false },
  { en: 'SEISMIC GRADE',    ja: '耐震等級',         val: '2',    unit: '以上', note: true  },
];

// ── SPEC（共通仕様 20項目／説明文はdwell元準拠で削除）──
export const SPEC_ITEMS: { num: string; ttl: string }[] = [
  { num: '01', ttl: '自由設計' },
  { num: '02', ttl: 'オール電化' },
  { num: '03', ttl: '在来工法' },
  { num: '04', ttl: '高性能樹脂サッシ<br/>（ペアガラス）' },
  { num: '05', ttl: '構造・防水保証20年' },
  { num: '06', ttl: '地盤保証35年<br/>（※エリアによる）' },
  { num: '07', ttl: '白アリ保証10年' },
  { num: '08', ttl: '住宅設備機器保証10年' },
  { num: '09', ttl: '安心サポートダイヤル' },
  { num: '10', ttl: '第一種熱交換換気システム' },
  { num: '11', ttl: 'アクアフォーム断熱材' },
  { num: '12', ttl: '基礎断熱' },
  { num: '13', ttl: 'ハイドア(1F)' },
  { num: '14', ttl: '全館空調(オプション)' },
  { num: '15', ttl: 'プラチナノバブル' },
  { num: '16', ttl: '照明器具' },
  { num: '17', ttl: 'カーテン' },
  { num: '18', ttl: '室内物干し' },
  { num: '19', ttl: '家具' },
];

// ── SPEC（editorial layout: 4カテゴリに分類）──
import specImgA from '../assets/g1/g1_ceiling_detail.jpg';
import specImgB from '../assets/g1/g1_voidview_handrail.jpg';
import specImgC from '../assets/g1/g1_kitchen_side.jpg';
import specImgD from '../assets/g1/g1_concept_family_scene.jpg';

export const SPEC_CATEGORIES = [
  {
    code: 'A',
    en: 'Structure',
    jp: '設計 / 構造',
    sectionRef: '§ 03.1',
    desc: '間取りは自由設計、在来工法でつくる。柔軟さと長く愛されるベースを。',
    items: ['自由設計', '在来工法', '基礎断熱'],
    image: specImgA,
  },
  {
    code: 'B',
    en: 'Performance',
    jp: '性能',
    sectionRef: '§ 03.2',
    desc: '高性能樹脂サッシ・アクアフォーム断熱・第一種換気で、毎日を快適に。',
    items: ['高性能樹脂サッシ（ペアガラス）', 'アクアフォーム断熱材', '第一種熱交換換気システム'],
    image: specImgB,
  },
  {
    code: 'C',
    en: 'Equipment',
    jp: '設備 / 装備',
    sectionRef: '§ 03.3',
    desc: 'オール電化と毎日触れる設備まで、暮らしの質を底上げする標準装備。',
    items: ['オール電化', 'ハイドア（1F）', '全館空調（オプション）', 'プラチナノバブル', '照明器具', 'カーテン', '室内物干し', '家具'],
    image: specImgC,
  },
  {
    code: 'D',
    en: 'Assurance',
    jp: '保証 / アフター',
    sectionRef: '§ 03.4',
    desc: '構造・地盤・白アリ・設備、そしてアフターサポートまで。長く住むための備えを。',
    items: ['構造・防水保証20年', '地盤保証35年（※エリアによる）', '白アリ保証10年', '住宅設備機器保証10年', '安心サポートダイヤル'],
    image: specImgD,
  },
] as const;

export const SPEC_LEAD_COPY =
  'G1の<em>19の標準仕様</em>を、設計・性能・設備・保証の4つの軸で整理。手の届く価格でも、暮らしの質はしっかりと。';

// ── EQUIPMENT（標準設備 5枚／G2 と同フォーマット）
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

// HTML タグ(<br/>)込みで保持して set:html で出力する。
// 文中の改行は禁則処理（CSS）に任せ、段落区切りのみ <br/><br/> を入れる。
export const EQ_LEAD =
  '広がりのある快適な空間を演出するために、1Fにハイドアを採用し、照明・カーテン・家具付。水回りのお手入れが楽になるプラチナノバブルを搭載。<br/><br/>高断熱・高気密で性能もデザインも求めたい方に。';

// ── ACCESSORIES（標準装備品リスト + 代表写真／G2 と同フォーマット）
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
  { num: '10', name: '食洗機（深型）', sub: '毎日の家事をぐっと軽く' },
];

export const ACC_FRAMES = [
  { cap: 'AC / 01', img: `${IMG}/g2_ac01_indoor_dryer.png` },
  { cap: 'AC / 02', img: `${IMG}/g2_ac02_towel_bar.png`    },
  { cap: 'AC / 05', img: `${IMG}/g2_ac03_curtain.png`      },
  { cap: 'AC / 08', img: `${IMG}/g2_ac04_movable_shelf.png` },
];

// 旧 ACC_ITEMS（互換のため残置・テキストのみ）
export const ACC_ITEMS: string[] = ACC_LIST.map((a) => a.name);

// ── COMPARISON（他社との比較 11項目）──────
export const CMP_ITEMS: { item: string; a: string; b: string }[] = [
  { item: '地盤調査費用',         a: '別途', b: '○' },
  { item: 'ハイドア',             a: '別途', b: '別途' },
  { item: 'プラチナノバブル',     a: '別途', b: '○' },
  { item: '宅配箱',               a: '別途', b: '○' },
  { item: '照明器具',             a: '別途', b: '別途' },
  { item: '食洗機',               a: '別途', b: '別途' },
  { item: 'W900 洗面',            a: '別途', b: '別途' },
  { item: 'カーテンレール',       a: '別途', b: '○' },
  { item: 'カーテン',             a: '別途', b: '○' },
  { item: '室内物干し',           a: '別途', b: '別途' },
  { item: '安心サポートダイヤル', a: '別途', b: '別途' },
];

// ── PRICE（カード4枚／暫定価格・dwell+370万）──
export const PRICE_CARDS = [
  { tsubo: 'SIZE / 25', size: '25', yen: '2,682.2', metaA: '2LDK〜', metaB: 'STANDARD' },
  { tsubo: 'SIZE / 30', size: '30', yen: '2,949.5', metaA: '3LDK〜', metaB: 'POPULAR'  },
  { tsubo: 'SIZE / 35', size: '35', yen: '3,200.3', metaA: '4LDK〜', metaB: 'FAMILY'   },
  { tsubo: 'SIZE / 40', size: '40', yen: '3,461.0', metaA: '4LDK+',  metaB: 'SPACIOUS' },
];

// ── PRICE 詳細表（25→40坪、左右2列／暫定価格）──
export const PRICE_TABLE_LEFT = [
  { tsubo: '25坪', yen: '2,682.2 万円' },
  { tsubo: '26坪', yen: '2,736.1 万円' },
  { tsubo: '27坪', yen: '2,783.4 万円' },
  { tsubo: '28坪', yen: '2,837.3 万円' },
  { tsubo: '29坪', yen: '2,885.7 万円' },
  { tsubo: '30坪', yen: '2,949.5 万円' },
  { tsubo: '31坪', yen: '2,996.8 万円' },
  { tsubo: '32坪', yen: '3,049.6 万円' },
];
export const PRICE_TABLE_RIGHT = [
  { tsubo: '33坪', yen: '3,096.9 万円' },
  { tsubo: '34坪', yen: '3,147.5 万円' },
  { tsubo: '35坪', yen: '3,200.3 万円' },
  { tsubo: '36坪', yen: '3,257.5 万円' },
  { tsubo: '37坪', yen: '3,304.8 万円' },
  { tsubo: '38坪', yen: '3,363.1 万円' },
  { tsubo: '39坪', yen: '3,411.5 万円' },
  { tsubo: '40坪', yen: '3,461.0 万円' },
];

// ── GUARANTEE（保証 8枚）─────────────────
export const GNT_ITEMS = [
  { yrs: '20',   unit: 'YEARS', ttl: '瑕疵担保保険20年' },
  { yrs: '35',   unit: 'YEARS', ttl: '地盤保証35年' },
  { yrs: '10',   unit: 'YEARS', ttl: 'シロアリ保証10年' },
  { yrs: '10',   unit: 'YEARS', ttl: '設備10年保証' },
  { yrs: '30',   unit: 'YEARS', ttl: '外壁塗膜30年保証' },
  { yrs: '25',   unit: 'YEARS', ttl: '屋根穴あき25年保証' },
  { yrs: '10',   unit: 'YEARS', ttl: 'バルコニー防水保証10年' },
  { yrs: 'FULL', unit: 'COVER', ttl: '工事中保険', note: '※ 保険の内容につきまして、詳しくはお問い合わせ下さい' },
];

// ── DESIGN（4タブ／各タブ 5枚: primary 1 + サブ 4。photos[0] が大きい primary 枠）──
type DsnPhoto = { label: string; img: ImageMetadata | string };

export const DSN_TABS: {
  key: string;
  en: string;
  ja: string;
  title: string;
  body: string;
  photos: DsnPhoto[];
}[] = [
  {
    key: 'ca',
    en: 'CALIFORNIA',
    ja: 'カリフォルニア',
    title: 'カリフォルニア\nスタイル',
    body:
      '白を基調とした明るい外観に、木の温もりを重ねるカリフォルニアスタイル。ゆるやかな自然光と、開放的なつながりが心地よい暮らしを支えます。',
    photos: [
      { label: '// CALIFORNIA  /  exterior', img: dsnCaExterior },
      { label: '// CA  /  living',           img: dsnCaLiving },
      { label: '// CA  /  detail',           img: dsnCaDetail },
      { label: '// CA  /  kitchen',          img: dsnCaKitchen },
      { label: '// CA  /  facade',           img: dsnCaFacade },
    ],
  },
  {
    key: 'md',
    en: 'MODERN',
    ja: 'モダン',
    title: 'モダン\nスタイル',
    body:
      '直線とシャープな素材で構成された、きりっとした佇まい。凛とした空気感が、毎日に上品な余白を生みます。',
    photos: [
      { label: '// MODERN  /  exterior', img: dsnMdExterior },
      { label: '// MD  /  living',       img: dsnMdLiving },
      { label: '// MD  /  facade',       img: dsnMdFacade },
      { label: '// MD  /  bath',         img: dsnMdBath },
      { label: '// MD  /  detail',       img: dsnMdDetail },
    ],
  },
  {
    key: 'nd',
    en: 'NORDIC',
    ja: '北欧',
    title: '北欧\nスタイル',
    body:
      '明るい木目と、やわらかなテキスタイル。家族の時間がゆったり流れる、北欧の住まい方を取り入れたデザインです。',
    photos: [
      { label: '// NORDIC  /  exterior', img: dsnNdExterior },
      { label: '// ND  /  living',       img: dsnNdLiving },
      { label: '// ND  /  dining',       img: dsnNdDining },
      { label: '// ND  /  detail',       img: dsnNdDetail },
      { label: '// ND  /  bedroom',      img: dsnNdBedroom }, // 厳密なベッドルームでなくサイドボードの styling cut（北欧フォルダに寝室カットなし）
    ],
  },
  {
    key: 'jp',
    en: 'JAPANDI',
    ja: 'ジャパンディ',
    title: 'ジャパンディ\nスタイル',
    body:
      '日本の侘び寂びと、北欧の機能美を重ねる折衷スタイル。陰翳と素材感が、住まう時間に深みをもたらします。',
    photos: [
      { label: '// JAPANDI  /  exterior', img: dsnJpExterior },
      { label: '// JP  /  living',        img: dsnJpLiving },
      { label: '// JP  /  detail',        img: dsnJpDetail },
      { label: '// JP  /  facade',        img: dsnJpFacade },
      { label: '// JP  /  tatami',        img: dsnJpTatami }, // 障子+ダイニングの和の気配（ジャパンディフォルダに畳カットなし）
    ],
  },
];

// ── LINEUP（関連商品 4枚／4サイト共通）─────
// G1 が自分なので、それ以外の 4 商品ラインへのリンク。
// 本番URL: sumika-ltd.co.jp 配下。
const LINEUP_IMG = `${import.meta.env.BASE_URL}lineup`;
// 平屋(HIRAYA) / 猫(NEKO) は一旦非表示。復活させたい時はコメントアウトを外す。
export const REL_ITEMS = [
  { en: 'G2',     ja: 'ハイグレードライン',     href: 'https://sumika-ltd.co.jp/g2/',            img: `${LINEUP_IMG}/g2.jpg` },
  { en: 'ZEH',    ja: 'ゼロ・エネルギー住宅',   href: 'https://sumika-ltd.co.jp/zeh/',           img: `${LINEUP_IMG}/zeh.jpg` },
  // { en: 'HIRAYA', ja: 'コンパクト平屋',         href: 'https://sumika-ltd.co.jp/compact-house/', img: `${LINEUP_IMG}/hiraya.jpg` },
  // { en: 'NEKO',   ja: '猫と暮らす家',           href: 'https://sumika-ltd.co.jp/neko/',          img: `${LINEUP_IMG}/neko.jpg` },
];
