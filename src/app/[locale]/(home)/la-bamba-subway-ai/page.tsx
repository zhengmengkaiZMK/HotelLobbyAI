import { appendGuaranteeFaq } from '@/shared/lib/faq-guarantee';
import { setRequestLocale } from 'next-intl/server';

import { envConfigs } from '@/config';
import { LaBambaSubwayAiHome } from '@/shared/blocks/la-bamba-subway-ai/home';
import { LA_BAMBA_FAQ } from '@/shared/blocks/la-bamba-subway-ai/faq';
import { getAllConfigs } from '@/shared/models/config';
import { getVideoCostTable } from '@/shared/lib/video-cost';
import { buildTemplateSoftwareJsonLd } from '@/shared/lib/product-schema';
import { getCreditsPerUsdFromConfigs } from '@/shared/services/pricing';

export const revalidate = 300;

const META = {
  en: {
    title: 'La Bamba Subway AI – Sing on the N Train | 2-Photo Video',
    description:
      'La Bamba Subway AI puts two photos on the orange seats of a New York N train: one rider sings with an arm in the air, the other laughs beside them. Make the 15-second vertical clip on ViralReel. Cost shows before you start. Not affiliated with the original family or the MTA.',
    keywords:
      'la bamba subway ai, la bamba subway, nyc subway ai trend, la bamba ai trend, la bamba n train, la bamba new york subway, subway singalong ai, la bamba subway video, two photo subway ai',
  },
  zh: {
    title: 'La Bamba Subway AI – N 线上合唱 | 两张照片视频',
    description:
      'La Bamba Subway AI 把两张照片排进纽约 N 线的橙色座位：一人举手唱歌，另一人坐在旁边笑。在 ViralReel 生成 15 秒竖屏视频。开始前显示费用。与原片家庭及纽约地铁无关。',
    keywords:
      'la bamba subway ai, la bamba subway, 纽约地铁 ai, la bamba ai 梗, n 线合唱, 地铁唱歌 ai, 两张照片地铁视频',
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
      ? `${envConfigs.app_url}/zh/la-bamba-subway-ai`
      : `${envConfigs.app_url}/la-bamba-subway-ai`;
  const enUrl = `${envConfigs.app_url}/la-bamba-subway-ai`;
  const zhUrl = `${envConfigs.app_url}/zh/la-bamba-subway-ai`;
  return {
    title: m.title,
    description: m.description,
    keywords: m.keywords,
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
      images: [`${envConfigs.app_url}/templates/la-bamba-couple-og.jpg`],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: m.title,
      description: m.description,
      images: [`${envConfigs.app_url}/templates/la-bamba-couple-og.jpg`],
    },
  };
}

export default async function LaBambaSubwayAiPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const zh = locale === 'zh';
  const creditsPerUsd = await getCreditsPerUsdFromConfigs();
  const videoCosts = getVideoCostTable(await getAllConfigs());
  const faq = appendGuaranteeFaq(LA_BAMBA_FAQ[zh ? 'zh' : 'en'], zh);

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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildTemplateSoftwareJsonLd({
              appUrl: envConfigs.app_url,
              pageUrl: zh
                ? `${envConfigs.app_url}/zh/la-bamba-subway-ai`
                : `${envConfigs.app_url}/la-bamba-subway-ai`,
              description: META[zh ? 'zh' : 'en'].description,
            })
          ),
        }}
      />
      <LaBambaSubwayAiHome
        creditsPerUsd={creditsPerUsd}
        videoCosts={videoCosts}
        pageUrl={
          zh
            ? `${envConfigs.app_url}/zh/la-bamba-subway-ai`
            : `${envConfigs.app_url}/la-bamba-subway-ai`
        }
      />
    </>
  );
}
