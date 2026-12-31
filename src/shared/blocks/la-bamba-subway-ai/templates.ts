import type { TemplateDef } from '@/shared/blocks/viral-home/templates';

/**
 * La Bamba Subway AI — two riders on the orange bench of a Coney Island-bound
 * N train. Built on the Thanksgiving 2026 phone clip of Thomas Mercado singing
 * with subway performers while his wife sat beside him, then the December AI
 * remakes that recast those two seats from photos.
 *
 * The display clip on this page is ~15 s vertical 9:16. The template uses the
 * `la_bamba_subway_ai` admin family; the admin uploads one reference video
 * that drives the generator.
 */
const family = 'la_bamba_subway_ai';

/**
 * Shared scene for any photo-to-video model. Image 1 = the singer on the left
 * seat; image 2 = the seatmate on the right. Faces come from the uploads.
 * Clothes stay the clothes in each photo. The car, the N rollsign, the orange
 * seats, the handheld sway and the La Bamba singalong stay on the reference.
 */
const scene =
  'A single handheld vertical take inside a silver New York subway car, orange plastic seats, the destination rollsign reading Astoria / Ditmars Blvd and Coney Island beside the yellow N bullet, exactly as staged in the reference video: one continuous shot, no cuts, no captions, no logo, no watermark. The subject of the first photo sits on the left seat: hands on the knees, a grin toward the lens, then singing toward the band with fists pumping, one arm raised high toward the N sign, then waving both hands as the chorus lands — every camera sway, timing and gesture matches the reference video. The subject of the second photo sits on the right seat: glancing toward the lens, a worried look, then turning to the lens and laughing, one hand lifted at the end. Copy each subject\'s face shape, eye colour, eyebrows, nose, mouth, skin tone, age, hair colour and hairstyle from their own photo. Keep the clothes from each photo; do not dress anyone in a rain poncho or in the original riders\' jackets. Pets work in either seat: a pet sits upright on the orange bench with its own fur and markings, lifting a front paw if it is the singer. Every person keeps the same face from frame to frame, five fingers per hand, no face on clothing. Keep the car, the seats, the sign, the lighting, the pacing and the audio from the reference video unchanged.';

export const laBambaSubwayTemplates = [
  {
    id: 'la-bamba-subway-couple',
    family,
    name: ['N Train Singalong — cream tee and yellow cardigan', 'N 线合唱 · 奶油 T 恤与黄开衫'],
    colors: ['#f59e0b', '#365314'],
    slots: 2 as const,
    images: [null, null],
    uploadHints: [
      '/templates/la-bamba-demo-photo-singer.jpg',
      '/templates/la-bamba-demo-photo-seatmate.jpg',
    ],
    previewVideo: '/templates/la-bamba-subway-couple.mp4',
    prompt: `${scene} This cast is the curly-haired singer in a cream T-shirt on the left and the seatmate in a yellow cardigan on the right, as in the example clip.`,
  },
] as const satisfies readonly TemplateDef[];
