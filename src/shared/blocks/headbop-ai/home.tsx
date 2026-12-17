'use client';

/* eslint-disable @next/next/no-img-element */

import { appendGuaranteeFaq } from '@/shared/lib/faq-guarantee';
import { useEffect, type CSSProperties } from 'react';
import { ArrowRight, Flame, Play } from 'lucide-react';
import { useLocale } from 'next-intl';
import { track } from '@/shared/lib/analytics';
import { TemplateCardVideo } from '@/shared/blocks/common/lazy-video';
import { Link } from '@/core/i18n/navigation';
import { TemplateGenerator } from '@/shared/blocks/viral-home/generator';
import { ViralHeader } from '@/shared/blocks/viral-home/header';
import { ViralFooter } from '@/shared/blocks/viral-home/footer';
import { buildHowToJsonLdFromSteps } from '@/shared/lib/howto-schema';
import { getVideoCostTable } from '@/shared/lib/video-cost';
import { creditsForDuration } from '@/shared/lib/video-yield';
import { headbopAiTemplates } from './templates';
import { HEADBOP_FAQ } from './faq';
import { HEADBOP_HOW_TO_STEPS } from './steps';
import '@/shared/blocks/viral-home/home.css';

export function HeadbopAiHome({ creditsPerUsd = 12, videoCosts = getVideoCostTable(), pageUrl }: { creditsPerUsd?: number; videoCosts?: ReturnType<typeof getVideoCostTable>; pageUrl?: string }) {
  const locale = useLocale();
  const zh = locale === 'zh';
  const t = (en: string, cn: string) => zh ? cn : en;
  useEffect(() => { track('view_template', { template: 'headbop_ai' }); }, []);
  const template = headbopAiTemplates[0];
  const credits720 = creditsForDuration(videoCosts, '720p', 5);
  const focusGenerator = () => { document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  const steps = HEADBOP_HOW_TO_STEPS.map((step) => [zh ? step.name.zh : step.name.en, zh ? step.text.zh : step.text.en] as const);
  const faq = appendGuaranteeFaq(HEADBOP_FAQ[zh ? 'zh' : 'en'], zh);
  const howToJsonLd = buildHowToJsonLdFromSteps({
    name: t('How to make a Headbop AI video', '如何制作 Headbop AI 视频'),
    description: t('Upload two clear portraits, keep the fixed 5-second length, leave the ratio on auto, and generate the synced nod.', '上传两张清晰正脸，保持固定 5 秒，画幅留在自动，生成同拍点头。'),
    url: pageUrl,
    steps: steps.map(([name, text]) => ({ name, text })),
  });
  const timeline = [
    [t('Before December 2026', '2026 年 12 月之前'), t('The #headbop tag already belonged to hand-drawn anime and phonk cut-outs: a head snapping on the kick, a body that barely moves. Animators were posting these long before any chatbot drew one.', '那时 #headbop 还是手绘动漫和 phonk 抠图的标签：头在重拍上猛地一低，身体几乎不动。在任何聊天机器人画出这种动画之前，动画师已经在发了。')],
    [t('12 December 2026, 04:53 UTC', '2026 年 12 月 12 日 04:53 UTC'), t('The earliest tutorial we could find: popsplaysjjs, 149 seconds, showing Google AI Mode turning one picture into an interactive vector nod with sliders. No editing app.', '目前能找到的最早教程：popsplaysjjs，149 秒，演示 Google AI Mode 把一张图变成带滑块的互动矢量点头。不用剪辑软件。')],
    [t('12 December 2026, about an hour later', '2026 年 12 月 12 日，大约一小时后'), t('tinman6331 posted the prompt in plain text. By 14 December that post had 371,000 views. A separate clip captioned "New google update lowkey tuff" passed about a million views inside a day.', 'tinman6331 把提示词原文发了出来。到 12 月 14 日这条有 37.1 万播放。另一条文案是「New google update lowkey tuff」的片子，一天之内过了大约一百万播放。')],
    [t('12–13 December 2026', '2026 年 12 月 12 日至 13 日'), t('Search interest for "head bop" jumped. The hashtags that stuck were #GoogleHeadbop, #GoogleAIAnimation and #Headbop. The controls people showed were a Tempo slider in BPM, a Bounce slider, and sometimes a toggle for in-sync versus alternating nods.', '「head bop」的搜索量跳了一截。留下来的标签是 #GoogleHeadbop、#GoogleAIAnimation 和 #Headbop。人们展示的控件是 BPM 节奏滑块、幅度滑块，有时还有「同拍 / 交替」的开关。')],
    [t('14 December 2026', '2026 年 12 月 14 日'), t('Checked that day: the biggest post found sat around 1.3 million views, and the sound on the two biggest posts was "som original" by maki, already attached to 2,690 videos. Two CapCut templates titled around the trend had 1,128 and 149 uses, and both previews were screen recordings — dropping a new photo into them does not build a new nod.', '当天核对：能找到的最大一条大约 130 万播放；最大的两条用的声音是 maki 的「som original」，已经挂到 2,690 条视频上。两个沾这个趋势标题的 CapCut 模板使用量是 1,128 和 149，预览都是录屏——把新照片丢进去并不会生成新的点头。')],
    [t('15 December 2026', '2026 年 12 月 15 日'), t('The wave is three days old. The vector toy is still what people screen-record. The duo on this page is the version you can actually hand to a friend: two photographs, one shared beat, a file you can download.', '这一波才三天。矢量小玩具仍是人们在录屏的东西。本页的双人版是你真能发给朋友的那一版：两张照片、一个共享的节拍、一个可以下载的文件。')],
  ] as const;
  const photoTips = [
    t('Face the camera. The nod drops the chin and the eyes vanish for a beat, so a straight-on portrait with the hairline and chin in frame is what the model can still recognise on the way back up.', '正对镜头。点头会把下巴压下去，眼睛有一拍看不见，所以发际线和下巴都在画面里的正脸，才是抬起来时模型还能认出的那张。'),
    t('Take the sunglasses off. The template adds the headphones. Shades hide the eyes, which is the one feature the nod cannot borrow from the headphones.', '摘掉墨镜。耳机是模板加上的。墨镜挡住眼睛，而点头没法从耳机上借一双眼睛。'),
    t('One person per photo, even light, no heavy filter. Slot one is the left head, slot two is the right head. A group crop makes the model guess which face owns the nod.', '每张照片一个人、光线均匀、不加重度滤镜。位置一是左边，位置二是右边。合照裁切会让模型去猜点头的是哪张脸。'),
    t('Keep the hair. Space buns, curls, a fringe, glasses: that outline is what separates the two heads once they are both laughing.', '把头发留全。双丸子、卷发、刘海、眼镜：两个人都在笑的时候，分开他们的就是这个轮廓。'),
    t('A pet can take either slot if the face is front-on and sharp. One animal per photo.', '宠物也可以占任意一个位置，只要正脸清楚。每张照片一只。'),
    t('Only photos of yourself, of people who agreed, or of your own pets. Not celebrities, and not a screenshot of someone else\'s post.', '只用自己的、经同意的人的、或自家宠物的照片。不要名人，也不要截别人的帖子。'),
  ] as const;
  const troubleshooting = [
    [t('The two heads nod on different beats', '两颗头不在同一个拍子上'), t('The kicks are locked to the reference clip\'s audio. If they drift apart, the render slipped off the reference. Generate once more. If it keeps happening, the model you picked is not following the reference video.', '重拍锁在参考片段的声音上。如果两边分开了，说明这次渲染偏离了参考。再生成一次。如果反复出现，是你选的模型没有跟着参考视频走。')],
    [t('A face melts at the bottom of the nod', '点到最低时脸糊掉了'), t('That frame is the hardest one: the chin drops and the eyes close. Re-upload a sharper, front-facing photo in better light. A beauty filter or a three-quarter selfie is what usually breaks it.', '这一帧最难：下巴压下去、眼睛闭上。重新上传更清晰、更正、光线更好的照片。重度美颜和三分之四侧脸最容易在这里碎。')],
    [t('The headphones eat the hair', '耳机把头发吃掉了'), t('The headphones sit where the hair is. If the photo crops the top of the head, the model invents the missing hair under the band. Leave a margin above the hair.', '耳机正好压在头发的位置上。照片如果裁掉了头顶，模型会在头梁下面编一块头发。头顶留一点空。')],
    [t('The faces swapped sides', '左右脸换了'), t('Slot one is always the left head, slot two the right head. Check the upload order and render again. The mapping does not shuffle.', '位置一永远是左边，位置二永远是右边。核对上传顺序再生成一次。映射不会自己打乱。')],
    [t('You got a cartoon instead of your photo', '出来的是卡通，不是照片'), t('This template keeps the photograph. A flat vector redraw is the Google AI Mode toy, which is a different tool and does not download a video. If a render on this page comes back illustrated, re-render; do not "fix" it by pasting the vector prompt into a box this page does not have.', '这个模板保留照片。扁平矢量重绘是 Google AI Mode 的小玩具，那是另一个工具，也下不了视频。如果本页的成片变成了插画，重新生成一次；不要把矢量提示词贴进一个本页根本没有的输入框来「修」。')],
    [t('Generation fails or is rejected', '生成失败或被拒绝'), t('Photos of minors without consent, celebrities, or people who did not agree are rejected. Failed renders are credited back. Retry with photos you are allowed to use.', '未经同意的未成年人、名人、或没有同意出镜的人会被拒绝。失败的渲染会返还积分。换你有权使用的照片再试。')],
  ] as const;
  const scenes = [
    [t('You and one friend', '你和一位朋友'), t('The clip this page generates. Left head, right head, same laugh, same kick. Tag them. The joke is that you already share a group chat and now you share a beat.', '本页生成的就是这一条。左头、右头、同一个笑、同一个重拍。记得 @ 对方。笑点是你们本来就在一个群里，现在还共享一个节拍。')],
    [t('A couple', '一对'), t('Same two slots. The headphones do the styling, so a plain portrait is enough. Matching smiles read louder than matching outfits, because the outfits never appear.', '还是这两个位置。造型靠耳机完成，所以一张普通正脸就够。笑容齐比衣服齐更有用，因为衣服根本不入画。')],
    [t('You and a pet', '你和一只宠物'), t('Put yourself on the left and the animal on the right, or the other way around. The pet needs a front-facing face, not a shot from above.', '你放左边、动物放右边，反过来也行。宠物要正脸，不要俯拍。')],
  ] as const;
  return <div className="viral-home">{howToJsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }} /> : null}
    <ViralHeader onStart={focusGenerator}/>
    <main>
      <section className="hero" id="generator"><div className="container"><div className="hero-badge"><Flame size={16}/><span>{t('Headbop AI is three days into its wave', 'Headbop AI 这一波才第三天')}</span></div><h1>{t('Headbop AI', 'Headbop AI')}<span className="hl">{t(' — two photos, one synced nod', ' — 两张照片，一次同拍点头')}</span></h1><p className="hero-sub">{t(`Headbop AI on this page is a 5-second duo: two sticker-cut heads, pink headphones on the left and lavender headphones on the right, dipping on the same beat over a mint-and-lavender card.`, `本页的 Headbop AI 是一条 5 秒双人片：两颗贴纸头像，左边粉色耳机、右边浅紫耳机，在薄荷绿到薰衣草紫的卡片上卡着同一个节拍点头。`)}</p><TemplateGenerator key={template.id} template={template} open embedded onOpenChange={() => {}}/></div></section>

      <section className="sec" id="proof"><div className="container"><div className="sec-head"><p className="kick">{t('Photos in, clip out', '原图进去，成片出来')}</p><h2>{t('These two portraits made this Headbop AI clip', '就是这两张原图，生成了这条 Headbop AI')}</h2><p className="sub">{t('The left portrait is upload one. The right portrait is upload two. The video under them is the result: the same two faces, nodding together for 5 seconds. That is the whole operation.', '左边这张是上传一，右边这张是上传二。下面的视频就是结果：同一两张脸，一起点头 5 秒。操作就是这些。')}</p></div>
        <div className="grid2" style={{ maxWidth: 820, margin: '0 auto' }}>
          <figure className="tcard"><img src="/templates/headbop-upload-left.jpg" alt={t('Upload one for Headbop AI: a lifestyle portrait, space buns, face filling the frame, no headphones', 'Headbop AI 的上传一：一张生活照，双丸子头，脸占满画面，没有耳机')} width={800} height={1066} style={{ width: '100%', height: 'auto', display: 'block' }} loading="lazy"/><div className="tmeta"><b>{t('Upload 1 · the left head', '上传 1 · 左边的头')}</b><p className="sub">{t('A plain portrait. Space buns, face forward. The template adds the pink headphones.', '一张普通生活照。双丸子，正脸。粉色耳机是模板加上的。')}</p></div></figure>
          <figure className="tcard"><img src="/templates/headbop-upload-right.jpg" alt={t('Upload two for Headbop AI: a lifestyle portrait, curly hair, face filling the frame, no headphones', 'Headbop AI 的上传二：一张生活照，卷发，脸占满画面，没有耳机')} width={800} height={1066} style={{ width: '100%', height: 'auto', display: 'block' }} loading="lazy"/><div className="tmeta"><b>{t('Upload 2 · the right head', '上传 2 · 右边的头')}</b><p className="sub">{t('A plain portrait. Curls, face forward. The template adds the lavender headphones.', '一张普通生活照。卷发，正脸。浅紫耳机是模板加上的。')}</p></div></figure>
        </div>
        <figure className="tcard" style={{ maxWidth: 680, margin: '24px auto 0' }}><div className="tv tv-full" style={{ aspectRatio: '5/4', '--g1': '#f9a8d4', '--g2': '#7c3aed' } as CSSProperties}><TemplateCardVideo id="headbop-duo-sync" colors={['#f9a8d4', '#7c3aed']}/><span className="tv-play"><Play size={16}/></span></div><div className="tmeta"><b>{t('The result · the Headbop AI duo', '成片 · Headbop AI 双人同拍')}</b><p className="sub">{t('Same two faces. Five seconds. One beat. The headphones, the sticker edge, the stars and the equalizer come with the template.', '还是这两张脸。五秒。一个节拍。耳机、贴纸边、星星和均衡器是模板自带的。')}</p></div></figure>
        <p className="sub" style={{ textAlign: 'center', maxWidth: 720, margin: '16px auto 0' }}>{t('Read it as a caption, not a mood board. Portrait one (space buns, no headphones) went into the left slot. Portrait two (curls, no headphones) went into the right slot. The video above is what the template makes from them: pink headphones on the left, lavender on the right, both heads nodding. On your turn, those two slots take your photos. You do not redraw the card, and you do not animate the nod by hand.', '把它当成说明，而不是情绪板。第一张（双丸子，没有耳机）进了左侧位置。第二张（卷发，没有耳机）进了右侧位置。上面的视频是模板用它们做出来的：左边粉色耳机，右边浅紫耳机，两颗头一起点。轮到你时，这两个位置放你的照片。你不用重画卡片，也不用手去抠这个点头。')}</p>
      </div></section>

      <section className="sec sec-alt" id="how"><div className="container"><div className="sec-head"><p className="kick">{t('Make one', '做一条')}</p><h2>{t('How to make a Headbop AI video', '如何制作 Headbop AI 视频')}</h2><p className="sub">{t('Four steps. No app, no timeline, no prompt box.', '四步。不用装 App，不用时间线，没有提示词框。')}</p></div><div className="grid4s">{steps.map(([title, desc], i) => <div className="step" key={title}><div className="num">{i + 1}</div><h3>{title}</h3><p>{desc}</p></div>)}</div></div></section>

      <section className="sec" id="guide"><div className="container guide"><div className="sec-head"><p className="kick">{t('The trend, in one place', '趋势，放在一处')}</p><h2>{t('Where Headbop AI came from, and how this 5-second nod works', 'Headbop AI 从哪来，以及这 5 秒点头怎么工作')}</h2></div>
        <figure className="guide-fig"><img src="/templates/headbop-ai-og.jpg" alt={t('Headbop AI on ViralReel: two sticker-cut heads, pink headphones and lavender headphones, laughing on a mint-and-lavender card', 'ViralReel 上的 Headbop AI：两颗贴纸头像，粉色耳机和浅紫耳机，在薄荷绿到薰衣草紫的卡片上笑')} width={1200} height={630} loading="lazy"/><figcaption>{t('The Headbop AI duo on ViralReel (viralreel.app). Two photos, 5 seconds.', 'ViralReel（viralreel.app）上的 Headbop AI 双人片。两张照片，5 秒。')}</figcaption></figure>

        <h3>{t('Short answer', '简短回答')}</h3>
        <p>{t('A Headbop AI video on ViralReel is a 5-second MP4 of two people nodding in sync. You make it at https://www.viralreel.app/headbop-ai. Upload two front-facing photos, leave the length at 5 seconds, leave the ratio on auto (the reference is 5:4, 1000 by 800), and press generate. It costs credits — the 720p price is in the credits section below, and the button shows the exact charge for whatever resolution you pick. Rendering takes a few minutes. There is no free credit. Failed jobs are credited back. ViralReel is not affiliated with Google, TikTok, or the people who started the trend. Label the post as AI.', '在 ViralReel 上，一条 Headbop AI 视频是两个人同拍点头的 5 秒 MP4。制作地址：https://www.viralreel.app/zh/headbop-ai 。上传两张正脸，时长留在 5 秒，画幅留在自动（参考片是 5:4，1000×800），然后生成。按积分计费——720p 的费用写在下面「要多少积分」那一节，按钮会按你选的分辨率显示确切费用。渲染需要几分钟。没有免费积分。失败会退回。ViralReel 与 Google、TikTok 以及趋势发起者无关。发布时标注 AI。')}</p>

        <h3>{t('What happens in the 5 seconds?', '这 5 秒里发生了什么？')}</h3>
        <p>{t('Nothing is said. The card is mint at the top and lavender at the bottom, dotted, with a few stars and two music notes. Along the bottom, short bars in pink, yellow and lavender jump like an equalizer. Two heads sit in white sticker outlines. The left one wears pink headphones and laughs with the hair tied up. The right one wears lavender headphones and laughs with the curls loose. Both dip on the kick and come back up together, five seconds, then it ends. Your photos replace the faces. The card, the outlines, the headphone colors and the timing stay.', '没有人说话。卡片上绿下紫，布着小点、几颗星星和两个音符。底部一排粉、黄、浅紫的短条像均衡器一样跳。两颗头坐在白色贴纸边里。左边扎着头发、戴粉色耳机、在笑。右边卷发散着、戴浅紫耳机、也在笑。两颗头在重拍上一起低下去、再一起抬起来，五秒，结束。你的照片替换脸。卡片、白边、耳机颜色和节奏留下。')}</p>

        <h3>{t('Where the Headbop AI wave came from', 'Headbop AI 这一波从哪来')}</h3>
        <p>{t('The nod itself is older than the chatbot version. Phonk edits and hand-drawn anime heads had been snapping on kicks under #headbop for a while, and some animators have said, plainly, that the AI ones are not better. What changed on 12 December 2026 was the effort. Google AI Mode, the interactive answer inside Search, started returning a vector redraw of whatever picture you attached, plus sliders — Tempo in BPM, Bounce, sometimes a switch between nodding together and nodding in turn. People screen-recorded the card, dropped a phonk sound on it, and posted. The sentence that got copied was short: "make a vector animation like the one the head bop does with its head." That sentence redraws a cartoon. It does not keep a photograph, and the card has no download button.', '这个点头比聊天机器人版本更早。phonk 剪辑和手绘动漫头像在 #headbop 下面卡着重拍甩头，已经有一阵子了，也有动画师直说 AI 版并不更好。2026 年 12 月 12 日变掉的是力气。Google 搜索里的 AI Mode 开始对你附上的图返回一个矢量重绘，外加滑块——BPM 节奏、幅度，有时还有「一起点」和「轮流点」的开关。人们把卡片录下来，配上一段 phonk，发出去。被抄走的那句话很短：「make a vector animation like the one the head bop does with its head。」这句话重画的是卡通。它不保留照片，卡片上也没有下载按钮。')}</p>

        <h3>{t('The timeline', '时间线')}</h3>
        <ul className="why-list">{timeline.map(([when, what]) => <li key={when}><strong>{when} — </strong>{what}</li>)}</ul>

        <h3>{t('Where the trend sits today', '趋势现在在哪')}</h3>
        <p>{t('As of 15 December 2026 the vector posts are still the ones climbing, because the trick is new enough that a screen recording of a slider counts as the joke. The friction is also already obvious: AI Mode is reported to need a signed-in account and English search, it sometimes answers with code instead of a card, the cartoon does not match the photo, and you still have to record your screen and find a sound. That is why a 5-second file, with the beat already in it and the faces left as photographs, is the version people will actually send to one specific friend. The window is this week, not next month.', '截至 2026 年 12 月 15 日，还在往上走的仍是矢量帖，因为这招新到「录一段滑块」本身就是笑点。别扭的地方也已经很明显：AI Mode 据报需要登录并且搜索语言是英文，有时回的是代码而不是卡片，卡通对不上照片，你还得自己录屏、再找一段声音。所以一条 5 秒的文件——节拍已经在里面、脸还是照片——才是人们真会发给某一个朋友的版本。窗口是这一周，不是下个月。')}</p>

        <h3>{t('Why Headbop AI spread', 'Headbop AI 为什么传开')}</h3>
        <p>{t('Three things stacked, and none of them is "AI is magic." First, the nod was already a readable gesture. Anyone who has seen a phonk edit knows that a head dropping on the kick means the beat, even with the sound off. Second, the December trick removed the drawing. One picture, one sentence, a slider you can drag on camera. Third, the cast is whoever you have a photo of. A solo nod is a reaction image. A duo is a tag. The duo is the one that pulls a second person into the post, which is why this page is built for two uploads and not for a four-head clone of one selfie.', '三件事叠在一起，没有一件是「AI 很神奇」。第一，这个点头本来就读得懂。看过 phonk 剪辑的人，就算关掉声音，也知道头在重拍上低下去就是节拍。第二，12 月这招把画画这步拿掉了。一张图、一句话、一个可以当着镜头拖的滑块。第三，角色就是你手头有照片的人。一个人点头是一张反应图。两个人点头是一次 @。双人版会把第二个人拉进帖子里，所以本页做成两个上传位，而不是把一张自拍克隆成四颗头。')}</p>

        <h3>{t('What a Headbop AI video costs in credits', '一条 Headbop AI 视频要多少积分')}</h3>
        <p>{t(`The clip is a fixed 5 seconds. At 720p it costs ${credits720} credits on the current table, and ${creditsPerUsd} credits equal $1. The generate button shows the exact number for the resolution you have selected before you press it. There is no free render. A failed or canceled job returns the credits. Later clips come from a pack at https://www.viralreel.app/pricing or a monthly plan at https://www.viralreel.app/subscribe.`, `视频固定 5 秒。按当前价目，720p 消耗 ${credits720} 积分，${creditsPerUsd} 积分等于 1 美元。生成按钮会在你按下之前，按已选分辨率显示确切数字。没有免费的一次。失败或取消会退回积分。之后的片子用 https://www.viralreel.app/zh/pricing 的积分包，或 https://www.viralreel.app/zh/subscribe 的月付。`)}</p>

        <h3>{t('The prompt, if you are not using this template', '如果你不用这个模板，提示词在这')}</h3>
        <p>{t('On ViralReel you type nothing. The template has its prompt, and a prompt saved in the admin overrides it. If you are driving another image-to-video model yourself, this is the description of the duo, not the cartoon:', '在 ViralReel 上你一个字都不用打。模板自带提示词，后台保存的提示词会盖过它。如果你自己在驱动另一个图生视频模型，下面这段写的是双人片，不是卡通：')}</p>
        <p><em>{t('"Use my two photos as the exact faces. 5 seconds, 5:4. A flat card, mint at the top and lavender at the bottom, tiny white dots, a few stars, two music notes. Pastel equalizer bars along the bottom. The first photo is the left head: chunky pink headphones, white sticker outline, laughing, hair fully visible. The second photo is the right head: chunky lavender headphones, white sticker outline, laughing, hair fully visible. Both heads nod down on every kick and lift together. No shoulders. Keep each face, hair and age exactly. No text. Audio: a short punchy beat, the nods locked to the kicks, no singing."', '「用我的两张照片当精确的脸。5 秒，5:4。一张扁平卡片，上薄荷绿、下薰衣草紫，细小白点、几颗星星、两个音符。底部一排粉彩均衡器。第一张照片是左边的头：厚粉色耳机、白色贴纸边、在笑、头发完整。第二张照片是右边的头：厚浅紫耳机、白色贴纸边、在笑、头发完整。两颗头在每个重拍上低下去、再一起抬起。不要肩膀。脸、头发和年龄严格保留。无文字。音频：一段短而冲的节拍，点头卡在重拍上，没有人声。」')}</em></p>
        <p>{t('The sentence that started the 12 December wave is a different instruction, and it will not produce this clip: "make a vector animation like the one the head bop does with its head." That one asks for a cartoon and a slider. Keep the two prompts apart.', '掀起 12 月 12 日那一波的句子是另一条指令，它做不出这条片子：「make a vector animation like the one the head bop does with its head。」那句要的是卡通和滑块。两条提示词分开用。')}</p>

        <h3>{t('Photos that survive the nod', '点头之后还认得出来的照片')}</h3>
        <ul className="why-list">{photoTips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
        <p>{t('The two example portraits are everyday photos: face forward, hair fully in frame, no headphones. That is the input. The template brings the headphones, the sticker edge and the nod.', '两张示例是日常照片：正脸、头发完整、没有耳机。那是输入。耳机、贴纸边和点头由模板来加。')}</p>

        <h3>{t('When the render goes wrong', '渲染出了问题时')}</h3>
        <ul className="why-list">{troubleshooting.map(([problem, fix]) => <li key={problem}><strong>{problem} — </strong>{fix}</li>)}</ul>

        <h3>{t('Who to put in the two slots', '两个位置该放谁')}</h3>
        <div className="grid2">{scenes.map(([title, desc]) => <div className="feat" key={title}><h3>{title}</h3><p>{desc}</p></div>)}</div>

        <h3>{t('Questions about the scene', '关于这个场面的问题')}</h3>
        <p><strong>{t('Can I make a Headbop AI video with one photo?', '只用一张照片能做 Headbop AI 吗？')}</strong> {t('Yes. The empty slot keeps the head already in the reference clip. Two photos replace both heads. One photo replaces one.', '能。空着的位置会保留参考片段里现成的头。两张照片换掉两边。一张照片换掉一边。')}</p>
        <p><strong>{t('Will people know it is us?', '别人看得出是我们吗？')}</strong> {t('If the photos are sharp and front-on, yes. The nod is the whole performance, so recognition has to survive a dropped chin. Hair does more work than clothes, because the clothes are not in the shot.', '照片清晰、正面，就看得出。整场表演就是这个点头，所以别人得在下巴压下去之后还认得你。头发比衣服有用，因为衣服不在画面里。')}</p>
        <p><strong>{t('Do I add the phonk sound myself?', 'phonk 要我自己加吗？')}</strong> {t('The duo ships with the audio that is in the reference clip, and the nods are cut to it. If you want the specific track that was on the biggest posts on 14 December — "som original" by maki — add that from the TikTok, Reels or Shorts sound library after you download. Do not assume this file is that song.', '双人片带的是参考片段里的声音，点头是按它剪的。如果你想要 12 月 14 日最大那几条帖子上的特定曲目——maki 的「som original」——下载之后从 TikTok、Reels 或 Shorts 的声音库里加。不要默认这个文件就是那首歌。')}</p>
        <p><strong>{t('Is the Headbop AI clip a real recording of those two people?', '这条 Headbop AI 是那两个人的真实录像吗？')}</strong> {t('No. The example is a generated nod built around two portraits. The faces in the stills are the faces in the video because the video was made from those stills. Your version works the same way, with your photos.', '不是。示例是围绕两张肖像生成的点头。静帧里的脸和视频里的脸是同一张，因为视频就是用那两张做的。你的版本同理，用你的照片。')}</p>

        <p className="guide-more"><Link href="/blog/how-to-make-headbop-ai-video">{t('Read the full how-to', '阅读完整教程')}</Link> · <Link href="/blog/why-headbop-ai-went-viral">{t('Why the nod took off', '为什么这个点头传开了')}</Link> · <Link href="/wow-you-can-really-dance-ai">{t('Wow You Can Really Dance AI', 'Wow You Can Really Dance AI')}</Link> · <Link href="/pricing">{t('Credit packs', '积分包')}</Link> · <Link href="/subscribe">{t('Monthly plans', '月付方案')}</Link></p>
      </div></section>

      <section className="sec sec-alt" id="faq"><div className="container"><div className="sec-head"><p className="kick">{t('FAQ', '常见问题')}</p><h2>{t('Questions people ask about Headbop AI', '大家会问的 Headbop AI 问题')}</h2></div><div className="faq-list">{faq.map(([question, answer], i) => <details key={question} open={i === 0}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>

      <section className="sec" id="related"><div className="container"><div className="sec-head"><p className="kick">{t('Keep going', '接着看')}</p><h2>{t('The two Headbop AI write-ups', '两篇 Headbop AI 文章')}</h2></div><div className="cluster">
        <div><h3>{t('Make the clip', '把片子做出来')}</h3><Link href="/blog/how-to-make-headbop-ai-video">{t('How to make a Headbop AI video', '怎么制作 Headbop AI 视频')}</Link><Link href="/headbop-ai#generator">{t('Open the generator', '打开生成器')}</Link></div>
        <div><h3>{t('Why it spread', '它为什么传开')}</h3><Link href="/blog/why-headbop-ai-went-viral">{t('Why Headbop AI went viral', 'Headbop AI 为什么爆火')}</Link><Link href="/headbop-ai#proof">{t('See the example', '看这条示例')}</Link></div>
        <div><h3>{t('Other duos on ViralReel', 'ViralReel 上的其他双人')}</h3><Link href="/wow-you-can-really-dance-ai">{t('Wow You Can Really Dance AI', 'Wow You Can Really Dance AI')}</Link><Link href="/huss-huss-huss-ai-template">{t('Huss Huss Huss', 'Huss Huss Huss')}</Link></div>
      </div></div></section>

      <section className="final-cta"><div className="container"><h2>{t('Two photos. One beat. Post it this week.', '两张照片。一个节拍。这周发出去。')}</h2><p>{t('The vector posts are still screen recordings. A Headbop AI file with your face and theirs in it is the one you can actually send.', '矢量帖现在还是录屏。一条带着你的脸和对方的脸的 Headbop AI 文件，才是你真能发出去的。')}</p><button className="btn btn-primary btn-lg" onClick={focusGenerator}>{t('Make the nod', '做出这个点头')}<ArrowRight size={16}/></button></div></section>
    </main>
    <ViralFooter/>
  </div>;
}
