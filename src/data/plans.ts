/**
 * Nice 机场 (nicejichang.click) — 12 家机场统一套餐价格数据库
 * 严格遵循展示顺序：月付 → 季付 → 半年付 → 年付 → 一次性
 * 绝不将年付平均价格冒充月付价格。
 */

export interface PlanRecord {
  brandSlug: string;
  brandName: string;
  planName: string;
  monthlyPrice?: string;
  monthlyTraffic?: string;
  quarterlyPrice?: string;
  quarterlyTraffic?: string;
  semiAnnualPrice?: string;
  semiAnnualTraffic?: string;
  yearlyPrice?: string;
  yearlyTraffic?: string;
  oneTimePrice?: string;
  oneTimeTraffic?: string;
  multiplier?: string;
  couponCode: string;
  note?: string;
}

export const PLANS: PlanRecord[] = [
  // 01 边缘节点 EdgeNova
  { brandSlug: 'bianyuanjiedian', brandName: '边缘节点', planName: '极界·标准套餐', monthlyPrice: '¥22（8折 ¥17.6）', monthlyTraffic: '120 GB / 月', multiplier: '1x', couponCode: 'xk808', note: '全线 IPLC 专线，不限设备数' },
  { brandSlug: 'bianyuanjiedian', brandName: '边缘节点', planName: '限时年付套餐', yearlyPrice: '¥89 / 年', yearlyTraffic: '45 GB / 月', multiplier: '1x', couponCode: 'xk808', note: '年付标价（非月付）' },
  { brandSlug: 'bianyuanjiedian', brandName: '边缘节点', planName: '不限时流量包', oneTimePrice: '¥168', oneTimeTraffic: '200 GB（不限时）', multiplier: '1x', couponCode: 'xk808', note: '一次性购买，不按月重置' },

  // 02 极连云 JiLianYun
  { brandSlug: 'jilianyun', brandName: '极连云', planName: '极连云·基础套餐', monthlyPrice: '¥18', monthlyTraffic: '100 GB / 月', yearlyPrice: '¥172.8 / 年', yearlyTraffic: '100 GB / 月', multiplier: '1x', couponCode: 'JLY888', note: '全 IPLC + 多站 BGP，不限设备' },
  { brandSlug: 'jilianyun', brandName: '极连云', planName: '极连云·进阶套餐', monthlyPrice: '¥32', monthlyTraffic: '200 GB / 月', yearlyPrice: '¥307.2 / 年', yearlyTraffic: '200 GB / 月', multiplier: '1x', couponCode: 'JLY888', note: '适合日常办公与 4K 流媒体' },
  { brandSlug: 'jilianyun', brandName: '极连云', planName: '极连云·旗舰套餐', monthlyPrice: '¥61', monthlyTraffic: '500 GB / 月', yearlyPrice: '¥585.6 / 年', yearlyTraffic: '500 GB / 月', multiplier: '1x', couponCode: 'JLY888', note: '大流量主力档位' },
  { brandSlug: 'jilianyun', brandName: '极连云', planName: '极连云·尊享套餐', monthlyPrice: '¥122', monthlyTraffic: '1.0 TB / 月', multiplier: '1x', couponCode: 'JLY888', note: '重度开发与团队级流量' },
  { brandSlug: 'jilianyun', brandName: '极连云', planName: '体验年付包', yearlyPrice: '¥96 / 年', yearlyTraffic: '60 GB / 月', multiplier: '1x', couponCode: 'JLY888', note: '轻量长期备用年付' },
  { brandSlug: 'jilianyun', brandName: '极连云', planName: '不限时大流量包', oneTimePrice: '¥399', oneTimeTraffic: '600 GB（不限时）', multiplier: '1x', couponCode: 'JLY888', note: '一次性买断，长期有效' },

  // 03 光年梯 Lightyear
  { brandSlug: 'guangnianti', brandName: '光年梯', planName: '光年梯·入门版', monthlyPrice: '¥18', monthlyTraffic: '110 GB / 月', yearlyPrice: '¥172.8 / 年', yearlyTraffic: '110 GB / 月', multiplier: '1x', couponCode: 'GNT80', note: '支持 VLESS / Trojan / Hysteria 2' },
  { brandSlug: 'guangnianti', brandName: '光年梯', planName: '光年梯·晋级版', monthlyPrice: '¥34', monthlyTraffic: '220 GB / 月', yearlyPrice: '¥326.4 / 年', yearlyTraffic: '220 GB / 月', multiplier: '1x', couponCode: 'GNT80', note: '可叠加长周期折扣' },
  { brandSlug: 'guangnianti', brandName: '光年梯', planName: '光年梯·专业版', monthlyPrice: '¥68', monthlyTraffic: '450 GB / 月', yearlyPrice: '¥652.8 / 年', yearlyTraffic: '450 GB / 月', multiplier: '1x', couponCode: 'GNT80', note: '高流量办公与 4K 影音' },
  { brandSlug: 'guangnianti', brandName: '光年梯', planName: '光年梯·至尊版', monthlyPrice: '¥130', monthlyTraffic: '900 GB / 月', yearlyPrice: '¥1248 / 年', yearlyTraffic: '900 GB / 月', multiplier: '1x', couponCode: 'GNT80', note: '全程 IPLC 物理专线高配档' },
  { brandSlug: 'guangnianti', brandName: '光年梯', planName: '限时年付包', yearlyPrice: '¥89 / 年', yearlyTraffic: '50 GB / 月', multiplier: '1x', couponCode: 'GNT80', note: '限时年付入门档' },

  // 04 速界 SpeedWorld
  { brandSlug: 'sujie', brandName: '速界', planName: '极速版', monthlyPrice: '¥25', monthlyTraffic: '150 GB / 月', quarterlyPrice: '¥71', semiAnnualPrice: '¥135', yearlyPrice: '¥255 / 年', couponCode: 'sujie888', note: 'IEPL 企业专线，不限设备' },
  { brandSlug: 'sujie', brandName: '速界', planName: '超速版', monthlyPrice: '¥50', monthlyTraffic: '300 GB / 月', quarterlyPrice: '¥142', semiAnnualPrice: '¥270', yearlyPrice: '¥510 / 年', couponCode: 'sujie888', note: '适合 4K 影音与跨服游戏' },
  { brandSlug: 'sujie', brandName: '速界', planName: '光速版', monthlyPrice: '¥100', monthlyTraffic: '600 GB / 月', quarterlyPrice: '¥285', semiAnnualPrice: '¥540', yearlyPrice: '¥1020 / 年', couponCode: 'sujie888', note: '大流量高吞吐档位' },
  { brandSlug: 'sujie', brandName: '速界', planName: '跃迁版', monthlyPrice: '¥200', monthlyTraffic: '1200 GB / 月', quarterlyPrice: '¥570', yearlyPrice: '¥2040 / 年', couponCode: 'sujie888', note: '旗舰级大流量与多端并发' },

  // 05 快狸 KuaiLi
  { brandSlug: 'kuaili', brandName: '快狸', planName: '月猩小包', monthlyPrice: '¥15', monthlyTraffic: '50 GB / 月', couponCode: 'kl888', note: '低预算新手入门档' },
  { brandSlug: 'kuaili', brandName: '快狸', planName: '小狸基础版', monthlyPrice: '¥22', monthlyTraffic: '100 GB / 月', couponCode: 'kl888', note: '日常办公与 AI 检索' },
  { brandSlug: 'kuaili', brandName: '快狸', planName: '灵狸标准版', monthlyPrice: '¥35', monthlyTraffic: '250 GB / 月', couponCode: 'kl888', note: '高性价比主力档' },
  { brandSlug: 'kuaili', brandName: '快狸', planName: '夜狸强化版', monthlyPrice: '¥95', monthlyTraffic: '500 GB / 月', couponCode: 'kl888', note: '高频高清影音档' },

  // 06 可信云 Kosing Cloud
  { brandSlug: 'kexinyun', brandName: '可信云', planName: '月付小流量包', monthlyPrice: '¥15', monthlyTraffic: '60 GB / 月', yearlyPrice: '¥96 / 年', yearlyTraffic: '60 GB / 月', couponCode: 'kxy80', note: 'VLESS / Trojan 隐私专线' },
  { brandSlug: 'kexinyun', brandName: '可信云', planName: '基础版', monthlyPrice: '¥25', monthlyTraffic: '150 GB / 月', couponCode: 'kxy80', note: '日常办公与 AI 访问' },
  { brandSlug: 'kexinyun', brandName: '可信云', planName: '标准版', monthlyPrice: '¥50', monthlyTraffic: '300 GB / 月', couponCode: 'kxy80', note: '中高流量主力档' },
  { brandSlug: 'kexinyun', brandName: '可信云', planName: '专业版', monthlyPrice: '¥100', monthlyTraffic: '600 GB / 月', couponCode: 'kxy80', note: '大流量专业档' },

  // 07 云界线 YunJieXian
  { brandSlug: 'yunjiexian', brandName: '云界线', planName: 'IEPL 基础方案', monthlyPrice: '¥22（7折 ¥15.4）', couponCode: 'yjx888', note: '轻量日常与第二条备用专线' },

  // 08 大佬云 DaLaoYun
  { brandSlug: 'dalaoyun', brandName: '大佬云', planName: '多线 IEPL 起步档', monthlyPrice: '¥23（7折 ¥16.1）', couponCode: 'dly88', note: '多地 BGP + IEPL，支持家庭多端共享' },

  // 09 环球梯 HuanQiuTi
  { brandSlug: 'huanqiuti', brandName: '环球梯', planName: 'BGP+IEPL 入门档', monthlyPrice: '¥22（7折 ¥15.4）', couponCode: 'HQ66', note: '配置门槛低，适合轻办公入门' },

  // 10 闪电鼠 ShanDianShu
  { brandSlug: 'shandianshu', brandName: '闪电鼠', planName: 'IEPL 双入口主线档', monthlyPrice: '¥22（7折 ¥15.4）', couponCode: 'sd88', note: '双入口专线冗余，兼顾 4K 流媒体' },

  // 11 榴莲云 LiuLianYun
  { brandSlug: 'liulianyun', brandName: '榴莲云', planName: 'IPLC/IEPL 组合档', monthlyPrice: '¥24（7折 ¥16.8）', couponCode: 'll88', note: '地区分布均衡，侧重流媒体与日常浏览' },

  // 12 神行加速 ShenXing
  { brandSlug: 'shenxing', brandName: '神行加速', planName: 'IEPL 智能选路档', monthlyPrice: '¥23（7折 ¥16.1）', couponCode: 'sx0077', note: '针对 4G/5G 与 Wi-Fi 频繁切换优化' },
];

export function getPlansByBrand(slug: string): PlanRecord[] {
  return PLANS.filter((p) => p.brandSlug === slug);
}
