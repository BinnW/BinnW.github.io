export const SITE = {
  name: 'wanut',
  title: 'wanut · Agent × Operating System',
  tagline: '一直游到海水变蓝',
  description:
    'wanut 的个人站点。专注 Agent 与操作系统：把前沿拆到能看见骨架，把想法做成能跑的产品。',
  author: 'wanut',
  email: 'her3wn@gmail.com',
  github: 'https://github.com/BinnW',
  lang: 'zh-CN',
} as const;

export const TRACKS = {
  tech: {
    label: '技术拆解',
    href: '/tech',
    summary: '框架全景、设计理念、源码骨架。先把「是什么、为什么这样设计」讲清楚，再谈怎么用。',
  },
  product: {
    label: '产品实践',
    href: '/product',
    summary: '个人助理型 Agent、面向 Agent 的最小操作系统。记录从想法到能跑的产品，包括失败。',
  },
} as const;

export type Track = keyof typeof TRACKS;

/** 拼接带 base 的站内绝对路径，兼容部署在子路径下的情况。 */
export function link(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}

/** 格式化日期为 YYYY.MM.DD */
export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}
