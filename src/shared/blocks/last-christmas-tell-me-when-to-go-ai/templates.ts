import type { TemplateDef } from '@/shared/blocks/viral-home/templates';

/**
 * Last Christmas Tell Me When to Go AI template family — the holiday mashup
 * party built on the @hagmusic_ Instagram clip (posted 10 December 2026):
 * a DJ behind the decks in a Christmas-lit shop drops Wham!'s "Last
 * Christmas" into the Bay Area hyphy chant "tell me when to go", and the
 * packed room yells every "go". Eleven shots cut on the beat across 30
 * seconds, everyone in ugly Christmas sweaters.
 *
 * The reference clip on this page is that party scene exactly (404x720,
 * ~30 s, handheld handheld camera). All templates share the
 * `last_christmas_tell_me_when_to_go_ai` admin family; the admin uploads
 * one reference video that drives the generator.
 */
const family = 'last_christmas_tell_me_when_to_go_ai';

/**
 * Shared scene, written to be pasted into any photo-to-video model. Image 1
 * = the DJ (the person the whole clip is about); images 2-3 = the two
 * homies at the DJ's shoulders. Every face is cast from the uploads; the
 * shop, the crowd, the sweaters, the cuts and the timing come from the
 * reference video.
 */
const scene =
  'A handheld-shot party video inside a small sneaker shop strung with fairy lights, red bows and a lit Christmas tree, a dense cheering crowd packed behind a DJ booth built on black road cases, exactly as staged in the reference video: eleven short shots cut on the beat, no captions, no logo, no watermark. The subject of the first photo becomes the DJ standing centre behind the decks in a red knit Christmas sweater with white snowflakes: both hands on the controller, leaning into the handheld camera while pointing on the beat, dancing right up to the lens, arms thrown up, a full-face close-up yelling along, and the final shout into the camera — every camera move, cut timing and dance move matches the reference video exactly. The subjects of the second and third photos become the two homies flanking the DJ: the second photo is the homie on the DJ\'s right in a dark-green knit sweater with a reindeer, who steps to the centre for one big dance move after the 20-second mark while the DJ moves aside; the third photo is the homie on the DJ\'s left in a navy knit sweater with small white trees, bouncing at the booth. A slot with no photo is filled by a generated party guest in that same sweater. Copy each subject\'s face shape, eye colour, eyebrows, nose, mouth, skin tone, age, hair colour and hairstyle from their own photo; hair stays the subject\'s own, but every body wears the assigned ugly Christmas sweater from the scene — do not keep the clothes from the photos. Every person keeps the same face from frame to frame, five fingers per hand, no face on clothing or hands. Pets work in any slot: a pet photo becomes the DJ or homie as a small animal in a pet-sized version of the same sweater. Keep the shop, the fairy lights, the crowd, the pacing, the shot order and everything else from the reference video unchanged.';

export const lastChristmasTmwgTemplates = [
  {
    id: 'last-christmas-tell-me-when-to-go',
    family,
    name: ['Decks Duty — Last Christmas x Tell Me When to Go', '打碟交接 · Last Christmas x Tell Me When to Go'],
    colors: ['#f87171', '#166534'],
    slots: 3 as const,
    images: [null, null, null],
    uploadHints: [
      '/templates/xmas-tmwg-demo-dj.jpg',
      '/templates/xmas-tmwg-demo-reindeer.jpg',
      '/templates/xmas-tmwg-demo-navy.jpg',
    ],
    prompt: `${scene} The DJ opens every shot and owns the close-up; the reindeer-sweater homie takes the centre move after 20 seconds; the navy-sweater homie bounces at the booth throughout.`,
  },
] as const satisfies readonly TemplateDef[];
