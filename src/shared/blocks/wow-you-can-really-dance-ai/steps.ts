/** Canonical four-step HowTo for the Wow You Can Really Dance AI video. */
export interface WowHowToStep {
  name: { en: string; zh: string };
  text: { en: string; zh: string };
}

export const WOW_HOW_TO_STEPS: readonly WowHowToStep[] = [
  {
    name: { en: 'Open the Wow You Can Really Dance AI template', zh: '打开 Wow You Can Really Dance AI 模板' },
    text: {
      en: 'On ViralReel, open the Wow You Can Really Dance AI page. The template is the night-platform skit the whole trend recasts: one person sings "Wow, you can really dance", the other sings it straight back, a run of suspicious stares follows, and the final wide shot catches a third person dancing with a briefcase behind them.',
      zh: '在 ViralReel 打开 Wow You Can Really Dance AI 页面。模板就是整个趋势都在翻拍的夜晚站台短剧：一个人先唱「Wow, you can really dance」，另一个人原句唱回，接着是一串怀疑的对视，最后一个大远景拍到第三个人拎着公文包在他们身后跳舞。',
    },
  },
  {
    name: { en: 'Cast the three parts with three photos', zh: '用三张照片排好三个角色' },
    text: {
      en: 'Slot one is the first singer — that is you. Face the camera, good light, no sunglasses; the close-ups hold each face for a few seconds, so sharpness counts. Slot two sings the line back and gives the hardest stare. Slot three never sings: they are the briefcase dancer caught in the final wide shot — give that part to the friend with the best straight face. Empty slots keep the dancer already staged in the clip. Use photos of yourself or people who agreed — never the drivers or actors from the viral clips.',
      zh: '位置一是第一领唱——就是你。正对镜头、光线足、摘掉墨镜；特写镜头会给每张脸停留几秒，清晰度最重要。位置二把台词唱回去，并给出最狠的那个瞪眼。位置三从头到尾没有台词：他就是最后大远景里被拍到拎公文包跳舞的人——把这个角色留给面瘫脸最稳的朋友。留空的位置保留参考片段里现成的角色。只上传你自己的或经同意的人的照片——绝不用爆火片段里的车手或演员。',
    },
  },
  {
    name: { en: 'Keep the 22-second, 16:9 settings', zh: '保持 22 秒、16:9 设置' },
    text: {
      en: 'The clip runs the trend\'s full 22 seconds in the wide 16:9 frame of the original skit — every sung line, every stare and the briefcase reveal land on the same seconds as the viral posts. Choose the resolution and read the credit cost shown on the button before you start.',
      zh: '视频完整保留趋势的 22 秒和原片一样的宽幅 16:9 画幅——每一句对唱、每一次瞪眼和公文包揭晓都和爆火帖子卡在同样的秒数上。选好分辨率，开始前先看清按钮上的积分。',
    },
  },
  {
    name: { en: 'Generate, check, post', zh: '生成、检查、发布' },
    text: {
      en: 'Rendering takes a few minutes. Failed renders are credited back automatically. Check that each face stays sharp in its close-up and that the briefcase reveal still lands on the wide shot; a single re-render usually fixes a one-off drift. Then post it, keep the AI label on, and add "Coincidance" from the app\'s sound library if the track gets muted.',
      zh: '渲染需要几分钟。失败自动返还积分。重点检查每张脸在自己的特写里是否清晰、公文包揭晓是否还落在大远景上；偶发漂移重新生成一次通常就能解决。然后发布，保留 AI 标注；如果原声被静音，就在 App 的声音库里重新加上《Coincidance》。',
    },
  },
];
