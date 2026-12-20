/** Canonical four-step HowTo for the Olivia La Flaca 2 AI video. */
export interface OliviaHowToStep {
  name: { en: string; zh: string };
  text: { en: string; zh: string };
}

export const OLIVIA_HOW_TO_STEPS: readonly OliviaHowToStep[] = [
  {
    name: { en: 'Open the Olivia La Flaca 2 AI template', zh: '打开 Olivia La Flaca 2 AI 模板' },
    text: {
      en: 'On ViralReel, open the Olivia La Flaca 2 AI page. The template is the party clip behind the "DMX (Olivia La Flaka Pt. 2)" trend: one handheld take in a white room, red cups in every hand, friends singing along — the clip the whole trend recasts.',
      zh: '在 ViralReel 打开 Olivia La Flaca 2 AI 页面。模板就是《DMX (Olivia La Flaka Pt. 2)》趋势背后的派对片段：白房间里的一条手持长镜头，人人举着红杯跟着合唱——整个趋势翻拍的就是这一段。',
    },
  },
  {
    name: { en: 'Cast the party with up to six photos', zh: '用最多六张照片排出整场派对' },
    text: {
      en: 'Slot one is you — the lead singer in the middle of the room. Face clear, front-on and well lit; skip the sunglasses and heavy filters. Slots two to six are the friends around you, one photo each: the bucket-hat friend, the fedora-and-vest friend, the colour-block-cap friend and the two young friends. Leave any slot empty and the template keeps the friend already staged in the clip. Use photos of yourself or people who agreed — never strangers.',
      zh: '位置一是你——房间中央的主唱。脸要清楚、正面、光线足；摘掉墨镜、关掉重度美颜。位置二到六是你身边的朋友，每人一张：渔夫帽朋友、礼帽配马甲的朋友、三色帽朋友，还有两位年轻朋友。哪个位置留空，模板就保留片段里现成的角色。只上传你自己的或经同意的人的照片——绝不用陌生人。',
    },
  },
  {
    name: { en: 'Keep the 30-second, auto framing', zh: '保持 30 秒、自动画幅' },
    text: {
      en: 'The clip runs a fixed 30 seconds — the full length of the viral take — and the framing defaults to auto so the output follows the reference clip. Choose the resolution and read the credit cost shown on the button before you start.',
      zh: '视频固定 30 秒——和爆火原片一样的完整长度——画幅默认自动跟随参考片段。选好分辨率，开始前先看清按钮上的积分。',
    },
  },
  {
    name: { en: 'Generate and check the result', zh: '生成并检查成片' },
    text: {
      en: 'Rendering takes a few minutes. Failed renders are credited back automatically. Check that your face stays stable through the camera swing at the start and that the lip-sync still lands on the song; a single re-render usually fixes a one-off drift.',
      zh: '渲染需要几分钟。失败自动返还积分。重点检查开场镜头摆动时你的脸是否稳定、口型是否还卡在歌上；偶发漂移重新生成一次通常就能解决。',
    },
  },
];
