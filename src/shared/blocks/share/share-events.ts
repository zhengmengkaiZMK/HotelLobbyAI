import type { VisitChannel } from '@/shared/lib/video-share';

export async function sendShareEvent(
  id: string, channel: VisitChannel,
  event: 'reshare_click' | 'share_click' | 'share_page_view' | 'share_cta_click' | 'caption_pick' | 'share_reveal_click' | 'revenge_cta_click',
  signal?: AbortSignal
) {
  try {
    await fetch('/api/share/event', { method: 'POST', keepalive: true, signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, channel, event }),
    });
  } catch {
    // The user's action still completes when reporting is unavailable.
  }
}
