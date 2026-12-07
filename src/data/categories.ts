export interface CategoryItem {
  id: string;
  label: string;
  description: string;
  anchor?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const GUIDE_CATEGORIES: CategoryItem[] = [
  {
    id: 'clash-mihomo',
    label: 'Clash / Mihomo 教程',
    description: '内核差异、规则集分流与配置文件结构说明。',
    anchor: 'clients',
  },
  {
    id: 'ios-client',
    label: 'iOS 客户端',
    description: 'Shadowrocket、Stash 等移动端基础配置规范。',
    anchor: 'mobile',
  },
  {
    id: 'android-client',
    label: 'Android 客户端',
    description: 'Clash Meta for Android 与 sing-box 订阅导入指南。',
    anchor: 'mobile',
  },
  {
    id: 'windows-client',
    label: 'Windows 客户端',
    description: '系统代理、TUN 模式与多网卡环境排查。',
    anchor: 'clients',
  },
  {
    id: 'troubleshooting',
    label: '网络排障',
    description: 'DNS 泄漏检测、路由追踪与连接超时定位方法。',
    anchor: 'troubleshooting',
  },
  {
    id: 'ai-access',
    label: 'AI 服务访问指南',
    description: '出海开发与主流 AI 工具的分流规则配置思路。',
    anchor: 'ai',
  },
];

export const BRAND_CATEGORIES: CategoryItem[] = [
  { id: 'all', label: '全部档案', description: '查看全部已收录示例品牌档案' },
  { id: '专线架构', label: '专线架构', description: 'IEPL / IPLC 等跨境专线类型示例' },
  { id: '中转均衡', label: '中转均衡', description: '多入口公网中转与 BGP 接入示例' },
  { id: '轻量入门', label: '轻量入门', description: '按量或基础月付形态示例' },
];

export const HOME_FAQS: FAQItem[] = [
  {
    id: 'faq-demo-stage',
    category: '站点说明',
    question: '当前站点展示的品牌档案与套餐数据是真实评测数据吗？',
    answer:
      '不是。当前处于第一阶段框架与 UI 设计系统建设期，页面中标注为 [DEMO] 的品牌名称、价格区间、流量与线路参数均为结构化占位演示数据，用于验证版式与数据模型，不代表任何真实服务商表现。',
  },
  {
    id: 'faq-ranking-method',
    category: '评测方法',
    question: '正式上线后，Nice 机场的排行榜和评测依据是什么？',
    answer:
      '正式进入内容阶段后，所有档案与评测将基于统一字段录入，包括公开套餐结构、协议支持、晚高峰实测样本记录、工单响应与变更日志，并对任何潜在推广合作进行明确披露。',
  },
  {
    id: 'faq-static-pricing',
    category: '套餐展示',
    question: '为什么套餐价格页只做静态展示，不提供智能推荐或动态排序？',
    answer:
      '为了保持信息中立与可核验性，套餐价格页严格采用静态对照表与固定卡片展示价格、周期、流量与基础权益，避免暗箱权重干预读者判断。',
  },
  {
    id: 'faq-client-support',
    category: '使用指南',
    question: '网络指南栏目会覆盖哪些主流客户端与操作系统？',
    answer:
      '网络指南栏目已规划 Clash / Mihomo 内核教程、Windows / macOS 桌面端、iOS / Android 移动端配置说明、DNS 与路由排障以及 AI 服务分流专题。',
  },
  {
    id: 'faq-disclosure',
    category: '商业披露',
    question: '站内如果包含官方入口链接，是否涉及推广披露？',
    answer:
      '是的。所有外部链接均会在页面显著位置及《商业推广披露》中注明属性，评测结论与推广关系保持独立记录。',
  },
];
