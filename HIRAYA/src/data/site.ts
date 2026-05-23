/*
  SUMIKA Compact Line — 共通データ（v2 / 2-page edition）
  軽やかに、自分のペースで暮らす。
  LIGHT LIVING · SOLO & DOWNSIZE
*/

export const BRAND = {
  name: 'コンパクト平屋',
  nameEn: 'Compact Line',
  tagline: '軽やかに、自分のペースで暮らす。',
  subCopy: '15坪の平屋という、暮らしのかたち。',
  leadCopy: 'ひとりの自由か、ふたりの距離感か。身軽な毎日のためのちいさな家。',
} as const;

export const LINE_URL = 'https://line.me/R/ti/p/@536jbibi';
export const MAIN_SITE_URL = 'https://sumika-ltd.co.jp/';

// Base パスを付与するヘルパ。astro.config.mjs の base 設定を参照することで
// デプロイ先ごとに自動で正しい接頭辞が当たる（例: /compact-house/, /sumika/compact-house/）。
const BASE = import.meta.env.BASE_URL;

// 2-page edition: Plan / Contact のみ（About / Lifestyle は Home に統合）
export const NAV_ITEMS = [
  { href: `${BASE}`,           label: 'Home',    labelJa: 'ホーム' },
  { href: `${BASE}plan/`,      label: 'Plan',    labelJa: 'プラン' },
  { href: `${BASE}#contact`,   label: 'Contact', labelJa: 'お問い合わせ' },
] as const;

// § 3 Pillars（Light Size / Flow / Value）
export const PILLARS = [
  {
    no: '01',
    en: 'Light Size',
    jaLabel: 'Light Size',
    title: 'ちょうどよい、広さ。',
    desc: '15坪というスケール。掃除も家事も目配りでき、ひとりまたはふたりに最適な単位。広さに追われない、身軽な日常へ。',
    metaKey: 'Floor',
    metaVal: '15 坪 / 49.59㎡',
  },
  {
    no: '02',
    en: 'Light Flow',
    jaLabel: 'Light Flow',
    title: 'ちょうどよい、動線。',
    desc: '段差も階段もない平屋。すべてが水平につながり、身体の変化にも長く寄り添うかたち。',
    metaKey: 'Layout',
    metaVal: '1 Floor · Flat',
  },
  {
    no: '03',
    en: 'Light Value',
    jaLabel: 'Light Value',
    title: 'ちょうどよい、価値。',
    desc: '面積を抑えた分を、断熱・気密・素材へ。小さくても本質に投資できる、暮らしを長く続ける質としての合理性。',
    metaKey: 'Focus',
    metaVal: 'Performance · Design',
  },
] as const;

// § 5 Plan A/B/C（同じ15坪・49.59㎡でレイアウトを変える3バリエーション）
export const PLANS = [
  {
    idx: '01',
    code: 'A',
    en: 'Plan A — Solo',
    nameJa: 'はじまりの、ひとり。',
    nameEnSub: 'Plan A — For Solo Living',
    homeShortTitle: 'ひとつの大きな、ひとつづき。',
    homeShortDesc: 'ワンルームのようにつながる、ひとり暮らしの平屋。LDKと寝室をゆるやかに分けた、シンプルなかたち。',
    homeSpec: 'LDK 18.5㎡ / 1 Bedroom',
    desc: 'LDKと寝室をゆるやかに分けた、ひとつながりのワンルーム的な平屋。ひとり暮らしの身軽さと、ほどよい広がりを両立する、一番シンプルなかたち。',
    totalArea: '49.59㎡（15.0坪）',
    ldk: '18.5㎡',
    bedrooms: '1 Room',
    scene: '休日の朝、キッチンで淹れたコーヒーを持って、そのままデッキへ。ひとりの声が家のどこにいても響かない、静かな距離感。',
  },
  {
    idx: '02',
    code: 'B',
    en: 'Plan B — Pair',
    nameJa: 'それぞれの、時間。',
    nameEnSub: 'Plan B — For 2 Persons + Study',
    homeShortTitle: '家族の気配を、ほどよく。',
    homeShortDesc: 'LDKを中心に個室を2つ。ベッドルームとスタディを分けて、ふたりの時間を大切にできる。',
    homeSpec: 'LDK 20.1㎡ / 2 Bedrooms',
    desc: 'LDKを中心に、個室を2つ。ベッドルームとスタディを分けて、在宅ワークや趣味の時間も確保。ふたり暮らしでも、ひとりの時間を大切にするプラン。',
    totalArea: '49.59㎡（15.0坪）',
    ldk: '20.1㎡',
    bedrooms: '2 Rooms',
    scene: '朝は同じテーブルで、昼はそれぞれの部屋で、夕方はまたリビングで落ち合う。同じ屋根の下で、ちょうどいい距離を保つ一日。',
  },
  {
    idx: '03',
    code: 'C',
    en: 'Plan C — Garden',
    nameEnSub: 'Plan C — L-shape + Inner Garden',
    nameJa: '庭と、暮らす。',
    homeShortTitle: '庭と、暮らす。',
    homeShortDesc: 'L字型配置の建物が、南側に小さな庭を抱える。どの部屋からも緑が見える、光と風の通るプラン。',
    homeSpec: 'LDK 23.8㎡ / 1 Bedroom + Atelier',
    desc: '建物をL字に配置し、南側に小さな庭を抱き込む。どの部屋からも緑が見える、光と風の通るプラン。作業スペースのアトリエも備えて。',
    totalArea: '49.59㎡（15.0坪）',
    ldk: '23.8㎡',
    bedrooms: '1 Bedroom + Atelier',
    scene: '土いじりをしてから、洗い場ですぐ手を洗える動線。季節ごとに表情を変える内庭が、毎日のリビングの景色になる。',
  },
] as const;

// § 4 Lifestyle Mosaic（4タイル / Home）
export const LIFESTYLE_TILES = [
  { id: 'm1', no: '#01', en: 'Morning',  ja: '窓辺のコーナー',     img: 'h100.jpg', alt: '窓辺のコーナー、朝の時間' },
  { id: 'm2', no: '#02', en: 'Kitchen',  ja: '並んでお料理',       img: 'h040.jpg', alt: 'キッチンに並んで料理する手' },
  { id: 'm3', no: '#03', en: 'Garden',   ja: 'ちいさな庭仕事',     img: 'h140.jpg', alt: 'ちいさな庭仕事' },
  { id: 'm4', no: '#04', en: 'Evening',  ja: '夕暮れの灯り',       img: 'h160.jpg', alt: '夕暮れ、ペンダントライトの灯り' },
] as const;

// § Contact 3点安心
export const LINE_PTS = [
  { key: '24H',       text: '受付（返信は平日）' },
  { key: 'No Sales',  text: 'しつこい営業なし' },
  { key: 'Free',      text: '相談・資料無料' },
] as const;

// § LINEUP（関連商品 4枚／4サイト共通）
// HIRAYA(コンパクト平屋) が自分なので、それ以外の 4 商品ラインへのリンク。
// 本番URL: sumika-ltd.co.jp 配下。
const LINEUP_IMG = `${BASE}lineup`;
// 猫(NEKO) は一旦非表示。復活させたい時はコメントアウトを外す。
export const REL_ITEMS = [
  { en: 'G1',   ja: 'スタンダードライン',     href: 'https://sumika-ltd.co.jp/g1/',   img: `${LINEUP_IMG}/g1.jpg` },
  { en: 'G2',   ja: 'ハイグレードライン',     href: 'https://sumika-ltd.co.jp/g2/',   img: `${LINEUP_IMG}/g2.jpg` },
  { en: 'ZEH',  ja: 'ゼロ・エネルギー住宅',   href: 'https://sumika-ltd.co.jp/zeh/',  img: `${LINEUP_IMG}/zeh.jpg` },
  // { en: 'NEKO', ja: '猫と暮らす家',           href: 'https://sumika-ltd.co.jp/neko/', img: `${LINEUP_IMG}/neko.jpg` },
];

// § SPEC（Plan ページ末尾の共通仕様 10項目 / 2列表示）
export const SPEC = [
  { k: 'Structure',   v: '木造軸組工法' },
  { k: 'Insulation',  v: 'UA値 0.46（HEAT20 G2 相当）' },
  { k: 'Total Area',  v: '49.59㎡（15.0坪）' },
  { k: 'Airtight',    v: 'C値 0.5以下（全棟測定）' },
  { k: 'Floors',      v: '平屋（1階建て）' },
  { k: 'Seismic',     v: '耐震等級 3' },
  { k: 'Window',      v: '高性能樹脂サッシ' },
  { k: 'HVAC',        v: '全館空調 / マルチエアコン' },
  { k: 'Price',       v: '本体 1,580万円〜（税抜・諸費用別）' },
  { k: 'Series',      v: 'SUMIKA Compact Line / 2026' },
] as const;
