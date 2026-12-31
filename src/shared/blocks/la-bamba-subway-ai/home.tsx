'use client';

/* eslint-disable @next/next/no-img-element */

import { appendGuaranteeFaq } from '@/shared/lib/faq-guarantee';
import { useEffect, type CSSProperties, type ReactNode } from 'react';
import { ArrowRight, Check, Clock, Flame, Music2, Play, TrainFront, Users } from 'lucide-react';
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
import { laBambaSubwayTemplates } from './templates';
import { LA_BAMBA_FAQ } from './faq';
import { LA_BAMBA_HOW_TO_STEPS } from './steps';
import '@/shared/blocks/viral-home/home.css';

function PlatformIcon({ type }: { type: 'tiktok' | 'youtube' | 'instagram' | 'x' | 'reddit' }) {
  const paths: Record<string, ReactNode> = {
    tiktok: <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.9 2.9 0 1 1-2.31-2.84V9.25a6.35 6.35 0 1 0 5.76 6.32V8.69a8.16 8.16 0 0 0 4.77 1.52V6.79a4.85 4.85 0 0 1-1-.1z" />,
    youtube: <><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81z"/><path fill="#fff" d="m9.55 15.57 6.27-3.57-6.27-3.57z"/></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.5" y="6.5" r="1" fill="currentColor"/></>,
    x: <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93zm-1.29 19.5h2.04L6.49 3.24H4.3z" />,
    reddit: <path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm5.01 4.74a1.25 1.25 0 1 0-1.95.94l-2.91-.62a.34.34 0 0 0-.41.26l-.9 4.17c-1.87.06-3.56.62-4.79 1.5a1.76 1.76 0 0 0-.81 3.33c-.03.17-.05.35-.05.53 0 2.7 3.12 4.87 7 4.87s7-2.17 7-4.87c0-.18-.02-.36-.04-.52a1.76 1.76 0 0 0-2.95-1.11c-1.2-.86-2.85-1.42-4.68-1.49l.8-3.75 2.6.55a1.25 1.25 0 0 0 2.09-1.09zM8.6 13.02a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0 2.5zm6.8 0a1.25 1.25 0 0 0 0 2.5 1.25 1.25 0 0 0 0 2.5z" />,
  };
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{paths[type]}</svg>;
}

export function LaBambaSubwayAiHome({ creditsPerUsd = 12, videoCosts = getVideoCostTable(), pageUrl }: { creditsPerUsd?: number; videoCosts?: ReturnType<typeof getVideoCostTable>; pageUrl?: string }) {
  const locale = useLocale();
  const zh = locale === 'zh';
  const t = (en: string, cn: string) => zh ? cn : en;
  useEffect(() => { track('view_template', { template: 'la_bamba_subway_ai' }); }, []);
  const template = laBambaSubwayTemplates[0];
  const focusGenerator = () => { document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  const start = () => focusGenerator();
  const steps = LA_BAMBA_HOW_TO_STEPS.map((step) => [zh ? step.name.zh : step.name.en, zh ? step.text.zh : step.text.en] as const);
  const faq = appendGuaranteeFaq(LA_BAMBA_FAQ[zh ? 'zh' : 'en'], zh);
  const howToJsonLd = buildHowToJsonLdFromSteps({
    name: t('How to make a La Bamba Subway AI video', '如何制作 La Bamba Subway AI 视频'),
    description: t('Upload two photos, keep the 15-second vertical settings, generate the N-train clip, and download the MP4.', '上传两张照片，保持 15 秒竖屏设置，生成 N 线片段，下载 MP4。'),
    url: pageUrl,
    steps: steps.map(([name, text]) => ({ name, text })),
  });
  const features = [
    [TrainFront, t('The car does not recast', '车厢不换'), t('Orange plastic seats, the yellow N, and the stacked destination boards stay in every take. Faces are the only swap.', '橙色塑料座椅、黄色 N、上下两块线路牌，每一条都还在。换的只有脸。')],
    [Users, t('Two jobs on one bench', '一张长椅，两种戏'), t('The left rider commits to the song. The right rider watches, then loses the straight face. Friends, a couple, or a parent and child can play that pair.', '左边的人把歌唱完。右边的人先看着，最后绷不住。朋友、情侣、父母和孩子都能演这一对。')],
    [Music2, t('Astoria one way, Coney Island the other', '一边 Astoria，一边 Coney Island'), t('The stacked boards above the window still read Astoria / Ditmars Blvd and Coney Island, with the yellow N beside them. That sign is how people recognise the car before they hear the song.', '车窗上方的两块线路牌仍写着 Astoria / Ditmars Blvd 和 Coney Island，旁边是黄色 N。很多人还没听到歌，先认出的是这块牌子。')],
    [Clock, t('One take, no cut', '一整段，没有切开'), t('The phone rides with the car from the quiet sit to the last laugh. A vertical post needs no extra edit.', '手机跟着车厢，从安静坐着到最后的笑。竖屏发出去不用再剪。')],
  ] as const;
  const beats = [
    ['0–3s', t('Still riders', '还在坐着'), t('Hands stay on the laps. Both riders look down the car. The seatmate glances toward the lens.', '双手放在腿上。两个人都望向车厢深处。邻座朝镜头看一眼。')],
    ['3–6s', t('A look at the camera', '看向镜头'), t('Both faces turn in. The singer already looks like they know the chorus is coming.', '两张脸转过来。唱歌的人已经像是知道副歌要来了。')],
    ['6–9s', t('The song starts', '开口唱'), t('The left rider faces the band, mouth open, fists keeping time. The seatmate watches him.', '左边的人转向乐队，张嘴，双拳打着拍。邻座看着他。')],
    ['9–13s', t('Arm toward the N', '手臂举向 N'), t('One arm goes up toward the yellow N. The right rider turns to the lens and grins.', '一只手臂朝黄色 N 标举起来。右边的人转向镜头，笑出来。')],
    ['13–15s', t('Clap and wave', '拍手挥手'), t('The arm comes down. Both riders clap or wave. The seatmate is still laughing at the last frame.', '手臂放下。两个人拍手或挥手。邻座到最后一帧还在笑。')],
  ] as const;
  const timeline = [
    ['2026-11-26', 'Thanksgiving Day. Rain and wind postpone the Macy’s parade. A Livingston family rides the N train back from a cinema. Performers start “La Bamba”. Thomas Mercado, 64, sings. Roma sits beside him. Caitlin Reid films.', '感恩节。风雨推迟梅西游行。利文斯顿一家看完电影坐 N 线回去。乐手唱起《La Bamba》。64 岁的 Thomas Mercado 跟上。Roma 坐在旁边。Caitlin Reid 拍下。'],
    ['2026-12-04', 'TODAY.com publishes the family interview and names the man in the clip. The first public upload date is not confirmed; this is the day the story gets a name.', 'TODAY.com 发出家庭采访，给片子里的人起了名字。最早公开上传日期没有核实；这一天，这件事有了姓名。'],
    ['2026-12-08', 'The earliest AI remakes we can point to appear. Both put two new people on the same orange seats.', '目前能指认的最早 AI 重拍出现。两条都把两个新人放上同一排橙色座位。'],
    ['2026-12-11', 'TODAY airs Mercado talking about the song and two years of prostate-cancer treatment. The same reporting puts the Instagram post past 120 million views.', 'TODAY 播出 Mercado 谈这首歌，以及两年的前列腺癌治疗。同一则报道写到 Instagram 观看超过 1.2 亿。'],
    ['2026-12-24', 'BBC Scotland reports the family used the attention to raise money for Maggie’s. Late-December feeds still pair a loud singer with a quieter seatmate.', 'BBC Scotland 报道这家人用这波关注为 Maggie’s 筹款。十二月底的信息流仍在把大声唱歌的人和更安静的邻座配在一起。'],
    ['2026-12-31', 'The joke is still recognisable in a scroll. The first spike is over.', '刷到仍能一眼认出这个笑点。第一波高峰已经过去。'],
  ] as const;
  const scenes = [
    [t('The parent who cannot stay quiet', '忍不住的那位家长'), t('That is the original pairing. Put the parent on the left and yourself on the right. The caption can stay as small as “every family trip”.', '这就是原片的搭配。家长坐左边，你坐右边。文案小到一句“每次家庭出行”就够。')],
    [t('Whoever would actually sing', '真的会唱的那个人'), t('In a couple, pick the person who would start a song on a packed train. The other person plays the look that cannot decide between hiding and smiling.', '情侣里，选那个会在满车厢里开口的人。另一个人演出那种又想躲、又忍不住笑的表情。')],
    [t('The friend who takes the aux', '永远抢放歌的朋友'), t('Every group has one. Give them the left seat. You take the laugh. It works as a birthday post without booking a room.', '每个圈子都有这样一个人。左边给他们。你负责笑。不用订房间的生日帖。')],
    [t('The show-off sibling', '爱出风头的那个'), t('One of you performs in public. The other one wants the floor to open. Cast it that way and drop it in the family chat before dinner.', '你们里总有一个在公共场合表演，另一个恨不得地板裂开。按这个排，晚饭前丢进家庭群。')],
    [t('You and the louder roommate', '你和更大声的室友'), t('If the dog would sing first, put the dog on the left. If you would, you sing and the dog stares at the phone from the right seat.', '如果狗会先唱，就把狗放左边。如果是你，你来唱，狗坐右边盯着手机。')],
  ] as const;
  const troubleshooting = [
    [t('The right rider joins the song', '右边的人也开口唱'), t('The seats slipped. Run the same two photos once more. If it repeats, pick another model — some engines ignore which file was first.', '座位串了。用同样两张照片再跑一次。如果还这样，换一个模型——有的引擎不认哪个文件排第一。')],
    [t('No arm goes up', '没有人举手'), t('That beat lands around the eleven-second mark on the example clip. Retry once before you change photos.', '示例片里这个动作大约在十一秒。先重试，再换照片。')],
    [t('A grin smears', '咧嘴时糊了'), t('The source file is usually soft, side-on, or filtered. Replace that one slot with a sharper front-facing picture.', '多半是源文件发虚、侧脸或滤镜太重。把那个位置换成更清楚的正面照。')],
    [t('The set walks off', '场景跑掉了'), t('The reference clip is supposed to lock the car. Re-render once. If the seats keep turning into another room, the selected model is not following the reference.', '参考视频本应锁住车厢。先重渲一次。如果座位还在变成别的房间，说明当前模型没跟上参考。')],
    [t('The job comes back blocked', '任务被拦回来'), t('Celebrity faces, printed faces on shirts, and people who did not agree get stopped. Credits return. Upload photos you have the right to use.', '名人脸、衣服上印的脸、未同意出镜的人会被拦住。积分会退回。请上传你有权使用的照片。')],
  ] as const;
  return <div className="viral-home">{howToJsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }} /> : null}
    <ViralHeader onStart={start}/>
    <main>
      <section className="hero"><div className="container"><div className="hero-badge"><Flame size={16}/><span>{t('La Bamba Subway AI is still posting', 'La Bamba Subway AI 还在发')}</span></div><h1>{t('La Bamba Subway AI', 'La Bamba Subway AI')}<span className="hl">{t(' — two photos, one N train', '——两张照片，一列 N 线')}</span></h1><p className="hero-sub">{t('La Bamba Subway AI sits two people on the orange bench of a New York subway car. The left rider sings “La Bamba” with an arm in the air. The right rider laughs. Upload two clear photos, keep the 15-second vertical settings, and generate. The cost is on the button before you start. No free tier.', 'La Bamba Subway AI 把两个人排进纽约地铁的橙色长椅。左边的人举手唱《La Bamba》。右边的人笑。上传两张清楚的照片，保持 15 秒竖屏设置，点生成。费用在开始前的按钮上。没有免费额度。')}</p><TemplateGenerator key={template.id} template={template} open embedded onOpenChange={() => {}}/></div></section>

      <section className="sec" id="demo"><div className="container"><div className="sec-head"><p className="kick">{t('From photo to seat','从照片到座位')}</p><h2>{t('Two everyday photos of the example riders','示例乘客的两张生活照')}</h2><p className="sub">{t('These are lifestyle photos of the two people in the clip below, not frames cut from the video. Upload a sharp photo of each person you want in those two seats. They do not need to look like the example riders, and the two photos do not need to match each other. A clear face is enough for the template to replace the rider. The example faces are not the Mercado family.','下面是片子里这两个人的生活照，不是从视频里截出来的画面。把你想放进这两个座位的人各传一张清楚的照片。不用长得像示例乘客，两张照片也不用互相搭配。脸清楚，模板就能换人。示例里的脸不是 Mercado 一家。')}</p></div>
        <div className="grid2">
          <figure className="tcard"><div className="tv tv-full" style={{ '--g1': '#f59e0b', '--g2': '#365314' } as CSSProperties}><img src="/templates/la-bamba-demo-photo-singer.jpg" alt={t('Lifestyle photo of the left-seat singer: curly hair, cream T-shirt, facing the camera indoors', '左边座位歌手的生活照：卷发、奶油色 T 恤，室内正对镜头')} loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', borderRadius: 10 }}/></div><div className="tmeta"><b>{t('Photo · slot 1 → left seat', '示例照片 · 位置一 → 左边座位')}</b></div></figure>
          <figure className="tcard"><div className="tv tv-full" style={{ '--g1': '#fde68a', '--g2': '#854d0e' } as CSSProperties}><img src="/templates/la-bamba-demo-photo-seatmate.jpg" alt={t('Lifestyle photo of the right-seat rider: yellow cardigan, hair in a bun, facing the camera on a city sidewalk', '右边座位乘客的生活照：黄色开衫，头发盘起，在街上正对镜头')} loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', borderRadius: 10 }}/></div><div className="tmeta"><b>{t('Photo · slot 2 → right seat', '示例照片 · 位置二 → 右边座位')}</b></div></figure>
        </div>
        <figure className="tcard" style={{ maxWidth: 420, margin: '24px auto 0' }}><div className="tv tv-full" style={{ aspectRatio: '9/16', '--g1': '#f59e0b', '--g2': '#365314' } as CSSProperties}><TemplateCardVideo id="la-bamba-subway-couple" colors={['#f59e0b', '#365314']}/><span className="tv-play"><Play size={16}/></span></div><div className="tmeta"><b>{t('The clip those two photos sit inside', '这两张照片对应的成片')}</b><p className="sub">{t('Fifteen seconds on the N train — the grin, the arm, the laugh.', 'N 线上的十五秒——咧嘴、举手、笑场。')}</p></div></figure>
      </div></section>

      <section className="sec sec-alt" id="how"><div className="container"><div className="sec-head"><p className="kick">{t('Make it','开始制作')}</p><h2>{t('How to make a La Bamba Subway AI video','如何制作 La Bamba Subway AI 视频')}</h2><p className="sub">{t('Four steps. No app, no CapCut hunt, no prompt.','四步。不用装 App，不用找 CapCut 模板，不用写提示词。')}</p></div><div className="grid4s">{steps.map(([title,desc],i) => <div className="step" key={title}><div className="num">{i+1}</div><h3>{title}</h3><p>{desc}</p></div>)}</div></div></section>

      <div className="logos"><p className="lbl">{t('Creators are posting ViralReel videos on','创作者们正在这些平台发布 ViralReel 视频')}</p><div className="row"><span className="soc tiktok"><PlatformIcon type="tiktok"/>TikTok</span><span className="soc youtube"><PlatformIcon type="youtube"/>YouTube Shorts</span><span className="soc instagram"><PlatformIcon type="instagram"/>Instagram Reels</span><span className="soc x"><PlatformIcon type="x"/>X / Twitter</span><span className="soc reddit"><PlatformIcon type="reddit"/>Reddit</span></div></div>
      <section className="stats"><div className="container stats-grid"><div><div className="statnum">15<em>s</em></div><p>{t('Default length, taken from the example clip','默认时长，跟示例片一致')}</p></div><div><div className="statnum">2</div><p>{t('Photos required — left seat, then right seat','必须两张照片——先左边，再右边')}</p></div><div><div className="statnum">{creditsForDuration(videoCosts, '720p', 15)}<em className="wide-em">{t(' credits at 720p / 15s', ' 积分 · 720p / 15 秒')}</em></div><p>{t(`A few minutes to render · ${creditsPerUsd} credits = $1`,`几分钟出片 · ${creditsPerUsd} 积分 = 1 美元`)}</p></div></div></section>

      <section className="sec" id="what"><div className="container"><div className="sec-head"><p className="kick">{t('The ride','这趟车')}</p><h2>{t('What stays the same in every La Bamba Subway AI clip','每条 La Bamba Subway AI 里都不变的东西')}</h2></div><div className="grid4">{features.map(([Icon,title,desc]) => <div className="feat" key={title}><div className="ic"><Icon size={20}/></div><h3>{title}</h3><p>{desc}</p></div>)}</div></div></section>

      <section className="sec sec-alt" id="plot"><div className="container"><div className="sec-head"><p className="kick">{t('The plot','情节')}</p><h2>{t('Fifteen seconds, beat by beat','十五秒，一段一段看')}</h2><p className="sub">{t('Timed against the example clip on this page. If a beat is missing, the render drifted.','按本页示例片来对时。如果少了某一拍，说明这次生成跑偏了。')}</p></div><div className="wow-tl">{beats.map(([time,title,desc]) => <div className="wow-tl-item" key={time}><b>{time}</b><p><strong>{title} — </strong>{desc}</p></div>)}</div></div></section>

      <section className="sec" id="timeline"><div className="container"><div className="sec-head"><p className="kick">{t('How it spread','怎么传开的')}</p><h2>{t('From a Thanksgiving train ride to the AI remakes','从感恩节的一趟地铁，到后来的 AI 重拍')}</h2></div><div className="wow-tl">{timeline.map(([date,en,cn]) => <div className="wow-tl-item" key={date}><b>{date}</b><p>{t(en, cn)}</p></div>)}</div></div></section>

      <section className="sec sec-alt" id="guide"><div className="container guide"><div className="sec-head"><p className="kick">{t('The longer read','展开说')}</p><h2>{t('La Bamba Subway AI: the clip, the wave, and the seats','La Bamba Subway AI：原片、这波热度，以及那两个座位')}</h2></div>
        <h3>{t('Why the first video still matters','第一条视频为什么还重要')}</h3>
        <p>{t('The internet did not invent this on a prompt site. A real family filmed a real ride. Thomas Mercado, half Mexican, was in New York for a dream trip. Luciano later wrote that the world is his dad’s stage. Mercado told reporters the song had kept him going through treatment. That is why the original still gets shared after the AI copies arrived. Treat the family as people, not as a template. The dates sit in the timeline above; this section is the reason those dates landed.', '这件事不是提示词网站发明的。是一家人拍下了一段真实的车程。一半墨西哥血统的 Thomas Mercado 来纽约完成一次梦想旅行。Luciano 后来写道，世界是他爸爸的舞台。Mercado 对记者说，这首歌撑过了他的治疗。所以即便 AI 翻拍出现之后，原片仍在被转发。请把这家人当成人，而不是当成模板。日期写在上面的时间线里；这一段讲的是那些日期为什么能落地。')}</p>
        <h3>{t('Why a quiet train car travelled this far', '一节安静的车厢为什么能传这么远')}</h3>
        <p>{t('“La Bamba” has been famous since Ritchie Valens in 1958 and Los Lobos in 1987, but the subway recording is a live band in a metal car, not either of those records. The other half is the face beside the singer. Joy on one seat, second-hand embarrassment on the next — viewers pick a side without being asked. Then the backstory arrived. An AI template works here because the staging never changes: two seats, one take, one raised arm.', '《La Bamba》从 1958 年 Ritchie Valens、1987 年 Los Lobos 起就很有名，但地铁里那段是铁皮车厢里的现场乐队，不是这两张唱片。另一半是歌手旁边的那张脸。一边是痛快，一边是替人尴尬——观众不用被提醒就会站队。然后背景故事来了。AI 模板能成立，是因为场面从不改：两个座位、一整段、一只举起的手臂。')}</p>
        <h3>{t('Who to put on the bench','长椅上该坐谁')}</h3>
        <div className="grid3">{scenes.map(([title,desc]) => <div className="feat" key={title}><h3>{title}</h3><p>{desc}</p></div>)}</div>
        <h3>{t('A prompt, if you are not using this template','如果不用这个模板，可以参考的提示词')}</h3>
        <p>{t('ViralReel already stores the scene. The box below is only for people driving a raw photo-to-video model with the reference clip attached.','ViralReel 已经存好了场景。下面这段只给那些自己拿参考视频去跑图生视频模型的人。')}</p>
        <p><em>{t('"Recreate the reference video as one handheld take: silver New York subway car, orange seats, Astoria / Ditmars Blvd and Coney Island rollsign, yellow N bullet. Image 1 sits on the left, sings, raises one arm toward the sign, then waves. Image 2 sits on the right, watches, then laughs. Keep each photo’s face, hair and clothes. No extra passengers in the two seats, no cuts, no captions."', '「按参考视频做成一整段手持：银色纽约地铁车厢、橙色座椅、Astoria / Ditmars Blvd 与 Coney Island 线路牌、黄色 N 标志。图一坐左边，唱歌、朝标志举手，然后挥手。图二坐右边，看着，然后笑。保留每张照片的脸、头发和衣服。两个座位上不要多出乘客，不要剪切，不要字幕。」')}</em></p>
        <h3>{t('When a render goes wrong','生成出了问题怎么办')}</h3>
        <ul className="why-list">{troubleshooting.map(([problem,fix]) => <li key={problem}><Check size={15}/><strong>{problem} — </strong>{fix}</li>)}</ul>
        <p>{t('Credit numbers live in the stats strip and on the generate button. Failed jobs refund. There is no free render.','积分数字在上方数据条和生成按钮上。失败会退回。没有免费生成。')}</p>
        <p className="guide-more"><Link href="/blog/how-to-make-la-bamba-subway-ai-video">{t('The how-to article','制作长文')}</Link> · <Link href="/blog/why-la-bamba-subway-ai-went-viral">{t('Why it spread','它为什么传开')}</Link> · <Link href="/last-christmas-tell-me-when-to-go-ai">{t('Last Christmas Tell Me When to Go AI','Last Christmas Tell Me When to Go AI')}</Link> · <Link href="/pricing">{t('Credit packs','积分包')}</Link> · <Link href="/subscribe">{t('Monthly plans','月付方案')}</Link></p>
      </div></section>

      <section className="sec" id="faq"><div className="container"><div className="sec-head"><p className="kick">{t('FAQ','常见问题')}</p><h2>{t('La Bamba Subway AI questions people actually type','大家真正会搜的 La Bamba Subway AI 问题')}</h2></div><div className="faq-list">{faq.map(([question,answer],i) => <details key={question} open={i === 0}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>

      <section className="sec sec-alt" id="related"><div className="container"><div className="sec-head"><p className="kick">{t('Nearby','附近')}</p><h2>{t('If you already made the train clip','如果你已经做完这条地铁片')}</h2></div><div className="cluster">
        <div><h3>{t('La Bamba Subway AI reading','La Bamba Subway AI 阅读')}</h3><Link href="/blog/how-to-make-la-bamba-subway-ai-video">{t('How to make a La Bamba Subway AI video','怎么制作 La Bamba Subway AI 视频')}</Link><Link href="/blog/why-la-bamba-subway-ai-went-viral">{t('Why La Bamba Subway AI went viral','La Bamba Subway AI 为什么爆火')}</Link><Link href="/">{t('All templates','全部模板')}</Link></div>
        <div><h3>{t('Other two-person trends','其他双人趋势')}</h3><Link href="/wow-you-can-really-dance-ai">{t('Wow You Can Really Dance AI','Wow You Can Really Dance AI')}</Link><Link href="/headbop-ai">{t('Headbop AI','Headbop AI')}</Link><Link href="/hotel-lobby-ai-template">{t('Hotel Lobby AI','Hotel Lobby AI')}</Link></div>
        <div><h3>{t('Holiday leftovers','节日尾巴')}</h3><Link href="/last-christmas-tell-me-when-to-go-ai">{t('Last Christmas Tell Me When to Go AI','Last Christmas Tell Me When to Go AI')}</Link><Link href="/snapchat-recap-2026-ai">{t('Snapchat Recap 2026 AI','Snapchat Recap 2026 AI')}</Link><Link href="/bad-boys-reggie-scene-ai">{t('Bad Boys Reggie Scene AI','Bad Boys Reggie Scene AI')}</Link></div>
      </div></div></section>

      <section className="final-cta"><div className="container"><h2>{t('The bench is empty. Pick who sings.','长椅空着。选好谁来唱。')}</h2><p>{t('Two photos, fifteen seconds, the N train already moving.','两张照片，十五秒，N 线已经在开。')}</p><button className="btn btn-primary btn-lg" onClick={start}>{t('Take the left seat','坐上左边的位置')}<ArrowRight size={16}/></button></div></section>
    </main>
    <ViralFooter/>
  </div>;
}
