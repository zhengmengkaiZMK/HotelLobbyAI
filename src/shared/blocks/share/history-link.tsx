'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';

import { sharePagePath } from '@/shared/lib/video-share';
import { revokePublicVideo } from './revoke-action';

export function HistoryLink({ id }: { id: string }) {
  const locale = useLocale();
  const zh = locale === 'zh';
  const [state, setState] = useState<'ready' | 'busy' | 'closed' | 'error'>('ready');
  async function close() {
    setState('busy');
    try { setState(await revokePublicVideo(id) ? 'closed' : 'error'); }
    catch { setState('error'); }
  }
  return <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
    {state === 'closed' ? <span role="status">{zh ? '公开链接已关闭' : 'Public link turned off'}</span> : <>
      <a className="underline" href={sharePagePath(id, locale)}>{zh ? '查看公开页' : 'View public page'}</a>
      <button type="button" className="rounded-md border px-3 py-2" onClick={close} disabled={state === 'busy'}>
        {zh ? '关闭公开链接' : 'Turn off public link'}
      </button>
      {state === 'error' && <span role="alert">{zh ? '关闭失败，请重试。' : 'Could not turn off the link. Please retry.'}</span>}
    </>}
  </div>;
}
