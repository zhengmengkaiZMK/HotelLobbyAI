import type { TemplateDef } from '@/shared/blocks/viral-home/templates';

/**
 * AI Hello 2027 template family — the New Year effect by the Vietnamese
 * effect creator LeeLoong (@leeloong271), first posted on TikTok on
 * 21 December 2026: a night walk down a wet highway, a lighter tossed over
 * the shoulder, the glowing 2026 numbers burning away, black sunglasses,
 * and a searchlight helicopter lowering a golden 2027 in a rain of dollar
 * bills. One photo casts the walker.
 *
 * The reference clip on this page is sourced from the TikTok trend (the
 * original reel). The template shares the `hello_2027` admin family; the
 * admin uploads one reference video that drives the generator.
 */
const family = 'hello_2027';

/**
 * Built-in fallback prompt (the admin-configured `viral_family_prompt_hello_2027`
 * overrides it). Written for any photo-to-video reference model: Image 1 is
 * the walker, Video 1 is the trend clip. The only addition is the sunglasses.
 */
const scene =
  'Recreate the reference video shot for shot: a 12-second vertical single take on a wet, empty night highway with street lights. The person from the photo is the walker in every frame. [0-1.5s] they walk toward the camera, lift a small lighter, a small flame lights, and they glance down at it while giant glowing white numbers read "2026" high behind them. [1.5-3.0s] they glance back, toss the lighter up and back over the shoulder, and turn to the camera again. [3.0-4.8s] fire climbs the 2026 until all four digits burn, orange light on the wet road, and they keep walking, calm, eyes on the lens. [4.8-6.0s] the burning 2026 bursts into sparks and dark smoke until nothing is left, and they take out black sunglasses. [6.0-7.5s] they put the sunglasses on with both hands and lower them. [7.5-9.0s] they stop and look up; the camera rises a little and large glowing gold numbers "2027" come down from above the frame on cables, the dark searchlight helicopter appearing above. [9.0-12s] they stand still under the 2027, chin up, while dollar bills rain down all around. Keep the face, hair, skin tone and age exactly as in the photo in every shot, wearing the clothes from the photo; the black sunglasses are the only added item — none before the 6-second mark, on from the 7th second to the end, the face below them unchanged. The digits read exactly 2026 before the burst and exactly 2027 after, never other digits and never both at once. The fire stays far behind the walker, who never burns. One person only, one head, natural hands, no other people. No dialogue, no captions, no watermark, no logo.';

export const aiHello2027Templates = [
  {
    id: 'hello-2027-main',
    family,
    name: ['Night Walk — 2026 burns, a helicopter brings 2027', '夜路独行 · 烧掉 2026，直升机吊来 2027'],
    colors: ['#0f172a', '#b45309'],
    slots: 1 as const,
    images: [null],
    uploadHints: ['/templates/hello-2027-photo.jpg'],
    prompt: `${scene} The walker keeps the outfit from the photo — a bright shirt or jacket reads best against the dark road.`,
  },
] as const satisfies readonly TemplateDef[];

export type AiHello2027Template = (typeof aiHello2027Templates)[number];
