import { appendGuaranteeFaq } from '@/shared/lib/faq-guarantee';
import { setRequestLocale } from 'next-intl/server';

import { envConfigs } from '@/config';
import { HomeAloneNewYorkPrankHome } from '@/shared/blocks/home-alone-new-york-prank/home';
import { HOME_ALONE_FAQ } from '@/shared/blocks/home-alone-new-york-prank/faq';
import { getAllConfigs } from '@/shared/models/config';
import { getVideoCostTable } from '@/shared/lib/video-cost';
import { buildTemplateSoftwareJsonLd } from '@/shared/lib/product-schema';
import { getCreditsPerUsdFromConfigs } from '@/shared/services/pricing';

export const revalidate = 300;

const META = {
  en: {
    title: 'Home Alone New York Prank – Put Yourself in the Snowy Crosswalk Scene AI Video',
    description:
      'The Home Alone New York prank is the viral AI gag that stands you between two clumsy burglars on a snowy 1990s New York crosswalk: the slip, the point, "Not him! HIM!", the shove, "Thank you!" and the walk-off. Make yours on ViralReel from three photos — fixed 10-second 9:16 clip with the original sound, renders in a few minutes, cost shown before you start. Not affiliated with the film or its studio.',
    keywords:
      'home alone new york prank, home alone ny prank, home alone new york street prank, home alone new york ai prank trend, home alone ny capcut template, homealonetrend, home alone ai video, harry and marv ai, home alone prank generator, christmas ai trend',
  },
  zh: {
    title: 'Home Alone New York Prank – 三张照片站进雪街名场面 AI 视频',
    description:
      'Home Alone New York Prank 是把你放进九十年代纽约雪街斑马线、站在两个笨贼中间的爆火 AI 整蛊：滑倒、指人、「Not him! HIM!」、推搡、「Thank you!」、离场。在 ViralReel 用三张照片生成你的版本——固定 10 秒 9:16 带原声，几分钟出片，生成前显示费用。与电影及其制作方无关。',
    keywords:
      'home alone new york prank, 小鬼当家 纽约 整蛊, home alone ny 模板, 小鬼当家 ai 视频, home alone 梗, homealonetrend, harry and marv ai, 雪街 整蛊 ai, home alone 生成器, 圣诞 ai 趋势',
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
      ? `${envConfigs.app_url}/zh/home-alone-new-york-prank`
      : `${envConfigs.app_url}/home-alone-new-york-prank`;
  const enUrl = `${envConfigs.app_url}/home-alone-new-york-prank`;
  const zhUrl = `${envConfigs.app_url}/zh/home-alone-new-york-prank`;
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
      images: [`${envConfigs.app_url}/templates/home-alone-new-york-prank-og.jpg`],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: m.title,
      description: m.description,
      images: [`${envConfigs.app_url}/templates/home-alone-new-york-prank-og.jpg`],
    },
  };
}

export default async function HomeAloneNewYorkPrankPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const zh = locale === 'zh';
  const creditsPerUsd = await getCreditsPerUsdFromConfigs();
  const videoCosts = getVideoCostTable(await getAllConfigs());
  const faq = appendGuaranteeFaq(HOME_ALONE_FAQ[zh ? 'zh' : 'en'], zh);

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
          pageUrl: zh ? `${envConfigs.app_url}/zh/home-alone-new-york-prank` : `${envConfigs.app_url}/home-alone-new-york-prank`,
          description: META[zh ? 'zh' : 'en'].description,
        })) }}
      />
      <HomeAloneNewYorkPrankHome creditsPerUsd={creditsPerUsd} videoCosts={videoCosts} pageUrl={zh ? `${envConfigs.app_url}/zh/home-alone-new-york-prank` : `${envConfigs.app_url}/home-alone-new-york-prank`} />
    </>
  );
}
