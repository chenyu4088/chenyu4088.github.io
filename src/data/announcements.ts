export interface Announcement {
  tag: string;
  pinned?: boolean;
  date: string;
  title: string;
  description: string;
}

export const announcements: Announcement[] = [
  {
    tag: '置顶',
    pinned: true,
    date: '2026-12-18',
    title: '33生存 1.21.11 长期生存服开放中',
    description: '服务器地址 mc33.top，原版客户端即可进入。',
  },
  {
    tag: '更新',
    date: '2026-12-18',
    title: '官网迁移至 Cloudflare Worker',
    description: '访问更稳定，下载与指南入口保持不变。',
  },
  {
    tag: '提示',
    date: '2026-12-18',
    title: 'Mod 获取页已加入导航',
    description: 'Fabric 1.21.11 客户端模组可在新页面获取。',
  },
];
