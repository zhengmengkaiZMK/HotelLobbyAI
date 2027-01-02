import { setRequestLocale } from 'next-intl/server';

import { envConfigs } from '@/config';
import { TWEENSLOP_FAQ } from '@/shared/blocks/tweenslop/faq';
import { TweenslopHome } from '@/shared/blocks/tweenslop/home';

export const revalidate = 300;

const META = {
  en: {
    title: 'Tweenslop Maker — Free Tweenslop Generator Online',
    description:
      'Tweenslop is the TikTok edit where one cut-out photo bounces, squashes and spins on every beat of Brazilian funk. Use this free Tweenslop maker in your browser: 10 presets, 8 built-in beats, 9:16 / 1:1 / 16:9, export a 1080p video with sound or a looping GIF — free to try without an account, one free sign-in to export, no app, and your photo is never uploaded.',
    keywords:
      'tweenslop, tweenslop maker, tweenslop generator, free tweenslop, tweenslop ai, tween slop, make a tweenslop, tweenslop meme, tweenslop video maker, tweenslop gif, bouncy sticker animator, sticker bounce video, brazilian funk beat video',
  },
  zh: {
    title: 'Tweenslop 生成器 — 免费在线制作 Tweenslop 视频与 GIF',
    description:
      'Tweenslop 是把一张抠好的照片跟着巴西 Funk / Phonk 鼓点疯狂弹跳、压扁、分身的 TikTok 鬼畜视频。用这个免费的 Tweenslop 生成器在浏览器里直接做：10 种预设、8 种内置鼓点、9:16 / 1:1 / 16:9，导出 1080p 带声音视频或循环 GIF——使用免费、无需注册登录，导出前免费注册或登录一次即可，照片从不上传。',
    keywords:
      'tweenslop, tweenslop 生成器, tweenslop 制作, tweenslop 免费, tween slop, 鬼畜贴纸视频, 卡点贴纸动画, 弹跳贴纸视频, brazilian funk 卡点, tweenslop 模板',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const m = META[locale === 'zh' ? 'zh' : 'en'];
  const canonical =
    locale === 'zh' ? `${envConfigs.app_url}/zh/tweenslop-maker` : `${envConfigs.app_url}/tweenslop-maker`;
  const enUrl = `${envConfigs.app_url}/tweenslop-maker`;
  const zhUrl = `${envConfigs.app_url}/zh/tweenslop-maker`;
  const zhNoindex = locale === 'zh';
  return {
    title: m.title,
    description: m.description,
    keywords: m.keywords,
    ...(zhNoindex ? { robots: { index: false as const, follow: true as const } } : {}),
    alternates: {
      canonical,
      ...(zhNoindex ? {} : { languages: { en: enUrl, zh: zhUrl, 'x-default': enUrl } }),
    },
    openGraph: {
      type: 'website' as const,
      url: canonical,
      title: m.title,
      description: m.description,
      images: [`${envConfigs.app_url}/tweenslop/og-tweenslop.jpg`],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: m.title,
      description: m.description,
      images: [`${envConfigs.app_url}/tweenslop/og-tweenslop.jpg`],
    },
  };
}

export default async function TweenslopPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const zh = locale === 'zh';
  const m = META[zh ? 'zh' : 'en'];
  const pageUrl = zh ? `${envConfigs.app_url}/zh/tweenslop-maker` : `${envConfigs.app_url}/tweenslop-maker`;
  const faq = TWEENSLOP_FAQ[zh ? 'zh' : 'en'];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  const appJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: zh ? 'Tweenslop 生成器 — 免费 Tweenslop 制作工具' : 'Tweenslop Maker — Free Tweenslop Generator',
    alternateName: zh ? ['Tweenslop 制作', '免费 Tweenslop 生成器'] : ['Tweenslop Generator', 'Free Tweenslop Maker'],
    url: pageUrl,
    applicationCategory: 'MultimediaApplication',
    applicationSubCategory: 'Video editor',
    operatingSystem: 'Any (web browser)',
    browserRequirements: 'Requires JavaScript and HTML5 canvas',
    description: m.description,
    inLanguage: zh ? 'zh-CN' : 'en',
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      description: zh ? '使用免费、无需注册登录；导出视频、GIF 和图片需免费注册或登录（$0、不限次数）' : 'Free to use without an account; exporting videos, GIFs and images requires a free sign-up / sign-in ($0, unlimited)',
    },
    featureList: zh
      ? [
          '上传一张照片生成 Tweenslop 视频',
          '10 种一键动效预设',
          '8 种内置免版权鼓点（95–180 BPM）与 16 步鼓点步进器',
          '支持上传自有 MP3 / WAV 音频',
          '导出 720p / 1080p 带声音视频（WebM / MP4）',
          '导出无缝循环 GIF',
          '导出 PNG / JPG 画面与透明贴纸',
          '支持 9:16 / 1:1 / 16:9 三种画幅',
          '全程浏览器本地运行，照片不上传',
          '免费使用、无需注册登录；导出视频、GIF 和图片需免费注册/登录，导出不限次数（画面右下角带小号 ViralReel 标志与网址）',
        ]
      : [
          'Make a Tweenslop video from one photo',
          '10 one-click motion presets',
          '8 built-in royalty-free beats (95–180 BPM) with a 16-step sequencer',
          'Upload your own MP3 / WAV audio',
          'Export 720p / 1080p video with sound (WebM / MP4)',
          'Export a seamless looping GIF',
          'Export PNG / JPG frames and a transparent sticker PNG',
          '9:16, 1:1 and 16:9 aspect ratios',
          'Runs 100% locally in the browser — photos are never uploaded',
          'Free to use without an account; exporting a video, GIF or image requires a free sign-up/sign-in, then unlimited exports (exports carry a small ViralReel logo + url watermark)',
        ],
    publisher: { '@type': 'Organization', name: 'ViralReel', url: envConfigs.app_url },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ViralReel', item: envConfigs.app_url },
      { '@type': 'ListItem', position: 2, name: zh ? 'Tweenslop 生成器' : 'Tweenslop Maker', item: pageUrl },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <TweenslopHome pageUrl={pageUrl} />
    </>
  );
}
