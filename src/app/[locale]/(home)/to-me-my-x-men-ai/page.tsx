import { appendGuaranteeFaq } from '@/shared/lib/faq-guarantee';
import { setRequestLocale } from 'next-intl/server';

import { envConfigs } from '@/config';
import { ToMeMyXMenAiHome } from '@/shared/blocks/to-me-my-x-men-ai/home';
import { XMEN_FAQ } from '@/shared/blocks/to-me-my-x-men-ai/faq';
import { getAllConfigs } from '@/shared/models/config';
import { getVideoCostTable } from '@/shared/lib/video-cost';
import { buildTemplateSoftwareJsonLd } from '@/shared/lib/product-schema';
import { getCreditsPerUsdFromConfigs } from '@/shared/services/pricing';

export const revalidate = 300;

const META = {
  en: {
    title: 'To Me My X-Men AI – Make the Call, Your Team Answers | 7-Photo Rally Call Video',
    description:
      'To Me My X-Men AI is the viral rally call from the final Avengers: Doomsday trailer — hand to the temple, smoke behind you, four words, and one hero after another turns up. Make yours on ViralReel from up to seven photos — fixed 15-second 9:16 clip with the original sound, renders in a few minutes, cost shown before you start. Not affiliated with Marvel.',
    keywords:
      'to me my x men ai, to me my xmen, to me my x men trend, to me my x men meme, to me my x men doomsday, cyclops to me my x men, to me my x men capcut template, a mi mis x-men, tomemyxmen, x men ai video, avengers doomsday ai trend, rally call ai generator',
  },
  zh: {
    title: 'To Me My X-Men AI – 你一声召集，全队应声而来 | 7 张照片召集令视频',
    description:
      'To Me My X-Men AI 是《复仇者联盟：末日崛起》终极预告里爆火的召集令：手扶面罩、身后硝烟、四个词，英雄应声逐一现身。在 ViralReel 用最多七张照片生成你的版本——固定 15 秒 9:16 带原声，几分钟出片，生成前显示费用。与 Marvel 无关。',
    keywords:
      'to me my x men ai, to me my xmen, x 战警 召集令 梗, 复仇者联盟 末日崛起 ai, cyclops 召集令, to me my x men trend, 独眼龙 ai 视频, tomemyxmen, x men ai 视频, 召集令 生成器, 漫威 ai 趋势',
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
      ? `${envConfigs.app_url}/zh/to-me-my-x-men-ai`
      : `${envConfigs.app_url}/to-me-my-x-men-ai`;
  const enUrl = `${envConfigs.app_url}/to-me-my-x-men-ai`;
  const zhUrl = `${envConfigs.app_url}/zh/to-me-my-x-men-ai`;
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
      images: [`${envConfigs.app_url}/templates/to-me-my-x-men-og.jpg`],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: m.title,
      description: m.description,
      images: [`${envConfigs.app_url}/templates/to-me-my-x-men-og.jpg`],
    },
  };
}

export default async function ToMeMyXMenAiPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const zh = locale === 'zh';
  const creditsPerUsd = await getCreditsPerUsdFromConfigs();
  const videoCosts = getVideoCostTable(await getAllConfigs());
  const faq = appendGuaranteeFaq(XMEN_FAQ[zh ? 'zh' : 'en'], zh);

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
          pageUrl: zh ? `${envConfigs.app_url}/zh/to-me-my-x-men-ai` : `${envConfigs.app_url}/to-me-my-x-men-ai`,
          description: META[zh ? 'zh' : 'en'].description,
        })) }}
      />
      <ToMeMyXMenAiHome creditsPerUsd={creditsPerUsd} videoCosts={videoCosts} pageUrl={zh ? `${envConfigs.app_url}/zh/to-me-my-x-men-ai` : `${envConfigs.app_url}/to-me-my-x-men-ai`} />
    </>
  );
}
