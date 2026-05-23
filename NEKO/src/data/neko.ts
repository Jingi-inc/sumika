// SUMIKA WITH CAT LINE — 共通データ
// 猫と人が、心地よく。

export const BRAND = {
  name: 'NEKO',
  nameEn: 'With Cat Line',
  nameJa: '猫と暮らす家',
  tagline: '猫と人が、心地よく。',
  subCopy: '家族の一員と、暮らしのかたち。',
  leadCopy:
    'キャットウォーク、専用設計、脱走防止——猫の習性に寄り添いながら、人の暮らしも豊かに。',
} as const;

export const LINE_URL = 'https://line.me/R/ti/p/@536jbibi';
export const MAIN_SITE_URL = 'https://sumika-ltd.co.jp/';

const BASE = import.meta.env.BASE_URL;

export const NAV_ITEMS = [
  { href: BASE,                label: 'Home',    labelJa: 'ホーム' },
  { href: `${BASE}plan/`,      label: 'Plan',    labelJa: 'プラン' },
  { href: `${BASE}#contact`,   label: 'Contact', labelJa: 'お問い合わせ' },
] as const;

// § 02 CONCEPT — 共生の3かたち
export const CONCEPTS = [
  {
    no:  '01',
    en:  'Share',
    title: 'ひとつ屋根の下で、共に。',
    desc:
      '猫と人、それぞれの行動範囲を交差させながらも、お互いの居場所を確保できる空間設計。',
  },
  {
    no:  '02',
    en:  'Respect',
    title: 'お互いの習性を尊重して。',
    desc:
      '猫の「高い場所が好き」「狭いところが落ち着く」を活かしつつ、人にも快適な動線と居住性を両立。',
  },
  {
    no:  '03',
    en:  'Comfort',
    title: '毎日が、心地よく続く。',
    desc:
      '脱走防止・ニオイ対策など、暮らしを支える機能も。猫も人も、安心して過ごせる毎日へ。',
  },
] as const;

// § 03 FEATURE — 8つの機能（猫4 + 人4）
export const FEATURES_FOR_CATS = [
  { code: 'CAT / 01', name: 'キャットウォーク', desc: '壁面に高低差をつけ、回遊性のある移動空間を。登る・見渡す・隠れる——猫の本能を満たします。' },
  { code: 'CAT / 02', name: 'キャットドア',     desc: '室内ドアに専用の小さな通路を設置。人がドアを閉めていても、猫は自由に行き来できる。' },
  { code: 'CAT / 03', name: '爪とぎスペース',   desc: '専用の壁材エリアを設けて、猫の習性を満たしつつ、家具の傷を防ぎます。' },
  { code: 'CAT / 04', name: '日向ぼっこスペース', desc: '出窓・キャットステップで、猫が一番好きなぽかぽかな場所を、住まいの中に。' },
] as const;

export const FEATURES_FOR_HUMANS = [
  { code: 'HUMAN / 01', name: '脱走防止',         desc: '玄関の二重扉、網戸ロック、ベランダの転落防止柵で、うっかりの脱走を防ぎます。' },
  { code: 'HUMAN / 02', name: 'トイレ・水場',     desc: '専用スペースの配置と換気設計で、ニオイ対策と掃除のしやすさを両立。' },
  { code: 'HUMAN / 03', name: '動物病院連携',     desc: '近隣の動物病院との情報連携や、かかりつけ医のご紹介もサポートします。' },
  { code: 'HUMAN / 04', name: '多頭飼い対応',     desc: '給餌器の分散配置、スペース分け設計で、複数の猫が快適に過ごせる工夫を。' },
] as const;

// § 04 PLAN PREVIEW — 3バリエーション
export const PLANS = [
  {
    idx: '01',
    code: 'A',
    en:   'Solo Cat',
    nameJa: '猫1匹と、ふたり暮らし。',
    homeShort: '猫1匹と、\nふたり暮らし。',
    homeShortDesc:
      'シンプルなワンルーム的LDKに、最小限のキャットウォーク。ふたりと一匹の、静かな朝のために。',
    homeMeta: '〜 60㎡ / 18.0坪',
    cats: 1,
    desc:
      '猫1匹とのシンプルな暮らしに最適な、コンパクトな平屋プラン。LDK周辺に最小限のキャットウォークを配置。猫が好きな日向ぼっこスポットも確保し、ふたり暮らしの動線と、猫の通り道がほどよく重なります。',
    totalArea: '約 60㎡ / 18.0坪',
    ldk: '18.5㎡',
    bedrooms: '1 Room',
    catFeatures: 'キャットウォーク（小） / キャットドア×1 / 日向ぼっこスポット',
    scene:
      '朝、寝室のドアの隙間から猫が登場。キッチンへ向かう足元で、「ご飯ちょうだい」と鳴く声。ふたりの朝食の隣で、猫もはぐ。静かな一日のはじまり。',
  },
  {
    idx: '02',
    code: 'B',
    en:   'Pair Cats',
    nameJa: '猫2匹と、家族で。',
    homeShort: '猫2匹と、\n家族で。',
    homeShortDesc:
      'LDKを中心に、猫の通り道を回遊配置。2匹がそれぞれ落ち着けるほどよい広さ。',
    homeMeta: '〜 75㎡ / 22.7坪',
    cats: 2,
    desc:
      '猫2匹と家族3〜4人で暮らす、バランスのよい間取り。LDKを中心に、猫の動線であるキャットウォークが巡り、2匹がすれ違う場所を確保。水場とトイレも分けて配置し、猫のストレスを軽減。',
    totalArea: '約 75㎡ / 22.7坪',
    ldk: '22.0㎡',
    bedrooms: '2 Rooms',
    catFeatures: 'キャットウォーク（回遊） / キャットドア×2 / 給水ステーション / 専用トイレルーム',
    scene:
      'LDKの天井近くに2匹の影が仲良く並んだり、追いかけっこしたり。家族はソファでテレビ、猫は上から見守る。それぞれの居場所がある、心地よい距離感。',
  },
  {
    idx: '03',
    code: 'C',
    en:   'Multi Cats',
    nameJa: '多頭飼いの、\nゆったりな家。',
    homeShort: '多頭飼いの、\nゆったりな家。',
    homeShortDesc:
      '食事・トイレ・ハイドが分散配置。3匹以上の猫と暮らすための、本格設計。',
    homeMeta: '〜 95㎡ / 28.7坪',
    cats: 3,
    desc:
      '3匹以上の猫と暮らす、本格的な多頭飼い対応プラン。食事・トイレ・ハイドスペースを分散配置し、猫同士の緊張を互いに防ぎます。キャットルームには大型タワーと多層キャットウォークを設置。',
    totalArea: '約 95㎡ / 28.7坪',
    ldk: '26.0㎡',
    bedrooms: '2 Rooms + Cat Room',
    catFeatures: 'キャットタワー / 多層キャットウォーク / キャットドア×3 / 給餌ステーション×2 / トイレ×2',
    scene:
      '夕方、キャットルームから3匹がやってきて、お出迎え。それぞれのお気に入りの場所で日向ぼっこ。食事の時間は別々のステーションで静かに。多頭飼いでも、ストレスのない毎日。',
  },
] as const;

// § Lifestyle Mosaic（4タイル）
export const LIFESTYLE_TILES = [
  { id: 't1', no: 'SCENE / 01', en: 'Morning', ja: '窓辺の猫、朝の光', img: 'cat_lifestyle_01_morning.jpg', alt: '窓辺で日向ぼっこする猫、朝の光' },
  { id: 't2', no: 'SCENE / 02', en: 'Living',  ja: 'キャットウォークの上で', img: 'cat_lifestyle_02_living.jpg', alt: 'キャットウォークの上の猫' },
  { id: 't3', no: 'SCENE / 03', en: 'Kitchen', ja: '飼い主の足元で', img: 'cat_lifestyle_03_kitchen.jpg', alt: 'キッチンで足元の猫' },
  { id: 't4', no: 'SCENE / 04', en: 'Evening', ja: '一緒にソファで', img: 'cat_lifestyle_04_evening.jpg', alt: 'ソファで一緒に過ごす猫と人' },
] as const;

// § SPEC — Plan ページ末尾の共通仕様
export const SPEC = [
  { k: 'Structure',    v: '木造軸組工法' },
  { k: 'Floors',       v: '平屋（1階建て）' },
  { k: 'Insulation',   v: 'UA値 0.46（HEAT20 G2グレード相当）' },
  { k: 'Airtightness', v: 'C値 0.5以下（全棟測定）' },
  { k: 'Earthquake',   v: '耐震等級 3' },
  { k: 'Equipment',    v: '高性能樹脂サッシ / 全館空調 / 猫対応建材' },
  { k: 'Price',        v: 'プランにより（LINEで個別ご相談）' },
  { k: 'Lead Time',    v: '設計〜引渡し 約 8〜10ヶ月' },
] as const;

// § LINEUP（関連商品 4枚／4サイト共通）
// NEKO が自分なので、それ以外の 4 商品ラインへのリンク。
const LINEUP_IMG = `${import.meta.env.BASE_URL}lineup`;
// 平屋(HIRAYA) は一旦非表示。復活させたい時はコメントアウトを外す。
export const REL_ITEMS = [
  { en: 'G1',     ja: 'スタンダードライン',     href: 'https://sumika-ltd.co.jp/g1/',            img: `${LINEUP_IMG}/g1.jpg` },
  { en: 'G2',     ja: 'ハイグレードライン',     href: 'https://sumika-ltd.co.jp/g2/',            img: `${LINEUP_IMG}/g2.jpg` },
  { en: 'ZEH',    ja: 'ゼロ・エネルギー住宅',   href: 'https://sumika-ltd.co.jp/zeh/',           img: `${LINEUP_IMG}/zeh.jpg` },
  // { en: 'HIRAYA', ja: 'コンパクト平屋',         href: 'https://sumika-ltd.co.jp/compact-house/', img: `${LINEUP_IMG}/hiraya.jpg` },
];
