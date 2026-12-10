'use client';

import { useEffect, useRef, useState } from 'react';

import { ShareActions } from './share-actions';
import styles from './sharing.module.css';

type ShareInfo = { id: string; url: string; enabled: boolean; copy: string };
type Props = { taskId: string; path: string; family: string; name: string; zh: boolean };

function readShare(
  { taskId, path, family, name, zh }: Props,
  options: { enabled?: boolean; signal?: AbortSignal } = {}
): Promise<ShareInfo | null> {
  return fetch('/api/share/open', {
    method: 'POST', signal: options.signal,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ taskId, path, family, name, locale: zh ? 'zh' : 'en', enabled: options.enabled }),
  }).then(async (response) => {
    if (!response.ok) return null;
    const body = await response.json();
    return body.code === 0 && body.data?.id && body.data?.url ? body.data : null;
  }).catch(() => null);
}

export function ShareBar(props: Props) {
  const { taskId, path, family, name, zh } = props;
  const [info, setInfo] = useState<ShareInfo | null>(null);
  const [busy, setBusy] = useState(false);
  const current = useRef<AbortController | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    current.current = controller;
    setInfo(null);
    setBusy(false);
    function refresh() {
      void readShare({ taskId, path, family, name, zh }, { signal: controller.signal }).then((value) => {
        if (!controller.signal.aborted) setInfo(value);
      });
    }
    refresh();
    window.addEventListener('focus', refresh);
    return () => {
      controller.abort();
      window.removeEventListener('focus', refresh);
    };
  }, [taskId, path, family, name, zh]);

  if (!info) return null;
  const share = info;

  async function enable() {
    const signal = current.current?.signal;
    setBusy(true);
    const updated = await readShare(props, { enabled: true, signal });
    if (signal?.aborted) return;
    setInfo(updated);
    setBusy(false);
  }

  return (
    <section className={styles.panel} aria-label={zh ? '分享视频' : 'Share video'}>
      <h3 className={styles.title}>{zh ? '分享你的视频' : 'Share your video'}</h3>
      {info.enabled ? <>
        <ShareActions {...share} zh={zh} />
        <ol className={styles.guide}>
          <li>{zh ? '把这段视频发给朋友，或分享到你常用的社交平台。' : 'Send your video to a friend or share it on social media.'}</li>
          <li>{zh ? '选择对应的应用，在打开的窗口确认发送或发布。' : 'Choose an app, then confirm your message or post there.'}</li>
          <li>{zh ? '分享遇到问题？请联系 ' : 'Need help sharing? Email '}<a href="mailto:support@viralreel.app">support@viralreel.app</a>{zh ? '。' : '.'}</li>
          <li>{zh ? '想收回分享？到' : 'To turn off the public link, open '}<a href={(zh ? '/zh' : '') + '/activity/ai-tasks'}>{zh ? '个人生成记录' : 'My generations'}</a>{zh ? '，找到这条视频并关闭公开链接。' : ' and find this video.'}</li>
        </ol>
      </> : <>
        <button type="button" disabled={busy} className={styles.cta} onClick={() => void enable()}>
          {zh ? '创建公开分享链接' : 'Create public share link'}
        </button>
        <p className={styles.note}>{zh ? '有链接的人可以观看并下载此视频。' : 'Anyone with the link can watch and download this video.'}</p>
      </>}
    </section>
  );
}
