import { appendGuaranteeFaq } from '@/shared/lib/faq-guarantee';
import { setRequestLocale } from 'next-intl/server';

import { envConfigs } from '@/config';
import { locales } from '@/config/locale';
import { SingleLadiesDanceHome } from '@/shared/blocks/single-ladies-dance/home';
import { SINGLE_LADIES_DANCE_FAQ } from '@/shared/blocks/single-ladies-dance/faq';
import { getAllConfigs } from '@/shared/models/config';
import { getVideoCostTable } from '@/shared/lib/video-cost';
import { buildTemplateSoftwareJsonLd } from '@/shared/lib/product-schema';
import { getCreditsPerUsdFromConfigs } from '@/shared/services/pricing';

// ISR pilot: full-page HTML cached in R2 (via OpenNext incremental cache).
// First request renders and caches; subsequent hits serve cached HTML in
// ~100ms instead of a 4-40s full SSR. Marketing page — no user-specific
// content in the shell; pricing snapshot refreshes on revalidate.
export const revalidate = 300;

// Enumerate the [locale] dynamic segment so Next can prerender this page at
// build time and serve ISR HTML (revalidated every 300s). Without this, the
// dynamic segment forces on-demand SSR for every request.
export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const META = {
  en: {
    title: 'Single Ladies AI Dance – the Studio Trio Routine from 3 Photos | with the Song',
    description:
      'Single Ladies AI Dance is the viral studio-trio routine from December 2026 — three dancers in an empty studio running the chorus choreography from Beyoncé\'s 2008 "Single Ladies (Put a Ring on It)" video. Make yours on ViralReel from three photos — fixed 14-second clip with the audio on it, renders in a few minutes, cost shown before you start. Not affiliated with Beyoncé or TikTok.',
    keywords:
      'single ladies ai dance, single ladies ai, single ladies dance ai, single ladies ai video, put a ring on it ai dance, beyonce ai dance, single ladies dance tiktok, studio trio dance, single ladies dance generator, single ladies trend, ai trio dance, single ladies challenge ai',
  },
  zh: {
    title: 'Single Ladies AI Dance – 三张照片生成影棚三人组舞蹈 | 带歌曲音频',
    description:
      'Single Ladies AI Dance 是 2026 年 12 月爆火的影棚三人组舞蹈：空旷影棚里三个舞者跳碧昂丝 2008 年《Single Ladies (Put a Ring on It)》MV 的副歌编排。在 ViralReel 用三张照片生成你的版本——固定 14 秒带音频，几分钟出片，生成前显示费用。与碧昂丝及 TikTok 无关。',
    keywords:
      'single ladies ai dance, single ladies ai, 碧昂丝 ai 舞蹈, single ladies 舞蹈 ai, single ladies 梗, 影棚三人组 ai, put a ring on it ai, single ladies tiktok, ai 三人组 舞蹈, single ladies 生成器, beyonce 舞蹈 ai, single ladies 挑战',
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const m = META[locale === 'zh' ? 'zh' : 'en'];
  const canonical =
    locale === 'zh'
      ? `${envConfigs.app_url}/zh/single-ladies-ai-dance`
      : `${envConfigs.app_url}/single-ladies-ai-dance`;
  const enUrl = `${envConfigs.app_url}/single-ladies-ai-dance`;
  const zhNoindex = locale === 'zh';
  return {
    title: m.title,
    description: m.description,
    keywords: m.keywords,
    // 中文主模板退出搜索（方案 A）：noindex,follow，页面保持 200 可访问
    ...(zhNoindex ? { robots: { index: false as const, follow: true as const } } : {}),
    alternates: {
      canonical,
      // 中文页 noindex 后不再输出指向它的 hreflang，避免引导抓取不收录页
      ...(zhNoindex ? {} : { languages: { en: enUrl, 'x-default': enUrl } }),
    },
    openGraph: {
      type: 'website' as const,
      url: canonical,
      title: m.title,
      description: m.description,
      images: [`${envConfigs.app_url}/templates/single-ladies-dance-og.jpg?v=2`],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: m.title,
      description: m.description,
      images: [`${envConfigs.app_url}/templates/single-ladies-dance-og.jpg?v=2`],
    },
  };
}

export default async function SingleLadiesDancePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const zh = locale === 'zh';
  const creditsPerUsd = await getCreditsPerUsdFromConfigs();
  const videoCosts = getVideoCostTable(await getAllConfigs());
  const faq = appendGuaranteeFaq(SINGLE_LADIES_DANCE_FAQ[zh ? 'zh' : 'en'], zh);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildTemplateSoftwareJsonLd({
          appUrl: envConfigs.app_url,
          pageUrl: zh ? `${envConfigs.app_url}/zh/single-ladies-ai-dance` : `${envConfigs.app_url}/single-ladies-ai-dance`,
          description: META[zh ? 'zh' : 'en'].description,
        })) }}
      />
      <SingleLadiesDanceHome creditsPerUsd={creditsPerUsd} videoCosts={videoCosts} pageUrl={zh ? `${envConfigs.app_url}/zh/single-ladies-ai-dance` : `${envConfigs.app_url}/single-ladies-ai-dance`} />
    </>
  );
}
