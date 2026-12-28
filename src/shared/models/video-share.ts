import { createHmac, timingSafeEqual } from 'node:crypto';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { and, eq, gte, inArray, lt, sql } from 'drizzle-orm';

import { envConfigs } from '@/config';
import { aiTask, order, shareEvent, videoShare } from '@/config/db/schema';
import { db } from '@/core/db';
import type { ShareStatRow } from '@/shared/lib/share-report';
import { getUuid } from '@/shared/lib/hash';
import {
  createShareId, isShareId, readShareOptions, shareChannel, SHARE_MAX_AGE,
  type VisitChannel,
} from '@/shared/lib/video-share';

type ShareTask = Pick<typeof aiTask.$inferSelect, 'id' | 'userId' | 'mediaType' | 'status' | 'options'> & {
  deletedAt?: Date | null;
};
type Share = typeof videoShare.$inferSelect;
type Attribution = { shareId: string; visitorId: string; channel: VisitChannel; firstSeen: number };

export function sharingEnabled() {
  return process.env.VIRALREEL_VIDEO_SHARING !== 'false';
}

export async function safeShareWork(work: () => Promise<unknown>) {
  if (!sharingEnabled()) return;
  try {
    await work();
  } catch {
    // Sharing is independent of generation, account creation, and payments.
    console.warn('ViralReel sharing side effect skipped');
  }
}

export async function scheduleShareWork(work: () => Promise<unknown>) {
  if (!sharingEnabled()) return;
  let ctx: { waitUntil(promise: Promise<unknown>): void } | undefined;
  try { ctx = getCloudflareContext().ctx; } catch { /* local Next runtime */ }
  const operation = safeShareWork(work);
  if (ctx) {
    try { ctx.waitUntil(operation); } catch { await operation; }
  } else await operation;
}

function sign(value: string) {
  return createHmac('sha256', envConfigs.auth_secret).update(value).digest('base64url');
}

export function encodeAttribution(value: Attribution) {
  if (!envConfigs.auth_secret) return '';
  const payload = ['v1', value.shareId, value.visitorId, value.channel, value.firstSeen].join('.');
  return payload + '.' + sign(payload);
}

export function decodeAttribution(raw: string | undefined, now = Date.now()): Attribution | null {
  if (!raw || raw.length > 140 || !envConfigs.auth_secret) return null;
  const [version, shareId, visitorId, channel, timestamp, signature, extra] = raw.split('.');
  if (extra !== undefined || version !== 'v1' || !isShareId(shareId ?? '') || !isShareId(visitorId ?? '') ||
      shareChannel(channel) !== channel || !/^\d{13}$/.test(timestamp ?? '') || !/^[a-zA-Z0-9_-]{43}$/.test(signature ?? '')) return null;
  const firstSeen = Number(timestamp);
  if (firstSeen > now || now - firstSeen >= SHARE_MAX_AGE * 1000) return null;
  const expected = sign(raw.slice(0, raw.lastIndexOf('.')));
  if (!timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;
  return { shareId, visitorId, channel: shareChannel(channel), firstSeen };
}

export async function prepareVideoShare(task: ShareTask, hint?: { family: string; name: string; path: string; caption?: string }) {
  if (task.mediaType !== 'video' || task.status !== 'success' || task.deletedAt) return null;
  const { family, aspectRatio } = readShareOptions(task.options);
  if (!family && !hint) return null;
  if (family && hint && family !== hint.family) return null;

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const [created] = await db().insert(videoShare).values({
      id: createShareId(),
      taskId: task.id,
      userId: task.userId,
      templateId: family || hint?.family || '',
      templateName: hint?.name ?? '',
      templateSlug: hint?.path ?? '',
      aspectRatio,
      caption: hint?.caption ?? '',
      // Share links are enabled as soon as the share record is created so the
      // generator can show the platform share buttons right after a video
      // finishes (product decision 2026-12-18: no explicit "create link"
      // click). The owner can still revoke via My generations; revoked
      // (existing disabled) records are never re-enabled by this default.
      enabled: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    }).onConflictDoNothing().returning();
    if (created) return created;
    const [existing] = await db().select().from(videoShare).where(eq(videoShare.taskId, task.id)).limit(1);
    if (!existing) continue;
    if (existing.userId !== task.userId) return null;
    if (!hint || existing.templateSlug) return existing;
    const [updated] = await db().update(videoShare)
      .set({ templateName: hint.name, templateSlug: hint.path, updatedAt: new Date() })
      .where(and(eq(videoShare.id, existing.id), eq(videoShare.templateSlug, ''))).returning();
    if (updated) return updated;
  }
  return null;
}

export async function setVideoShareEnabled(share: Share, enabled: boolean) {
  const [updated] = await db().update(videoShare).set({ enabled, updatedAt: new Date() })
    .where(and(eq(videoShare.id, share.id), eq(videoShare.userId, share.userId))).returning();
  return updated ?? null;
}

// Persist the prank/nominate caption the creator picked in the generator.
// Called on every share-open request that carries a caption, so switching
// presets before sharing updates the OG title and the landing page headline.
export async function setVideoShareCaption(share: Share, caption: string) {
  if (!caption || caption === share.caption) return share;
  const [updated] = await db().update(videoShare).set({ caption, updatedAt: new Date() })
    .where(and(eq(videoShare.id, share.id), eq(videoShare.userId, share.userId))).returning();
  return updated ?? share;
}

async function loadShare(id: string, ownerId?: string) {
  if (!sharingEnabled() || !isShareId(id)) return null;
  try {
    const [result] = await db().select({
      id: videoShare.id,
      userId: videoShare.userId,
      templateName: videoShare.templateName,
      templateSlug: videoShare.templateSlug,
      templateId: videoShare.templateId,
      aspectRatio: videoShare.aspectRatio,
      caption: videoShare.caption,
      task: aiTask,
    }).from(videoShare).innerJoin(aiTask,
      and(eq(videoShare.taskId, aiTask.id), eq(videoShare.userId, aiTask.userId))
    ).where(and(eq(videoShare.id, id), ownerId ? eq(videoShare.userId, ownerId) : eq(videoShare.enabled, true), eq(aiTask.status, 'success'), eq(aiTask.mediaType, 'video'))).limit(1);
    return result?.templateSlug && !result.task.deletedAt ? result : null;
  } catch {
    return null;
  }
}

export function loadPublicShare(id: string) {
  return loadShare(id);
}

export function loadOwnerShare(id: string, ownerId: string) {
  return loadShare(id, ownerId);
}

type ShareEvent = 'reshare_click' | 'share_click' | 'share_page_view' | 'share_cta_click' | 'signup_from_share' |
  'generate_from_share' | 'purchase_from_share' | 'checkout_from_share';

export async function recordShareEvent(input: {
  id?: string; shareId: string; channel: VisitChannel; event: ShareEvent;
  visitorId?: string; userId?: string; templateId?: string; credits?: number; amount?: number;
}) {
  await db().insert(shareEvent).values({ ...input, id: input.id ?? getUuid(), createdAt: new Date() }).onConflictDoNothing();
}

export async function recordAttributedEvent(
  cookie: string | undefined, event: 'signup_from_share' | 'generate_from_share' | 'checkout_from_share',
  key: string, userId: string, credits = 0
) {
  const attribution = decodeAttribution(cookie);
  if (!attribution) return;
  const { shareId, channel, visitorId } = attribution;
  await recordShareEvent({ shareId, channel, visitorId, id: event + ':' + key, event, userId, credits });
}

export async function recordSharePurchase(orderNo: string, userId: string) {
  const [row] = await db().select({ source: shareEvent, amount: order.paymentAmount, quotedAmount: order.amount })
    .from(shareEvent)
    .innerJoin(order, and(eq(order.orderNo, orderNo), eq(order.userId, userId), eq(order.status, 'paid')))
    .where(and(eq(shareEvent.id, 'checkout_from_share:' + orderNo), eq(shareEvent.userId, userId))).limit(1);
  if (!row) return;
  await recordShareEvent({
    id: 'purchase_from_share:' + orderNo,
    event: 'purchase_from_share',
    shareId: row.source.shareId,
    channel: shareChannel(row.source.channel),
    visitorId: row.source.visitorId,
    userId,
    amount: row.amount ?? row.quotedAmount,
  });
}

export async function shareStats(from: Date, until: Date): Promise<ShareStatRow[]> {
  const day = sql<string>`date(${shareEvent.createdAt} / 1000, 'unixepoch', '+8 hours')`;
  const count = (event: ShareEvent) => sql<number>`sum(case when ${shareEvent.event} = ${event} then 1 else 0 end)`;
  return db().select({
    day, channel: shareEvent.channel,
    clicks: sql<number>`${count('share_click')} + ${count('reshare_click')}`, views: count('share_page_view'), ctas: count('share_cta_click'),
    signups: count('signup_from_share'), generates: count('generate_from_share'), purchases: count('purchase_from_share'),
  }).from(shareEvent)
    .where(and(gte(shareEvent.createdAt, from), lt(shareEvent.createdAt, until), sql`${shareEvent.event} <> 'checkout_from_share'`))
    .groupBy(day, shareEvent.channel).orderBy(sql`${day} desc`, shareEvent.channel);
}


export async function activeShareIds(userId: string, taskIds: string[]) {
  const links = new Map<string, string>();
  if (!taskIds.length) return links;
  try {
    const rows = await db().select({ taskId: videoShare.taskId, id: videoShare.id })
      .from(videoShare).where(and(eq(videoShare.userId, userId), eq(videoShare.enabled, true), inArray(videoShare.taskId, taskIds)));
    for (const row of rows) links.set(row.taskId, row.id);
  } catch {
    // Existing history remains accessible before the sharing migration is applied.
  }
  return links;
}
