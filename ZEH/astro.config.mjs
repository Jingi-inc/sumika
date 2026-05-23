// @ts-check
import { defineConfig } from 'astro/config';

/*
  デプロイ先ごとに base パスを切り替える。
  - BASE_PATH 環境変数で明示指定（最優先・例: BASE_PATH=/sumika/zeh/）
  - DEPLOY_TARGET=vercel  → base = '/'
  - DEPLOY_TARGET=test    → base = '/sumika/zeh/' （test-page-url.com 等のテストサーバー）
  - DEPLOY_TARGET=ftp / 未指定 → base = '/zeh/'    （sumika-ltd.co.jp 直下）
*/
const DEPLOY_TARGET = process.env.DEPLOY_TARGET ?? 'ftp';
const baseByTarget = {
  vercel: '/',
  test:   '/sumika/zeh/',
  ftp:    '/zeh/',
};
const base = process.env.BASE_PATH ?? baseByTarget[DEPLOY_TARGET] ?? '/zeh/';

// https://astro.build/config
export default defineConfig({
  site: 'https://sumika-ltd.co.jp',
  base,
  trailingSlash: 'always',
  vite: {
    server: {
      allowedHosts: true,
    },
  },
});
