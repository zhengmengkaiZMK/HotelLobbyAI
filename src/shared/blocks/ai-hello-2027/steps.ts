/** Canonical four-step HowTo for the AI Hello 2027 video. */
export interface Hello2027HowToStep {
  name: { en: string; zh: string };
  text: { en: string; zh: string };
}

export const HELLO_2027_HOW_TO_STEPS: readonly Hello2027HowToStep[] = [
  {
    name: { en: 'Open the AI Hello 2027 template', zh: '打开 AI Hello 2027 模板' },
    text: {
      en: 'On ViralReel, open the AI Hello 2027 page. The template is LeeLoong\'s New Year effect: the wet night highway, the lighter toss, the burning 2026, the sunglasses, and the helicopter that lowers a golden 2027 in a rain of dollar bills — the same single take every post follows.',
      zh: '在 ViralReel 打开 AI Hello 2027 页面。模板就是 LeeLoong 的新年特效：湿滑夜路、抛打火机、烧掉的 2026、戴上墨镜，以及直升机吊着金色 2027 降下钞票雨——每条帖子跟的都是同一个单镜头。',
    },
  },
  {
    name: { en: 'Upload one photo of the walker', zh: '上传一张「行走者」照片' },
    text: {
      en: 'One slot, one person: you, a friend, or your pet. Face clearly visible with both eyes showing and no sunglasses — the clip puts a black pair on you around the 6-second mark, so the model needs your eyes first. A waist-up photo fits best, because the clip frames you from the thighs up and you keep the outfit from your photo.',
      zh: '一个位置、一个人：你、朋友或宠物都行。脸要清楚、双眼可见、不能戴墨镜——视频会在第 6 秒左右给你戴上黑色墨镜，所以模型要先认识你的眼睛。半身照最合适，因为镜头取景从大腿以上，衣服随你的照片带入。',
    },
  },
  {
    name: { en: 'Keep the fixed 12-second, 9:16 settings', zh: '保持固定 12 秒、9:16 设置' },
    text: {
      en: 'The clip runs a fixed 12 seconds in vertical 9:16 — the same shape and timing as every post on the trend, from the lighter toss to the money rain. Choose the resolution and read the credit cost shown on the button before you start.',
      zh: '视频固定 12 秒、竖版 9:16——和趋势里每条帖子同样的画幅与节奏，从抛打火机到钞票雨。选好分辨率，开始前先看清按钮上的积分。',
    },
  },
  {
    name: { en: 'Generate and check the result', zh: '生成并检查成片' },
    text: {
      en: 'Rendering takes a few minutes. Failed renders are credited back automatically. Check the two moments that carry the clip: the digits must read exactly 2026 before the burst and exactly 2027 after it, and the sunglasses must land on your face without covering anyone else\'s features. A single re-render usually fixes a one-off drift.',
      zh: '渲染需要几分钟。失败自动返还积分。重点检查两个关键瞬间：数字在爆燃前必须是"2026"、之后必须是"2027"，以及墨镜戴上时五官没有变形。偶发漂移重新生成一次通常就能解决。',
    },
  },
];
