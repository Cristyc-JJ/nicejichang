export interface NavSubItem {
  label: string;
  href: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  megaTitle?: string;
  children?: NavSubItem[];
}

export const MAIN_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '机场推荐',
    href: '/recommend/',
    megaTitle: '2026 选型与榜单',
    children: [
      { label: '机场推荐总览', href: '/recommend/', description: 'TOP 3 核心梯队与 12 家收录品牌选型导航' },
      { label: '机场排行榜', href: '/ranking/', description: '边缘节点 / 极连云 / 光年梯及全站榜单' },
      { label: '品牌横向对比', href: '/compare/', description: '12 家机场价格、流量、倍率、线路与优惠码对比' },
      { label: '套餐价格中心', href: '/plans/', description: '按月付 → 季付 → 半年付 → 年付 → 一次性分列' },
    ],
  },
  { label: '排行榜', href: '/ranking/' },
  { label: '品牌档案', href: '/brands/' },
  { label: '套餐价格', href: '/plans/' },
  { label: '品牌对比', href: '/compare/' },
  {
    label: '知识百科',
    href: '/knowledge/',
    megaTitle: '技术知识库与排障',
    children: [
      { label: '网络知识库', href: '/knowledge/', description: '机场基础知识、协议百科与选购计算指南' },
      { label: '客户端教程', href: '/clients/', description: 'Clash Verge Rev / Mihomo / Shadowrocket / sing-box' },
      { label: '网络线路百科', href: '/network/', description: 'IPLC / IEPL / CN2 GIA / BGP / 延迟与丢包解析' },
      { label: '故障排查中心', href: '/fix/', description: '订阅导入失败、DNS 异常、晚高峰降速与 TUN 排障' },
      { label: '网络指南文章', href: '/guides/', description: '全部三栏式深度图文教程文档' },
      { label: '12 家品牌横向对比', href: '/compare/', description: '月付、年付、线路架构、协议与优惠码一站式对比' },
    ],
  },
  { label: '客户端教程', href: '/clients/' },
];

export const FOOTER_COLUMNS = {
  core: {
    title: '核心栏目',
    links: [
      { label: '机场推荐', href: '/recommend/' },
      { label: '机场排行榜', href: '/ranking/' },
      { label: '12 家品牌档案', href: '/brands/' },
      { label: '套餐价格中心', href: '/plans/' },
      { label: '品牌横向对比', href: '/compare/' },
      { label: '深度评测频道', href: '/reviews/' },
    ],
  },
  knowledge: {
    title: '知识库与信息',
    links: [
      { label: '网络知识库', href: '/knowledge/' },
      { label: '客户端教程中心', href: '/clients/' },
      { label: '网络线路百科', href: '/network/' },
      { label: '故障排查中心', href: '/fix/' },
      { label: '常见问题 FAQ', href: '/faq/' },
      { label: '关于我们 & 联系我们', href: '/about/' },
      { label: '商业推广披露', href: '/legal/disclosure/' },
      { label: '隐私政策 & 免责声明', href: '/legal/privacy/' },
    ],
  },
} as const;
