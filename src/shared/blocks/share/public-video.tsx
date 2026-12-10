'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';

import { ArrowUpRight, Download } from 'lucide-react';
import { ShareActions } from './share-actions';
import styles from './sharing.module.css';
import { shareChannel } from '@/shared/lib/video-share';
import { sendShareEvent } from './share-events';

export function PublicVideo({ id, templatePath, name, url, zh, channel: incoming }: {
  id: string; url: string; templatePath: string; name: string; zh: boolean; channel?: string;
}) {
  const channel = shareChannel(incoming);
  const [unavailable, setUnavailable] = useState(false);
  const view = useRef<Promise<void> | null>(null);
  const cta = templatePath + '?' + new URLSearchParams({ from: 'share', sid: id, s: channel });
  const mediaPath = '/api/share/' + id + '/media';

  useEffect(() => {
    view.current = sendShareEvent(id, channel, 'share_page_view');
  }, [id, channel]);

  function followTemplate(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      void sendShareEvent(id, channel, 'share_cta_click');
      return;
    }
    event.preventDefault();
    // A fast click can arrive while the initial visit is setting the first-touch cookie.
    const timeout = new Promise<void>((resolve) => setTimeout(resolve, 450));
    void Promise.race([(view.current ?? Promise.resolve()).then(
      () => sendShareEvent(id, channel, 'share_cta_click')
    ), timeout]).finally(() => window.location.assign(cta));
  }

  const copy = zh ? '来看看这条用 ViralReel 制作的「' + name + '」梗视频！你也可以用自己的照片做一个。' :
    'Watch this ' + name + ' video made on ViralReel, then try it with your own photo!';
  return <div className={styles.stage}>
    <div className={styles.film}>
      {unavailable ? <p role="status" className="p-6 text-white">{zh ? '此视频已无法观看。' : 'This video is no longer available.'}</p> :
        <video aria-label={name} src={mediaPath} preload="metadata" playsInline controls onError={() => setUnavailable(true)} />}
      {!unavailable && <div className={styles.tools}><a href={mediaPath + '?download=1'} download>
        <Download aria-hidden="true" size={16} className="mr-2 inline"/>{zh ? '下载原片' : 'Download original'}
      </a></div>}
    </div>
    <section className={styles.story}>
      <h1>{name}</h1>
      <p>{zh ? '这段梗视频是在 ViralReel.app 上用模板做的。熟悉的热门桥段，换个主角就有了新的笑点。点开同款模板，上传照片，你也能当一回主角。' :
        'Made on ViralReel.app, this clip puts a new face in a familiar meme. Try the same template with your own photos and see how the scene plays out with you in it.'}</p>
      <a className={styles.cta} href={cta} onClick={followTemplate}>{zh ? '用我的照片做一个' : 'Make my own'} <ArrowUpRight size={17}/></a>
    </section>
    {!unavailable && <section className={styles.visitorPanel}>
        <h2 className={styles.title}>{zh ? '把这段视频发给朋友' : 'Share this clip with friends'}</h2>
        <ShareActions id={id} url={url} copy={copy} zh={zh} visitor />
    </section>}
  </div>;
}
