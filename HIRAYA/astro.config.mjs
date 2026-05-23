// @ts-check
import { defineConfig } from 'astro/config';

/*
  デプロイ先ごとに base パスを切り替える。
  - BASE_PATH 環境変数で明示指定（最優先・例: BASE_PATH=/foo/bar/）
  - DEPLOY_TARGET=vercel  → base = '/'
  - DEPLOY_TARGET=test    → base = '/sumika/compact-house/'  （test-page-url.com 等のテストサーバー）
  - DEPLOY_TARGET=ftp / 未指定 → base = '/compact-house/'    （sumika-ltd.co.jp 直下）
*/
const DEPLOY_TARGET = process.env.DEPLOY_TARGET ?? 'ftp';
const baseByTarget = {
  vercel: '/',
  test:   '/sumika/compact-house/',
  ftp:    '/compact-house/',
};
const base = process.env.BASE_PATH ?? baseByTarget[DEPLOY_TARGET] ?? '/compact-house/';

// https://astro.build/config
export default defineConfig({
  site: 'https://sumika-ltd.co.jp',
  base,
  trailingSlash: 'always',
  server: {
    port: 4322,
  },
  vite: {
    server: {
      // トンネル公開時に任意ホスト（*.loca.lt / *.trycloudflare.com 等）を許可
      allowedHosts: true,
    },
  },
});
