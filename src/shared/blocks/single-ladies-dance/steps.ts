/** Canonical four-step HowTo for the Single Ladies AI Dance video. */
export interface SingleLadiesDanceHowToStep {
  name: { en: string; zh: string };
  text: { en: string; zh: string };
}

export const SINGLE_LADIES_DANCE_HOW_TO_STEPS: readonly SingleLadiesDanceHowToStep[] = [
  {
    name: { en: 'Open the Single Ladies AI Dance template', zh: '打开 Single Ladies AI Dance 模板' },
    text: {
      en: 'On ViralReel, open the Single Ladies AI Dance page. The template is the studio trio the whole wave copies: three dancers in an empty studio running the chorus routine from Beyoncé\'s 2008 "Single Ladies (Put a Ring on It)" video — the snap up on the count, the ring-hand wave, the hip bounce, the head whips and the hands-up finish.',
      zh: '在 ViralReel 打开 Single Ladies AI Dance 页面。模板就是这波趋势都在翻拍的影棚三人组：空旷影棚里三个舞者跳碧昂丝 2008 年《Single Ladies (Put a Ring on It)》MV 的副歌编排——数拍起身、戴戒指手波浪、胯部弹动、甩头、举手收尾。',
    },
  },
  {
    name: { en: 'Cast the trio with three photos', zh: '用三张照片排出三人组' },
    text: {
      en: 'Slot one is you — the lead dancer in the middle. Slot two is the friend on the screen-left side, slot three the friend on the screen-right. One person per photo, shot three-quarter or full-length so the clothes and shoes show — the legs do real work in this routine, and a face-only close-up makes the model invent them. Different outfits help the model tell the three of you apart.',
      zh: '位置一是你——中间的领舞。位置二是画面左侧的朋友，位置三是画面右侧的朋友。每张照片一个人，拍四分之三身或全身，让衣服和鞋子入镜——这套编舞腿部动作很重，只拍脸的特写会逼模型瞎编下半身。三人穿搭错开一些，模型更好区分。',
    },
  },
  {
    name: { en: 'Keep the 14-second settings', zh: '保持 14 秒设置' },
    text: {
      en: 'The clip runs a fixed 14 seconds — the chorus of the song, from the count-in to the hands-up finish, the same cut every post on the wave uses. Choose the resolution and read the credit cost shown on the button before you start.',
      zh: '视频固定 14 秒——就是歌曲副歌，从数拍进到举手收尾，和这波趋势每条帖子用的段落一致。选好分辨率，开始前先看清按钮上的积分。',
    },
  },
  {
    name: { en: 'Generate and check the result', zh: '生成并检查成片' },
    text: {
      en: 'Rendering takes a few minutes. Failed renders are credited back automatically. Watch the head-whip stretch in the middle — it is the fastest part of the routine, and one clean re-render usually fixes a face that drifted there.',
      zh: '渲染需要几分钟。失败自动返还积分。重点看中段的甩头区间——那是整套舞最快的部分，脸在那里漂了，重新生成一次通常就能修好。',
    },
  },
];
