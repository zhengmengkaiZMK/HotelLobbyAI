import type { TemplateDef } from '@/shared/blocks/viral-home/templates';

/**
 * Home Alone New York Prank template family — the TikTok wave of
 * AI-inserting yourself into a snowy early-1990s New York crosswalk styled
 * after Home Alone 2: Lost in New York: two clumsy burglars who look like
 * Harry and Marv, a blonde woman in a camel coat, yellow checker cabs, and
 * you in the middle — the short one slips on the ice, you point at the tall
 * one ("No, no, no! Not him! HIM!"), the blonde shoves him flat into the
 * slush, you grin "Thank you!" and walk away.
 *
 * The scene is NOT a clip from the film: every version is AI-generated from
 * one photo. The reference clip on this page is sourced from the TikTok
 * trend. All templates share the `home_alone_new_york_prank` admin family;
 * the admin uploads one reference video that drives the generator.
 */
const family = 'home_alone_new_york_prank';

/**
 * Shared Home Alone New York Prank scene: the snowy crosswalk, the two
 * burglars, the camel-coat passerby, the point and the two falls. Written
 * to be pasted into any photo-to-video model. Image 1 = the star in the
 * middle; image 2 = the burglar on the lead's left; image 3 = the burglar on
 * the lead's right. Every face is cast from the uploads; nothing is a
 * real-person likeness baked into the template.
 */
const scene =
  'A photorealistic vertical video on a snowy crosswalk in early 1990s New York at Christmas: slush on the asphalt, yellow checker cabs, old brick and stone buildings, a busy crowd in winter coats, the warm grainy look of a 1992 family movie film look, shallow focus. Two clumsy burglars in shabby winter coats and a blonde woman in a camel coat stand on the crosswalk. The subject from the first photo stands between them: the burglar on the lead\'s left puts an arm around the lead, slips on the ice and lands flat on his back; the lead points at the burglar on the right and shouts; then the blonde woman in the camel coat shoves that one and he falls flat into the slush; the camera closes in on the lead grinning, then the lead turns and walks away across the crosswalk past both burglars lying on the ground. The person in the second photo plays the burglar standing on the lead\'s left and the person in the third plays the burglar on the right; if a slot is left empty, generate that burglar in the same shabby style. Keep each reference subject\'s face, hair, skin tone, build and age exactly as in their photo, in every shot; the lead keeps the clothes from the first photo and each burglar keeps the winter coat they wear in theirs. Keep the street, the shots, the timing and the camera moves from the reference video unchanged. No text, no captions, no logos, slight film grain, not cinematic.';

export const homeAloneNewYorkPrankTemplates = [
  {
    id: 'homealone-white-outfit',
    family,
    name: ['Crosswalk Prank', '斑马线整蛊版'],
    colors: ['#dfe7ee', '#1e293b'],
    slots: 3 as const,
    images: [null, null, null],
    uploadHints: [
      '/templates/homealone-demo-photo-star.jpg',
      '/templates/homealone-demo-photo-left.jpg',
      '/templates/homealone-demo-photo-right.jpg',
    ],
    prompt: `${scene} The lead wears whatever they wear in the first photo — a winter coat fits the snowy street best. The two burglars keep their own faces, hair and the winter coats from their photos.`,
  },
] as const satisfies readonly TemplateDef[];

export type HomeAloneNewYorkPrankTemplate = (typeof homeAloneNewYorkPrankTemplates)[number];
