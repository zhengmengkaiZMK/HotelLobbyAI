import { appendGuaranteeFaq } from '@/shared/lib/faq-guarantee';
import { setRequestLocale } from 'next-intl/server';

import { envConfigs } from '@/config';
import { OliviaLaFlaca2AiHome } from '@/shared/blocks/olivia-la-flaca-2-ai/home';
import { OLIVIA_FAQ } from '@/shared/blocks/olivia-la-flaca-2-ai/faq';
import { getAllConfigs } from '@/shared/models/config';
import { getVideoCostTable } from '@/shared/lib/video-cost';
import { buildTemplateSoftwareJsonLd } from '@/shared/lib/product-schema';
import { getCreditsPerUsdFromConfigs } from '@/shared/services/pricing';

export const revalidate = 300;

const META = {
  en: {
    title: 'Olivia La Flaca 2 AI – Take Over the Party | 6-Photo Party Swap Video',
    description:
      'Olivia La Flaca 2 AI is the viral party swap behind "DMX (Olivia La Flaka Pt. 2)" — one handheld take in a white room, red cups, friends singing along. Make yours on ViralReel from up to six photos — fixed 30-second clip with the original sound, renders in a few minutes, cost shown before you start. Not affiliated with the artists.',
    keywords:
      'olivia la flaca 2 ai, olivia la flaka 2 ai, olivia la flaca 2 trend, olivia la flaka pt 2, dmx olivia la flaka, la vecindad se puso tumbada, el chavo ai video, mexican party ai trend, olivia la flaca capcut template, natanael cano ai video, tiktok party ai generator',
  },
  zh: {
    title: 'Olivia La Flaca 2 AI – 派对接管 | 6 张照片换脸派对视频',
    description:
      'Olivia La Flaca 2 AI 是《DMX (Olivia La Flaka Pt. 2)》背后爆火的派对接管：白房间一条手持长镜头、红杯、朋友跟唱。在 ViralReel 用最多六张照片生成你的版本——固定 30 秒带原声，几分钟出片，生成前显示费用。与歌手方无关。',
    keywords:
      'olivia la flaca 2 ai, olivia la flaka 2, 奥利维亚 ai 派对, la vecindad 恶搞, el chavo ai, 墨西哥派对 ai 梗, olivia la flaca 趋势, natanael cano ai 视频, 派对换脸生成器, tiktok 派对 ai',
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
      ? `${envConfigs.app_url}/zh/olivia-la-flaca-2-ai`
      : `${envConfigs.app_url}/olivia-la-flaca-2-ai`;
  const enUrl = `${envConfigs.app_url}/olivia-la-flaca-2-ai`;
  const zhUrl = `${envConfigs.app_url}/zh/olivia-la-flaca-2-ai`;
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
      images: [`${envConfigs.app_url}/templates/olivia-la-flaca-2-og.jpg`],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: m.title,
      description: m.description,
      images: [`${envConfigs.app_url}/templates/olivia-la-flaca-2-og.jpg`],
    },
  };
}

export default async function OliviaLaFlaca2AiPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const zh = locale === 'zh';
  const creditsPerUsd = await getCreditsPerUsdFromConfigs();
  const videoCosts = getVideoCostTable(await getAllConfigs());
  const faq = appendGuaranteeFaq(OLIVIA_FAQ[zh ? 'zh' : 'en'], zh);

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
          pageUrl: zh ? `${envConfigs.app_url}/zh/olivia-la-flaca-2-ai` : `${envConfigs.app_url}/olivia-la-flaca-2-ai`,
          description: META[zh ? 'zh' : 'en'].description,
        })) }}
      />
      <OliviaLaFlaca2AiHome creditsPerUsd={creditsPerUsd} videoCosts={videoCosts} pageUrl={zh ? `${envConfigs.app_url}/zh/olivia-la-flaca-2-ai` : `${envConfigs.app_url}/olivia-la-flaca-2-ai`} />
    </>
  );
}
