'use client';

import { useEffect, useRef, useState } from 'react';

import { ShareActions } from './share-actions';
import { sendShareEvent } from './share-events';
import styles from './sharing.module.css';
import { sanitizeShareCaption, shareCaptionPresets } from '@/shared/lib/video-share';

type ShareInfo = { id: string; url: string; enabled: boolean; copy: string; caption: string };
type Props = { taskId: string; path: string; family: string; name: string; zh: boolean };

function readShare(
  { taskId, path, family, name, zh }: Props,
  options: { enabled?: boolean; caption?: string; signal?: AbortSignal } = {}
): Promise<ShareInfo | null> {
  return fetch('/api/share/open', {
    method: 'POST', signal: options.signal,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ taskId, path, family, name, locale: zh ? 'zh' : 'en', enabled: options.enabled, caption: options.caption }),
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
  const [custom, setCustom] = useState('');
  const [presetIdx, setPresetIdx] = useState(-1);
  const current = useRef<AbortController | null>(null);
  const presets = shareCaptionPresets(zh);
  useEffect(() => {
    const controller = new AbortController();
    current.current = controller;
    setInfo(null);
    setBusy(false);
    setPresetIdx(-1);
    setCustom('');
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

  // Every shared link deserves an emotional hook: when the record has no
  // caption yet, auto-apply the prank preset so the WhatsApp/X preview card
  // teases instead of describing (product decision 2026-12-28).
  useEffect(() => {
    if (info && !info.caption && !busy) {
      setPresetIdx(0);
      apply(presets[0], 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [info?.id]);

  async function apply(caption: string, idx: number) {
    const signal = current.current?.signal;
    setBusy(true);
    const updated = await readShare(props, { caption, signal });
    if (signal?.aborted) return;
    if (updated) setInfo(updated);
    setBusy(false);
    void sendShareEvent(updated?.id ?? taskId, 'cp', 'caption_pick');
  }

  function pickPreset(idx: number) {
    if (busy || presetIdx === idx) return;
    setPresetIdx(idx);
    setCustom('');
    void apply(presets[idx], idx);
  }

  function pickCustom() {
    const caption = sanitizeShareCaption(custom);
    if (busy || !caption || caption === info?.caption) return;
    setPresetIdx(-1);
    void apply(caption, -1);
  }

  if (!info) return null;
  const share = info;

  return (
    <section className={styles.panel} aria-label={zh ? '分享视频' : 'Share video'}>
      <h3 className={styles.title}>{zh ? '把朋友安排进这个梗 😈' : 'Cast a friend into this meme 😈'}</h3>
      <p className={styles.lead}>{zh ? '选一句开场白，聊天软件里点开链接之前就先笑出声。' : 'Pick a caption — it shows up in the chat preview before they even tap.'}</p>
      <div className={styles.chips} role="radiogroup" aria-label={zh ? '分享开场白' : 'Share caption'}>
        {presets.map((preset, idx) => (
          <button key={idx} type="button" role="radio" aria-checked={presetIdx === idx} disabled={busy}
            className={presetIdx === idx ? styles.chipOn : styles.chip} onClick={() => pickPreset(idx)}>{preset}</button>
        ))}
      </div>
      <div className={styles.customRow}>
        <input type="text" maxLength={140} value={custom} placeholder={zh ? '或者自己写一句…' : 'Or write your own…'}
          onChange={(event) => setCustom(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') pickCustom(); }} />
        <button type="button" disabled={busy || !sanitizeShareCaption(custom)} onClick={pickCustom}>{zh ? '用这句' : 'Use'}</button>
      </div>
      {info.enabled ? <>
        <ShareActions {...share} zh={zh} />
        <p className={styles.lead}>{zh ? '发给那个朋友——整蛊效果最好 🎬' : 'Send it to that friend — maximum prank value 🎬'}</p>
        <p className={styles.revoke}>{zh ? '不想公开了？到' : 'Changed your mind? Revoke the link in '}
          <a href={(zh ? '/zh' : '') + '/activity/ai-tasks'}>{zh ? '生成记录' : 'My generations'}</a>{zh ? '里关闭公开链接。' : '.'}</p>
      </> : <>
        <button type="button" disabled={busy} className={styles.cta} onClick={() => void enable()}>{zh ? '创建公开分享链接' : 'Create public share link'}</button>
        <p className={styles.note}>{zh ? '有链接的人可以观看并下载此视频。' : 'Anyone with the link can watch and download this video.'}</p>
      </>}
    </section>
  );

  async function enable() {
    const signal = current.current?.signal;
    setBusy(true);
    const updated = await readShare(props, { enabled: true, signal });
    if (signal?.aborted) return;
    setInfo(updated);
    setBusy(false);
  }
}
