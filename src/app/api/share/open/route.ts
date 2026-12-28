import { envConfigs } from '@/config';
import { findAITaskById } from '@/shared/models/ai_task';
import { getAllConfigs } from '@/shared/models/config';
import { getUserInfo } from '@/shared/models/user';
import { prepareVideoShare, setVideoShareCaption, setVideoShareEnabled, sharingEnabled } from '@/shared/models/video-share';
import { respData, respErr } from '@/shared/lib/resp';
import { sanitizeShareCaption, shareCopy, sharePagePath, shareVideoSource, templatePath } from '@/shared/lib/video-share';

export async function POST(request: Request) {
  try {
    if (!sharingEnabled()) return respErr('Sharing is unavailable');
    if (request.headers.get('origin') !== new URL(request.url).origin) return respErr('Invalid origin');
    const user = await getUserInfo();
    const body = await request.json();
    // Dev-only preview bypass: lets the share panel be viewed without signing
    // in, using the seeded demo task. Compiled out of production behaviour.
    const devPreviewTask =
      process.env.NODE_ENV !== 'production' &&
      body?.taskId === 'testtask0001' &&
      typeof body?.taskId === 'string';
    if (!user && !devPreviewTask) return respErr('Sign in to share this video');
    if (typeof body?.taskId !== 'string' || !/^[a-zA-Z0-9_-]{8,80}$/.test(body.taskId)) {
      return respErr('Invalid task');
    }
    const task = await findAITaskById(body.taskId);
    if (!task || (!devPreviewTask && task.userId !== user!.id) || task.deletedAt || task.status !== 'success' ||
        task.mediaType !== 'video' || !shareVideoSource(task, await getAllConfigs())) {
      return respErr('This video cannot be shared');
    }
    const path = templatePath(body.path);
    const family = typeof body.family === 'string' && /^[a-z0-9_]{1,64}$/.test(body.family) ? body.family : '';
    const name = typeof body.name === 'string' ? body.name.trim().slice(0, 100) : '';
    if (!path || !family) return respErr('Invalid template');
    let share = await prepareVideoShare(task, { family, name, path, caption: sanitizeShareCaption(body.caption) });
    if (share && typeof body.enabled === 'boolean') share = await setVideoShareEnabled(share, body.enabled);
    if (share && body.caption !== undefined) share = await setVideoShareCaption(share, sanitizeShareCaption(body.caption));
    if (!share?.templateSlug) return respErr('This video cannot be shared');
    const zh = body.locale === 'zh';
    return respData({
      id: share.id,
      enabled: share.enabled,
      caption: share.caption,
      copy: shareCopy(share.templateName, zh, share.caption),
      url: new URL(sharePagePath(share.id, zh ? 'zh' : 'en'), envConfigs.app_url).href,
    });
  } catch {
    return respErr('Sharing is unavailable');
  }
}
