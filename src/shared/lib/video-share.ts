export const SHARE_COOKIE = 'mr_share';
export const SHARE_MAX_AGE = 30 * 24 * 60 * 60;
export const shareChannels = ['cp', 'sms', 'more', 'wa', 'x', 'fb', 'th'] as const;
export type ShareChannel = (typeof shareChannels)[number];
export type VisitChannel = ShareChannel | 'direct';

const alphabet = 'abcdefghijklmnopqrstuvwxyz234567';

export function createShareId() {
  return Array.from(crypto.getRandomValues(new Uint8Array(12)), (byte) => alphabet[byte & 31]).join('');
}

export const isShareId = (id: string) => /^[a-z2-7]{12}$/.test(id);

export function shareChannel(value: unknown): VisitChannel {
  return shareChannels.find((channel) => channel === value) ?? 'direct';
}

export function sharePagePath(id: string, locale: string) {
  return (locale === 'zh' ? '/zh' : '') + '/v/' + id;
}

export function templatePath(value: unknown) {
  if (typeof value !== 'string' || !value || value.length > 180) return '';
  const path = value.replace(/^\/zh(?=\/|$)/, '') || '/';
  if (!/^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)?)?$/.test(path)) return '';
  const [section] = path.slice(1).split('/');
  if (['v', 'api', 'admin', 'activity', 'settings', 'sign-in', 'sign-up', 'auth', 'checkout', 'credits', 'pricing', 'subscribe', 'oauth', 'chat'].includes(section)) return '';
  return path;
}

export function shareCopy(name: string, zh: boolean, caption?: string) {
  if (caption) return caption;
  if (zh) return name ? '我在 ViralReel 做了一个有趣的「' + name + '」视频 😂 来看看，也用你的照片做一个 👇' : '我在 ViralReel 做了一个有趣的梗视频 😂 来看看，也用你的照片做一个 👇';
  return "I made a fun " + (name ? name + ' video' : 'meme video') + " on ViralReel 😂 Watch it, then make your own with your photo 👇";
}

// The prank/nominate caption the creator picks before sharing. It headlines
// the share card (OG title) and the landing page, so it must stay short,
// single-line and free of control characters.
export const SHARE_CAPTION_MAX = 140;

export function sanitizeShareCaption(value: unknown) {
  if (typeof value !== 'string') return '';
  const cleaned = value.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
  return cleaned.slice(0, SHARE_CAPTION_MAX);
}

// Default caption presets shown in the generator. Tone: prank + humor
// (product decision 2026-12-28); the first one auto-applies so every shared
// link carries an emotional hook even when the creator just clicks through.
export function shareCaptionPresets(zh: boolean) {
  return zh
    ? ['我发誓视频里那个人跟你长得一模一样 😂', '全网都在玩这个梗，我第一个想到的就是你', '你绝对猜不到我给你安排了什么角色……']
    : ["Why does the guy in this look EXACTLY like you 😂", "Everyone's doing this trend — you came to mind first", "You'll never guess which role I cast you as…"];
}

type RecordOptions = Record<string, unknown>;

function parseOptions(raw: string | null): RecordOptions | null {
  try {
    const parsed = JSON.parse(raw ?? 'null');
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function addShareFamily(raw: string | null, family: string) {
  const options = parseOptions(raw);
  return family && options ? JSON.stringify({ ...options, template_family: family }) : raw;
}

export function readShareOptions(raw: string | null) {
  const options = parseOptions(raw);
  return {
    family: typeof options?.template_family === 'string' && /^[a-z0-9_]{1,64}$/.test(options.template_family) ? options.template_family : '',
    aspectRatio: typeof options?.aspect_ratio === 'string' && /^(?:1:1|9:16|16:9|4:3|3:4)$/.test(options.aspect_ratio) ? options.aspect_ratio : '',
  };
}

export function publicTaskOptions(raw: string | null) {
  const options = parseOptions(raw);
  if (!options || !Object.hasOwn(options, 'template_family')) return raw;
  delete options.template_family;
  return JSON.stringify(options);
}

function videoUrls(raw: string | null) {
  const data = parseOptions(raw);
  const output = data?.videos ?? data?.output ?? data?.video ?? data?.data ?? [];
  return (Array.isArray(output) ? output : [output]).map((file) =>
    typeof file === 'string' ? file : file?.url ?? file?.uri ?? file?.videoUrl ?? file?.src
  );
}

export function shareVideoSource(
  task: { provider: string; taskInfo: string | null; taskResult: string | null },
  configs: Record<string, string>
): URL | null {
  const candidate = [...videoUrls(task.taskInfo), ...videoUrls(task.taskResult)].find(
    (value) => typeof value === 'string' && /^https?:\/\//.test(value)
  );
  if (!candidate) return null;
  try {
    const url = new URL(candidate);
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
    if (task.provider === 'fal' && (url.hostname === 'fal.media' || url.hostname.endsWith('.fal.media')) && url.pathname.startsWith('/files/')) return url;
    if (task.provider === 'replicate' && (url.hostname === 'replicate.delivery' || url.hostname.endsWith('.replicate.delivery'))) return url;
    const storage = [configs.r2_domain, configs.s3_domain].flatMap((value) => {
      try { return [new URL(value).origin]; } catch { return []; }
    });
    return storage.includes(url.origin) ? url : null;
  } catch {
    return null;
  }
}

export function shareRange(range: string | null) {
  return range && /^bytes=(?:\d+-\d*|-\d+)$/.test(range) ? range : null;
}
