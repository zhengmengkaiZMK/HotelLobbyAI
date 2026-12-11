import type { TemplateDef } from '../viral-home/templates';

export const elfTemplate = {
  id: 'elf-bedtime',
  family: 'elf_on_the_shelf_ai',
  name: ['The bedside elf', '床边的小精灵'],
  colors: ['#853843', '#435747'],
  slots: 1,
  images: [null],
  uploadHint: '/templates/elf-bedtime-portrait.jpg',
  prompt:
    'Use Image 1 for the sleeping person in Video 1. Preserve their face and hair throughout. Follow the bedside framing and timing of Video 1. The sleeper rests quietly in profile. The little red-hatted elf stirs in their arms, a soft violet light flickers, and the doll leans against their cheek. It climbs to the shoulder, balances across their hair and raises two fingers toward the camera before slipping back down. Keep the elf toy-sized and the camera still.',
} as const satisfies TemplateDef;

// These two translated articles are published for search in both locales.
export const elfArticleSlugs = [
  'how-to-make-elf-on-the-shelf-ai-video',
  'why-elf-on-the-shelf-ai-videos-went-viral',
];
