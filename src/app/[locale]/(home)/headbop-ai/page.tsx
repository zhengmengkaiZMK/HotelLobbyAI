import { appendGuaranteeFaq } from '@/shared/lib/faq-guarantee';
import { setRequestLocale } from 'next-intl/server';

import { envConfigs } from '@/config';
import { HeadbopAiHome } from '@/shared/blocks/headbop-ai/home';
import { HEADBOP_FAQ } from '@/shared/blocks/headbop-ai/faq';
import { getAllConfigs } from '@/shared/models/config';
import { getVideoCostTable } from '@/shared/lib/video-cost';
import { buildTemplateSoftwareJsonLd } from '@/shared/lib/product-schema';
import { getCreditsPerUsdFromConfigs } from '@/shared/services/pricing';

export const revalidate = 300;

const META = {
  en: {
    title: 'Headbop AI – Two Photos, One Synced Nod | 5-Second Duo Video',
    description:
      'Headbop AI is a 5-second duo nod: two sticker-cut heads, pink headphones and lavender headphones, dipping on the same beat. Make yours on ViralReel from two photos — fixed 5 seconds, 5:4 frame on auto, cost shown before you start, renders in a few minutes. No free tier. Not affiliated with Google or TikTok.',
    keywords:
      'headbop ai, head bop ai, headbop animation, head bop trend, google headbop, duo headbop, headbop ai video, headbop ai generator, head bop animation ai, phonk head bop',
  },
  zh: {
    title: 'Headbop AI – 两张照片，一次同拍点头 | 5 秒双人视频',
    description:
      'Headbop AI 是一条 5 秒双人点头：两颗贴纸头像，粉色耳机和浅紫耳机，卡在同一个节拍上。在 ViralReel 用两张照片生成——固定 5 秒，画幅自动跟随 5:4，生成前显示费用，几分钟出片。没有免费额度。与 Google、TikTok 无关。',
    keywords:
      'headbop ai, head bop ai, 点头 ai, headbop 视频, google headbop, 双人点头, headbop ai 生成器, 头像点头 趋势, phonk 点头, headbop animation',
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
      ? `${envConfigs.app_url}/zh/headbop-ai`
      : `${envConfigs.app_url}/headbop-ai`;
  const enUrl = `${envConfigs.app_url}/headbop-ai`;
  const zhUrl = `${envConfigs.app_url}/zh/headbop-ai`;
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
      images: [`${envConfigs.app_url}/templates/headbop-ai-og.jpg`],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: m.title,
      description: m.description,
      images: [`${envConfigs.app_url}/templates/headbop-ai-og.jpg`],
    },
  };
}

export default async function HeadbopAiPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const zh = locale === 'zh';
  const creditsPerUsd = await getCreditsPerUsdFromConfigs();
  const videoCosts = getVideoCostTable(await getAllConfigs());
  const faq = appendGuaranteeFaq(HEADBOP_FAQ[zh ? 'zh' : 'en'], zh);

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
          pageUrl: zh ? `${envConfigs.app_url}/zh/headbop-ai` : `${envConfigs.app_url}/headbop-ai`,
          description: META[zh ? 'zh' : 'en'].description,
        })) }}
      />
      <HeadbopAiHome creditsPerUsd={creditsPerUsd} videoCosts={videoCosts} pageUrl={zh ? `${envConfigs.app_url}/zh/headbop-ai` : `${envConfigs.app_url}/headbop-ai`} />
    </>
  );
}
