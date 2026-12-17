/**
 * Shared "result fidelity" FAQ appended to every series landing page
 * (visible FAQ section + FAQPage JSON-LD).
 *
 * Keep the wording aligned with what the generator actually guarantees:
 * templates are tested, but AI hallucination means a small share of
 * renders can drift, and no frame-by-frame match is promised.
 */

export const GUARANTEE_FAQ_EN: [string, string] = [
  'Can you guarantee the result will be 100% identical to the sample video?',
  'Every ViralReel template is thoroughly tested before it goes live. However, AI technology still has a degree of hallucination, so a small share of results may show slight distortion, invented movements, or may unexpectedly drift toward people or objects you did not specify. ViralReel cannot guarantee that the result matches the preview frame by frame.',
];

export const GUARANTEE_FAQ_ZH: [string, string] = [
  '网站能否100%保证成品效果与原片完全一致？',
  'ViralReel的视频生成效果都是经过严格测试后上线的，但是由于目前AI技术仍然存在一定的幻觉，小部分成片可能存在轻微变形、编造动作，或意外接近你并未指定的人或物情况。ViralReel不能100%保证成片与预览逐帧一致。',
];

/**
 * Appends the fidelity-disclaimer FAQ to an existing [question, answer][]
 * list. Safe to call on both the page JSON-LD and the rendered FAQ so the
 * two stay in sync.
 */
export function appendGuaranteeFaq(
  faq: readonly (readonly [string, string])[],
  zh: boolean
): readonly (readonly [string, string])[] {
  return [...faq, zh ? GUARANTEE_FAQ_ZH : GUARANTEE_FAQ_EN];
}
