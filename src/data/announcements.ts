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
    title: '服务器规则',
    description: '禁熊，禁开挂，服务器已接入反作弊和AI审核',
  },
  {
    tag: '活动',
    date: '2026-12-18',
    title: '圣诞节活动',
    description:
      '圣诞节当天在线满6小时可获得圣诞限定翅膀，全天限时飞行！\n12/25-12/31 开放限时可兑换圣诞套装、武器',
  },
  {
    tag: '更新',
    date: '2026-12-18',
    title: '邀请系统全面上线',
    description:
      '指令/invite打开面板，邀请新玩家完成任务\n可获得丰厚奖励(鲨鱼帽子、鲨鱼尾巴)',
  },
];
