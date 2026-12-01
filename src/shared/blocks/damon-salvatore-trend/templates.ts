import type { TemplateDef } from '@/shared/blocks/viral-home/templates';

/**
 * Damon Salvatore Trend template family — the TikTok wave of AI-swapping
 * your face into Damon Salvatore's best-known moments from The Vampire
 * Diaries, above all the church entrance from season 4, episode 2,
 * "Memorial" (first aired 18 October 2012): you walk in late, the pews
 * turn, two fingers dip into the holy water, a lazy sign of the cross,
 * and the camera pushes in on the slow, knowing smirk, followed by the
 * quick montage cuts (night, car, kitchen).
 *
 * The reference clip on this page is sourced from the TikTok trend.
 * All templates share the `damon_salvatore_trend` admin family; the admin
 * uploads one reference video that drives the generator.
 */
const family = 'damon_salvatore_trend';

/**
 * Shared Damon Salvatore Trend scene: the sunlit church, the turning pews,
 * the holy water, the smirk. Written to be pasted into any photo-to-video
 * model. Image 1 = the lead who walks in, Image 2 = the man in the pew who
 * turns around first, Image 3 = another guest in the pews.
 */
const scene =
  'A photorealistic video inside a sunlit white wooden church with tall double doors at the back and rows of dark pews full of guests in dark formal clothes, warm soft film look, shallow focus. The subject from the first photo steps in late through the bright doorway in a black blazer over an open white shirt — the guests in the pews, including the subjects from the second and third photos, turn around one by one to look. The lead dips two fingers into a gold bowl of holy water, touches the forehead and the chest in a lazy sign of the cross, walks slowly up the aisle, and the camera pushes in on a slow, knowing smirk, then quick montage cuts follow. Keep each reference subject\'s face, hair, skin tone and build exactly in every shot. Keep the church, the shots, the timing and the camera moves from the reference video unchanged. No text, no captions, no logos, slight film grain, not cinematic.';

export const damonSalvatoreTrendTemplates = [
  {
    id: 'damon-church-walk-in',
    family,
    name: ['Church Walk-In', '教堂进门版'],
    colors: ['#e7d8c1', '#1c1917'],
    slots: 3 as const,
    images: [null, null, null],
    uploadHints: [
      '/templates/damon-demo-photo-main.jpg',
      '/templates/damon-demo-photo-pew.jpg',
      '/templates/damon-demo-photo-guest.jpg',
    ],
    prompt: `${scene} The lead walks in like he owns the place; the man from the second photo is the first pew guest who turns around, and the woman from the third photo is the guest beside him.`,
  },
] as const satisfies readonly TemplateDef[];

export type DamonSalvatoreTrendTemplate = (typeof damonSalvatoreTrendTemplates)[number];
