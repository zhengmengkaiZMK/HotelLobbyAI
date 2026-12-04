import type { TemplateDef } from '@/shared/blocks/viral-home/templates';

/**
 * To Me My X-Men AI template family — the rally-call wave from the final
 * Avengers: Doomsday trailer (23 November 2026): a hand to the temple, smoke
 * behind you, four words — "To me, my X-Men" — and one hero after another
 * turns up. James Marsden's Cyclops says the line in live action for the
 * first time; AI creators immediately recast the shot with football clubs,
 * cats, friends and their own photos.
 *
 * The reference clip on this page is sourced from the TikTok trend (the
 * Barcelona club edition). All templates share the `to_me_my_x_men_ai`
 * admin family; the admin uploads one reference video that drives the
 * generator.
 */
const family = 'to_me_my_x_men_ai';

/**
 * Shared rally-call scene: the smoky battlefield at sunset, the call, the
 * whip-pan through the smoke, the heroes arriving one by one. Written to be
 * pasted into any photo-to-video model. Image 1 = the caller; images 2-7 =
 * the heroes who run in. Every face is cast from the uploads; nothing is a
 * real-person likeness baked into the template.
 */
const scene =
  'A photorealistic vertical video on a smoky battlefield at sunset: burning wreckage in the distance, giant robots standing far behind in the haze, drifting smoke, a low sun. The subject from the first photo is the leader in a dark navy battle suit with yellow straps and a slim matte dark visor over the eyes. Low angle, slow push in: they lift two fingers to the visor, look past the camera and say the rally call once. The camera then whips right through the smoke and one hero after another appears and turns toward the leader: the first with glowing purple hands, the next — a goalkeeper in green — with a round shield, the next with burning orange forearms, and the rest arriving in the same quick whip-pan rhythm, ending back on the leader with the whole squad assembled behind them. The people in the remaining photos play the heroes in the order the camera reaches them; an empty slot keeps the hero already staged in the reference video. Keep each reference subject\'s face, hair, skin tone, build and age exactly as in their photo, in every shot. Keep the battlefield, the shots, the whip-pan timing and the camera moves from the reference video unchanged. No text, no captions, no logos, slight film grain, not cinematic.';

export const toMeMyXMenAiTemplates = [
  {
    id: 'xmen-barcelona',
    family,
    name: ['Rally Call — Barcelona edition', '召集令 · 巴塞罗那版'],
    colors: ['#e2e8f0', '#7f1d1d'],
    slots: 7 as const,
    images: [null, null, null, null, null, null, null],
    uploadHints: [
      '/templates/xmen-demo-photo-caller.jpg',
      '/templates/xmen-demo-photo-mate1.jpg',
      '/templates/xmen-demo-photo-mate2.jpg',
      '/templates/xmen-demo-photo-mate3.jpg',
      '/templates/xmen-demo-photo-mate4.jpg',
      '/templates/xmen-demo-photo-mate5.jpg',
      '/templates/xmen-demo-photo-mate6.jpg',
    ],
    prompt: `${scene} The caller keeps the outfit from the first photo — a team jersey fits the rallying shout best. Each hero keeps their own face, hair and the clothes from their photo.`,
  },
] as const satisfies readonly TemplateDef[];

export type ToMeMyXMenAiTemplate = (typeof toMeMyXMenAiTemplates)[number];
