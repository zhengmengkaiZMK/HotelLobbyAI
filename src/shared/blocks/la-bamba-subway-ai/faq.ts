import { templateHowMuchAnswer } from '@/shared/lib/pricing-copy';

const cost = templateHowMuchAnswer({ en: 'La Bamba Subway AI', zh: 'La Bamba Subway AI' });

/** La Bamba Subway AI FAQ — JSON-LD and the landing layout share this list.
 *  How-to steps, photo advice, plot beats and render fixes live in their own
 *  sections, so those questions are not repeated here. */
export const LA_BAMBA_FAQ = {
  en: [
    ['What is La Bamba Subway AI?', 'La Bamba Subway AI is ViralReel\'s two-photo remake of the N-train clip that filled feeds in December 2026. One rider sings "La Bamba" and lifts an arm toward the yellow N. The person beside them laughs. The orange bench, the Astoria / Ditmars Blvd and Coney Island rollsign, and the 15-second handheld take stay. Your two faces replace the example cast. Make it at https://www.viralreel.app/la-bamba-subway-ai.'],
    ['Which searches point to this same clip?', 'People type La Bamba Subway AI, NYC subway AI, La Bamba train trend, and "la bamba new york subway". Those searches all land on this scene: two riders, one song, one arm in the air. On ViralReel the job is two photos, not a hunt for the original file and not a prompt box.'],
    ['Is the famous subway singalong real footage?', 'Yes. The first clip is a phone video of a Livingston family on an N train on Thanksgiving Day, 26 November 2026. Thomas Mercado, 64, sang with the performers. His wife Roma sat beside him. TODAY.com reports that family friend Caitlin Reid filmed it; son Luciano posted it on Instagram. The same outlet later reported more than 120 million views. A ViralReel download is a generated remake of that staging, not the family\'s file.'],
    ['Does the download already include the subway recording?', 'Yes. The La Bamba singalong is on the reference clip, so the MP4 leaves with the band and the singing already under the picture. There is no second soundtrack to attach after you save the file.'],
    ['How much does a La Bamba Subway AI video cost on ViralReel?', cost.en],
    ['Is La Bamba Subway AI free?', 'No. ViralReel does not give free credits. Every render is paid. The exact cost shows on the generate button before you start. Failed renders return credits. Later videos use a pack at https://www.viralreel.app/pricing or a monthly plan at https://www.viralreel.app/subscribe.'],
    ['Is ViralReel connected to the Mercado family or the MTA?', 'No. ViralReel is an independent template site. It is not affiliated with the Mercado family, the MTA, the Ritchie Valens estate, TikTok or Instagram. The example faces on this page are not Thomas Mercado or Roma.'],
  ],
  zh: [
    ['La Bamba Subway AI 是什么？', 'La Bamba Subway AI 是 ViralReel 用两张照片重拍 2026 年 12 月刷屏的 N 线片段。一个人唱《La Bamba》，朝黄色 N 标举手。旁边的人笑。橙色长椅、Astoria / Ditmars Blvd 与 Coney Island 线路牌、15 秒手持长镜头都还在。你的两张脸换掉示例演员。制作页：https://www.viralreel.app/la-bamba-subway-ai 。'],
    ['搜哪些词会找到同一条片子？', '有人搜 La Bamba Subway AI、NYC subway AI、La Bamba 火车梗，也有人搜 “la bamba new york subway”。说的都是这个场面：两个乘客、一首歌、一只举起的手臂。在 ViralReel 上要做的是传两张照片，不是去找原片文件，也不是写提示词。'],
    ['那条地铁合唱是真实录像吗？', '是。第一条是 2026 年 11 月 26 日感恩节，利文斯顿一家在 N 线上的手机录像。64 岁的 Thomas Mercado 跟着乐手唱。妻子 Roma 坐在旁边。TODAY.com 报道，家庭朋友 Caitlin Reid 拍摄，儿子 Luciano 发到 Instagram。同一媒体后来写到观看超过 1.2 亿。ViralReel 下载下来的是这个场面的生成重拍，不是这家人的原文件。'],
    ['下载的文件里已经有地铁录音吗？', '有。《La Bamba》合唱在参考视频里，所以 MP4 保存下来时，乐队和歌声已经在画面下面。不用再另配一条声音。'],
    ['在 ViralReel 做一条 La Bamba Subway AI 要多少钱？', cost.zh],
    ['La Bamba Subway AI 免费吗？', '不免费。ViralReel 不提供免费积分。每次渲染都计费。开始前按钮上会显示准确费用。失败会退回积分。后续视频用积分包 https://www.viralreel.app/zh/pricing 或月付 https://www.viralreel.app/zh/subscribe 。'],
    ['ViralReel 和 Mercado 一家或纽约地铁有关系吗？', '没有。ViralReel 是独立模板站，与 Mercado 一家、纽约地铁、Ritchie Valens 遗产方、TikTok 或 Instagram 均无关联。本页示例脸不是 Thomas Mercado 或 Roma。'],
  ],
} as const;
