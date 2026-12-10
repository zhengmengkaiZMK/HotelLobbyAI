import { shareRange, shareVideoSource } from '@/shared/lib/video-share';
import { getAllConfigs } from '@/shared/models/config';
import { loadPublicShare } from '@/shared/models/video-share';

export const dynamic = 'force-dynamic';

const privateHeaders = {
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
};

async function media(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const unavailable = (status: number) => new Response(null, { status, headers: privateHeaders });
  try {
    const share = await loadPublicShare(id);
    if (!share) return unavailable(404);
    const source = shareVideoSource(share.task, await getAllConfigs());
    if (!source) return unavailable(404);

    const headers = new Headers();
    const range = shareRange(request.headers.get('Range'));
    if (range && request.method !== 'HEAD') headers.set('Range', range);
    const upstream = await fetch(source, { method: request.method, headers, redirect: 'manual', cache: 'no-store' });
    const resultHeaders = new Headers(privateHeaders);
    if (upstream.status === 416) {
      const contentRange = upstream.headers.get('Content-Range');
      if (contentRange) resultHeaders.set('Content-Range', contentRange);
      await upstream.body?.cancel();
      return new Response(null, { status: 416, headers: resultHeaders });
    }
    if (!upstream.ok) {
      await upstream.body?.cancel();
      return unavailable([401, 403, 404, 410].includes(upstream.status) ? 404 : 502);
    }
    const type = upstream.headers.get('Content-Type')?.split(';')[0] ?? '';
    if (!/^video\/(?:mp4|webm|quicktime|x-m4v)$/.test(type) && type !== 'application/octet-stream') {
      await upstream.body?.cancel();
      return unavailable(502);
    }
    resultHeaders.set('Content-Type', type === 'application/octet-stream' ? 'video/mp4' : type);
    for (const name of ['Content-Length', 'Content-Range', 'Accept-Ranges']) {
      const value = upstream.headers.get(name);
      if (value) resultHeaders.set(name, value);
    }
    if (new URL(request.url).searchParams.get('download') === '1') {
      const extension = type === 'video/webm' ? 'webm' : type === 'video/quicktime' ? 'mov' : 'mp4';
      const template = share.templateId.replace(/[^a-z0-9_-]/gi, '').slice(0, 64) || 'video';
      resultHeaders.set('Content-Disposition', 'attachment; filename="viralreel-' + template + '.' + extension + '"');
    }
    return new Response(request.method === 'HEAD' ? null : upstream.body, {
      status: upstream.status, headers: resultHeaders,
    });
  } catch {
    return unavailable(502);
  }
}

export { media as GET, media as HEAD };
