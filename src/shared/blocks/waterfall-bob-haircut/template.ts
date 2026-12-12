import type { TemplateDef } from '../viral-home/templates';

export const bobFamily = 'waterfall_bob_haircut';
export const bobPath = '/waterfall-bob-haircut';
export const bobMedia = '/templates' + bobPath;
export const bobSampleSeconds = 5.033;
export const bobDuration = Math.round(bobSampleSeconds);
export const bobArticles = [
  'how-to-make-a-waterfall-bob-haircut-video',
  'why-the-waterfall-bob-haircut-went-viral',
] as const;

export const bobTemplate = {
  id: 'waterfall-bob-haircut',
  family: bobFamily,
  name: [
    'Waterfall Bob Haircut · Café window',
    'Waterfall Bob Haircut · 咖啡馆窗边',
  ],
  colors: ['#644230', '#eec59d'],
  slots: 1,
  images: [null],
  uploadHint: bobMedia + '-before.jpg',
  previewVideo: bobMedia + '.mp4',
  prompt:
    'Use Image 1 for the person and Video 1 for the framing and timing. Keep the face, expression, skin tone and natural hair color consistent. Start with the original hairstyle. In one steady vertical shot, let the ends lift to just above the shoulders and settle into a soft waterfall bob with a side part and loose S-shaped bends. Hold the finished style. Keep the light, clothing and background steady.',
} as const satisfies TemplateDef;
