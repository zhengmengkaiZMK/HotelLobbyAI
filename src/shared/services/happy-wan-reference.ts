import { envConfigs } from '@/config';

// The caller may select an existing family sample. Only read URLs saved by
// the administrator, including legacy families with one reference video.
export async function getHappyWanReferenceSeconds(
  configs: Record<string, string>, family: string, videoUrl: string
) {
  if (!/^[a-z0-9_]{1,64}$/.test(family) || !videoUrl) {
    throw new Error('Select a configured template reference video');
  }
  const keys = [
    `viral_family_reference_video_${family}`,
    ...Array.from({ length: 12 }, (_, i) => `viral_family_video_${i + 1}_${family}`),
  ];
  if (!keys.some((key) => configs[key]?.trim() === videoUrl)) {
    throw new Error('The template reference video has changed. Reload the generator.');
  }
  const url = new URL(videoUrl);
  const origins = [envConfigs.app_url, configs.r2_domain, configs.s3_domain, configs.r2_endpoint, configs.s3_endpoint]
    .filter(Boolean).map((value) => new URL(value).origin);
  if (url.protocol !== 'https:' || url.username || url.password || !origins.includes(url.origin)) {
    throw new Error('Reference video must use a configured HTTPS domain');
  }
  const { Input, MP4, QTFF, WEBM, UrlSource } = await import('mediabunny');
  const source = new UrlSource(url, {
    // Workers supports manual redirects. UrlSource rejects non-2xx responses,
    // so the reader stays on the validated storage URL.
    requestInit: { redirect: 'manual' },
    maxCacheSize: 2 * 1024 * 1024,
    getRetryDelay: () => null,
  });
  const input = new Input({ formats: [MP4, QTFF, WEBM], source });
  const timeout = setTimeout(() => input.dispose(), 15000);
  try {
    if (await source.getSize() > 100_000_000) throw new Error('Reference video exceeds 100 MB');
    if (!await input.getPrimaryVideoTrack()) throw new Error('Reference file has no video track');
    const seconds = await input.computeDuration();
    if (!Number.isFinite(seconds) || seconds < 2 || seconds > 45) {
      throw new Error('Happy-Wan reference videos must be 2 to 45 seconds long');
    }
    return seconds;
  } finally {
    clearTimeout(timeout);
    input.dispose();
  }
}
