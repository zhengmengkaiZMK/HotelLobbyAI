'use server';

import { and, eq } from 'drizzle-orm';

import { videoShare } from '@/config/db/schema';
import { db } from '@/core/db';
import { isShareId } from '@/shared/lib/video-share';
import { getUserInfo } from '@/shared/models/user';

export async function revokePublicVideo(id: string) {
  try {
    if (!isShareId(id)) return false;
    const user = await getUserInfo();
    if (!user) return false;
    const rows = await db().update(videoShare).set({ enabled: false, updatedAt: new Date() })
      .where(and(eq(videoShare.id, id), eq(videoShare.userId, user.id))).returning({ id: videoShare.id });
    return rows.length === 1;
  } catch {
    return false;
  }
}
