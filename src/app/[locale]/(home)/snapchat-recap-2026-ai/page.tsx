import { appendGuaranteeFaq } from '@/shared/lib/faq-guarantee';
import { setRequestLocale } from 'next-intl/server';

import { envConfigs } from '@/config';
import { SnapchatRecap2026AiHome } from '@/shared/blocks/snapchat-recap-2026-ai/home';
import { SNAP_RECAP_FAQ } from '@/shared/blocks/snapchat-recap-2026-ai/faq';
import { getAllConfigs } from '@/shared/models/config';
import { getVideoCostTable } from '@/shared/lib/video-cost';
import { buildTemplateSoftwareJsonLd } from '@/shared/lib/product-schema';
import { getCreditsPerUsdFromConfigs } from '@/shared/services/pricing';

export const revalidate = 300;

const META = {
  en: {
    title: 'Snapchat Recap 2026 AI – Make Yours | 5-Photo 3D Avatar Video',
    description:
      'Snapchat Recap 2026 AI is the year-end avatar wave behind the official Recap — a glossy 3D cartoon avatar of you waves on a white background, then four friends step in until the group poses. Make yours on ViralReel from up to five photos — fixed 10-second clip, renders in a few minutes, cost shown before you start. Not affiliated with Snap Inc.',
    keywords:
      'snapchat recap 2026 ai, snapchat wrapped 2026, snap recap ai video, bitmoji recap trend, snapchat recap avatar, year recap ai video, 3d avatar ai trend, snapchat recap template, 2026 recap ai generator, tiktok recap trend, white background avatar video',
  },
  zh: {
    title: 'Snapchat Recap 2026 AI – 制作你的年度回顾 | 5 张照片 3D 头像视频',
    description:
      'Snapchat Recap 2026 AI 是官方 Recap 带动的年末头像浪潮：光泽感 3D 卡通头像在白色背景上挥手，四位朋友陆续入场合影。在 ViralReel 用最多五张照片生成你的版本——固定 10 秒，几分钟出片，生成前显示费用。与 Snap Inc. 无关。',
    keywords:
      'snapchat recap 2026 ai, snapchat wrapped 2026, snap 回顾 ai, bitmoji 回顾梗, 年度回顾 ai 视频, 3d 头像 ai 趋势, snap recap 头像, 年终回顾视频生成器, tiktok 回顾梗, 白底头像视频',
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
      ? `${envConfigs.app_url}/zh/snapchat-recap-2026-ai`
      : `${envConfigs.app_url}/snapchat-recap-2026-ai`;
  const enUrl = `${envConfigs.app_url}/snapchat-recap-2026-ai`;
  const zhUrl = `${envConfigs.app_url}/zh/snapchat-recap-2026-ai`;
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
      images: [`${envConfigs.app_url}/templates/snap-recap-2026-og.jpg`],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: m.title,
      description: m.description,
      images: [`${envConfigs.app_url}/templates/snap-recap-2026-og.jpg`],
    },
  };
}

export default async function SnapchatRecap2026AiPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const zh = locale === 'zh';
  const creditsPerUsd = await getCreditsPerUsdFromConfigs();
  const videoCosts = getVideoCostTable(await getAllConfigs());
  const faq = appendGuaranteeFaq(SNAP_RECAP_FAQ[zh ? 'zh' : 'en'], zh);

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
          pageUrl: zh ? `${envConfigs.app_url}/zh/snapchat-recap-2026-ai` : `${envConfigs.app_url}/snapchat-recap-2026-ai`,
          description: META[zh ? 'zh' : 'en'].description,
        })) }}
      />
      <SnapchatRecap2026AiHome creditsPerUsd={creditsPerUsd} videoCosts={videoCosts} pageUrl={zh ? `${envConfigs.app_url}/zh/snapchat-recap-2026-ai` : `${envConfigs.app_url}/snapchat-recap-2026-ai`} />
    </>
  );
}
