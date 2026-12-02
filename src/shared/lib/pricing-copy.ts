import { getVideoCostTable } from '@/shared/lib/video-cost';
import { isBlackFridayWindow } from '@/shared/lib/black-friday';
import {
  creditsForDuration,
  formatCreditCount,
  usdFromCredits,
  type VideoCostTable,
} from '@/shared/lib/video-yield';

/**
 * Canonical ViralReel prices for FAQ, blog-adjacent copy, and schema.
 * One-time packs live on /pricing. Monthly plans live on /subscribe.
 * Keep both surfaces in any "how much does it cost" answer.
 */

export interface TemplateCostContext {
  videoCosts?: VideoCostTable;
  creditsPerUsd?: number;
  /**
   * Black Friday sale is live. When omitted, falls back to the time window
   * (ends 2026-11-30 24:00 UTC+8). Pass `false` explicitly when the page
   * reads the admin switch and the sale is off.
   */
  bfOn?: boolean;
}

/**
 * One Black Friday sentence appended to every answer that quotes pack
 * prices, so the sale price, the list price, and the deadline appear
 * together wherever prices do. Deadline is 2026-11-30 24:00 UTC+8
 * (= 2026-12-01T00:00:00+08:00 in black-friday.ts).
 */
export function bfSaleNotice(zh: boolean): string {
  return zh
    ? '黑五优惠进行中：一次性积分包 Popular $16（原价 $19.9）、Creator $28（原价 $39.9），积分和权益不变，截止 2026 年 11 月 30 日 24:00（东八区），活动结束后恢复原价。'
    : 'Black Friday sale: the Popular one-time pack is $16 (was $19.9) and Creator is $28 (was $39.9), same credits, through Nov 30, 2026, 24:00 UTC+8; list prices return after the sale.';
}

/** Resolve the caller flag, or fall back to the time window. */
export function resolveBfOn(bfOn?: boolean): boolean {
  return bfOn ?? isBlackFridayWindow();
}

/** Credits for one clip. Defaults to the public 15-second row, not the 8-second row. */
export function templateLiveCostFacts(
  ctx: TemplateCostContext = {},
  seconds = 15
) {
  const table = ctx.videoCosts?.length ? ctx.videoCosts : getVideoCostTable();
  const creditsPerUsd =
    ctx.creditsPerUsd && ctx.creditsPerUsd > 0
      ? ctx.creditsPerUsd
      : CANONICAL_PRICING.creditsPerUsd;
  const p480 = creditsForDuration(table, '480p', seconds);
  const p720 = creditsForDuration(table, '720p', seconds);
  const p1080 = creditsForDuration(table, '1080p', seconds);
  return {
    p480,
    p720,
    p1080,
    seconds,
    creditsPerUsd,
    usd: usdFromCredits(p720, creditsPerUsd),
    packs: CANONICAL_PRICING,
  };
}

/**
 * Credit-table answer for one template length.
 * Default is 15 seconds (the public 60 / 75 / 90 row). Pass the template's
 * real length for 8s, 10s, 20s, or 30s clips. The generator button is the charge.
 */
export function templateLiveCostAnswer(
  product: { en: string; zh: string },
  zh: boolean,
  ctx: TemplateCostContext = {},
  seconds = 15
) {
  const { p480, p720, p1080, creditsPerUsd, usd, packs } = templateLiveCostFacts(
    ctx,
    seconds
  );
  const pricing = pricingUrl(zh, '/pricing');
  const subscribe = pricingUrl(zh, '/subscribe');
  const bf = resolveBfOn(ctx.bfOn) ? ` ${bfSaleNotice(zh)}` : '';
  if (zh) {
    return `${product.zh}这条片子是 ${seconds} 秒：480p 是 ${formatCreditCount(p480)} 积分，720p 是 ${formatCreditCount(p720)} 积分（按 ${creditsPerUsd} 积分 = 1 美元，约 ${usd}），1080p 是 ${formatCreditCount(p1080)} 积分。以生成器按钮上的本次积分为准。没有免费积分，也没有免费试用。一次性积分包 ${packs.packStarterPrice} 起（${packs.packStarterCredits} 积分），见 ${pricing}。月付 ${packs.monthlyStarterPrice}/月起（每月 ${packs.monthlyStarterCredits} 积分），见 ${subscribe}。8 秒、12 秒和 30 秒的行仍在定价表上，更长的模板更贵。${bf}`;
  }
  return `A ${seconds}-second ${product.en} clip is ${formatCreditCount(p480)} credits at 480p, ${formatCreditCount(p720)} credits at 720p (about ${usd} at ${creditsPerUsd} credits = $1), and ${formatCreditCount(p1080)} credits at 1080p. The generator button is the price for this render. There are no free credits and no free trial. One-time packs start at ${packs.packStarterPrice} (${packs.packStarterCredits} credits) at ${pricing}. Monthly plans start at ${packs.monthlyStarterPrice}/mo (${packs.monthlyStarterCredits} credits) at ${subscribe}. 8-second, 12-second, and 30-second rows stay on the pricing table. Longer templates cost more.${bf}`;
}

export function paidExportWatermarkAnswer(zh: boolean) {
  const pricing = pricingUrl(zh, '/pricing');
  if (zh) {
    return `付费积分包和月付套餐导出时都没有 ViralReel 水印，720p 和 1080p 都支持（Starter 只能 480p 和 720p）。每个积分包和套餐都列在 ${pricing}。`;
  }
  return `Paid credit packs and monthly plans all export without a ViralReel watermark, at 720p and 1080p (Starter is 480p and 720p only). Every pack and plan is listed at ${pricing}.`;
}

export function failedJobCreditRefundAnswer(zh: boolean) {
  if (zh) {
    return '生成被接受时扣除积分。如果这次任务失败或被取消，包括模型拒绝这张照片，这些积分会退回余额。已经付给积分包或套餐的钱，不会仅仅因为积分没用完就按现金退回。';
  }
  return 'Credits are deducted when a generation is accepted. If that job fails or is canceled, including when the model rejects the photo, those credits return to your balance. Money already paid for a pack or a plan is not refunded as cash just because credits went unused.';
}

export const CANONICAL_PRICING = {
  packStarterPrice: '$9.9',
  packStarterCredits: 90,
  packPopularPrice: '$19.9',
  packPopularCredits: 180,
  packCreatorPrice: '$39.9',
  packCreatorCredits: 480,
  packMaxPrice: '$69.9',
  packMaxCredits: 950,
  monthlyStarterPrice: '$9.9',
  monthlyStarterCredits: 90,
  plusPrice: '$19.9',
  plusCredits: 200,
  proPrice: '$39.9',
  proCredits: 500,
  creditsPerUsd: 12,
} as const;

export interface MonthlyPricing {
  starterPrice: string;
  starterCredits: number;
  plusPrice: string;
  plusCredits: number;
  proPrice: string;
  proCredits: number;
}

const defaultMonthly: MonthlyPricing = {
  starterPrice: CANONICAL_PRICING.monthlyStarterPrice,
  starterCredits: CANONICAL_PRICING.monthlyStarterCredits,
  plusPrice: CANONICAL_PRICING.plusPrice,
  plusCredits: CANONICAL_PRICING.plusCredits,
  proPrice: CANONICAL_PRICING.proPrice,
  proCredits: CANONICAL_PRICING.proCredits,
};

function pricingUrl(zh: boolean, path: '/pricing' | '/subscribe') {
  return zh
    ? `https://www.viralreel.app/zh${path}`
    : `https://www.viralreel.app${path}`;
}

/** Shared "how much does this template cost" answer for template FAQs. */
export function templateHowMuchAnswer(
  product: { en: string; zh: string },
  monthly: MonthlyPricing = defaultMonthly,
  bfOn?: boolean
): { en: string; zh: string } {
  const packs = CANONICAL_PRICING;
  const bf = resolveBfOn(bfOn) ? ` ${bfSaleNotice(true)}` : '';
  const bfEn = resolveBfOn(bfOn) ? ` ${bfSaleNotice(false)}` : '';
  return {
    en: `ViralReel charges credits. The ${product.en} generator shows the exact cost for the resolution and duration you pick before you start. One-time credit packs start at ${packs.packStarterPrice} (${packs.packStarterCredits} credits) on ${pricingUrl(false, '/pricing')}. Monthly plans start at ${monthly.starterPrice}/mo (${monthly.starterCredits} credits) on ${pricingUrl(false, '/subscribe')}; Plus is ${monthly.plusPrice}/mo (${monthly.plusCredits} credits) and Pro is ${monthly.proPrice}/mo (${monthly.proCredits} credits). Top-ups are ${packs.creditsPerUsd} credits = $1. Failed or canceled generations are refunded automatically.${bfEn}`,
    zh: `ViralReel 按积分计费。${product.zh}生成器会在开始之前，按所选分辨率和时长显示本次消耗。一次性积分包 ${packs.packStarterPrice} 起（${packs.packStarterCredits} 积分），见 ${pricingUrl(true, '/pricing')}。月付套餐 ${monthly.starterPrice}/月起（每月 ${monthly.starterCredits} 积分），见 ${pricingUrl(true, '/subscribe')}；Plus 为 ${monthly.plusPrice}/月（${monthly.plusCredits} 积分），Pro 为 ${monthly.proPrice}/月（${monthly.proCredits} 积分）。加购为 ${packs.creditsPerUsd} 积分 = 1 美元。失败或取消的生成会自动退回积分。${bf}`,
  };
}

export function getPricingPackFaq(
  zh: boolean,
  creditsPerUsd: number,
  sale?: { popularPrice?: string; creatorPrice?: string; bf?: boolean }
): [string, string][] {
  const packs = CANONICAL_PRICING;
  const popularPrice = sale?.popularPrice || packs.packPopularPrice;
  const creatorPrice = sale?.creatorPrice || packs.packCreatorPrice;
  const bf =
    sale?.bf ??
    (popularPrice !== packs.packPopularPrice ||
      creatorPrice !== packs.packCreatorPrice);
  const bfNote = bf
    ? zh
      ? '目前是黑五优惠活动：Popular $16（原价 $19.9）、Creator $28（原价 $39.9），积分和权益不变，截止 2026 年 11 月 30 日 24:00（东八区），活动结束后恢复原价。'
      : 'These are Black Friday sale prices: Popular $16 (was $19.9) and Creator $28 (was $39.9), same credits, through Nov 30, 2026, 24:00 UTC+8; list prices return after the sale.'
    : '';
  const pricing = pricingUrl(zh, '/pricing');
  const subscribe = pricingUrl(zh, '/subscribe');
  if (zh) {
    return [
      [
        '一次性积分包可以取消吗？',
        `不能按订阅那样取消，因为这一页的积分包是一次性付款，没有续费。Starter ${packs.packStarterPrice}（${packs.packStarterCredits} 积分）、Popular ${popularPrice}（${packs.packPopularCredits} 积分）、Creator ${creatorPrice}（${packs.packCreatorCredits} 积分）、Max ${packs.packMaxPrice}（${packs.packMaxCredits} 积分）。${bfNote} 月付套餐在订阅页：Starter ${packs.monthlyStarterPrice}/月（每月 ${packs.monthlyStarterCredits} 积分）、Plus ${packs.plusPrice}/月（${packs.plusCredits} 积分）、Pro ${packs.proPrice}/月（${packs.proCredits} 积分），见 ${subscribe}。月付可以在账单页取消，当前周期结束前仍可使用。`,
      ],
      [
        '没用完的积分会过期吗？',
        '一次性积分包里的积分不会过期。月付积分跟随该账单周期。生成失败或取消时，本次扣除的积分会退回。',
      ],
      [
        '积分加购怎么算？月付在哪里？',
        `加购为 ${creditsPerUsd} 积分 = 1 美元，加在积分包或月付套餐之上。生成器会在开始前按分辨率和时长显示本次消耗；本页对照表列出 480p、720p、1080p 各时长的积分。月付套餐见 ${subscribe}，一次性积分包见 ${pricing}。`,
      ],
    ];
  }
  return [
    [
      'Can I cancel a one-time credit pack?',
      `There is nothing to cancel. Packs on this page are a single payment: Starter ${packs.packStarterPrice} (${packs.packStarterCredits} credits), Popular ${popularPrice} (${packs.packPopularCredits} credits), Creator ${creatorPrice} (${packs.packCreatorCredits} credits), and Max ${packs.packMaxPrice} (${packs.packMaxCredits} credits). ${bfNote} Monthly plans are on the subscribe page: Starter ${packs.monthlyStarterPrice}/mo (${packs.monthlyStarterCredits} credits), Plus ${packs.plusPrice}/mo (${packs.plusCredits} credits), and Pro ${packs.proPrice}/mo (${packs.proCredits} credits), at ${subscribe}. You can cancel a monthly plan from billing and keep access until the period ends.`,
    ],
    [
      'Do unused credits expire?',
      'Credits from a one-time pack do not expire. Monthly credits follow that billing period. If a generation fails or is canceled, those credits are returned.',
    ],
    [
      'How do top-ups work, and where are monthly plans?',
      `Top-ups are ${creditsPerUsd} credits = $1. They add credits on top of a pack or a monthly plan. The generator shows the exact cost for the resolution and duration before you start, and the table on this page lists 480p, 720p, and 1080p by length. Monthly plans are at ${subscribe}. One-time packs are at ${pricing}.`,
    ],
  ];
}

export function getSubscribeFaq(
  zh: boolean,
  creditsPerUsd: number
): [string, string][] {
  const packs = CANONICAL_PRICING;
  const pricing = pricingUrl(zh, '/pricing');
  const subscribe = pricingUrl(zh, '/subscribe');
  if (zh) {
    return [
      [
        '可以随时取消吗？',
        '可以。在账单页一键取消，当前周期结束前仍可继续使用。一次性积分包不是订阅，没有续费可取消。',
      ],
      [
        '没用完的积分怎么办？',
        `每月积分随账单周期刷新，也可以随时加购——${creditsPerUsd} 积分 = 1 美元。一次性积分包里的积分不会过期，见 ${pricing}。`,
      ],
      [
        '有免费试用吗？',
        '不提供免费试用——按积分计费：每次渲染前生成器显示确切费用，渲染失败自动退还积分。',
      ],
      [
        '只想买一次积分，不订阅可以吗？',
        `可以。一次性积分包 ${packs.packStarterPrice} 起（${packs.packStarterCredits} 积分），见 ${pricing}。月付从 ${packs.monthlyStarterPrice}/月（每月 ${packs.monthlyStarterCredits} 积分）起，见 ${subscribe}。`,
      ],
      [
        '生成的视频归我所有吗？',
        '是的。生成的视频完全归你，可发布到任何平台——付费方案无水印、无附加条件。',
      ],
    ];
  }
  return [
    [
      'Can I cancel any time?',
      'Yes. Cancel in one click from your billing page — you keep access until the end of the current period. One-time credit packs are not a subscription, so there is no renewal to cancel.',
    ],
    [
      'What happens to unused credits?',
      `Monthly credits refresh with each billing cycle, and you can top up extra credits any time at ${creditsPerUsd} credits = $1. Credits from a one-time pack do not expire; those packs are at ${pricing}.`,
    ],
    [
      'Do you offer a free trial?',
      'No — there is no free trial. Rendering is pay-per-credit: the exact cost shows in the generator before every render, and failed renders are refunded automatically.',
    ],
    [
      'Can I buy credits once instead of subscribing?',
      `Yes. One-time credit packs start at ${packs.packStarterPrice} (${packs.packStarterCredits} credits) at ${pricing}. Monthly plans start at ${packs.monthlyStarterPrice}/mo (${packs.monthlyStarterCredits} credits) at ${subscribe}.`,
    ],
    [
      'Do I own the videos I make?',
      'Yes. Videos you generate are yours to post anywhere — paid plans are watermark-free with no strings attached.',
    ],
  ];
}
