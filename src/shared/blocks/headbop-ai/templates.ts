import type { TemplateDef } from '@/shared/blocks/viral-home/templates';

/**
 * Headbop AI — the December 2026 nod. The generator on this page recasts one
 * clip: two sticker-cut heads (pink headphones on the left, lavender on the
 * right) dipping on the same beat for 5 seconds over a mint-and-lavender
 * card. Both faces come from uploads. The admin uploads one reference video
 * for the whole family; this file does not ship that upload.
 */
const family = 'headbop_ai';

const scene =
  'A 5-second 5:4 video. Flat graphic card, mint at the top fading to lavender at the bottom, scattered with tiny white dots, yellow and pink stars, and pink and purple music notes. A row of short pastel equalizer bars in pink, yellow and lavender bounces along the bottom edge. Two sticker-cut heads with a thick white outline bob in perfect sync. The person from the first photo is the left head, wearing chunky pink over-ear headphones, mouth open in a laugh, hair fully in frame. The person from the second photo is the right head, wearing chunky lavender over-ear headphones, smiling wide, hair fully in frame. Both heads nod down sharply on each kick and lift back together; no shoulders, no hands. Keep each person\'s face, hair, skin tone, build and age exactly as in their photo, in every frame. Keep the card, the sticker outline, the headphone colors, the equalizer and the nod timing from the reference video. No text, no captions, no logos.';

export const headbopAiTemplates = [
  {
    id: 'headbop-duo-sync',
    family,
    name: ['Headbop AI — duo sync', 'Headbop AI · 双人同拍'],
    colors: ['#f9a8d4', '#7c3aed'],
    slots: 2 as const,
    images: [null, null],
    uploadHints: [
      '/templates/headbop-upload-left.jpg',
      '/templates/headbop-upload-right.jpg',
    ],
    prompt: scene,
  },
] as const satisfies readonly TemplateDef[];

export type HeadbopAiTemplate = (typeof headbopAiTemplates)[number];
