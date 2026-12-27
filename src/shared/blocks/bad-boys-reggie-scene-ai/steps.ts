/** Canonical four-step HowTo for the Bad Boys Reggie Scene AI video. */
export interface BadBoysReggieHowToStep {
  name: { en: string; zh: string };
  text: { en: string; zh: string };
}

export const BAD_BOYS_REGGIE_HOW_TO_STEPS: readonly BadBoysReggieHowToStep[] = [
  {
    name: { en: 'Open the Bad Boys Reggie Scene AI template', zh: '打开 Bad Boys Reggie Scene AI 模板' },
    text: {
      en: 'On ViralReel, open the Bad Boys Reggie Scene AI page — the template behind the trend, with the villa doorway, the widescreen framing and the movie\'s own audio already built in.',
      zh: '在 ViralReel 打开 Bad Boys Reggie Scene AI 页面——趋势背后的那个模板，别墅门口、宽银幕构图和电影原声都已内置。',
    },
  },
  {
    name: { en: 'Cast the doorway — dad first, bottle buddy second, Reggie last', zh: '排门口阵容——主审第一个，提瓶兄弟第二，Reggie 最后' },
    text: {
      en: 'Put the man at the door in slot one, the champagne-bottle buddy in slot two, and Reggie in slot three — the cast section below explains who fits each role. Everyone wears the clothes from their own photo; pets work in any slot, and empty slots are filled by generated people in the same roles.',
      zh: '位置一放门口主审，位置二放提香槟瓶的兄弟，位置三放门廊上的 Reggie——谁适合哪个角色见下方「角色分工」。每个人都穿自己照片里的衣服；宠物放在任何位置都行，留空的位置会自动生成同角色的路人。',
    },
  },
  {
    name: { en: 'Keep the 15-second widescreen cut', zh: '保持 15 秒宽银幕剪辑' },
    text: {
      en: 'The clip runs a fixed 15 seconds in widescreen (the framing follows the reference video, so leave the ratio on auto), and every cut follows the movie\'s own beats — nothing needs prompting. Choose the resolution and read the credit cost shown on the button before you start.',
      zh: '视频固定 15 秒、宽银幕（画幅跟随参考视频，画幅比例选「自动」即可），每个切换都按原片节奏走——不需要你写任何提示词。选好分辨率，开始前看清按钮上的积分。',
    },
  },
  {
    name: { en: 'Generate, check, post with a warning', zh: '生成、检查、带提示发布' },
    text: {
      en: 'Rendering takes a few minutes and failed renders are credited back. Check that the stare stays deadpan, that Reggie keeps the frozen smile, and that nobody\'s face drifted between cuts. Captions like "he swears he\'s 15" or nominating the friend who looks 30 land best — the FAQ below covers the strong language and the AI label to switch on before you post.',
      zh: '渲染需要几分钟，失败自动返还积分。重点检查主审的眼神有没有绷住、Reggie 的僵硬微笑是否保持到最后、有没有人的脸在镜头切换间漂移。「他坚称自己 15 岁」或提名那位「长得至少 30」的朋友的文案最有效——发布前关于粗口和 AI 标注的注意事项，见下方常见问题。',
    },
  },
];
