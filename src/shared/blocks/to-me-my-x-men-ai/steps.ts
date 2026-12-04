/** Canonical four-step HowTo for the To Me My X-Men AI video. */
export interface XMenHowToStep {
  name: { en: string; zh: string };
  text: { en: string; zh: string };
}

export const XMEN_HOW_TO_STEPS: readonly XMenHowToStep[] = [
  {
    name: { en: 'Open the To Me My X-Men AI template', zh: '打开 To Me My X-Men AI 模板' },
    text: {
      en: 'On ViralReel, open the To Me My X-Men AI page. The template is the rally call from the final Avengers: Doomsday trailer: the smoky battlefield at sunset, the two fingers on the visor, the four words, the whip-pan through the smoke and the heroes arriving one by one — the shot the whole trend recasts.',
      zh: '在 ViralReel 打开 To Me My X-Men AI 页面。模板就是《复仇者联盟：末日崛起》终极预告里的召集令：黄昏的硝烟战场、两指触面罩、四个词、镜头穿烟快切、英雄逐一现身——整个趋势翻拍的就是这一镜。',
    },
  },
  {
    name: { en: 'Cast your team with up to seven photos', zh: '用最多七张照片召集你的战队' },
    text: {
      en: 'Slot one is you — the one who makes the call. Face clearly visible, front-on and well lit; take off your sunglasses, the visor is provided. Slots two to seven are the heroes who run in when you call — one photo each, in the order the camera reaches them. Leave any slot empty and the template keeps the hero already staged in the clip. Use photos of yourself or people who agreed — never the film\'s actors.',
      zh: '位置一是你——喊召集令的人。脸要清楚、正面、光线足；摘掉墨镜，面罩模板自带。位置二到七是应召赶来的英雄——每人一张照片，按镜头到达的顺序排。哪个位置留空，模板就保留参考片段里现成的英雄。只上传你自己的或经同意的人的照片——绝不用电影演员的照片。',
    },
  },
  {
    name: { en: 'Keep the 15-second, 9:16 settings', zh: '保持 15 秒、9:16 设置' },
    text: {
      en: 'The clip runs a fixed 15 seconds in vertical 9:16 — the same shape as every post on the trend. Choose the resolution and read the credit cost shown on the button before you start.',
      zh: '视频固定 15 秒、竖版 9:16——和趋势里所有帖子的画幅一致。选好分辨率，开始前先看清按钮上的积分。',
    },
  },
  {
    name: { en: 'Generate and check the result', zh: '生成并检查成片' },
    text: {
      en: 'Rendering takes a few minutes. Failed renders are credited back automatically. Check that your face stays sharp through the visor in the opening push-in and that the whip-pans still land on the clip\'s rhythm; a single re-render usually fixes a one-off drift.',
      zh: '渲染需要几分钟。失败自动返还积分。重点检查开场推近时面罩后面的脸是否清晰、快切是否还卡在原片的节奏上；偶发漂移重新生成一次通常就能解决。',
    },
  },
];
