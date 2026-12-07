/**
 * Nice 机场 (nicejichang.click) — 12 家机场官方优惠码统一数据中心
 */

export interface CouponRecord {
  brandSlug: string;
  brandName: string;
  code: string;
  discountSummary: string;
  terms: string;
}

export const COUPONS: CouponRecord[] = [
  { brandSlug: 'bianyuanjiedian', brandName: '边缘节点', code: 'xk808', discountSummary: '8 折优惠（极界标准月付折后约 ¥17.6/月）', terms: '以官网结算页实时生效为准' },
  { brandSlug: 'jilianyun', brandName: '极连云', code: 'JLY888', discountSummary: '专享优惠 + 1年8折 / 2年7折 / 3年6折长周期阶梯折扣', terms: '适用于常规周期套餐' },
  { brandSlug: 'guangnianti', brandName: '光年梯', code: 'GNT80', discountSummary: '8 折优惠（支持叠加 1/2/3 年长周期折扣）', terms: '以官网结算页实时生效为准' },
  { brandSlug: 'sujie', brandName: '速界', code: 'sujie888', discountSummary: '专享优惠码（多档季付/半年付/年付享阶梯优惠）', terms: '具体折扣比例以官网结算页为准' },
  { brandSlug: 'kuaili', brandName: '快狸', code: 'kl888', discountSummary: '专享优惠码（低门槛 ¥15/月起步）', terms: '具体折扣比例以官网结算页为准' },
  { brandSlug: 'kexinyun', brandName: '可信云', code: 'kxy80', discountSummary: '8 折优惠码', terms: '下单前请在结算页核对适用档位' },
  { brandSlug: 'yunjiexian', brandName: '云界线', code: 'yjx888', discountSummary: '7 折优惠（原价 ¥22/月，折后约 ¥15.4/月起）', terms: '适用于基础月付方案' },
  { brandSlug: 'dalaoyun', brandName: '大佬云', code: 'dly88', discountSummary: '7 折优惠（原价 ¥23/月，折后约 ¥16.1/月起）', terms: '适用于多线 IEPL 起步及进阶档位' },
  { brandSlug: 'huanqiuti', brandName: '环球梯', code: 'HQ66', discountSummary: '7 折优惠（原价 ¥22/月，折后约 ¥15.4/月起）', terms: '适用于 BGP+IEPL 入门档' },
  { brandSlug: 'shandianshu', brandName: '闪电鼠', code: 'sd88', discountSummary: '7 折优惠（原价 ¥22/月，折后约 ¥15.4/月起）', terms: '适用于 IEPL 双入口主线档' },
  { brandSlug: 'liulianyun', brandName: '榴莲云', code: 'll88', discountSummary: '7 折优惠（原价 ¥24/月，折后约 ¥16.8/月起）', terms: '适用于 IPLC/IEPL 组合档' },
  { brandSlug: 'shenxing', brandName: '神行加速', code: 'sx0077', discountSummary: '7 折优惠（原价 ¥23/月，折后约 ¥16.1/月起）', terms: '适用于 IEPL 智能选路档' },
];

export function getCouponByBrand(slug: string): CouponRecord | undefined {
  return COUPONS.find((c) => c.brandSlug === slug);
}
