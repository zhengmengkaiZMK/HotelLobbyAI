/** Canonical four-step HowTo for the Harry Potter Dance AI video. */
export interface HarryPotterDanceHowToStep {
  name: { en: string; zh: string };
  text: { en: string; zh: string };
}

export const HARRY_POTTER_DANCE_HOW_TO_STEPS: readonly HarryPotterDanceHowToStep[] = [
  {
    name: { en: 'Open the Harry Potter Dance AI template', zh: '打开 Harry Potter Dance AI 模板' },
    text: {
      en: 'On ViralReel, open the Harry Potter Dance AI page. The template is the wizard-trio routine the whole trend copies: three students in plain black robes in a candle-lit castle hall, running the shoulder-bounce dance that rides the "Dame Hombro" beat and finishing with their hands joined at the chest.',
      zh: '在 ViralReel 打开 Harry Potter Dance AI 页面。模板就是整个趋势都在翻拍的巫师三人组：烛光城堡大厅里三个穿纯黑长袍的学生，跳着挂在「Dame Hombro」节拍上的肩弹舞，收在手在胸前合拢的动作上。',
    },
  },
  {
    name: { en: 'Cast the trio with three photos', zh: '用三张照片排出三人组' },
    text: {
      en: 'Slot one is you — the center dancer closest to the camera. Slot two is the friend on the screen-left side of the line, slot three the friend on the screen-right; swap two photos and the two of you trade places. One person per photo, face front-on and well lit — a group selfie cannot fill a slot. The robes, shirts, ties and vests come from the clip; your hair and hairstyle come from your photo.',
      zh: '位置一是你——离镜头最近的中间领舞。位置二是画面左侧的朋友，位置三是画面右侧的朋友；两张照片一换，你们俩就互换站位。每张照片一个人、正脸、光线足——合照填不进位置。长袍、衬衫、领带、背心由片段提供；发型和发型长度来自你的照片。',
    },
  },
  {
    name: { en: 'Keep the 14-second, 9:16 settings', zh: '保持 14 秒、9:16 设置' },
    text: {
      en: 'The clip runs a fixed 14 seconds in vertical 9:16 — the same shape as the trend\'s posts. Choose the resolution and read the credit cost shown on the button before you start.',
      zh: '视频固定 14 秒、竖版 9:16——和趋势里帖子的画幅一致。选好分辨率，开始前先看清按钮上的积分。',
    },
  },
  {
    name: { en: 'Generate and check the result', zh: '生成并检查成片' },
    text: {
      en: 'Rendering takes a few minutes. Failed renders are credited back automatically. Check that all three faces stay sharp through the bounce — hands and wide sleeves blur most, and a single re-render usually fixes a one-off drift.',
      zh: '渲染需要几分钟。失败自动返还积分。重点检查三个人在弹跳过程中脸是否清晰——手和宽袖口最容易糊，偶发漂移重新生成一次通常就能解决。',
    },
  },
];
