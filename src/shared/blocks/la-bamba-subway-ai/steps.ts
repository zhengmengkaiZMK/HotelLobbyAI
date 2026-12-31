/** Canonical four-step HowTo for the La Bamba Subway AI video. */
export interface LaBambaHowToStep {
  name: { en: string; zh: string };
  text: { en: string; zh: string };
}

export const LA_BAMBA_HOW_TO_STEPS: readonly LaBambaHowToStep[] = [
  {
    name: { en: 'Open La Bamba Subway AI', zh: '打开 La Bamba Subway AI' },
    text: {
      en: 'Go to the La Bamba Subway AI page on ViralReel. The generator sits in the first screen. The template is the 15-second N-train take: orange seats, the yellow N bullet, one continuous handheld shot, the singalong already on the soundtrack.',
      zh: '打开 ViralReel 的 La Bamba Subway AI 页面。生成器就在第一屏。模板是那条 15 秒的 N 线片段：橙色座椅、黄色 N 标志、一整段手持长镜头，合唱原声已经在音轨里。',
    },
  },
  {
    name: { en: 'Seat the singer, then the seatmate', zh: '先排唱歌的人，再排邻座' },
    text: {
      en: 'Two photos, both required. Slot one is the left seat — the person who grins at the lens, pumps their fists and throws an arm up. Slot two is the right seat — the person who glances at the camera and ends up laughing. One face per photo. A pet can take either seat.',
      zh: '两张照片，两张都要传。位置一是左边座位——对镜头咧嘴、握拳、把手举起来的人。位置二是右边座位——偷看镜头、最后笑出来的人。每张照片一张脸。宠物可以坐任何一个座位。',
    },
  },
  {
    name: { en: 'Keep the 15-second vertical cut', zh: '保持 15 秒竖屏' },
    text: {
      en: 'The clip stays 15 seconds in 9:16, matching the example video on this page. Pick a resolution and read the credit number on the button before you start. The car, the seats and the timing come from the reference clip, so there is no prompt box to fill.',
      zh: '视频保持 15 秒、竖屏 9:16，和本页示例片一致。选好分辨率，开始前看清按钮上的积分。车厢、座椅和节奏都由参考视频决定，页面上没有提示词输入框。',
    },
  },
  {
    name: { en: 'Generate, watch once, then post', zh: '生成、看一遍、再发布' },
    text: {
      en: 'A render takes a few minutes. Failed jobs put the credits back. Check that the left rider is the one singing, that the arm actually goes up, and that the right rider still laughs at the end. Download the MP4, turn on the platform AI label, and post while the sound is still on every feed.',
      zh: '渲染需要几分钟。失败会退回积分。检查左边的人是不是在唱、手臂有没有举起来、右边的人结尾还在不在笑。下载 MP4，打开平台的 AI 标注，趁这首歌还在信息流里发出去。',
    },
  },
];
