import type { TemplateDef } from '@/shared/blocks/viral-home/templates';

export const gtaIntroPath = '/gta-6-intro';
export const gtaIntroFamily = 'gta6_intro';
export const gtaIntroDuration = 11;
export const gtaIntroSlots = 5;
export const gtaIntroMedia = '/templates/gta-6-intro';

export const gtaIntroArticleSlugs = [
  'how-to-make-a-gta-6-intro',
  'why-the-gta-6-intro-trend-went-viral',
] as const;

export const gtaIntroExample = {
  id: 'avengers',
  name: ['Avengers fan edit', '《复仇者联盟》版'],
  seconds: 11.3,
} as const;

export const gtaIntroGallery = [
  gtaIntroExample,
  { id: 'original', name: ['Original cut', '原始剪辑版'], seconds: 11.32 },
  { id: 'newjeans', name: ['NewJeans edit', 'NewJeans 版'], seconds: 11.3 },
  { id: 'ariana', name: ['Ariana edit', 'Ariana 版'], seconds: 11.3 },
  {
    id: 'stranger-things',
    name: ['Stranger Things edit', '怪奇物语版'],
    seconds: 11.3,
  },
  { id: 'blackpink', name: ['BLACKPINK edit', 'BLACKPINK 版'], seconds: 11.3 },
] as const;

export const gtaIntroTemplate = {
  id: 'gta-6-intro',
  family: gtaIntroFamily,
  name: ['GTA 6 Intro · Avengers fan edit', 'GTA 6 Intro ·《复仇者联盟》版'],
  colors: ['#58375f', '#f9af82'],
  slots: gtaIntroSlots,
  images: Array<null>(gtaIntroSlots).fill(null),
  uploadHints: Array.from(
    { length: gtaIntroSlots },
    (_, i) => `${gtaIntroMedia}/cast-${i + 1}.jpg`
  ),
  previewVideo: `${gtaIntroMedia}/${gtaIntroExample.id}.mp4`,
  prompt:
    'Use Video 1 for edit timing and framing. Cast Image 1 in the opening left panel, Image 2 on the right, Image 3 from the left, Image 4 from the right, and Image 5 in the final foreground entrance. Keep each face, hairstyle and outfit consistent when the cast reappears. Preserve crisp portrait cutouts, alternating slides, the warm pink palm-lined sunset and a wide 16:9 canvas. Close with a short original title card and a collage of the same five portraits. Use a plain custom crew title and no game logos, gameplay footage or recognizable soundtrack.',
} as const satisfies TemplateDef;
