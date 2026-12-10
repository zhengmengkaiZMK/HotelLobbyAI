import { setRequestLocale } from 'next-intl/server';

import { PERMISSIONS, requirePermission } from '@/core/rbac';
import { Header, Main, MainHeader } from '@/shared/blocks/dashboard';
import { shareReportRange, shareStatColumns, type ShareStatRow } from '@/shared/lib/share-report';
import { shareChannel, type VisitChannel } from '@/shared/lib/video-share';
import { shareStats } from '@/shared/models/video-share';

export const dynamic = 'force-dynamic';

const channelNames: Record<VisitChannel, string> = {
  cp: 'Copy', sms: 'Messages', more: 'Share', wa: 'WhatsApp', x: 'X', fb: 'Facebook', th: 'Threads', direct: 'Direct',
};

export default async function ShareStatsPage({ params, searchParams }: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ start?: string; end?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requirePermission({ code: PERMISSIONS.AITASKS_READ, redirectUrl: '/admin/no-permission', locale });
  const zh = locale === 'zh';
  const title = zh ? '分享数据' : 'Sharing analytics';
  const query = await searchParams;
  const range = shareReportRange(query.start, query.end);
  let rows: ShareStatRow[] | null = null;
  try { rows = await shareStats(range.from, range.until); } catch { /* report is unavailable */ }
  const csv = '/api/share/stats?' + new URLSearchParams({ start: range.start, end: range.end });
  const headers = zh
    ? ['日期', '渠道', '分享点击', '访问', '制作同款', '注册', '生成', '购买']
    : ['Date', 'Channel', 'Share clicks', 'Visits', 'Make my own', 'Sign-ups', 'Generations', 'Purchases'];
  const inputStyle = 'rounded-md border bg-background px-3 py-2 text-sm';

  return <>
    <Header crumbs={[{ title: zh ? '后台' : 'Admin', url: '/admin' }, { title, is_active: true }]} />
    <Main>
      <MainHeader title={title} />
      <form method="get" className="mb-5 flex flex-wrap items-end gap-3">
        <label className="grid gap-1 text-sm">
          {zh ? '开始日期' : 'Start date'}
          <input className={inputStyle} type="date" name="start" defaultValue={range.start} required />
        </label>
        <label className="grid gap-1 text-sm">
          {zh ? '结束日期' : 'End date'}
          <input className={inputStyle} type="date" name="end" defaultValue={range.end} required />
        </label>
        <button className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          {zh ? '查看' : 'Apply'}
        </button>
        {rows && <a className={inputStyle} href={csv}>{zh ? '导出 CSV' : 'Export CSV'}</a>}
        <span className="mb-2 text-xs text-muted-foreground">{zh ? '日期按北京时间统计' : 'Dates use Asia/Shanghai'}</span>
      </form>
      {!rows || !rows.length ? (
        <p role="status" className="rounded-lg border p-5 text-sm text-muted-foreground">
          {rows ? (zh ? '该时段暂无分享数据。' : 'No sharing activity for these dates.') :
            (zh ? '分享数据暂时无法读取。' : 'Sharing analytics are temporarily unavailable.')}
        </p>
      ) : (
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted"><tr>{headers.map((label) => <th scope="col" className="whitespace-nowrap p-3" key={label}>{label}</th>)}</tr></thead>
            <tbody>{rows.map((row) => <tr key={row.day + row.channel} className="border-t">
              {shareStatColumns.map((column) => <td className="whitespace-nowrap p-3" key={column}>
                {column === 'channel' ? (zh && row.channel === 'direct' ? '直接访问' : channelNames[shareChannel(row.channel)]) : row[column]}
              </td>)}
            </tr>)}</tbody>
          </table>
        </div>
      )}
    </Main>
  </>;
}
