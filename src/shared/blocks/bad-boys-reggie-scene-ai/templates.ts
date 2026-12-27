/**
 * Blocks for the Bad Boys Reggie Scene AI family.
 *
 * Source clip: 1650x720 (~2.29:1 widescreen), ~15 s, 24 fps, SAR 1:1 —
 * a shot-for-shot AI remake of the Bad Boys II (2003) front-door
 * interrogation: two men at the door grill the nervous date on the porch,
 * the movie's own lines on the soundtrack. All templates share the
 * `bad_boys_reggie_scene_ai` admin family; the admin uploads one reference
 * video that drives the generator.
 */
const family = 'bad_boys_reggie_scene_ai';

/**
 * Shared scene, written to be pasted into any photo-to-video model. Image 1
 * = the man at the door (the interrogation lead, the most screen time);
 * image 2 = the buddy who walks up with the bottle; image 3 = Reggie, the
 * date on the porch. Every face is cast from the uploads; the villa, the
 * gate, the porch, the cuts and the dialogue come from the reference video.
 * Everyone wears their own clothes from their photo.
 */
const scene =
  'A widescreen cinematic video at the front door of a Mediterranean villa with black wrought-iron gate doors, a fireplace hall with tall plants, and a sunny porch lined with palm trees, exactly as staged in the reference video: short shots cutting between the hall, the doorway and the porch, no captions, no logo, no watermark. The subject of the first photo becomes the man at the door in a black tank top with a thick silver chain: he opens the gate, stares down the visitor, leans in and fires questions without blinking — every camera move, cut timing and stare matches the reference video exactly. The subject of the second photo becomes the buddy who walks up from the hall holding a green champagne bottle, joining the door for the grilling and the final double lean-in. The subject of the third photo becomes Reggie, the nervous date waiting outside on the porch in the palm-tree light: seen from behind through most of the scene, he turns to face the camera on the porch shot and holds a small frozen smile while the two men grill him, exactly like the reference. A slot with no photo is filled by a generated person in that same role. Copy each subject\'s face shape, eye colour, eyebrows, nose, mouth, skin tone, age, hair colour and hairstyle from their own photo; everyone wears the clothes from their own photo — the villa, the gate, the porch, the cuts and the dialogue come only from the reference video. Keep the date\'s face calm and unbothered in every shot. Other details stay unchanged.';

import type { TemplateDef } from '@/shared/blocks/viral-home/templates';

export const badBoysReggieTemplates = [
  {
    id: 'bad-boys-reggie-scene',
    family,
    name: ['Door Duty — Bad Boys Reggie Scene', '门口拷问 · Bad Boys Reggie Scene'],
    colors: ['#f59e0b', '#1c1917'],
    slots: 3 as const,
    images: [null, null, null],
    uploadHints: [
      '/templates/reggie-demo-dad.jpg',
      '/templates/reggie-demo-bottle.jpg',
      '/templates/reggie-demo-reggie.jpg',
    ],
    prompt: `${scene} The man at the door opens every shot and owns the stare; the buddy with the bottle walks up from the hall and joins the double lean-in; Reggie holds the frozen smile on the porch and gives the camera his nervous close-up at the end.`,
  },
] as const satisfies readonly TemplateDef[];
