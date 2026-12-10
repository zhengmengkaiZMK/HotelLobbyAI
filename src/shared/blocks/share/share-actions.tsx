'use client';

import { useState } from 'react';
import { Link2, MessageCircle, Share2 } from 'lucide-react';
import { FaFacebookF, FaThreads, FaWhatsapp, FaXTwitter } from 'react-icons/fa6';

import type { ShareChannel } from '@/shared/lib/video-share';
import { sendShareEvent } from './share-events';
import styles from './sharing.module.css';

export function ShareActions({ id, url, copy, zh, visitor = false }: {
  id: string; url: string; copy: string; zh: boolean; visitor?: boolean;
}) {
  const [status, setStatus] = useState('');
  function link(s: ShareChannel) {
    const target = new URL(url);
    target.searchParams.set('s', s);
    return target.href;
  }
  function track(s: ShareChannel) {
    setStatus('');
    void sendShareEvent(id, s, visitor ? 'reshare_click' : 'share_click');
  }
  async function action(s: 'cp' | 'more') {
    track(s);
    try {
      if (s === 'more' && navigator.share) {
        await navigator.share({ text: copy, url: link(s) });
      } else {
        await navigator.clipboard.writeText(s === 'cp' ? link(s) : copy + '\n' + link(s));
        setStatus(zh ? '已复制，可粘贴发送。' : 'Copied and ready to paste.');
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) setStatus(link(s));
    }
  }
  function facebook() {
    track('fb');
    void navigator.clipboard?.writeText(copy).then(
      () => setStatus(zh ? '分享文案已复制，可粘贴到 Facebook。' : 'Caption copied to paste into Facebook.'),
      () => {}
    );
  }
  const caption = (s: ShareChannel) => encodeURIComponent(copy + '\n' + link(s));
  return <div className={styles.actions}>
    <div className={styles.utility}>
      <button type="button" onClick={() => void action('cp')}><Link2/>{zh ? '复制链接' : 'Copy link'}</button>
      <a href={'sms:?body=' + caption('sms')} onClick={event => {
        track('sms');
        if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) event.currentTarget.href = 'sms:&body=' + caption('sms');
      }}><MessageCircle/>{zh ? '短信' : 'Messages'}</a>
      <button type="button" onClick={() => void action('more')}><Share2/>{zh ? '更多分享' : 'More options'}</button>
    </div>
    <div className={styles.social}>
      <a className={styles.wa} target="_blank" rel="noopener noreferrer" href={'https://wa.me/?text=' + caption('wa')} onClick={() => track('wa')}><FaWhatsapp/>WhatsApp</a>
      <a className={styles.x} target="_blank" rel="noopener noreferrer" href={'https://twitter.com/intent/tweet?' + new URLSearchParams({ text: copy, url: link('x') })} onClick={() => track('x')}><FaXTwitter/>X</a>
      <a className={styles.fb} target="_blank" rel="noopener noreferrer" href={'https://www.facebook.com/sharer/sharer.php?' + new URLSearchParams({ u: link('fb'), quote: copy })} onClick={facebook}><FaFacebookF/>Facebook</a>
      <a className={styles.th} target="_blank" rel="noopener noreferrer" href={'https://www.threads.net/intent/post?text=' + caption('th')} onClick={() => track('th')}><FaThreads/>Threads</a>
    </div>
    {status && <p role="status" className={styles.note}>{status}</p>}
  </div>;
}
