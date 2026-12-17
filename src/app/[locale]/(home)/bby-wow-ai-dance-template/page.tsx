import { appendGuaranteeFaq } from '@/shared/lib/faq-guarantee';
import { setRequestLocale } from 'next-intl/server';

import { envConfigs } from '@/config';
import { BbyWowHome } from '@/shared/blocks/bby-wow/home';
import { getBbyWowFaq } from '@/shared/blocks/bby-wow/faq';
import { getAllConfigs } from '@/shared/models/config';
import { getVideoCostTable } from '@/shared/lib/video-cost';
import { buildTemplateSoftwareJsonLd } from '@/shared/lib/product-schema';
import { getCreditsPerUsdFromConfigs } from '@/shared/services/pricing';

export const revalidate = 300;

const META = {
  en: {
    title: 'How to Make a Bby Wow AI Dance Video on ViralReel',
    description:
      'How to make a Bby Wow AI dance video on ViralReel from one photo. Suit Original, White Tee, and Staff Polo stage the bread-bite party exit. Download the MP4, then add the trend sound and the AI label on TikTok, Reels, or Shorts.',
    keywords:
      'how to make a bby wow ai dance video, bby wow ai dance, bby wow ai, bby wow guy ai, bby wow dance ai video, dime dime baby ai, bread bite party ai video, viralreel',
  },
  zh: {
    title: '如何在 ViralReel 制作 Bby Wow AI 跳舞视频',
    description:
      '在 ViralReel 用一张照片制作 Bby Wow AI 跳舞视频。西装原版、白 T 派对版和黑 Polo 版，走进派对、咬面包、瞪镜头、跳舞离场。下载 MP4 后，在 TikTok、Reels 或 Shorts 加上热梗原声和 AI 标注。',
    keywords:
      '如何制作 bby wow ai 跳舞视频, bby wow ai dance, bby wow ai, bby wow ai 视频, bby wow 跳舞模板, 咬面包派对 ai 视频, viralreel',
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
      ? `${envConfigs.app_url}/zh/bby-wow-ai-dance-template`
      : `${envConfigs.app_url}/bby-wow-ai-dance-template`;
  const enUrl = `${envConfigs.app_url}/bby-wow-ai-dance-template`;
  const zhUrl = `${envConfigs.app_url}/zh/bby-wow-ai-dance-template`;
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
      images: [`${envConfigs.app_url}/templates/bby-wow-ai-dance-og.jpg`],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: m.title,
      description: m.description,
      images: [`${envConfigs.app_url}/templates/bby-wow-ai-dance-og.jpg`],
    },
  };
}

export default async function BbyWowAiDanceTemplatePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const zh = locale === 'zh';
  const creditsPerUsd = await getCreditsPerUsdFromConfigs();
  const videoCosts = getVideoCostTable(await getAllConfigs());
  const pageUrl = zh ? `${envConfigs.app_url}/zh/bby-wow-ai-dance-template` : `${envConfigs.app_url}/bby-wow-ai-dance-template`;
  const faq = appendGuaranteeFaq(getBbyWowFaq(zh, { videoCosts, creditsPerUsd }), zh);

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
          pageUrl,
          description: META[zh ? 'zh' : 'en'].description,
        })) }}
      />
      <BbyWowHome creditsPerUsd={creditsPerUsd} videoCosts={videoCosts} pageUrl={pageUrl} />
    </>
  );
}
