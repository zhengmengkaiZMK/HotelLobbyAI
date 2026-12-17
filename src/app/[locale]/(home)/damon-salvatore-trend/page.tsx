import { appendGuaranteeFaq } from '@/shared/lib/faq-guarantee';
import { setRequestLocale } from 'next-intl/server';

import { envConfigs } from '@/config';
import { DamonSalvatoreTrendHome } from '@/shared/blocks/damon-salvatore-trend/home';
import { DAMON_SALVATORE_FAQ } from '@/shared/blocks/damon-salvatore-trend/faq';
import { getAllConfigs } from '@/shared/models/config';
import { getVideoCostTable } from '@/shared/lib/video-cost';
import { buildTemplateSoftwareJsonLd } from '@/shared/lib/product-schema';
import { getCreditsPerUsdFromConfigs } from '@/shared/services/pricing';

export const revalidate = 300;

const META = {
  en: {
    title: 'Damon Salvatore Trend – Put Your Face in the Church Scene AI Video',
    description:
      'The Damon Salvatore Trend is the viral AI edit of the Vampire Diaries church walk-in: the pews turn, the holy water, the smirk. Make yours on ViralReel from three photos — the lead plus the two pew guests — fixed 17-second 1:1 clip, renders in a few minutes, cost shown before you start. Not affiliated with the show or its cast.',
    keywords:
      'damon salvatore trend, damon salvatore church scene ai, damon salvatore ai trend, replace my namesake with me, im damon salvatore trend, damon salvatore edit, damon salvatore ai video, vampire diaries ai trend, damon salvatore generator, church scene ai video',
  },
  zh: {
    title: 'Damon Salvatore Trend – 三张照片走进教堂名场面 AI 视频',
    description:
      'Damon Salvatore Trend 是《吸血鬼日记》教堂进门名场面的爆火 AI 玩法：长椅回头、圣水、坏笑。在 ViralReel 用三张照片生成你的版本——主角加两位长椅来宾，固定 17 秒 1:1，几分钟出片，生成前显示费用。与剧集及其演员无关。',
    keywords:
      'damon salvatore trend, damon salvatore 教堂场景, damon salvatore ai, 吸血鬼日记 ai 视频, damon salvatore 梗, replace my namesake with me, 教堂进门 ai, damon salvatore 生成器, 坏笑 梗, vampire diaries ai',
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
      ? `${envConfigs.app_url}/zh/damon-salvatore-trend`
      : `${envConfigs.app_url}/damon-salvatore-trend`;
  const enUrl = `${envConfigs.app_url}/damon-salvatore-trend`;
  const zhUrl = `${envConfigs.app_url}/zh/damon-salvatore-trend`;
  return {
    title: m.title,
    description: m.description,
    keywords: m.keywords,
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
      images: [`${envConfigs.app_url}/templates/damon-salvatore-trend-og.jpg`],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: m.title,
      description: m.description,
      images: [`${envConfigs.app_url}/templates/damon-salvatore-trend-og.jpg`],
    },
  };
}

export default async function DamonSalvatoreTrendPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const zh = locale === 'zh';
  const creditsPerUsd = await getCreditsPerUsdFromConfigs();
  const videoCosts = getVideoCostTable(await getAllConfigs());
  const faq = appendGuaranteeFaq(DAMON_SALVATORE_FAQ[zh ? 'zh' : 'en'], zh);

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
          pageUrl: zh ? `${envConfigs.app_url}/zh/damon-salvatore-trend` : `${envConfigs.app_url}/damon-salvatore-trend`,
          description: META[zh ? 'zh' : 'en'].description,
        })) }}
      />
      <DamonSalvatoreTrendHome creditsPerUsd={creditsPerUsd} videoCosts={videoCosts} pageUrl={zh ? `${envConfigs.app_url}/zh/damon-salvatore-trend` : `${envConfigs.app_url}/damon-salvatore-trend`} />
    </>
  );
}
