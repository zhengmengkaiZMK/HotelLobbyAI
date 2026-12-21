/** Canonical four-step HowTo for the Snapchat Recap 2026 AI video. */
export interface SnapRecapHowToStep {
  name: { en: string; zh: string };
  text: { en: string; zh: string };
}

export const SNAP_RECAP_HOW_TO_STEPS: readonly SnapRecapHowToStep[] = [
  {
    name: { en: 'Open the Snapchat Recap 2026 AI template', zh: '打开 Snapchat Recap 2026 AI 模板' },
    text: {
      en: 'On ViralReel, open the Snapchat Recap 2026 AI page. The template is the year-end clip behind the trend: a glossy 3D cartoon avatar of you waves on a white background, then four friends step in from the sides and behind until the whole group poses — the format everyone is posting while the official Recap rolls out.',
      zh: '在 ViralReel 打开 Snapchat Recap 2026 AI 页面。模板就是趋势背后的年末片段：光泽感 3D 卡通头像在白色背景上挥手，然后四位朋友从两侧和身后走入，直到全班人马合影——官方 Recap 陆续推送的这几天，大家发的就是这个格式。',
    },
  },
  {
    name: { en: 'Cast five avatars — you plus four friends', zh: '排五个头像——你加四位朋友' },
    text: {
      en: 'Slot one is you — the avatar standing in the middle. Face clear, front-on, well lit; skip sunglasses, hats over the eyes and heavy filters, because the cartoon copies your face shape, eye colour, skin tone and hairstyle. Slots two to five are the friends who walk in: the cowboy-hat friend from the left, the varsity-jacket friend from the right, the auburn-haired friend from behind and the blond friend in the pink top. Leave any slot empty and the template keeps the friend already staged in the clip. One photo per slot; pets work too.',
      zh: '位置一是你——站在中间的头像。脸要清楚、正面、光线足；摘掉墨镜、别让帽檐压住眼睛、关掉重度美颜，因为卡通形象会照着你的脸型、眼色、肤色和发型来画。位置二到五是走入画面的朋友：从左进的牛仔帽朋友、从右进的棒球夹克朋友、从身后来的棕红发朋友、从右后加入的金发朋友。哪个位置留空，模板就保留片段里现成的朋友。每个位置一张照片；宠物也可以。',
    },
  },
  {
    name: { en: 'Keep the 10-second, auto framing', zh: '保持 10 秒、自动画幅' },
    text: {
      en: 'The clip runs a fixed 10 seconds and the framing defaults to auto so the output follows the vertical reference clip — the same length the real recaps run. Choose the resolution and read the credit cost shown on the button before you start.',
      zh: '视频固定 10 秒，画幅默认自动跟随竖屏参考片段——和真实 Recap 一样的长度。选好分辨率，开始前先看清按钮上的积分。',
    },
  },
  {
    name: { en: 'Generate, check, post with a caption', zh: '生成、检查、配上文案发布' },
    text: {
      en: 'Rendering takes a few minutes and failed renders are credited back. Check that your avatar still looks like you at the group pose, that each friend kept their own face, and that no caption or watermark appeared. Then post with the caption game the trend runs on — "Snapchat 2026 recap is so wrong for this" works — and turn on the AI-generated label.',
      zh: '渲染需要几分钟，失败自动返还积分。重点检查合影阶段你的头像是否还像你、每位朋友是否保留了自己的脸、画面有没有跑出字幕或水印。然后配上这个趋势的文案梗发布——「Snapchat 2026 recap is so wrong for this」就很合适——并打开 AI 生成标注。',
    },
  },
];
