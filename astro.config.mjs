// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// 站点地址与子路径通过环境变量注入，便于在「用户主页」与「项目主页」之间切换。
// 用户主页（wanut.github.io 仓库）：SITE_URL=https://wanut.github.io BASE_PATH=/
// 项目主页（blog 仓库）：        SITE_URL=https://<user>.github.io BASE_PATH=/blog
const SITE_URL = process.env.SITE_URL ?? 'https://wanut.github.io';
const BASE_PATH = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
