import { defineConfig } from 'astro/config';

// 靜態輸出，部署於 Cloudflare Pages（PRD §6）。
// site / 自訂網域待決定（PRD §8），定版後再設定並加 sitemap，避免假網域進產出。
export default defineConfig({
  output: 'static',
});
