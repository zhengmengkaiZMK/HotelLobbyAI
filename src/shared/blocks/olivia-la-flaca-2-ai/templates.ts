import type { TemplateDef } from '@/shared/blocks/viral-home/templates';

/**
 * Olivia La Flaca 2 AI template family — the AI party-swap wave built on the
 * "DMX (Olivia La Flaka Pt. 2)" preview clip (Natanael Cano, Tito Double P,
 * Victor Mendivil and Ovi; teaser posted 12 December 2026, official release
 * 17 December 2026). A handheld one-take party clip in a white room with red
 * cups: AI keeps the party and puts new faces in every role. The parody that
 * started the trend recast the room with El Chavo del 8 characters.
 *
 * The reference clip on this page is sourced from the TikTok trend. All
 * templates share the `olivia_la_flaca_2_ai` admin family; the admin uploads
 * one reference video that drives the generator.
 */
const family = 'olivia_la_flaca_2_ai';

/**
 * Shared party scene, written to be pasted into any photo-to-video model.
 * Image 1 = the lead singer (the person at the centre of the room); images
 * 2-6 = the friends around them. Every face is cast from the uploads; the
 * party, the camera move and the audio come from the reference video.
 */
const scene =
  'A photorealistic handheld video of a night party in a white room with black wall panels and square ceiling lights: friends hold red plastic cups, sing along and laugh, filmed in one continuous take on a phone. The subject from the first photo is the lead singer in the middle of the room, performing to the camera with the same gestures, lip-sync and timing as the singer in the reference video. The people from the second to sixth photos play the friends around the room in this order: the friend in the light bucket hat and white jacket, the friend in the fedora hat and grey vest balancing a red cup, the friend in the colour-block cap and blue puffer vest, and the two young friends smiling along; a friend whose slot has no photo keeps the face already staged in the reference video. Keep each reference subject\'s face, hair, skin tone, build and age exactly as in their photo, and dress them in the clothes from their own photos — not the outfits from the reference clip. Keep the party room, the handheld camera move, the timing and everything else from the reference video unchanged. No text, no captions, no logos, slight film grain, not cinematic.';

export const oliviaLaFlaca2Templates = [
  {
    id: 'olivia-la-flaca-2',
    family,
    name: ['Party Takeover — La Vecindad edition', '派对接管 · 拉维辛达版'],
    colors: ['#fca5a5', '#7f1d1d'],
    slots: 6 as const,
    images: [null, null, null, null, null, null],
    uploadHints: [
      '/templates/olivia-demo-photo-lead-singer.jpg',
      '/templates/olivia-demo-photo-don-ramon.jpg',
      '/templates/olivia-demo-photo-professor.jpg',
      '/templates/olivia-demo-photo-quico.jpg',
      '/templates/olivia-demo-photo-nono.jpg',
      '/templates/olivia-demo-photo-godinez.jpg',
    ],
    prompt: `${scene} The lead singer keeps the outfit from the first photo — a chain, a party shirt or a cap all fit the room. Every friend keeps their own face, hair and the clothes from their photo.`,
  },
] as const satisfies readonly TemplateDef[];

export type OliviaLaFlaca2Template = (typeof oliviaLaFlaca2Templates)[number];
