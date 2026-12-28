import { cookies } from 'next/headers';

import { createShareId, shareChannel, SHARE_COOKIE, SHARE_MAX_AGE } from '@/shared/lib/video-share';
import { getUserInfo } from '@/shared/models/user';
import { decodeAttribution, encodeAttribution, loadPublicShare, recordShareEvent } from '@/shared/models/video-share';

export async function POST(request: Request) {
  try {
    if (request.headers.get('origin') !== new URL(request.url).origin) {
      return new Response(null, { status: 403 });
    }
    const body = await request.json();
    const event = body?.event;
    if (typeof body?.id !== 'string' || (event !== 'reshare_click' && event !== 'share_click' && event !== 'share_page_view' && event !== 'share_cta_click' &&
        event !== 'caption_pick' && event !== 'share_reveal_click' && event !== 'revenge_cta_click')) {
      return new Response(null, { status: 400 });
    }
    const share = await loadPublicShare(body.id);
    if (!share) return new Response(null, { status: 404 });
    const channel = shareChannel(body.channel);
    if (event === 'caption_pick') {
      const user = await getUserInfo();
      if (!user || user.id !== share.userId) return new Response(null, { status: 403 });
      await recordShareEvent({ event, shareId: share.id, templateId: share.templateId, channel, userId: user.id });
    } else if (event === 'share_click') {
      const user = await getUserInfo();
      if (!user || user.id !== share.userId || channel === 'direct') return new Response(null, { status: 403 });
      await recordShareEvent({ event, shareId: share.id, templateId: share.templateId, channel, userId: user.id });
    } else if (event === 'reshare_click') {
      if (channel === 'direct') return new Response(null, { status: 400 });
      await recordShareEvent({ event, shareId: share.id, templateId: share.templateId, channel });
    } else {
      const jar = await cookies();
      const first = decodeAttribution(jar.get(SHARE_COOKIE)?.value);
      const visitorId = first?.visitorId ?? createShareId();
      if (!first) {
        const token = encodeAttribution({ shareId: share.id, channel, visitorId, firstSeen: Date.now() });
        if (token) jar.set(SHARE_COOKIE, token, {
          path: '/', maxAge: SHARE_MAX_AGE, httpOnly: true, sameSite: 'lax',
          secure: new URL(request.url).protocol === 'https:',
        });
      }
      await recordShareEvent({ event, shareId: share.id, templateId: share.templateId, channel, visitorId });
    }
    return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return new Response(null, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
}
