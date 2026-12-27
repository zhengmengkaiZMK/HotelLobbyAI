import { appendGuaranteeFaq } from '@/shared/lib/faq-guarantee';
import { setRequestLocale } from 'next-intl/server';

import { envConfigs } from '@/config';
import { LastChristmasTmwgAiHome } from '@/shared/blocks/last-christmas-tell-me-when-to-go-ai/home';
import { LAST_CHRISTMAS_FAQ } from '@/shared/blocks/last-christmas-tell-me-when-to-go-ai/faq';
import { getAllConfigs } from '@/shared/models/config';
import { getVideoCostTable } from '@/shared/lib/video-cost';
import { buildTemplateSoftwareJsonLd } from '@/shared/lib/product-schema';
import { getCreditsPerUsdFromConfigs } from '@/shared/services/pricing';

export const revalidate = 300;

const META = {
  en: {
    title: 'Last Christmas Tell Me When to Go AI – Be the DJ | 3-Photo Party Video',
    description:
      'Last Christmas Tell Me When to Go AI puts you behind the decks of the viral holiday DJ party — Wham!\'s "Last Christmas" drops into the hyphy chant "tell me when to go" while a packed shop yells every "go". Make yours on ViralReel from up to 3 photos — fixed 30-second vertical clip, renders in a few minutes, cost shown before you start. Not affiliated with the trend\'s creators.',
    keywords:
      'last christmas tell me when to go ai, last christmas tell me when to go, tell me when to go ai video, last christmas ai trend, tell me when to go mashup, christmas dj ai video, last christmas remix video, ugly christmas sweater ai, tell me when to go template, christmas party ai generator, last christmas tiktok trend',
  },
  zh: {
    title: 'Last Christmas Tell Me When to Go AI – 上台打碟 | 3 张照片派对视频',
    description:
      'Last Christmas Tell Me When to Go AI 把你送上那条爆火节日 DJ 派对的打碟台——《Last Christmas》刚起就被 hyphy 喊麦「tell me when to go」砸进来，满屋人跟着喊。在 ViralReel 用最多 3 张照片生成你的版本——固定 30 秒竖屏，几分钟出片，生成前显示费用。与趋势创作者无关。',
    keywords:
      'last christmas tell me when to go ai, last christmas tell me when to go, tell me when to go ai 视频, last christmas ai 梗, tell me when to go 混搭, 圣诞 dj ai 视频, last christmas 混搭视频, 丑圣诞毛衣 ai, tell me when to go 模板, 圣诞派对 ai 生成器, last christmas tiktok 趋势',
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
      ? `${envConfigs.app_url}/zh/last-christmas-tell-me-when-to-go-ai`
      : `${envConfigs.app_url}/last-christmas-tell-me-when-to-go-ai`;
  const enUrl = `${envConfigs.app_url}/last-christmas-tell-me-when-to-go-ai`;
  const zhUrl = `${envConfigs.app_url}/zh/last-christmas-tell-me-when-to-go-ai`;
  return {
    title: m.title,
    description: m.description,
    keywords: m.keywords,
    // 中文详情页不进索引（避免与英文页内容重复；用户明确要求）
    ...(locale === 'zh'
      ? { robots: { index: false as const, follow: true as const } }
      : {}),
    alternates: {
      canonical,
      languages: {
        en: enUrl,
        zh: zhUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      type: 'website' as const,
      url: canonical,
      title: m.title,
      description: m.description,
      images: [`${envConfigs.app_url}/templates/xmas-tmwg-og.jpg`],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: m.title,
      description: m.description,
      images: [`${envConfigs.app_url}/templates/xmas-tmwg-og.jpg`],
    },
  };
}

export default async function LastChristmasTmwgAiPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const zh = locale === 'zh';
  const creditsPerUsd = await getCreditsPerUsdFromConfigs();
  const videoCosts = getVideoCostTable(await getAllConfigs());
  const faq = appendGuaranteeFaq(LAST_CHRISTMAS_FAQ[zh ? 'zh' : 'en'], zh);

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
          pageUrl: zh ? `${envConfigs.app_url}/zh/last-christmas-tell-me-when-to-go-ai` : `${envConfigs.app_url}/last-christmas-tell-me-when-to-go-ai`,
          description: META[zh ? 'zh' : 'en'].description,
        })) }}
      />
      <LastChristmasTmwgAiHome creditsPerUsd={creditsPerUsd} videoCosts={videoCosts} pageUrl={zh ? `${envConfigs.app_url}/zh/last-christmas-tell-me-when-to-go-ai` : `${envConfigs.app_url}/last-christmas-tell-me-when-to-go-ai`} />
    </>
  );
}
