/**
 * Nice 机场 (nicejichang.click) — 本地高清视觉图片资源注册中心
 * 所有图片均保存在 public/images/ 下并优化为 WebP，无外部依赖、无水印。
 */

export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  category: string;
}

export const MEDIA = {
  heroSkyline: {
    src: '/images/hero-skyline.webp',
    alt: '暮色云海与远景山脉上的极光蓝紫天际线',
    width: 1408,
    height: 768,
    category: '首页主视觉',
  },
  bannerRecommend: {
    src: '/images/banner-recommend.webp',
    alt: '高空珍珠白云层与柔和天际航线光轨',
    width: 1408,
    height: 768,
    category: '机场推荐',
  },
  bannerRanking: {
    src: '/images/banner-ranking.webp',
    alt: '午夜深蓝与冰晶光线交织的现代科技建筑空间',
    width: 1408,
    height: 768,
    category: '机场排行榜',
  },
  bannerBrands: {
    src: '/images/banner-brands.webp',
    alt: '深海蓝紫与冰晶玻璃波纹构成的抽象品牌视觉',
    width: 1408,
    height: 768,
    category: '品牌档案',
  },
  bannerReviews: {
    src: '/images/banner-reviews.webp',
    alt: '深蓝光影与光纤流线构成的科技评测桌面意象',
    width: 1408,
    height: 768,
    category: '深度评测',
  },
  bannerGuides: {
    src: '/images/banner-guides.webp',
    alt: '深蓝星海地平线与发光数字网络轨道插画',
    width: 1408,
    height: 768,
    category: '网络指南与客户端教程',
  },
} as const satisfies Record<string, MediaAsset>;

export const BRAND_COVER_POOL: MediaAsset[] = [
  MEDIA.bannerRecommend,
  MEDIA.bannerRanking,
  MEDIA.bannerBrands,
  MEDIA.bannerGuides,
  MEDIA.bannerReviews,
  MEDIA.heroSkyline,
];

export function getBrandCover(index: number): MediaAsset {
  return BRAND_COVER_POOL[index % BRAND_COVER_POOL.length];
}
