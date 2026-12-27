/** Canonical four-step HowTo for the Last Christmas Tell Me When to Go AI video. */
export interface LastChristmasHowToStep {
  name: { en: string; zh: string };
  text: { en: string; zh: string };
}

export const LAST_CHRISTMAS_HOW_TO_STEPS: readonly LastChristmasHowToStep[] = [
  {
    name: { en: 'Open the Last Christmas Tell Me When to Go AI template', zh: '打开 Last Christmas Tell Me When to Go AI 模板' },
    text: {
      en: 'On ViralReel, open the Last Christmas Tell Me When to Go AI page. The template is the party clip behind the trend: a DJ behind the decks in a Christmas-lit shop drops Wham!\'s "Last Christmas" into the hyphy chant "tell me when to go" while a packed crowd yells every "go" — eleven shots cut on the beat across 30 seconds.',
      zh: '在 ViralReel 打开 Last Christmas Tell Me When to Go AI 页面。模板就是趋势背后的派对片段：DJ 站在挂满圣诞灯饰的小店打碟，《Last Christmas》前奏刚起就被湾区 hyphy 喊麦「tell me when to go」砸进来，满屋人跟着喊每一声「go」——30 秒 11 个镜头，全部踩着节拍切。',
    },
  },
  {
    name: { en: 'Cast the booth — DJ first, then the two homies', zh: '排打碟台——DJ 第一个，然后两个朋友' },
    text: {
      en: 'Slot one is you — the DJ in the red snowflake sweater behind the decks, and the only required photo, because the 16-second close-up fills the whole screen with your face. Slot two is the homie in the dark-green reindeer sweater, who takes the centre for one big move after the 20-second mark; slot three is the homie in the navy tree sweater bouncing at the booth. Leave a homie slot empty and the scene invents a party guest in that sweater. One clear front-facing photo per person; pets work in any slot, sweaters included.',
      zh: '位置一是你——穿红雪花毛衣站在打碟台后的 DJ，唯一必填的照片，因为 16 秒处的脸部特写会用整个屏幕装你的脸。位置二是绿驯鹿毛衣的朋友，20 秒后会到中央跳一个大动作；位置三是藏青树纹毛衣的朋友，在台边全程蹦。朋友位置留空的话，场景会自动生成一位穿同款毛衣的派对客人。每人一张清晰正面照；宠物放在任何位置都行，毛衣也照样穿上。',
    },
  },
  {
    name: { en: 'Keep the 30-second vertical cut', zh: '保持 30 秒竖屏剪辑' },
    text: {
      en: 'The clip runs a fixed 30 seconds in vertical 9:16 — the same eleven-shot cut the original party uses, with the close-up at 16 seconds and the handover to the reindeer sweater after 20. Choose the resolution and read the credit cost shown on the button before you start; the reference video carries the shop, the crowd and every cut, so nothing needs prompting.',
      zh: '视频固定 30 秒、竖屏 9:16——和原版派对相同的 11 镜剪辑，16 秒脸部特写、20 秒后驯鹿毛衣接管中央。选好分辨率，开始前看清按钮上的积分；小店、人群和每个镜头切换都由参考视频决定，不需要你写提示词。',
    },
  },
  {
    name: { en: 'Generate, check, post before Christmas', zh: '生成、检查、赶在圣诞前发布' },
    text: {
      en: 'Rendering takes a few minutes and failed renders are credited back. Check that your face survives the close-up, that the reindeer homie actually takes the centre move, and that nobody drifted off-beat. Then post it while "Last Christmas" is still the top song on TikTok — captions that announce the party or nominate the worst dancer land best — and turn on the AI-generated label.',
      zh: '渲染需要几分钟，失败自动返还积分。重点检查特写里你的脸是否稳定、驯鹿朋友有没有真的接管中央动作、有没有人跳出节拍。趁《Last Christmas》还是 TikTok 榜一发出去——宣布派对或提名「最差舞者」的文案最有效——并打开 AI 生成标注。',
    },
  },
];
