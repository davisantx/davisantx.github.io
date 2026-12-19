import { defineConfig } from 'astro/config';
import { SITE } from './src/config.ts';
import { zedDarkTheme } from './src/lib/zed-dark-theme.ts';

export default defineConfig({
  site: SITE.url,
  markdown: {
    shikiConfig: {
      theme: zedDarkTheme,
      wrap: false,
    },
  },
});
