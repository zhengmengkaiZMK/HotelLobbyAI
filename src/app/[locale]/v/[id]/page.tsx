import { cache } from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

import { envConfigs } from '@/config';
import styles from '@/shared/blocks/share/sharing.module.css';
import { PublicVideo } from '@/shared/blocks/share/public-video';
import { shareCover } from '@/shared/lib/share-covers';
import { sharePagePath, templatePath } from '@/shared/lib/video-share';
import { loadPublicShare } from '@/shared/models/video-share';

export const dynamic = 'force-dynamic';

type Props = {
  params: Promise<{ locale: string; id: string }>;
  searchParams: Promise<{ s?: string }>;
};

const getShare = cache(loadPublicShare);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, locale } = await params;
  const zh = locale === 'zh';
  const share = await getShare(id);
  const robots = { index: false, follow: false };
  if (!share) return { title: zh ? '此视频已无法观看' : 'This video is no longer available', robots, openGraph: null, twitter: null, alternates: null };

  // The caption the creator picked headlines the chat-app preview card: the
  // recipient sees the prank line before they even open the link.
  const title = share.caption || ((share.templateName || (zh ? '分享视频' : 'Shared video')) + ' | ViralReel');
  const description = zh ? '朋友用 ViralReel 给你安排了一个角色。点开看看，然后做一条反击回去。' : 'A friend cast you in a meme with ViralReel. Watch it, then prank them back.';
  const url = new URL(sharePagePath(id, locale), envConfigs.app_url).href;
  const cover = new URL(shareCover(share.templateSlug, share.templateId), envConfigs.app_url).href;
  return {
    title, description, robots, alternates: { canonical: url },
    openGraph: { title, description, url, siteName: 'ViralReel', type: 'website', images: [{ url: cover, type: 'image/jpeg' }] },
    twitter: { card: 'summary_large_image', title, description, images: [cover] },
  };
}

export default async function SharedVideoPage({ params, searchParams }: Props) {
  const { locale, id } = await params;
  const zh = locale === 'zh';
  setRequestLocale(locale);
  const [{ s }, share] = await Promise.all([searchParams, getShare(id)]);
  const path = templatePath(share?.templateSlug);
  const back = zh ? '/zh' : '/';
  if (!share || !path) return (
    <main className="mx-auto grid min-h-svh max-w-xl content-center gap-4 px-5 text-center">
      <a href={back} className="text-sm font-semibold">ViralReel</a>
      <h1 className="text-2xl font-semibold">{zh ? '此视频已无法观看。' : 'This video is no longer available.'}</h1>
    </main>
  );
  const name = share.templateName || (zh ? '分享视频' : 'Shared video');
  const url = new URL(sharePagePath(id, locale), envConfigs.app_url).href;
  return (
    <main className={styles.page}>
      <header className={styles.mast}>
        <a href={back} className={styles.brand} aria-label="ViralReel"><img src="/logo.svg" alt="" /><b>Viral<span>Reel</span></b></a>
        <a href={back}>{zh ? '探索 ViralReel' : 'Explore ViralReel'} ↗</a>
      </header>
      <PublicVideo id={id} url={url} channel={s} name={name} zh={zh} caption={share.caption} templatePath={zh ? '/zh' + (path === '/' ? '' : path) : path} />
      <footer className={styles.foot}><span>ViralReel.app</span><a className={styles.support} href="mailto:support@viralreel.app">support@viralreel.app</a></footer>
    </main>
  );
}
