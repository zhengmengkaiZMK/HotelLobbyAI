import { appendGuaranteeFaq } from '@/shared/lib/faq-guarantee';
import { setRequestLocale } from 'next-intl/server';

import { envConfigs } from '@/config';
import { AiHello2027Home } from '@/shared/blocks/ai-hello-2027/home';
import { HELLO_2027_FAQ } from '@/shared/blocks/ai-hello-2027/faq';
import { getAllConfigs } from '@/shared/models/config';
import { getVideoCostTable } from '@/shared/lib/video-cost';
import { buildTemplateSoftwareJsonLd } from '@/shared/lib/product-schema';
import { getCreditsPerUsdFromConfigs } from '@/shared/services/pricing';

export const revalidate = 300;

const META = {
  en: {
    title: 'Hello 2027 – 2026 Burns, a Helicopter Brings 2027 | One-Photo New Year Video',
    description:
      'Hello 2027 — the viral New Year effect also known as AI Hello 2027: toss a lighter so the glowing 2026 burns behind you, slip on sunglasses, and stand under a helicopter lowering golden 2027 in a rain of dollar bills. Make yours on ViralReel from one photo — fixed 12-second 9:16 clip with audio, renders in a few minutes, cost shown before you start. Not affiliated with LeeLoong or TikTok.',
    keywords:
      'hello 2027, ai hello 2027, hello 2027 trend, 2027 helicopter money trend, hello 2027 helicopter effect, leeloong hello 2027, efek ai hello 2027, plantilla helicoptero 2027, 2026 to 2027 transition ai, 2026 burns 2027 helicopter, happy new year 2027 ai video, new year ai effect, 2027 ai trend',
  },
  zh: {
    title: 'Hello 2027 – 烧掉 2026，直升机吊来 2027 | 一张照片的新年视频',
    description:
      'Hello 2027（也叫 AI Hello 2027）是 LeeLoong 的爆火新年特效：抛出打火机让发光的 2026 在身后燃烧殆尽，戴上墨镜，站在直升机吊下的金色 2027 与钞票雨里。在 ViralReel 用一张照片生成你的版本——固定 12 秒 9:16 带音频，几分钟出片，生成前显示费用。与 LeeLoong、TikTok 无关。',
    keywords:
      'hello 2027, ai hello 2027, hello 2027 梗, 2027 直升机 钞票雨, 2026 燃烧 2027, 新年 ai 特效, 2026 到 2027 过渡视频, leeloong 特效, 2027 ai 视频, 跨年 ai 模板, 新年快乐 2027 ai',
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
      ? `${envConfigs.app_url}/zh/ai-hello-2027-trend`
      : `${envConfigs.app_url}/ai-hello-2027-trend`;
  const enUrl = `${envConfigs.app_url}/ai-hello-2027-trend`;
  const zhUrl = `${envConfigs.app_url}/zh/ai-hello-2027-trend`;
  const zhNoindex = locale === 'zh';
  return {
    title: m.title,
    description: m.description,
    keywords: m.keywords,
    // 中文主模板退出搜索（方案 A）：noindex,follow，页面保持 200 可访问
    ...(zhNoindex ? { robots: { index: false as const, follow: true as const } } : {}),
    alternates: {
      canonical,
      // 中文页 noindex 后不再输出指向它的 hreflang，避免引导抓取不收录页
      ...(zhNoindex ? {} : { languages: { en: enUrl, zh: zhUrl, 'x-default': enUrl } }),
    },
    openGraph: {
      type: 'website' as const,
      url: canonical,
      title: m.title,
      description: m.description,
      images: [`${envConfigs.app_url}/templates/ai-hello-2027-og.jpg`],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: m.title,
      description: m.description,
      images: [`${envConfigs.app_url}/templates/ai-hello-2027-og.jpg`],
    },
  };
}

export default async function AiHello2027Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const zh = locale === 'zh';
  const creditsPerUsd = await getCreditsPerUsdFromConfigs();
  const videoCosts = getVideoCostTable(await getAllConfigs());
  const faq = appendGuaranteeFaq(HELLO_2027_FAQ[zh ? 'zh' : 'en'], zh);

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
          pageUrl: zh ? `${envConfigs.app_url}/zh/ai-hello-2027-trend` : `${envConfigs.app_url}/ai-hello-2027-trend`,
          description: META[zh ? 'zh' : 'en'].description,
        })) }}
      />
      <AiHello2027Home creditsPerUsd={creditsPerUsd} videoCosts={videoCosts} pageUrl={zh ? `${envConfigs.app_url}/zh/ai-hello-2027-trend` : `${envConfigs.app_url}/ai-hello-2027-trend`} />
    </>
  );
}
