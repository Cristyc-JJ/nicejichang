/**
 * Nice 机场 (nicejichang.click) — 12 家机场品牌完整资料数据库
 * 整合自 jichangssr.vip 与 fanqiangjichang.cc 公开整理资料
 * 严格按 1–12 顺序排列，真实官方 Logo 存放在 public/images/airports/
 */

import { getPlansByBrand, type PlanRecord } from './plans';
import { getCouponByBrand, type CouponRecord } from './coupons';

export interface AirportFAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface AirportBrand {
  id: string;
  brandCode: string;
  orderRank: number;
  slug: string;
  name: string;
  enName: string;
  enHint: string;
  logo: {
    src: string;
    monogram: string;
    accentColor: string;
  };
  positioning: string;
  shortDescription: string;
  introduction: string;
  affiliateUrl: string;
  affiliateProtocolNote?: string;
  affiliateDisclosure: string;
  ranking: 1 | 2 | 3 | null;
  recommendationTier: string;
  recommendationIdentity: string;
  monthlyPrice: string;
  quarterlyPrice?: string;
  semiAnnualPrice?: string;
  yearlyPrice?: string;
  oneTimeSummary?: string;
  traffic: string;
  multiplier?: string;
  paymentPeriod: string;
  routes: string;
  nodesCount: string;
  regions: string;
  protocols: string[];
  devices: string;
  supportedClients: string;
  couponCode: string;
  couponSummary: string;
  features: string[];
  scenarios: string[];
  advantages: string[];
  limitations: string[];
  buyingNotes: string[];
  faqs: AirportFAQItem[];
  lastUpdated: string;
  reviewSlug: string | null;
}

export const AFFILIATE_DISCLOSURE_TEXT =
  '本站部分链接包含商业推广关系。当用户通过相关链接注册或购买服务时，本站可能获得推广佣金。推荐展示顺序与客观性能排名不是同一概念。';

const UPDATED_DATE = '2026-12-07';

export const AIRPORTS: AirportBrand[] = [
  {
    id: 'airport-01',
    brandCode: 'JC-01',
    orderRank: 1,
    slug: 'bianyuanjiedian',
    name: '边缘节点',
    enName: 'EdgeNova',
    enHint: 'EdgeNova',
    logo: { src: '/images/airports/edgenova.webp', monogram: 'BY', accentColor: '#2563EB' },
    positioning: '全线 IPLC 专线 · 1x 倍率 · 不限设备数',
    shortDescription:
      '定位高端全线 IPLC 专线架构，覆盖 200+ 全球节点，全系 1x 倍率且不限同时在线设备数，兼顾晚高峰稳定性、AI 工具与 4K 流媒体。',
    introduction:
      '边缘节点（EdgeNova）为 Nice 机场全站主推展示品牌（TOP 1），采用全线 IPLC 专线架构并覆盖 200+ 全球节点。全节点保持 1x 流量倍率且不限制同时在线设备数量，提供 120GB 月付（¥22/月，使用优惠码 xk808 享 8 折约 ¥17.6/月）、限时年付（¥89/年）以及 200GB 不限时一次性流量包（¥168），兼顾远程办公、ChatGPT 等 AI 工具及 Netflix/Disney+ 流媒体访问。',
    affiliateUrl: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9',
    affiliateDisclosure: AFFILIATE_DISCLOSURE_TEXT,
    ranking: 1,
    recommendationTier: 'TOP 1',
    recommendationIdentity: '全站主推',
    monthlyPrice: '¥22 / 月起（8折约 ¥17.6）',
    yearlyPrice: '¥89 / 年（限时年付）',
    oneTimeSummary: '¥168 / 200GB（不限时）',
    traffic: '45GB – 120GB / 月（含 200GB 不限时包）',
    multiplier: '1x（高峰不降速）',
    paymentPeriod: '月付 / 限时年付 / 不限时一次性包',
    routes: '全线 IPLC 国际专线',
    nodesCount: '200+ 全球节点',
    regions: '香港、日本、新加坡、台湾、美国及欧美多地区（AI 访问建议优先美/日/新节点）',
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    devices: '不限同时在线设备数',
    supportedClients: 'Clash Verge Rev / Mihomo / Shadowrocket / Stash / sing-box',
    couponCode: 'xk808',
    couponSummary: '8 折优惠码 xk808（极界标准月付折后约 ¥17.6/月）',
    features: ['全线 IPLC 专线架构', '200+ 全球节点覆盖', '全系 1x 倍率不限速', '不限设备数 · 支持手动重置流量'],
    scenarios: ['晚高峰高频办公与 SSH / API 开发', 'ChatGPT / Claude 等海外 AI 工具稳定访问', '多设备家庭共享与 4K 流媒体观影'],
    advantages: [
      '全线 IPLC 专线 + 全节点 1x 倍率，流量核算直观透明',
      '不限制同时在线设备数，电脑、手机与平板可同步使用',
      '同时覆盖月付、限时年付与不限时流量包，周期选择灵活',
    ],
    limitations: [
      '访问部分 AI 服务时需手动避开香港落地节点，切换至美国、日本或新加坡节点',
      '限时年付档位存在库存或活动时效，下单前请以官网结算页为准',
    ],
    buyingNotes: [
      '结算时输入优惠码 xk808 可享 8 折，建议首次先选月付验证本地宽带晚高峰表现。',
      '不限时流量包为一次性购买、不按月重置，适合低频备用或跨月弹性使用。',
    ],
    faqs: [
      { id: 'by-coupon', question: '边缘节点的优惠码是什么？', answer: '官方参考优惠码为 xk808，结算时可享 8 折（极界标准月付原价 ¥22，折后约 ¥17.6/月），具体以结算页实时显示为准。' },
      { id: 'by-ai', question: '边缘节点使用 AI 工具时建议选哪些地区？', answer: '建议优先选择美国、日本或新加坡等支持地区节点，避免使用香港节点触发地区风控。' },
    ],
    lastUpdated: UPDATED_DATE,
    reviewSlug: 'demo-alpha-review',
  },
  {
    id: 'airport-02',
    brandCode: 'JC-02',
    orderRank: 2,
    slug: 'jilianyun',
    name: '极连云',
    enName: 'JiLianYun',
    enHint: 'JiLianYun',
    logo: { src: '/images/airports/jilianyun.webp', monogram: 'JL', accentColor: '#6366F1' },
    positioning: '多站 BGP + 全 IPLC 专线 · 1x 倍率 · 多周期全梯度',
    shortDescription:
      '全 IPLC 专线（最高 2.5Gbps）结合多站 BGP 中转，150+ 节点、全系 1x 倍率且不限设备数，覆盖 100GB 至 1TB 月付与 600GB 不限时大包。',
    introduction:
      '极连云（JiLianYun）为 Nice 机场 TOP 2 核心推荐品牌，采用多站 BGP 中转结合全 IPLC 专线架构（最高 2.5Gbps 带宽），提供 150+ 全球主流节点。全节点 1x 倍率且不限制同时在线设备数，套餐梯度非常完整：从 ¥18/月（100GB）一路覆盖至 ¥122/月（1TB），并提供 ¥96/年体验包及 ¥399（600GB）不限时流量包，长周期支持 1 年 8 折、2 年 7 折、3 年 6 折。',
    affiliateUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    affiliateDisclosure: AFFILIATE_DISCLOSURE_TEXT,
    ranking: 2,
    recommendationTier: 'TOP 2',
    recommendationIdentity: '核心推荐',
    monthlyPrice: '¥18 / 月起',
    yearlyPrice: '¥96 / 年起（体验年付）',
    oneTimeSummary: '¥399 / 600GB（不限时）',
    traffic: '60GB – 1.0TB / 月（含 600GB 不限时）',
    multiplier: '1x（晚高峰不限速）',
    paymentPeriod: '月付 / 季付 / 半年付 / 1–3 年付 / 不限时包',
    routes: '全 IPLC 专线 + 多站 BGP 中转（最高 2.5Gbps）',
    nodesCount: '150+ 节点',
    regions: '香港、日本、新加坡、台湾、美国、英国等主流地区',
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    devices: '不限同时在线客户端数量',
    supportedClients: 'Clash Verge Rev / Mihomo / Shadowrocket / Stash / sing-box',
    couponCode: 'JLY888',
    couponSummary: '专享码 JLY888 + 1年8折 / 2年7折 / 3年6折阶梯折扣',
    features: ['全 IPLC 专线 + 多站 BGP 中转', '100GB–1TB 完整阶梯流量', '¥96/年体验包与 600GB 不限时大包', '1x 倍率 · 不限设备数'],
    scenarios: ['中重度大流量办公与 4K 流媒体观影', '需要 1TB 级大流量或 600GB 不限时备用的用户', '多终端家庭与工作室共享'],
    advantages: [
      '套餐档位极为齐全，从轻量 100GB 到 1TB 重度档均有明确标价',
      '全节点 1x 倍率且不限设备数，大流量消耗下性价比突出',
      '支持长周期阶梯折扣（1/2/3 年）以及 600GB 一次性大包',
    ],
    limitations: [
      '长周期优惠幅度虽大，但仍建议新用户先体验月付或 ¥96 体验包后再决定长续',
    ],
    buyingNotes: [
      '结算时可填写专享码 JLY888；若看重性价比，旗舰 500GB 档（¥61/月）单位流量成本很低。',
    ],
    faqs: [
      { id: 'jl-plans', question: '极连云有不限时流量包吗？', answer: '有。极连云提供 ¥399 的 600GB 不限时大流量包，一次性购买且不按月清零。' },
    ],
    lastUpdated: UPDATED_DATE,
    reviewSlug: 'demo-beta-review',
  },
  {
    id: 'airport-03',
    brandCode: 'JC-03',
    orderRank: 3,
    slug: 'guangnianti',
    name: '光年梯',
    enName: 'Lightyear',
    enHint: 'Lightyear',
    logo: { src: '/images/airports/lightyear.webp', monogram: 'GN', accentColor: '#8B5CF6' },
    positioning: '全程 IPLC 物理专线 · Hysteria 2 + VLESS · 1x 倍率',
    shortDescription:
      '全程 IPLC 物理专线（最高 2.5Gbps），原生支持 VLESS、Trojan 与 Hysteria 2 现代协议，120+ 节点统一 1x 倍率且不限设备数。',
    introduction:
      '光年梯（Lightyear）位列 Nice 机场 TOP 3 精选推荐位，主打全程 IPLC 物理专线（最高 2.5Gbps）并提供高端独享私人专线方案。其协议栈高度现代化，全面支持 VLESS、Trojan 与弱网表现突出的 Hysteria 2，120+ 节点统一 1x 倍率且不限设备数。入门月付 ¥18/月（110GB），提供 ¥89/年限时包，并支持 8 折码 GNT80 叠加长周期折扣。',
    affiliateUrl: 'https://gnt001.gntvipaff.cc/#/?code==5bgItxnH',
    affiliateDisclosure: AFFILIATE_DISCLOSURE_TEXT,
    ranking: 3,
    recommendationTier: 'TOP 3',
    recommendationIdentity: '精选推荐',
    monthlyPrice: '¥18 / 月起',
    yearlyPrice: '¥89 / 年起（限时年付）',
    traffic: '50GB – 900GB / 月',
    multiplier: '1x（晚高峰不限速）',
    paymentPeriod: '月付 / 1–3 年付 / 限时年付',
    routes: '全程 IPLC 物理专线（最高 2.5Gbps，另提供独享专线）',
    nodesCount: '120+ 节点',
    regions: '香港、日本、新加坡、美国、台湾及欧美热门落地',
    protocols: ['VLESS', 'Trojan', 'Hysteria 2'],
    devices: '不限设备数',
    supportedClients: 'Mihomo (Clash Verge Rev) / sing-box / Shadowrocket / Stash',
    couponCode: 'GNT80',
    couponSummary: '8 折优惠码 GNT80（可叠加 1年8折 / 2年7折 / 3年6折）',
    features: ['原生 VLESS + Hysteria 2 现代协议栈', '全程 IPLC 物理专线', '110GB–900GB 多档透明月/年付', '8 折码 GNT80 支持叠加长周期折扣'],
    scenarios: ['偏爱 Hysteria 2 / VLESS 等现代协议的技术用户', '移动端弱网丢包环境下的高吞吐需求', '需要 450GB–900GB 大流量或独享专线的进阶用户'],
    advantages: [
      '协议栈前卫，支持 Hysteria 2 与 VLESS，适配 Mihomo 与 sing-box 内核体验优秀',
      '起步门槛低（¥18/月含 110GB），叠加 8 折码 GNT80 后性价比突出',
      '全节点 1x 倍率且不限设备数',
    ],
    limitations: [
      '使用 Hysteria 2 协议需确保客户端已更新至支持 Mihomo 或 sing-box 内核的版本',
    ],
    buyingNotes: [
      '推荐搭配 Clash Verge Rev（Mihomo 内核）或 Shadowrocket 最新版以完整发挥 VLESS / Hysteria 2 性能。',
    ],
    faqs: [
      { id: 'gn-h2', question: '光年梯支持哪些现代代理协议？', answer: '支持 VLESS、Trojan 与 Hysteria 2，建议使用 Mihomo 或 sing-box 内核客户端导入订阅。' },
    ],
    lastUpdated: UPDATED_DATE,
    reviewSlug: null,
  },
  {
    id: 'airport-04',
    brandCode: 'JC-04',
    orderRank: 4,
    slug: 'sujie',
    name: '速界',
    enName: 'SpeedWorld',
    enHint: 'SpeedWorld',
    logo: { src: '/images/airports/speedworld.webp', monogram: 'SJ', accentColor: '#0284C7' },
    positioning: 'IEPL 企业级专线 · 游戏低延迟 · 四周期公开定价',
    shortDescription:
      '主打 IEPL 企业级专线与跨服游戏/影音低丢包优化，160+ 节点支持 Win/Mac/移动端及 PS/Xbox 主机，月/季/半年/年付全公开。',
    introduction:
      '速界（SpeedWorld）专注 IEPL 企业级专线传输，针对跨服联机游戏与低丢包高清影音场景深度优化，覆盖 160+ 节点且不限设备数，兼容 Windows、macOS、移动端及 PS/Xbox 游戏主机。套餐提供 150GB、300GB、600GB 与 1200GB 四档阶梯，月付、季付、半年付、年付价格全部公开透明。',
    affiliateUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    affiliateDisclosure: AFFILIATE_DISCLOSURE_TEXT,
    ranking: null,
    recommendationTier: '品牌库收录',
    recommendationIdentity: 'IEPL 专线',
    monthlyPrice: '¥25 / 月起（活动起步 ¥15）',
    quarterlyPrice: '¥71 / 季起',
    semiAnnualPrice: '¥135 / 半年起',
    yearlyPrice: '¥255 / 年起',
    traffic: '150GB – 1200GB / 月',
    paymentPeriod: '月付 / 季付 / 半年付 / 年付',
    routes: 'IEPL 企业级专线',
    nodesCount: '160+ 节点',
    regions: '亚太及欧美主流游戏/影音低延迟节点',
    protocols: ['Shadowsocks', 'Trojan'],
    devices: '不限设备数（支持 Win / Mac / 移动端 / PS / Xbox）',
    supportedClients: 'Clash Verge Rev / Mihomo / Shadowrocket / Stash',
    couponCode: 'sujie888',
    couponSummary: '专享优惠码 sujie888（四周期公开定价）',
    features: ['IEPL 企业级低丢包专线', '月/季/半年/年付完整透明定价', '支持 PS / Xbox 主机与 PC 跨服加速', '150GB–1200GB 四档大流量'],
    scenarios: ['PC 与主机（PS / Xbox）跨服低延迟联机', '4K/8K 高清流媒体与多终端家庭办公'],
    advantages: ['四周期公开价格清晰，季付/半年付/年付选择完备', '160+ IEPL 节点覆盖广且不限设备数'],
    limitations: ['标准月付起步价（¥25/月）略高于轻量入门型机场'],
    buyingNotes: ['游戏主机用户可结合路由器 OpenClash 或桌面端 TUN 局域网共享模式使用。'],
    faqs: [],
    lastUpdated: UPDATED_DATE,
    reviewSlug: null,
  },
  {
    id: 'airport-05',
    brandCode: 'JC-05',
    orderRank: 5,
    slug: 'kuaili',
    name: '快狸',
    enName: 'KuaiLi',
    enHint: 'KuaiLi',
    logo: { src: '/images/airports/kuaili.webp', monogram: 'KL', accentColor: '#2563EB' },
    positioning: '新手友好 · ¥15 低门槛月付 · BGP 三网中转',
    shortDescription:
      '主打新手友好与低门槛月付试错，采用 BGP 三网优化中转搭配专线备份，140+ 节点且不限设备数，月猩小包仅 ¥15/月起。',
    introduction:
      '快狸（KuaiLi）采用 BGP 三网优化中转搭配专线备份架构，提供 140+ 节点且不限同时在线设备数。整体定位于新手友好、一键订阅与高性价比月付试错：月猩小包 50GB 仅 ¥15/月，另设 100GB（¥22）、250GB（¥35）与 500GB（¥95）多档月付方案，满足不同预算层级。',
    affiliateUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    affiliateDisclosure: AFFILIATE_DISCLOSURE_TEXT,
    ranking: null,
    recommendationTier: '品牌库收录',
    recommendationIdentity: '入门月付',
    monthlyPrice: '¥15 / 月起',
    traffic: '50GB – 500GB / 月',
    paymentPeriod: '月付多档（另以官网上架不限时包为准）',
    routes: 'BGP 三网优化中转 + 专线备份',
    nodesCount: '140+ 节点',
    regions: '香港、日本、新加坡、美国等主流热门地区',
    protocols: ['Shadowsocks', 'Trojan'],
    devices: '不限同时在线设备数',
    supportedClients: 'Clash Verge Rev / Shadowrocket / Stash / Clash Meta for Android',
    couponCode: 'kl888',
    couponSummary: '专享优惠码 kl888（¥15/月低门槛试错）',
    features: ['¥15/月（50GB）低预算入门', 'BGP 三网优化中转 + 专线备份', '140+ 节点 · 不限设备数', '灵狸 250GB 仅 ¥35/月高性价比'],
    scenarios: ['预算有限的新手首次月付试错', '日常资料检索、轻办公与 AI 问答'],
    advantages: ['¥15/月极低试错门槛，250GB/¥35 中档性价比优异', '不限设备数且订阅导入简单'],
    limitations: ['架构以 BGP 中转为主并辅以专线备份，极端晚高峰波动略大于纯 IPLC 专线'],
    buyingNotes: ['新手推荐先购月猩小包或小狸基础版测试本地运营商适配度。'],
    faqs: [],
    lastUpdated: UPDATED_DATE,
    reviewSlug: null,
  },
  {
    id: 'airport-06',
    brandCode: 'JC-06',
    orderRank: 6,
    slug: 'kexinyun',
    name: '可信云',
    enName: 'Kosing Cloud',
    enHint: 'Kosing Cloud',
    logo: { src: '/images/airports/kosing-cloud.webp', monogram: 'KX', accentColor: '#4F46E5' },
    positioning: '隐私优先 · VLESS/Trojan · IEPL 专线',
    shortDescription:
      '强调高强度加密、无日志策略与匿名支付的 IEPL 专线服务，支持 VLESS 与 Trojan 现代协议，提供 ¥15/月小包及 ¥96/年轻量档。',
    introduction:
      '可信云（Kosing Cloud）定位隐私优先的 IEPL 专线机场，原生支持 VLESS 与 Trojan 现代加密协议，强调无日志策略与匿名支付支持。覆盖 110+ 节点，提供 ¥15/月（60GB）与 ¥96/年轻量年付，同时覆盖 150GB（¥25）、300GB（¥50）与 600GB（¥100）标准至专业档位，配合 8 折码 kxy80 进一步降低成本。',
    affiliateUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    affiliateDisclosure: AFFILIATE_DISCLOSURE_TEXT,
    ranking: null,
    recommendationTier: '品牌库收录',
    recommendationIdentity: '隐私专线',
    monthlyPrice: '¥15 / 月起',
    yearlyPrice: '¥96 / 年（60GB/月轻量档）',
    traffic: '60GB – 600GB / 月',
    paymentPeriod: '月付 / 年付',
    routes: 'IEPL 国际专线',
    nodesCount: '110+ 节点',
    regions: '美/日/新/港/欧主流节点',
    protocols: ['VLESS', 'Trojan'],
    devices: '多终端通用兼容',
    supportedClients: 'Mihomo (Clash Verge Rev) / sing-box / Shadowrocket / Stash',
    couponCode: 'kxy80',
    couponSummary: '8 折优惠码 kxy80（下单请核对适用档位）',
    features: ['强调无日志策略与高强度加密', '原生 VLESS / Trojan 现代协议', '¥15/月与 ¥96/年低门槛轻量档', 'IEPL 专线 110+ 节点'],
    scenarios: ['注重隐私保护与现代协议加密的个人用户', '日常开发文档查阅与中度流媒体'],
    advantages: ['同时具备 ¥15/月小包与 ¥96/年轻量档，叠加 8 折码门槛友好', '支持 VLESS 现代协议，抗干扰与传输效率佳'],
    limitations: ['使用 VLESS 协议需确保客户端内核已升级至 Mihomo 或 sing-box'],
    buyingNotes: ['结算时输入 kxy80 核对折扣生效范围，并优先确认常用客户端版本支持 VLESS。'],
    faqs: [],
    lastUpdated: UPDATED_DATE,
    reviewSlug: null,
  },
  {
    id: 'airport-07',
    brandCode: 'JC-07',
    orderRank: 7,
    slug: 'yunjiexian',
    name: '云界线',
    enName: 'YunJieXian',
    enHint: 'YunJieXian',
    logo: { src: '/images/airports/yunjiexian.webp', monogram: 'YJ', accentColor: '#0EA5E9' },
    positioning: 'IEPL 基础专线 · 7 折低成本备用',
    shortDescription:
      '主打 IEPL 基础专线方案与 120+ 节点，月付原价 ¥22 起，使用 7 折码 yjx888 后约 ¥15.4/月起，适合轻量日常与备用专线。',
    introduction:
      '云界线（YunJieXian）提供 IEPL 基础专线与 120+ 主流地区节点，支持 Shadowsocks 与 Trojan 通用协议。月付原价 ¥22 起，配合 7 折优惠码 yjx888 折后约 ¥15.4/月起，非常适合作为日常轻量访问主力或搭配主线使用的第二条备用专线。',
    affiliateUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    affiliateDisclosure: AFFILIATE_DISCLOSURE_TEXT,
    ranking: null,
    recommendationTier: '品牌库收录',
    recommendationIdentity: '轻量专线',
    monthlyPrice: '¥22 / 月起（7折约 ¥15.4）',
    traffic: '按官网实时月付档位配置',
    paymentPeriod: '月付 / 季付 / 半年付 / 年付',
    routes: 'IEPL 基础专线',
    nodesCount: '120+ 节点',
    regions: '美国、日本、新加坡、香港等主流地区',
    protocols: ['Shadowsocks', 'Trojan'],
    devices: '全平台通用客户端兼容',
    supportedClients: 'Clash Verge Rev / Shadowrocket / Stash / Clash Meta for Android',
    couponCode: 'yjx888',
    couponSummary: '7 折优惠码 yjx888（折后约 ¥15.4/月起）',
    features: ['IEPL 基础专线 120+ 节点', '7 折码 yjx888 折后 ¥15.4/月起', '通用 Shadowsocks / Trojan 订阅'],
    scenarios: ['轻量日常浏览与网页检索', '作为主线路之外的第二条低成本 IEPL 备用专线'],
    advantages: ['7 折后月付成本亲民，即可体验 IEPL 专线架构', '协议通用性强，各类客户端即插即用'],
    limitations: ['流量档位细节以官网实时上架页面为准'],
    buyingNotes: ['结账时记得使用 7 折优惠码 yjx888，并在官网后台确认当前月付流量额度。'],
    faqs: [],
    lastUpdated: UPDATED_DATE,
    reviewSlug: null,
  },
  {
    id: 'airport-08',
    brandCode: 'JC-08',
    orderRank: 8,
    slug: 'dalaoyun',
    name: '大佬云',
    enName: 'DaLaoYun',
    enHint: 'DaLaoYun',
    logo: { src: '/images/airports/dalaoyun.webp', monogram: 'DL', accentColor: '#3B82F6' },
    positioning: '多线 IEPL + 多地 BGP · 180+ 节点 · 多端共享',
    shortDescription:
      '多线 IEPL 专线融合多地 BGP 节点，拥有 180+ 全球主流节点，支持家庭多终端同时在线共享，7 折码 dly88 后约 ¥16.1/月起。',
    introduction:
      '大佬云（DaLaoYun）采用多线 IEPL 专线与多地 BGP 入口融合架构，覆盖 180+ 全球主流节点，在多终端并发、AI 工具访问与 4K 流媒体负载下具备良好均衡性。月付原价 ¥23 起，使用 7 折优惠码 dly88 折后约 ¥16.1/月起，适合家庭与多设备用户。',
    affiliateUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    affiliateDisclosure: AFFILIATE_DISCLOSURE_TEXT,
    ranking: null,
    recommendationTier: '品牌库收录',
    recommendationIdentity: '多线共享',
    monthlyPrice: '¥23 / 月起（7折约 ¥16.1）',
    traffic: '按官网实时档位配置',
    paymentPeriod: '月付 / 季付 / 半年付 / 年付',
    routes: '多线 IEPL 专线 + 多地 BGP 入口',
    nodesCount: '180+ 全球主流节点',
    regions: '港/日/新/美/欧等全球主流地区',
    protocols: ['Shadowsocks', 'Trojan'],
    devices: '支持家庭多终端同时在线共享',
    supportedClients: 'Clash Verge Rev / Mihomo / Shadowrocket / Stash',
    couponCode: 'dly88',
    couponSummary: '7 折优惠码 dly88（折后约 ¥16.1/月起）',
    features: ['180+ 全球节点覆盖广', '多线 IEPL + 多地 BGP 融合入口', '支持家庭多端并发', '7 折码 dly88 性价比高'],
    scenarios: ['家庭多设备（电视盒子/电脑/手机）共享', 'AI 工具与日常 4K 高清流媒体'],
    advantages: ['节点规模达 180+，多地 BGP 入口对三网宽带兼容性好', '7 折后月付约 ¥16.1 起，适合多设备分摊成本'],
    limitations: ['不同档位的具体流量配额需在官网实时查看'],
    buyingNotes: ['使用优惠码 dly88 享 7 折，家庭多设备建议结合规则分流模式避免无关流量消耗。'],
    faqs: [],
    lastUpdated: UPDATED_DATE,
    reviewSlug: null,
  },
  {
    id: 'airport-09',
    brandCode: 'JC-09',
    orderRank: 9,
    slug: 'huanqiuti',
    name: '环球梯',
    enName: 'HuanQiuTi',
    enHint: 'HuanQiuTi',
    logo: { src: '/images/airports/huanqiuti.webp', monogram: 'HQ', accentColor: '#6366F1' },
    positioning: 'BGP 中转 + IEPL 混合 · 轻办公入门 · 7 折码',
    shortDescription:
      'BGP 三网中转搭配 IEPL 专线混合架构，覆盖 100+ 主流热门节点，上手简单，原价 ¥22/月使用 7 折码 HQ66 后约 ¥15.4/月起。',
    introduction:
      '环球梯（HuanQiuTi）采用 BGP 中转与 IEPL 专线混合架构，聚焦 100+ 常见热门地区节点。整体配置门槛低、订阅导入简洁，定位于首次接触代理订阅的轻办公与常规网页浏览用户。月付原价 ¥22 起，使用 7 折优惠码 HQ66 后约 ¥15.4/月起。',
    affiliateUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    affiliateDisclosure: AFFILIATE_DISCLOSURE_TEXT,
    ranking: null,
    recommendationTier: '品牌库收录',
    recommendationIdentity: '轻办公入门',
    monthlyPrice: '¥22 / 月起（7折约 ¥15.4）',
    traffic: '按官网实时档位配置',
    paymentPeriod: '月付 / 季付 / 半年付 / 年付',
    routes: 'BGP 中转 + IEPL 专线混合架构',
    nodesCount: '100+ 主流热门节点',
    regions: '香港、日本、新加坡、美国等热门地区',
    protocols: ['Shadowsocks', 'Trojan'],
    devices: '全平台主流客户端兼容',
    supportedClients: 'Clash Verge Rev / Shadowrocket / Stash / Clash Meta for Android',
    couponCode: 'HQ66',
    couponSummary: '7 折优惠码 HQ66（折后约 ¥15.4/月起）',
    features: ['BGP 中转 + IEPL 混合线路', '100+ 热门地区节点', '上手门槛低 · 7 折码 HQ66'],
    scenarios: ['首次使用代理订阅的入门用户', '轻办公、学术检索与常规网页浏览'],
    advantages: ['价格透明亲民，配合 HQ66 享 7 折', '通用协议无需复杂客户端调试'],
    limitations: ['冷门小众国家/地区节点覆盖相对有限'],
    buyingNotes: ['若仅需美/日/新/港等常规地区，配合 7 折码 HQ66 即可满足日常需求。'],
    faqs: [],
    lastUpdated: UPDATED_DATE,
    reviewSlug: null,
  },
  {
    id: 'airport-10',
    brandCode: 'JC-10',
    orderRank: 10,
    slug: 'shandianshu',
    name: '闪电鼠',
    enName: 'ShanDianShu',
    enHint: 'ShanDianShu',
    logo: { src: '/images/airports/shandianshu.webp', monogram: 'SD', accentColor: '#0284C7' },
    positioning: 'IEPL 双入口冗余 · 稳定主线 · 7 折优惠',
    shortDescription:
      '主打 IEPL 双入口冗余专线架构，降低单点检修或波动风险，110+ 节点兼顾办公与 4K 流媒体，7 折码 sd88 后约 ¥15.4/月起。',
    introduction:
      '闪电鼠（ShanDianShu）采用 IEPL 双入口冗余专线设计，在单一入口出现维护或波动时可快速切换至备份入口，显著提升晚高峰办公与 4K 流媒体播放连续性。拥有 110+ 热门地区节点，月付原价 ¥22 起，使用 7 折码 sd88 后约 ¥15.4/月起。',
    affiliateUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    affiliateDisclosure: AFFILIATE_DISCLOSURE_TEXT,
    ranking: null,
    recommendationTier: '品牌库收录',
    recommendationIdentity: '双入口冗余',
    monthlyPrice: '¥22 / 月起（7折约 ¥15.4）',
    traffic: '按官网实时档位配置',
    paymentPeriod: '月付 / 季付 / 半年付 / 年付',
    routes: 'IEPL 双入口冗余专线',
    nodesCount: '110+ 节点',
    regions: '港/日/新/美等主流热门地区',
    protocols: ['Shadowsocks', 'Trojan'],
    devices: '全平台客户端支持',
    supportedClients: 'Clash Verge Rev / Mihomo / Shadowrocket / Stash',
    couponCode: 'sd88',
    couponSummary: '7 折优惠码 sd88（折后约 ¥15.4/月起）',
    features: ['IEPL 双入口冗余防单点故障', '110+ 节点覆盖', '4K 高清流媒体与稳定办公', '7 折码 sd88'],
    scenarios: ['注重晚高峰连续性的日常办公主线路', '4K 高清流媒体观影用户'],
    advantages: ['双入口冗余架构降低断流风险', '7 折后约 ¥15.4/月即可入手双入口 IEPL'],
    limitations: ['详细档位流量配额请以官网后台为准'],
    buyingNotes: ['建议在客户端中开启自动测速故障转移（Fallback）策略组以充分利用双入口冗余优势。'],
    faqs: [],
    lastUpdated: UPDATED_DATE,
    reviewSlug: null,
  },
  {
    id: 'airport-11',
    brandCode: 'JC-11',
    orderRank: 11,
    slug: 'liulianyun',
    name: '榴莲云',
    enName: 'LiuLianYun',
    enHint: 'LiuLianYun',
    logo: { src: '/images/airports/liulianyun.webp', monogram: 'LL', accentColor: '#7C3AED' },
    positioning: 'IPLC / IEPL 组合专线 · 地区均衡 · 7 折优惠',
    shortDescription:
      '结合 IPLC 与 IEPL 组合专线，120+ 节点地区分布均衡，侧重高清流媒体与日常浏览，使用 7 折码 ll88 后约 ¥16.8/月起。',
    introduction:
      '榴莲云（LiuLianYun）融合 IPLC 与 IEPL 组合专线资源，提供 120+ 地区分布均衡的节点，侧重高清流媒体解锁、AI 工具及日常顺畅浏览。月付原价 ¥24 起，使用 7 折码 ll88 后约 ¥16.8/月起。注：官方推广注册入口保留原始 HTTP 协议地址，访问时请留意浏览器提示。',
    affiliateUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    affiliateProtocolNote: '按原始提交保留 HTTP 协议推广入口，访问时请留意浏览器地址栏安全提示。',
    affiliateDisclosure: AFFILIATE_DISCLOSURE_TEXT,
    ranking: null,
    recommendationTier: '品牌库收录',
    recommendationIdentity: '组合专线',
    monthlyPrice: '¥24 / 月起（7折约 ¥16.8）',
    traffic: '按官网实时档位配置',
    paymentPeriod: '月付 / 季付 / 半年付 / 年付',
    routes: 'IPLC / IEPL 组合专线',
    nodesCount: '120+ 均衡节点',
    regions: '美国、日本、新加坡、香港等均衡分布地区',
    protocols: ['Shadowsocks', 'Trojan'],
    devices: '全平台主流客户端兼容',
    supportedClients: 'Clash Verge Rev / Shadowrocket / Stash / Clash Meta for Android',
    couponCode: 'll88',
    couponSummary: '7 折优惠码 ll88（折后约 ¥16.8/月起）',
    features: ['IPLC + IEPL 组合专线', '120+ 地区均衡分布节点', '侧重高清流媒体与日常浏览', '7 折码 ll88'],
    scenarios: ['高清流媒体观影与日常多地区切换', 'AI 工具与常规跨境浏览'],
    advantages: ['同时具备 IPLC 与 IEPL 组合资源，地区覆盖较均衡', '配合 ll88 享 7 折优惠'],
    limitations: ['推广注册地址当前为 HTTP 协议，登录或输入密码时请注意浏览器提示'],
    buyingNotes: ['结账时输入 7 折优惠码 ll88，并留意地址栏 HTTP 连接提示。'],
    faqs: [
      { id: 'll-http', question: '为什么榴莲云注册入口是 HTTP 链接？', answer: '本站严格保留原始提供的推广注册地址，未经实际验证不强制修改协议，请留意浏览器安全提示。' },
    ],
    lastUpdated: UPDATED_DATE,
    reviewSlug: null,
  },
  {
    id: 'airport-12',
    brandCode: 'JC-12',
    orderRank: 12,
    slug: 'shenxing',
    name: '神行加速',
    enName: 'ShenXing',
    enHint: 'ShenXing',
    logo: { src: '/images/airports/shenxing.webp', monogram: 'SX', accentColor: '#2563EB' },
    positioning: 'IEPL 智能选路 · 移动网络切换优化 · 7 折优惠',
    shortDescription:
      '采用 IEPL 智能选路专线，针对 4G/5G 蜂窝网络与 Wi-Fi 频繁切换做衔接优化，100+ 主流节点，7 折码 sx0077 后约 ¥16.1/月起。',
    introduction:
      '神行加速（ShenXing）采用 IEPL 智能选路专线架构，特别针对手机、平板等移动终端在 4G/5G 蜂窝网络与 Wi-Fi 之间频繁切换时的断流痛点做了衔接优化，覆盖 100+ 主流热门地区节点。月付原价 ¥23 起，使用 7 折优惠码 sx0077 后约 ¥16.1/月起。',
    affiliateUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    affiliateDisclosure: AFFILIATE_DISCLOSURE_TEXT,
    ranking: null,
    recommendationTier: '品牌库收录',
    recommendationIdentity: '移动优化',
    monthlyPrice: '¥23 / 月起（7折约 ¥16.1）',
    traffic: '按官网实时档位配置',
    paymentPeriod: '月付 / 季付 / 半年付 / 年付',
    routes: 'IEPL 智能选路专线',
    nodesCount: '100+ 主流节点',
    regions: '主流热门亚太与北美地区（冷门地区覆盖有限）',
    protocols: ['Shadowsocks', 'Trojan'],
    devices: '全平台兼容（移动端体验优化）',
    supportedClients: 'Shadowrocket / Stash / Clash Meta for Android / Clash Verge Rev',
    couponCode: 'sx0077',
    couponSummary: '7 折优惠码 sx0077（折后约 ¥16.1/月起）',
    features: ['IEPL 智能选路优化', '4G/5G 与 Wi-Fi 切换顺畅衔接', '100+ 主流节点', '7 折码 sx0077'],
    scenarios: ['通勤、差旅等手机/平板高频移动办公场景', '需要多网络无缝切换的 iOS / Android 用户'],
    advantages: ['移动端切网重连体验优化到位', '配合 7 折码 sx0077 月付约 ¥16.1 起'],
    limitations: ['节点以主流热门地区为主，冷门小众国家覆盖有限'],
    buyingNotes: ['移动端推荐配合 Shadowrocket 或 Stash 使用，结账时输入优惠码 sx0077 享 7 折。'],
    faqs: [],
    lastUpdated: UPDATED_DATE,
    reviewSlug: null,
  },
];

export const TOP_RANKED_AIRPORTS = AIRPORTS.filter((a) => a.ranking !== null).sort(
  (a, b) => (a.ranking ?? 99) - (b.ranking ?? 99)
);

export const UNRANKED_AIRPORTS = AIRPORTS.filter((a) => a.ranking === null);

export function getAirportBySlug(slug: string): AirportBrand | undefined {
  return AIRPORTS.find((a) => a.slug === slug);
}

export function getAirportPlans(slug: string): PlanRecord[] {
  return getPlansByBrand(slug);
}

export function getAirportCoupon(slug: string): CouponRecord | undefined {
  return getCouponByBrand(slug);
}
