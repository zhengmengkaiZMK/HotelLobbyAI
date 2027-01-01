import type { TemplateDef } from '@/shared/blocks/viral-home/templates';

/**
 * Harry Potter Dance AI template family — the wizard-trio wave from late
 * December 2026: three students in plain black robes run the "Dame Hombro"
 * shoulder-bounce routine in a candle-lit castle hall. The dance is real
 * (Pio's 9 October 2026 trio take of the Bulin 47 & Kevin Wai song), the
 * robes are AI; @capcuttingcorners' 27 December trio clip made the wave
 * explode and Voldemort/Snape/Lucius versions followed.
 *
 * The reference clip on this page is sourced from the TikTok trend. All
 * templates share the `harry_potter_dance` admin family; the admin uploads
 * one reference video that drives the generator.
 */
const family = 'harry_potter_dance';

/**
 * Shared wizard-trio scene: the candle-lit stone hall, the plain black robes
 * and the synced shoulder-and-knee routine that ends with hands joined in a
 * heart. Written to be pasted into any photo-to-video model. Image 1 = the
 * center dancer closest to the camera; images 2-3 = the screen-left and
 * screen-right dancers. Every face is cast from the uploads; nothing is a
 * real-person likeness baked into the template.
 */
const scene =
  'A photorealistic vertical video in a candle-lit stone castle hall at night: warm candle glow, stone arches, tall narrow windows, long wooden tables along the walls, worn stone floor. Three people in plain black wizard robes over white shirts, black ties and grey knitted vests — no crest, no house colors — run a short shoulder-bounce dance routine in one fixed shot at waist height. The subject from the first photo is the center dancer closest to the camera; the subjects from the second and third photos dance on the screen-left and screen-right sides of the line. The routine: they start side-on with fists at the chest, small elbow turns and hip sways on the beat; all three turn to face the camera, dip their knees and sweep their arms down; the center dancer steps toward the camera with both arms open; hands fan around the faces while the knees bounce; they stand tall with arms wide, then fists at the chest with elbows up; they finish with one arm bent at the head side while turning sideways, hands meeting at the chest. Keep each reference subject\'s face, hair, skin tone, build and age exactly as in their photo, in every shot. Keep the castle hall, the framing and the camera moves from the reference video unchanged. No text, no captions, no logos, slight film grain, not cinematic.';

export const harryPotterDanceTemplates = [
  {
    id: 'harry-potter-dance-trio',
    family,
    name: ['Wizard Trio — Golden Trio edition', '巫师三人组 · 金三角版'],
    colors: ['#fde68a', '#78350f'],
    slots: 3 as const,
    images: [null, null, null],
    uploadHints: [
      '/templates/hpd-photo-center.jpg',
      '/templates/hpd-photo-left.jpg',
      '/templates/hpd-photo-right.jpg',
    ],
    prompt: `${scene} Everyday clothes from the photos stay under the robes; the robes, shirts, ties and vests come from the clip.`,
  },
] as const satisfies readonly TemplateDef[];

export type HarryPotterDanceTemplate = (typeof harryPotterDanceTemplates)[number];
