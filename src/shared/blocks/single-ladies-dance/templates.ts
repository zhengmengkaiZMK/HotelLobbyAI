import type { TemplateDef } from '@/shared/blocks/viral-home/templates';

/**
 * Single Ladies AI Dance template family — the studio-trio wave from late
 * December 2026: three dancers line up in an empty studio and run the
 * routine from Beyoncé's 2008 "Single Ladies (Put a Ring on It)" video.
 * The human trio take everyone copies (@beridzelenee, 15 September 2026,
 * 5.8M views) started it; AI versions put a dachshund in the middle in
 * October, and the bare-studio trio remakes broke out on 19 December 2026.
 *
 * The reference clip is the viral Harry Potter villains parody that
 * crossed 680,000 plays in three days: Severus Snape on the screen-left
 * side, Voldemort as the middle lead and Draco Malfoy on the screen-right.
 * All templates share the `single_ladies_dance` admin family; the
 * admin uploads one reference video that drives the generator.
 */
const family = 'single_ladies_dance';

/**
 * Shared studio-trio scene: the bare studio, the fixed camera and the
 * chorus routine — snap up on the count, the ring-hand wave, the hip
 * bounce, the head whips, the elbow frame and the hands-up finish.
 * Written to be pasted into any photo-to-video model. Image 1 = the lead
 * dancer in the middle; images 2-3 = the screen-left and screen-right
 * dancers. Every face is cast from the uploads; nothing is a real-person
 * likeness baked into the template.
 */
const scene =
  'A photorealistic video in an empty dance studio with a dark backdrop and a glossy reflective floor, one fixed camera at waist height, no props, warm overhead lights. Three people line up across the frame: the subject from the first photo dances in the middle as the lead; the subjects from the second and third photos dance on the screen-left and screen-right sides. The routine, cut to the chorus of an up-tempo R&B pop song: all three start in a low dip and snap upright into a wide power stance on the count; they lock into the chorus with a raised right-hand wrist wave and a side-to-side hip bounce; all three whip their heads back in unison and hit sharp chest and shoulder accents; the middle dancer frames their head with both elbows wide while stepping on the beat; the routine ends with arms punching upward and a wide finish. Keep each reference subject\'s face, hair, skin tone, build, age and everyday outfit exactly as in their photo, in every shot. Keep the studio, the framing and the camera moves from the reference video unchanged. No text, no captions, no logos, slight film grain, not cinematic.';

export const singleLadiesDanceTemplates = [
  {
    id: 'single-ladies-dance-trio',
    family,
    name: ['Studio Trio — the Harry Potter villains edition', '影棚三人组 · 哈利波特反派版'],
    previewVideo: '/templates/single-ladies-dance-trio.mp4?v=2',
    colors: ['#e5e7eb', '#111827'],
    slots: 3 as const,
    images: [null, null, null],
    uploadHints: [
      '/templates/sld-photo-center.jpg?v=2',
      '/templates/sld-photo-left.jpg?v=2',
      '/templates/sld-photo-right.jpg?v=2',
    ],
    prompt: `${scene} Everyday clothes from the photos stay on the dancers; the studio and the choreography come from the clip.`,
  },
] as const satisfies readonly TemplateDef[];

export type SingleLadiesDanceTemplate = (typeof singleLadiesDanceTemplates)[number];
