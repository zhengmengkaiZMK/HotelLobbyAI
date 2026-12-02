/** Canonical five-step HowTo for the Home Alone New York Prank AI video. */
export interface HomeAloneHowToStep {
  name: { en: string; zh: string };
  text: { en: string; zh: string };
}

export const HOME_ALONE_HOW_TO_STEPS: readonly HomeAloneHowToStep[] = [
  {
    name: { en: 'Open the Home Alone New York Prank template', zh: '打开 Home Alone New York Prank 模板' },
    text: {
      en: 'On ViralReel, open the Home Alone New York Prank page. The template is the crosswalk gag: the snowy early-1990s New York street, the two clumsy burglars, the camel-coat passerby, the point, the two falls and the walk-off — the scene the whole trend remakes.',
      zh: '在 ViralReel 打开 Home Alone New York Prank 页面。模板就是斑马线整蛊：九十年代雪街、两个笨贼、驼色大衣路人、手指一指、两人摔倒、你潇洒离场——整个趋势翻拍的就是这一幕。',
    },
  },
  {
    name: { en: 'Upload three photos', zh: '上传三张照片' },
    text: {
      en: 'Slot one is you — the star standing between the burglars. A head-to-toe photo is best, since the clip opens on a wide shot and ends with you walking away; face clearly visible, front-on, well lit. Slot two adds a friend or family member as your companion in the gag, slot three a reacting pedestrian. A coat, scarf or beanie in your photo makes you belong on the snowy street. Use photos of yourself or people who agreed — never the film\'s actors.',
      zh: '位置一是你——站在两个笨贼之间的主角。最好传全身照：开头是全景、结尾是你走远，全身照能保住你的鞋、大衣和身形；脸要清楚、正面、光线足。位置二可以加一位朋友或家人做同框搭档，位置三加一位背景路人。照片里穿大衣、围巾或毛线帽，会跟雪街更搭。只上传你自己的或经同意的人的照片——绝不用电影演员的照片。',
    },
  },
  {
    name: { en: 'Keep the 10-second, 9:16 settings', zh: '保持 10 秒、9:16 设置' },
    text: {
      en: 'The clip runs a fixed 10 seconds in vertical 9:16 — the same shape as every post on the trend. Choose the resolution and read the credit cost shown on the button before you start.',
      zh: '视频固定 10 秒、竖版 9:16——和趋势里所有帖子的画幅一致。选好分辨率，开始前先看清按钮上的积分。',
    },
  },
  {
    name: { en: 'Generate and check the result', zh: '生成并检查成片' },
    text: {
      en: 'Rendering takes a few minutes. Failed renders are credited back automatically. Check that your face stays sharp in the two close-ups — the point and the "Thank you!" grin — and that the falls still land on the template\'s timing; a single re-render usually fixes a one-off drift.',
      zh: '渲染需要几分钟。失败自动返还积分。重点检查两个特写——指人的那一下和「Thank you!」的坏笑——你的脸是否清晰，两次摔倒是否还卡在模板的节奏上；偶发漂移重新生成一次通常就能解决。',
    },
  },
  {
    name: { en: 'Post it with the trend sound and an AI label', zh: '配上趋势原声并标注 AI 发布' },
    text: {
      en: 'Download the MP4 and post it on TikTok, Reels, or Shorts with #homealone and #homealonetrend. Most posts ride the template\'s original sound — add it from the app\'s library if your export has no audio — and turn on the AI-generated label both platforms offer. ViralReel is not affiliated with the film, its studio, or the trend\'s creators.',
      zh: '下载 MP4，带 #homealone 和 #homealonetrend 发到 TikTok、Reels 或 Shorts。大多数帖子都挂着模板原声——如果你的导出没有音轨，从 App 曲库加上——并打开两个平台都提供的 AI 生成标注。ViralReel 与电影、其制作方及趋势原作者均无关联。',
    },
  },
];
