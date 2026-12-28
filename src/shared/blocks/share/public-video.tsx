'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';

import { ArrowUpRight, Download, Play } from 'lucide-react';
import { ShareActions } from './share-actions';
import styles from './sharing.module.css';
import { shareChannel } from '@/shared/lib/video-share';
import { sendShareEvent } from './share-events';

export function PublicVideo({ id, templatePath, name, url, zh, channel: incoming, caption }: {
  id: string; url: string; templatePath: string; name: string; zh: boolean; channel?: string; caption?: string;
}) {
  const channel = shareChannel(incoming);
  const [unavailable, setUnavailable] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const video = useRef<HTMLVideoElement | null>(null);
  const view = useRef<Promise<void> | null>(null);
  const cta = templatePath + '?' + new URLSearchParams({ from: 'share', sid: id, s: channel });
  const mediaPath = '/api/share/' + id + '/media';
  const pranked = !!caption;

  useEffect(() => {
    view.current = sendShareEvent(id, channel, 'share_page_view');
  }, [id, channel]);

  function reveal() {
    if (revealed) return;
    setRevealed(true);
    void sendShareEvent(id, channel, 'share_reveal_click');
    void video.current?.play().catch(() => {});
  }

  function followTemplate(event: MouseEvent<HTMLAnchorElement>, event2: 'share_cta_click' | 'revenge_cta_click' = 'share_cta_click') {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      void sendShareEvent(id, channel, event2);
      return;
    }
    event.preventDefault();
    // A fast click can arrive while the initial visit is setting the first-touch cookie.
    const timeout = new Promise<void>((resolve) => setTimeout(resolve, 450));
    void Promise.race([(view.current ?? Promise.resolve()).then(
      () => sendShareEvent(id, channel, event2)
    ), timeout]).finally(() => window.location.assign(cta));
  }

  // Creator-side copy (share panel) and visitor-side copy (landing page) both
  // switch to the prank framing when a caption was picked: the recipient is a
  // cast member, not a random visitor — play on the revenge loop.
  const copy = pranked
    ? (zh ? caption + '\n' + '这是朋友用 ViralReel 的「' + name + '」模板给你整的活，轮到你也做一个反击回去 👇' : caption + '\n' + 'A friend cast you in the "' + name + '" meme on ViralReel — prank them back 👇')
    : (zh ? '来看看这条用 ViralReel 制作的「' + name + '」梗视频！你也可以用自己的照片做一个。' : 'Watch this ' + name + ' video made on ViralReel, then try it with your own photo!');
  return <div className={styles.stage}>
    <div className={styles.film}>
      {unavailable ? <p role="status" className="p-6 text-white">{zh ? '此视频已无法观看。' : 'This video is no longer available.'}</p> :
        <div className={styles.frame}>
          <video ref={video} aria-label={name} src={mediaPath} preload="metadata" playsInline controls={revealed} onError={() => setUnavailable(true)} />
          {!revealed && <button type="button" className={styles.reveal} onClick={reveal} aria-label={zh ? '点开揭晓' : 'Tap to reveal'}>
            <span className={styles.revealBtn}><Play aria-hidden="true" /></span>
            <span className={styles.revealText}>{zh ? '点开揭晓 👀' : 'Tap to reveal 👀'}</span>
          </button>}
        </div>}
      {!unavailable && <div className={styles.tools}><a href={mediaPath + '?download=1'} download>
        <Download aria-hidden="true" size={16} className="mr-2 inline"/>{zh ? '下载原片' : 'Download original'}
      </a></div>}
    </div>
    <section className={styles.story}>
      {pranked && <p className={styles.sub}>{zh ? '来自朋友的 ViralReel 整蛊' : 'A ViralReel prank from a friend'}</p>}
      <h1>{pranked ? caption : name}</h1>
      <p>{pranked
        ? (zh ? '看完了？轮到你了——上传你们俩的照片，把 TA 也安排进下一个梗，反击才是这个梗的正确打开方式。'
             : 'Watched it? Your turn — upload photos of you both and cast them into the next meme. Pranking back is how this trend works.')
        : (zh ? '这段梗视频是在 ViralReel.app 上用模板做的。熟悉的热门桥段，换个主角就有了新的笑点。点开同款模板，上传照片，你也能当一回主角。'
             : 'Made on ViralReel.app, this clip puts a new face in a familiar meme. Try the same template with your own photos and see how the scene plays out with you in it.')}</p>
      <a className={styles.cta} href={cta} onClick={(event) => followTemplate(event, pranked ? 'revenge_cta_click' : 'share_cta_click')}>{pranked ? (zh ? '轮到你了——做一条反击回去' : 'Your turn — prank them back') : (zh ? '用我的照片做一个' : 'Make my own')} <ArrowUpRight size={17}/></a>
    </section>
    {!unavailable && <section className={styles.visitorPanel}>
        <h2 className={styles.title}>{pranked ? (zh ? '转发回去，让 TA 也当一次主角' : 'Send it back — cast them too') : (zh ? '把这段视频发给朋友' : 'Share this clip with friends')}</h2>
        <ShareActions id={id} url={url} copy={copy} zh={zh} visitor />
    </section>}
  </div>;
}
