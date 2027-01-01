import { appendGuaranteeFaq } from '@/shared/lib/faq-guarantee';
import { setRequestLocale } from 'next-intl/server';

import { envConfigs } from '@/config';
import { locales } from '@/config/locale';
import { HarryPotterDanceHome } from '@/shared/blocks/harry-potter-dance/home';
import { HARRY_POTTER_DANCE_FAQ } from '@/shared/blocks/harry-potter-dance/faq';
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
    title: 'Harry Potter Dance AI – the Wizard Trio Dance from 3 Photos | with the Original Sound',
    description:
      'Harry Potter Dance AI is the viral wizard-trio routine from December 2026 — three students in plain black robes bouncing their shoulders to Dame Hombro in a candle-lit castle hall. Make yours on ViralReel from three photos — fixed 14-second 9:16 clip with the original sound, renders in a few minutes, cost shown before you start. Not affiliated with Harry Potter or Warner Bros.',
    keywords:
      'harry potter dance ai, harry potter dance, harry potter ai dance, wizard school dance, harry potter dance tiktok, harry potter dance meme, golden trio dance, hogwarts dance, harry potter dame hombro, wizard dame hombro, harry potter ai trend, wizard dance generator, hogwarts dance ai',
  },
  zh: {
    title: 'Harry Potter Dance AI – 三张照片生成巫师三人组舞蹈 | 带原声',
    description:
      'Harry Potter Dance AI 是 2026 年 12 月爆火的巫师三人组舞蹈：三个穿纯黑长袍的学生在烛光城堡大厅里跳 Dame Hombro 肩弹舞。在 ViralReel 用三张照片生成你的版本——固定 14 秒 9:16 带原声，几分钟出片，生成前显示费用。与 Harry Potter 及华纳兄弟无关。',
    keywords:
      'harry potter dance ai, harry potter dance, 哈利波特 舞蹈 ai, 哈利波特 跳舞 梗, 巫师 舞蹈 ai, wizard school dance, golden trio dance, hogwarts dance, dame hombro 巫师, 哈利波特 ai 趋势, 霍格沃茨 舞蹈 生成器, 哈利波特舞蹈 tiktok',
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
      ? `${envConfigs.app_url}/zh/harry-potter-dance-ai`
      : `${envConfigs.app_url}/harry-potter-dance-ai`;
  const enUrl = `${envConfigs.app_url}/harry-potter-dance-ai`;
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
      images: [`${envConfigs.app_url}/templates/harry-potter-dance-og.jpg`],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: m.title,
      description: m.description,
      images: [`${envConfigs.app_url}/templates/harry-potter-dance-og.jpg`],
    },
  };
}

export default async function HarryPotterDancePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const zh = locale === 'zh';
  const creditsPerUsd = await getCreditsPerUsdFromConfigs();
  const videoCosts = getVideoCostTable(await getAllConfigs());
  const faq = appendGuaranteeFaq(HARRY_POTTER_DANCE_FAQ[zh ? 'zh' : 'en'], zh);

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
          pageUrl: zh ? `${envConfigs.app_url}/zh/harry-potter-dance-ai` : `${envConfigs.app_url}/harry-potter-dance-ai`,
          description: META[zh ? 'zh' : 'en'].description,
        })) }}
      />
      <HarryPotterDanceHome creditsPerUsd={creditsPerUsd} videoCosts={videoCosts} pageUrl={zh ? `${envConfigs.app_url}/zh/harry-potter-dance-ai` : `${envConfigs.app_url}/harry-potter-dance-ai`} />
    </>
  );
}
