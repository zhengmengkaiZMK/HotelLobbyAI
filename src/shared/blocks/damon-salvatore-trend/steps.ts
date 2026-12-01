/** Canonical five-step HowTo for the Damon Salvatore Trend AI video. */
export interface DamonSalvatoreHowToStep {
  name: { en: string; zh: string };
  text: { en: string; zh: string };
}

export const DAMON_SALVATORE_HOW_TO_STEPS: readonly DamonSalvatoreHowToStep[] = [
  {
    name: { en: 'Open the Damon Salvatore Trend template', zh: '打开 Damon Salvatore Trend 模板' },
    text: {
      en: 'On ViralReel, open the Damon Salvatore Trend page. The template is the church walk-in: you step in late, the pews turn, the holy water, the smirk — the scene from The Vampire Diaries that the whole trend remakes.',
      zh: '在 ViralReel 打开 Damon Salvatore Trend 页面。模板就是教堂进门桥段：你迟到入场、长椅来宾回头、蘸圣水、坏笑——整个趋势翻拍的就是《吸血鬼日记》里的这一幕。',
    },
  },
  {
    name: { en: 'Upload three photos', zh: '上传三张照片' },
    text: {
      en: 'Slot one is you — the lead who walks in. A chest-up photo, face clearly visible, front-on, well lit, no sunglasses and no beauty filter; a slight half-smile gives the AI a head start on the smirk. Slot two replaces the man in the pew who turns around first, slot three another guest beside them. Use photos of yourself or adults who agreed; never the show\'s actors.',
      zh: '位置一是你——走进门的主角。半身以上照片、脸清楚、正面、光线足，不戴墨镜、不加重度美颜；照片里带一点似笑非笑，AI 做坏笑会更顺手。位置二替换教堂里第一个回头的人，位置三是旁边的另一位来宾。只上传你自己的或经同意的成年人照片；绝不用剧集演员的照片。',
    },
  },
  {
    name: { en: 'Keep the 17-second, 1:1 settings', zh: '保持 17 秒、1:1 设置' },
    text: {
      en: 'The clip runs a fixed 17 seconds and the framing follows the reference, so leave the ratio on auto — the viral clips are square 1:1. Choose the resolution and read the credit cost shown on the button before you start.',
      zh: '视频固定 17 秒，画幅跟随参考片段——保持 ratio 在 auto，爆火原片就是 1:1 方形。选好分辨率，开始前先看清按钮上的积分。',
    },
  },
  {
    name: { en: 'Generate and check the result', zh: '生成并检查成片' },
    text: {
      en: 'Rendering takes a few minutes. Failed renders are credited back automatically. Check that the smirk close-up lands on your face and the pew faces stay steady; a single re-render usually fixes a one-off drift.',
      zh: '渲染需要几分钟。失败自动返还积分。检查坏笑特写是否落在你的脸上、长椅来宾的脸是否稳定；偶发漂移重新生成一次通常就能解决。',
    },
  },
  {
    name: { en: 'Post it with the trend sound and an AI label', zh: '配上趋势原声并标注 AI 发布' },
    text: {
      en: 'Download the MP4 and post it on TikTok, Reels, or Shorts. Most posts ride the trend\'s original church sound — add it from the app\'s library if your export has no audio — and turn on the AI-generated label both platforms offer. ViralReel is not affiliated with the show or the trend\'s creators.',
      zh: '下载 MP4，发到 TikTok、Reels 或 Shorts。大多数帖子都挂着趋势的教堂原声——如果你的导出没有音轨，从 App 曲库加上——并打开两个平台都提供的 AI 生成标注。ViralReel 与剧集及趋势原作者均无关联。',
    },
  },
];
