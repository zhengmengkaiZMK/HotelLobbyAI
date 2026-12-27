import { appendGuaranteeFaq } from '@/shared/lib/faq-guarantee';
import { setRequestLocale } from 'next-intl/server';

import { envConfigs } from '@/config';
import { BadBoysReggieSceneAiHome } from '@/shared/blocks/bad-boys-reggie-scene-ai/home';
import { BAD_BOYS_REGGIE_FAQ } from '@/shared/blocks/bad-boys-reggie-scene-ai/faq';
import { getAllConfigs } from '@/shared/models/config';
import { getVideoCostTable } from '@/shared/lib/video-cost';
import { buildTemplateSoftwareJsonLd } from '@/shared/lib/product-schema';
import { getCreditsPerUsdFromConfigs } from '@/shared/services/pricing';

export const revalidate = 300;

const META = {
  en: {
    title: 'Bad Boys Reggie Scene AI – You at Least 30 | 3-Photo Doorway Video',
    description:
      'Bad Boys Reggie Scene AI recasts the famous Bad Boys II doorway grilling with your photos — the man at the door stares, the buddy walks up with a champagne bottle, and Reggie keeps a frozen smile on the porch while the movie\'s own "you at least 30" audio plays. Make yours on ViralReel from 3 photos — fixed 15-second widescreen clip, renders in a few minutes, cost shown before you start. Not affiliated with Sony Pictures.',
    keywords:
      'bad boys reggie scene ai, bad boys reggie scene, reggie scene ai video, you at least 30 trend, bad boys 2 reggie, who is reggie, reggie at the door ai, bad boys ii ai video, reggie trend, doorway interrogation ai, reggie meme generator, can you fight reggie',
  },
  zh: {
    title: 'Bad Boys Reggie Scene AI – 你至少 30 了 | 3 张照片门口拷问视频',
    description:
      'Bad Boys Reggie Scene AI 把《Bad Boys II》那场著名门口拷问换成你的照片——主审死盯、兄弟提着香槟瓶走来、Reggie 在门廊僵着笑脸，「you at least 30」电影原声全程铺底。在 ViralReel 用 3 张照片生成你的版本——固定 15 秒宽银幕，几分钟出片，生成前显示费用。与索尼影业无关。',
    keywords:
      'bad boys reggie scene ai, bad boys reggie 场景, reggie scene ai 视频, you at least 30 梗, bad boys 2 reggie, who is reggie, reggie at the door ai, 绝地战警2 ai 视频, reggie 趋势, 门口拷问 ai, reggie 梗生成器, can you fight reggie',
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
      ? `${envConfigs.app_url}/zh/bad-boys-reggie-scene-ai`
      : `${envConfigs.app_url}/bad-boys-reggie-scene-ai`;
  const enUrl = `${envConfigs.app_url}/bad-boys-reggie-scene-ai`;
  const zhUrl = `${envConfigs.app_url}/zh/bad-boys-reggie-scene-ai`;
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
      images: [`${envConfigs.app_url}/templates/reggie-og.jpg`],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: m.title,
      description: m.description,
      images: [`${envConfigs.app_url}/templates/reggie-og.jpg`],
    },
  };
}

export default async function BadBoysReggieSceneAiPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const zh = locale === 'zh';
  const creditsPerUsd = await getCreditsPerUsdFromConfigs();
  const videoCosts = getVideoCostTable(await getAllConfigs());
  const faq = appendGuaranteeFaq(BAD_BOYS_REGGIE_FAQ[zh ? 'zh' : 'en'], zh);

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
          pageUrl: zh ? `${envConfigs.app_url}/zh/bad-boys-reggie-scene-ai` : `${envConfigs.app_url}/bad-boys-reggie-scene-ai`,
          description: META[zh ? 'zh' : 'en'].description,
        })) }}
      />
      <BadBoysReggieSceneAiHome creditsPerUsd={creditsPerUsd} videoCosts={videoCosts} pageUrl={zh ? `${envConfigs.app_url}/zh/bad-boys-reggie-scene-ai` : `${envConfigs.app_url}/bad-boys-reggie-scene-ai`} />
    </>
  );
}
