// @ts-check
import { defineConfig } from 'astro/config';

/*
  デプロイ先ごとに base パスを切り替える。
  - BASE_PATH 環境変数で明示指定（最優先・例: BASE_PATH=/foo/bar/）
  - DEPLOY_TARGET=vercel  → base = '/'
  - DEPLOY_TARGET=test    → base = '/sumika/neko/'  （test-page-url.com 等のテストサーバー）
  - DEPLOY_TARGET=ftp / 未指定 → base = '/neko/'   （sumika-ltd.co.jp 直下）
*/
const DEPLOY_TARGET = process.env.DEPLOY_TARGET ?? 'ftp';
const baseByTarget = {
  vercel: '/',
  test:   '/sumika/neko/',
  ftp:    '/neko/',
};
const base = process.env.BASE_PATH ?? baseByTarget[DEPLOY_TARGET] ?? '/neko/';

// https://astro.build/config
export default defineConfig({
  site: 'https://sumika-ltd.co.jp',
  base,
  trailingSlash: 'always',
  server: {
    port: 4325,
  },
  vite: {
    server: {
      allowedHosts: true,
    },
  },
});
