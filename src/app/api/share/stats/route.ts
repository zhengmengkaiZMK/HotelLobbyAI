import { PERMISSIONS } from '@/core/rbac';
import { shareReportRange, shareStatColumns } from '@/shared/lib/share-report';
import { shareChannel } from '@/shared/lib/video-share';
import { getUserInfo } from '@/shared/models/user';
import { shareStats } from '@/shared/models/video-share';
import { hasPermission } from '@/shared/services/rbac';

export const dynamic = 'force-dynamic';

const privateHeaders = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' };

export async function GET(request: Request) {
  try {
    const user = await getUserInfo();
    if (!user || !(await hasPermission(user.id, PERMISSIONS.ADMIN_ACCESS)) || !(await hasPermission(user.id, PERMISSIONS.AITASKS_READ))) {
      return new Response(null, { status: 403, headers: privateHeaders });
    }

    const query = new URL(request.url).searchParams;
    const range = shareReportRange(query.get('start') ?? undefined, query.get('end') ?? undefined);
    const rows = await shareStats(range.from, range.until);
    const csv = [shareStatColumns.join(','), ...rows.map((row) => [
      row.day, shareChannel(row.channel), row.clicks, row.views, row.ctas, row.signups, row.generates, row.purchases,
    ].join(','))].join('\r\n');
    return new Response(csv, {
      headers: {
        ...privateHeaders,
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="viralreel-sharing-' + range.start + '-' + range.end + '.csv"',
      },
    });
  } catch {
    return new Response(null, { status: 503, headers: privateHeaders });
  }
}
