import { appendGuaranteeFaq } from '@/shared/lib/faq-guarantee';
import { setRequestLocale } from 'next-intl/server';

import { envConfigs } from '@/config';
import { WowYouCanReallyDanceAiHome } from '@/shared/blocks/wow-you-can-really-dance-ai/home';
import { WOW_FAQ } from '@/shared/blocks/wow-you-can-really-dance-ai/faq';
import { getAllConfigs } from '@/shared/models/config';
import { getVideoCostTable } from '@/shared/lib/video-cost';
import { buildTemplateSoftwareJsonLd } from '@/shared/lib/product-schema';
import { getCreditsPerUsdFromConfigs } from '@/shared/services/pricing';

export const revalidate = 300;

const META = {
  en: {
    title: 'Wow You Can Really Dance AI — Make the Viral Night-Platform Dance Meme',
    description:
      'Fan parody of the Wow You Can Really Dance trend (the F1 night-platform skit to "Coincidance"). Three photo slots: first singer (you), second singer, briefcase dancer. Full 22-second 16:9 clip. Not affiliated with TikTok, Formula 1, or Handsome Dancer.',
    keywords:
      'wow you can really dance ai, wow you can really dance, wow you can really dance trend, coincidance ai, coincidance meme, what a coincidance, f1 dance meme, f1 ai video, wow you can really dance meme, night platform ai video',
  },
  zh: {
    title: 'Wow You Can Really Dance AI：把朋友放进爆火的夜晚站台对唱',
    description:
      'Wow You Can Really Dance 趋势（配乐《Coincidance》的 F1 夜晚站台短剧）的粉丝向戏仿。三个照片位：第一领唱（你）、第二领唱、拎公文包舞者。完整 22 秒 16:9。与 TikTok、F1 和 Handsome Dancer 无关。',
    keywords:
      'wow you can really dance ai, wow you can really dance, coincidance ai, coincidance 梗, what a coincidance, f1 舞蹈梗, f1 ai 视频, 夜晚站台 ai 视频, 照片生成 ai 视频',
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
      ? `${envConfigs.app_url}/zh/wow-you-can-really-dance-ai`
      : `${envConfigs.app_url}/wow-you-can-really-dance-ai`;
  const enUrl = `${envConfigs.app_url}/wow-you-can-really-dance-ai`;
  const zhUrl = `${envConfigs.app_url}/zh/wow-you-can-really-dance-ai`;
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
      images: [`${envConfigs.app_url}/templates/wow-you-can-really-dance-og.jpg`],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: m.title,
      description: m.description,
      images: [`${envConfigs.app_url}/templates/wow-you-can-really-dance-og.jpg`],
    },
  };
}

export default async function WowYouCanReallyDanceAiPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const zh = locale === 'zh';
  const creditsPerUsd = await getCreditsPerUsdFromConfigs();
  const videoCosts = getVideoCostTable(await getAllConfigs());
  const faq = appendGuaranteeFaq(WOW_FAQ[zh ? 'zh' : 'en'], zh);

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
          pageUrl: zh ? `${envConfigs.app_url}/zh/wow-you-can-really-dance-ai` : `${envConfigs.app_url}/wow-you-can-really-dance-ai`,
          description: META[zh ? 'zh' : 'en'].description,
        })) }}
      />
      <WowYouCanReallyDanceAiHome creditsPerUsd={creditsPerUsd} videoCosts={videoCosts} pageUrl={zh ? `${envConfigs.app_url}/zh/wow-you-can-really-dance-ai` : `${envConfigs.app_url}/wow-you-can-really-dance-ai`} />
    </>
  );
}
