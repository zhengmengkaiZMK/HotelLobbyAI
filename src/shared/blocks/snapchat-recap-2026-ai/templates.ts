import type { TemplateDef } from '@/shared/blocks/viral-home/templates';

/**
 * Snapchat Recap 2026 AI template family — the year-end avatar wave built on
 * the official Snapchat Recap (launched 15 December 2026): a glossy 3D
 * cartoon avatar of you waves alone on a white background, then friends step
 * in from the sides and behind until the whole group poses together. The
 * TikTok wave started a day earlier, when the first AI-made recaps began
 * trading jokes about who Snapchat "chose" as your closest friends.
 *
 * The reference clip on this page is a 3D-avatar render in that exact style
 * (600x720, ~10 s, one fixed take). All templates share the
 * `snapchat_recap_2026_ai` admin family; the admin uploads one reference
 * video that drives the generator.
 */
const family = 'snapchat_recap_2026_ai';

/**
 * Shared scene, written to be pasted into any photo-to-video model. Image 1
 * = the central avatar (the person the whole clip is about); images 2-5 =
 * the four friends who walk in. Every face is cast from the uploads; the
 * white studio, the fixed camera, the timing and the audio come from the
 * reference video.
 */
const scene =
  'A glossy 3D animated cartoon video on a plain white studio background with soft even lighting: one fixed continuous take, waist-up framing, no camera movement, no captions, no logo, no watermark. The subject of the first photo becomes the central 3D cartoon avatar standing alone in the middle, smiling at the camera, then waving one hand exactly when and how the avatar in the reference video waves. The subjects of the second to fifth photos become the 3D cartoon avatars of the friends who step in around the centre in this order: the friend in the cowboy hat and grey t-shirt walking in from the left, the dark-haired friend in the varsity jacket coming in from the right, the auburn-haired friend arriving from behind, and the blond friend in the pink top joining from the right; a slot with no photo keeps the friend already staged in the reference video. Copy each subject\'s face shape, eye colour, eyebrows, nose, mouth, skin tone, age, hair colour and hairstyle from their own photo into their cartoon avatar, and render their clothes from their own photos in the same cartoon finish — do not reuse the outfits from the reference video. Every avatar keeps the same face from frame to frame, five fingers per hand, no face on clothing or hands. Keep the white background, the pacing, the group poses and everything else from the reference video unchanged.';

export const snapchatRecap2026Templates = [
  {
    id: 'snap-recap-2026',
    family,
    name: ['Recap Replay — Your Year, Your Cast', '年度回顾重播 · 你的阵容'],
    colors: ['#fef08a', '#a16207'],
    slots: 5 as const,
    images: [null, null, null, null, null],
    uploadHints: [
      '/templates/snap-recap-2026-demo-avatar.jpg',
      '/templates/snap-recap-2026-demo-cowboy.jpg',
      '/templates/snap-recap-2026-demo-varsity.jpg',
      '/templates/snap-recap-2026-demo-auburn.jpg',
      '/templates/snap-recap-2026-demo-blonde.jpg',
    ],
    prompt: `${scene} The central avatar keeps the outfit from the first photo, cartoonified. Every friend keeps their own face, hair and the clothes from their photo.`,
  },
] as const satisfies readonly TemplateDef[];

export type SnapchatRecap2026Template = (typeof snapchatRecap2026Templates)[number];
