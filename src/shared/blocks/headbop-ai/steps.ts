/** Canonical four-step HowTo for the Headbop AI duo clip. */
export interface HeadbopHowToStep {
  name: { en: string; zh: string };
  text: { en: string; zh: string };
}

export const HEADBOP_HOW_TO_STEPS: readonly HeadbopHowToStep[] = [
  {
    name: { en: 'Open the Headbop AI template', zh: '打开 Headbop AI 模板' },
    text: {
      en: 'On ViralReel, open the Headbop AI page. The template is the 5-second duo: two sticker-cut heads on a mint-and-lavender card, pink headphones on the left and lavender headphones on the right, both nodding on the same beat while pastel equalizer bars bounce along the bottom.',
      zh: '在 ViralReel 打开 Headbop AI 页面。模板就是那条 5 秒双人片：薄荷绿到薰衣草紫的卡片上两颗贴纸头像，左边粉色耳机、右边浅紫耳机，跟着同一个节拍点头，底部一排粉黄紫的均衡器在跳。',
    },
  },
  {
    name: { en: 'Upload two clear portraits', zh: '上传两张清晰的正脸照' },
    text: {
      en: 'Slot one is the left head. Slot two is the right head. Face the camera, good light, hair fully in the frame, no sunglasses. One person per photo. Leave a slot empty and that side keeps the head already in the reference clip, so a single portrait still makes a video — two portraits replace both.',
      zh: '位置一是左边那颗头，位置二是右边那颗头。正对镜头、光线足、头发完整入画、不要戴墨镜。每张照片一个人。留空的一侧会保留参考片段里现成的头像，所以只传一张也能出片——两张就把两边都换掉。',
    },
  },
  {
    name: { en: 'Keep 5 seconds, and leave the ratio on auto', zh: '保持 5 秒，画幅留在自动' },
    text: {
      en: 'The clip is a fixed 5 seconds. The ratio control defaults to auto, which follows the 5:4 reference (1000 by 800). Leave both alone unless you specifically want a 9:16 crop for a vertical post. Read the credit cost on the button before you start.',
      zh: '视频固定 5 秒。画幅默认是自动，会跟着 5:4 的参考片走（1000×800）。除非你明确要裁成 9:16 发竖版，否则两个都别动。开始前先看清按钮上的积分。',
    },
  },
  {
    name: { en: 'Generate and check the nod', zh: '生成，并检查点头是否卡在拍子上' },
    text: {
      en: 'Rendering takes a few minutes. Failed renders are credited back automatically. Watch one pass with the sound on: both heads should dip on the same kicks, and each face should still be recognisable at the bottom of the nod. A single re-render usually fixes a one-off drift.',
      zh: '渲染需要几分钟。失败自动返还积分。开着声音看一遍：两颗头应该在同一个重拍上低下去，点到最低的时候脸还认得出来。偶发漂移重新生成一次通常就能解决。',
    },
  },
];
