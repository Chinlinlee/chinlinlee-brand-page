import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 靜態輸出，部署於 Cloudflare Pages。
// site 暫用 Pages 網域；自訂網域定版後只改這行即可（sitemap/OG/canonical 皆由此產生）。
export default defineConfig({
  site: 'https://chinlinlee-brand-page.pages.dev',
  output: 'static',
  integrations: [sitemap()],
});
