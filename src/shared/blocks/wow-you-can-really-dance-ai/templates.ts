import type { TemplateDef } from '@/shared/blocks/viral-home/templates';

/**
 * Wow You Can Really Dance AI template family — the F1-skate night-platform
 * wave from late November 2026. Two people sing "Wow, you can really dance"
 * to each other under cold platform lights, trade suspicious stares, and a
 * third person quietly dances with a briefcase behind them the whole time.
 * The song underneath is "Coincidance" by Handsome Dancer (2015); the AI wave
 * started on 21 November 2026 when @clarkkent.ae14 recast the skit with F1
 * drivers, and everyone else followed with friends, pets and their own photos.
 *
 * The reference clip on this page is the 22-second night-platform skit with
 * three dancers. All templates share the `wow_you_can_really_dance_ai` admin
 * family; the admin uploads one reference video that drives the generator.
 */
const family = 'wow_you_can_really_dance_ai';

/**
 * Shared night-platform scene: the cold white lights, the sung line, the
 * stares and the briefcase reveal. Written to be pasted into any
 * photo-to-video model. Image 1 sings first; image 2 sings it back; image 3
 * is the briefcase dancer caught behind them. Every face is cast from the
 * uploads; nothing is a real-person likeness baked into the template.
 */
const scene =
  'A photorealistic video on an empty outdoor train platform at night, lit by cold white fluorescent lights with dark rails and city lights far behind. The person from the first photo stands in close-up, sings "Wow, you can really dance" toward the second person and stares at them in mock suspicion. The camera cuts to the person from the second photo, who sings the same line straight back with a grin, then gives a hard, silent stare into the lens. Quick reaction cuts follow: the first singer glares sideways, the person from the third photo freezes wide-eyed, the second singer walks toward the camera staring. Then the two singers trade the line face to face in profile, sing "what a coincidance" together side by side, and the final wide shot reveals the third person behind them, shuffling side to side in a goofy little dance while holding a brown briefcase, as the singers turn to stare at them. The people in the photos play these three parts in order; an empty slot keeps the dancer already staged in the reference video. Keep each reference subject\'s face, hair, skin tone, build and age exactly as in their photo, in every shot. Keep the platform, the cuts, the timing and the camera moves from the reference video unchanged. No text, no captions, no logos, slight handheld feel, not cinematic.';

export const wowYouCanReallyDanceAiTemplates = [
  {
    id: 'wow-night-trio',
    family,
    name: ['Night Platform Trio', '夜晚站台三人组'],
    colors: ['#dbeafe', '#0f172a'],
    slots: 3 as const,
    images: [null, null, null],
    uploadHints: [
      '/templates/wow-demo-photo-singer1.jpg',
      '/templates/wow-demo-photo-singer2.jpg',
      '/templates/wow-demo-photo-dancer.jpg',
    ],
    prompt: `${scene} The first singer keeps the outfit from the first photo, the second singer keeps theirs, and the briefcase dancer keeps the outfit from the third photo — the brown briefcase is part of the scene and always stays.`,
  },
] as const satisfies readonly TemplateDef[];

export type WowYouCanReallyDanceAiTemplate = (typeof wowYouCanReallyDanceAiTemplates)[number];
