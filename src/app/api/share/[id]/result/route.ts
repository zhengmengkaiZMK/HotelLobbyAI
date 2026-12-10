import { getAllConfigs } from '@/shared/models/config';
import { getUserInfo } from '@/shared/models/user';
import { loadOwnerShare } from '@/shared/models/video-share';
import { isShareId, shareVideoSource, templatePath } from '@/shared/lib/video-share';

export const dynamic = 'force-dynamic';

const headers = {
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex, nofollow',
};

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const path = templatePath(new URL(request.url).searchParams.get('path'));
  if (!isShareId(id) || !path) return new Response(null, { status: 404, headers });

  const user = await getUserInfo();
  if (!user) return new Response(null, { status: 401, headers });

  const share = await loadOwnerShare(id, user.id);
  if (!share || share.templateSlug !== path) return new Response(null, { status: 404, headers });

  const source = shareVideoSource(share.task, await getAllConfigs());
  if (!source) return new Response(null, { status: 404, headers });

  return Response.json({ taskId: share.task.id, videoUrl: source.href }, { headers });
}
