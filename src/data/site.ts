const envAllowIndexing =
  (typeof process !== 'undefined' && process.env?.PUBLIC_ALLOW_INDEXING === 'true') ||
  import.meta.env.PUBLIC_ALLOW_INDEXING === 'true';

export const SITE = {
  name: 'Nice 机场',
  enName: 'NiceJichang',
  domain: 'nicejichang.click',
  url: 'https://nicejichang.click',
  tagline: '中文网络服务评测与品牌资料实验室',
  description:
    'Nice 机场整理2026年12家机场推荐与排行榜，提供边缘节点、极连云、光年梯等品牌档案、套餐价格、线路信息、优惠码、深度评测及网络客户端教程，帮助用户了解不同机场服务的特点与选择方法。',
  language: 'zh-CN',
  locale: 'zh_CN',
  /**
   * 索引控制由环境变量 PUBLIC_ALLOW_INDEXING 驱动：
   * - 开发/预览环境默认 false（输出 noindex, nofollow，防止测试域名被收录）。
   * - 正式生产构建时注入 PUBLIC_ALLOW_INDEXING=true 即可开放公开页 index, follow。
   */
  allowIndexing: envAllowIndexing,
  stageLabel: 'FINAL SEO · 模板冻结与生产就绪',
  contactEmail: 'editorial@nicejichang.click',
  copyrightYear: 2026,
  updatedLabel: '2026-12',
} as const;
