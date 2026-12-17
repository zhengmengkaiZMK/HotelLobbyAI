import { appendGuaranteeFaq } from '@/shared/lib/faq-guarantee';
import { ArrowRight } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';

import { absoluteSiteUrl } from '@/config/site-url';
import { GtaIntroHero } from '@/shared/blocks/gta-6-intro/hero';
import styles from '@/shared/blocks/gta-6-intro/page.module.css';
import {
  gtaIntroArticleSlugs,
  gtaIntroDuration,
  gtaIntroExample,
  gtaIntroGallery,
  gtaIntroMedia,
  gtaIntroPath,
  gtaIntroTemplate,
} from '@/shared/blocks/gta-6-intro/templates';
import { ViralFooter } from '@/shared/blocks/viral-home/footer';

import '@/shared/blocks/viral-home/home.css';

type Props = { params: Promise<{ locale: string }> };
const ogImage = '/templates/gta-6-intro-og.jpg';
const pageTitle = (zh: boolean) =>
  zh
    ? 'GTA 6 Intro 生成器｜用五张照片制作《复仇者联盟》式片头'
    : 'GTA 6 Intro Generator | Make an Avengers Edit with 5 Photos';
const description = (zh: boolean) =>
  zh
    ? `按出场顺序上传五张人物照，制作 ${gtaIntroDuration} 秒的 GTA 6 Intro 横屏短片。对照《复仇者联盟》版样片，查看钢铁侠到洛基的五个位置、选图技巧和积分示例。`
    : `Make a ${gtaIntroDuration}-second GTA 6 Intro with five portraits. Follow the Avengers fan edit from Iron Man to Loki, match each photo to a shot and check credit costs.`;

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const zh = locale === 'zh';
  const title = pageTitle(zh);
  const canonical = absoluteSiteUrl((zh ? '/zh' : '') + gtaIntroPath);
  return {
    title,
    description: description(zh),
    alternates: {
      canonical,
      languages: {
        en: absoluteSiteUrl(gtaIntroPath),
        zh: absoluteSiteUrl('/zh' + gtaIntroPath),
        'x-default': absoluteSiteUrl(gtaIntroPath),
      },
    },
    openGraph: {
      title,
      description: description(zh),
      type: 'website',
      url: canonical,
      images: [
        {
          url: absoluteSiteUrl(ogImage),
          width: 1200,
          height: 630,
          alt: gtaIntroTemplate.name[zh ? 1 : 0],
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: description(zh),
      images: [absoluteSiteUrl(ogImage)],
    },
  };
}

export default async function GtaIntroPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const zh = locale === 'zh';
  const t = (en: string, cn: string) => (zh ? cn : en);
  const blog = (index: 0 | 1) =>
    (zh ? '/zh' : '') + '/blog/' + gtaIntroArticleSlugs[index];
  const video = gtaIntroTemplate.previewVideo;
  const poster = `${gtaIntroMedia}/${gtaIntroExample.id}-poster.jpg`;
  const exampleTitle = gtaIntroTemplate.name[zh ? 1 : 0];
  const exampleDescription = t(
    'Tony Stark raises a glass, then Black Widow, Captain America, Wanda and Loki slide into the sunset. The frame closes into a VI before a second cast appears in panels.',
    '托尼举杯开场，黑寡妇、美国队长、旺达和洛基依次滑入落日画面。画面收成 VI 字样，随后另一组角色分格亮相。'
  );
  const howTitle = t(
    'How to make a GTA 6 Intro with five photos',
    '怎样用五张照片制作 GTA 6 Intro？'
  );
  const steps = [
    [
      t('Pick the first and last faces', '先定开场和压轴'),
      t(
        'For a birthday edit, give the organizer the first shot and save the birthday friend for Loki’s close-up. Crop five separate portraits with a little room around the hair and shoulders.',
        '做生日片时，让组织聚会的朋友先亮相，把寿星留到洛基的压轴特写。裁出五张单人照，每张都给头发和双肩留一点空间。'
      ),
    ],
    [
      t('Fill all five slots in order', '按顺序放满五个位置'),
      t(
        'Upload the opener first. Alternate light and dark outfits in slots 2–4 so the silhouettes stay distinct as they overlap. Keep the 16:9 frame to leave room for both sides.',
        '第一张放开场人物。第 2 到 4 张尽量让深浅色衣服交替出现，前后叠起来时更容易分清。保留 16:9 横屏，给两侧滑入的人物留出空间。'
      ),
    ],
    [
      t('Check the quote and the cut', '核对积分，再看两个切点'),
      t(
        'Start with 720p and check the price below Generate before submitting. Watch the fifth entrance just before the title, then pause on the final panels to catch a repeated face or a changed outfit.',
        '建议先选 720p，确认生成按钮下方的积分再提交。回看时先看第五个人有没有在片名前露脸，再暂停到最后的拼贴，检查是否有重复人脸或衣服变色。'
      ),
    ],
  ];
  const faq = appendGuaranteeFaq([
    [
      t('What is GTA 6 Intro?', 'GTA 6 Intro 是什么？'),
      t(
        'GTA 6 Intro is a fan-made opening sequence built from portraits. The Avengers example runs for 11.3 seconds. ViralReel takes five photos and defaults to an 11-second video. You do not need a game recording or a CapCut project.',
        'GTA 6 Intro 是用人物照片剪成的粉丝自制片头。《复仇者联盟》样片长 11.3 秒。用 ViralReel 制作需要五张照片，默认输出 11 秒，无需录制游戏画面或准备 CapCut 工程。'
      ),
    ],
    [
      t('Which photos work best?', '上传什么照片效果最好？'),
      t(
        'Use one subject per JPG, PNG or WebP under 10 MB. Keep both sides at least 300 pixels and the face, hair and shoulders in frame. A plain background helps preserve the outline.',
        '每张照片只留一个主体。支持 10 MB 以内的 JPG、PNG 或 WebP，宽高至少各 300 像素。露出脸、头发和肩部，背景尽量干净。'
      ),
    ],
    [
      t(
        'Can I use five looks of the same person?',
        '五张照片可以是同一个人吗？'
      ),
      t(
        'Yes. Put one look in each slot. Distinct outfits and similar framing make the five entrances easier to tell apart.',
        '可以。每个位置放一套造型。服装有区分、取景大小相近时，五次入场最容易看清。'
      ),
    ],
    [
      t('How many credits does GTA 6 Intro use?', 'GTA 6 Intro 要多少积分？'),
      t(
        'Use the quote beneath Generate for the selected model and resolution. For example, a Kling v4 720p rate of 2.256 credits per second gives 25 credits for 11 seconds. With Happy-Wan at 1.2 credits per second and an 11.3-second reference, (11 + 11.3) × 1.2 rounds up to 27 credits. Configured rates can differ.',
        '以生成按钮下方所选模型和分辨率的报价为准。例如 Kling v4 的 720p 费率若是每秒 2.256 积分，11 秒向上取整为 25 积分。Happy-Wan 若每秒 1.2 积分，11.3 秒参考片加 11 秒输出向上取整为 27 积分。实际费率可由后台配置。'
      ),
    ],
    [
      t(
        'How do I fix faces appearing in the wrong order?',
        '人脸出场顺序错了怎么办？'
      ),
      t(
        'Check the first six seconds and match each entrance to its upload slot. Separate group photos and move distinctive faces or outfits farther apart in the order. Check the closing collage before saving.',
        '对照前六秒的每次入场和上传位置。拆开合照，把相似的脸或服装错开放。保存前再核对最后的拼贴。'
      ),
    ],
    [
      t(
        'What if the credit quote cannot read the reference duration?',
        '报价提示读不到参考视频时长怎么办？'
      ),
      t(
        'Press Retry. If it still fails, the operator should check that the series reference MP4 was saved and can be read from its storage URL. Check generation history before retrying a submitted task.',
        '先点重试。若持续失败，请站点管理员检查系列参考 MP4 是否保存成功，并核实存储地址是否能读取。已提交过的任务应先查看生成记录。'
      ),
    ],
    [
      t(
        'Do the gallery videos change the generation reference?',
        '画廊的样片会切换生成参考片吗？'
      ),
      t(
        'The gallery illustrates different casts. Every generation uses the single reference video configured for this series and the five photos you upload.',
        '画廊展示不同阵容的剪辑效果。每次生成都使用后台为本系列配置的一段参考视频，以及你上传的五张照片。'
      ),
    ],
    [
      t(
        'How do I hear the Avengers sample?',
        '怎么听《复仇者联盟》样片的原声？'
      ),
      t(
        'Tap the speaker on the generator preview to hear the uploaded clip. It starts muted. Audio in a new video depends on the selected model and the audio settings for this series.',
        '生成器默认静音播放，点样片上的扬声器就能听到这段视频的原声。新生成的视频是否带声音，取决于所选模型和系列的音频设置。'
      ),
    ],
    [
      t(
        'How does this differ from the GTA 6 loading screen trend?',
        '和 GTA 6 加载画面玩法有什么区别？'
      ),
      t(
        'Pick the intro for a horizontal cast reveal with five entrances. The loading screen edit typically starts with one vertical photo and reveals an illustrated portrait behind sliding panels.',
        '想拍一组人轮流登场，选这里的横屏片头。加载画面玩法通常用一张竖版照片，随着色块滑动，露出一幅插画风人物肖像。'
      ),
    ],
    [
      t(
        'Will my photos turn into Marvel characters?',
        '上传后会变成漫威角色吗？'
      ),
      t(
        'No. The characters in the sample show where each person enters. Your five photos provide the faces and outfits for your own cast. For exact spelling, add your group name in an editor after export.',
        '不会。样片中的漫威角色用来示范出场位置。你上传的五张照片决定了出场人物的长相和服装。队名必须一字不差时，建议导出后用剪辑软件加字。'
      ),
    ],
    [
      t(
        'How do I keep all five faces visible on a phone?',
        '发到竖屏平台，怎样避免两边的人被裁掉？'
      ),
      t(
        'Fit the entire 16:9 video inside a 9:16 canvas and extend the background above and below. Scrub to Wanda’s turn and Loki’s close-up before exporting. A center crop can cut off both faces.',
        '把完整的 16:9 视频等比放进 9:16 画布，上下补背景。导出前停在旺达回头和洛基特写这两处看一眼，直接居中裁切很容易把两侧的脸切掉。'
      ),
    ],
  ], zh);
  const timeline = [
    [
      '2026-09-01',
      t('A widescreen template spreads on CapCut', '横屏模板在 CapCut 上流传'),
      t(
        'The GTA VI TREND EDIT template calls for nine clips in 16:9. By December 12, CapCut showed 2.76 million uses for this template alone. That count measures template uses, not TikTok views.',
        'CapCut 的 GTA VI TREND EDIT 模板需要 9 段素材，画幅为 16:9。截至 12 月 12 日，这一款模板在站内显示约 276 万次使用。这个数字统计的是模板使用次数，和 TikTok 播放量分开计算。'
      ),
      'https://www.capcut.com/template-detail/GTA-VI-TREND-EDIT/7680506109525822727',
      'CapCut',
    ],
    [
      '2026-11-19',
      t(
        'The game launches after the fan edits',
        '游戏发售，照片剪辑已经流行了两个多月'
      ),
      t(
        'Rockstar announced the release of Grand Theft Auto VI on November 19. The September template predates that announcement by more than two months. The photo sequence is a fan interpretation of the game’s visual style.',
        'Rockstar 在这一天宣布《Grand Theft Auto VI》正式发售。对照 9 月的模板日期，可以看出粉丝早在发售前两个多月就开始用照片模仿游戏宣传画的风格。'
      ),
      'https://ir.take2games.com/node/32696/',
      'Rockstar Games / Take-Two',
    ],
    [
      '2026-11-20',
      t(
        'A second edit changes the clip count',
        '另一款横屏剪辑把素材数改为十段'
      ),
      t(
        'INTRO GTA VI TREND appeared on CapCut with ten clips in the same wide frame. These counts refer to editing slots. A single person can appear in the opening and return in the closing tiles.',
        'CapCut 上的 INTRO GTA VI TREND 同样采用横屏，但需要 10 段素材。这里数的是剪辑位置，同一个人可以在开头出现一次，结尾再用一次。'
      ),
      'https://www.capcut.com/template-detail/INTRO-GTA-VI-TREND/7710233980976499974',
      'CapCut',
    ],
    [
      '2026-11-22',
      t('The Avengers get their turn', '复仇者登场，把悬念留给最后一位'),
      t(
        'ViralRemix dates the “Avengers as GTA 6” post by @maga4aedits to November 22. Its collection also includes pop groups and pets. Try the same trick with five school photos, saving the most recent one for the close-up.',
        '据 ViralRemix 整理，@maga4aedits 在这一天发布了《Avengers as GTA 6》。合集还收录了流行组合和宠物版本。换成个人成长短片也很合适，比如把五张校照按年份排好，最后用今天的你接住特写。'
      ),
      'https://viralremix.org/gta-6-intro-trend',
      'ViralRemix',
    ],
  ];
  const cast = [
    [
      t('Iron Man', '钢铁侠'),
      '1.2',
      t('Tony raises a glass on the left', '托尼在左侧举杯'),
    ],
    [
      t('Black Widow', '黑寡妇'),
      '2.4',
      t('Natasha enters on the right', '娜塔莎从右侧入场'),
    ],
    [
      t('Captain America', '美国队长'),
      '3.8',
      t('Steve moves in front of Tony', '史蒂夫来到托尼前方'),
    ],
    [
      t('Scarlet Witch', '绯红女巫'),
      '5.0',
      t('Wanda looks back over her shoulder', '旺达在右侧回头'),
    ],
    [
      t('Loki', '洛基'),
      '6.3',
      t('Loki fills the left foreground', '洛基占据左侧前景'),
    ],
  ];
  const pageUrl = absoluteSiteUrl((zh ? '/zh' : '') + gtaIntroPath);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': pageUrl,
        url: pageUrl,
        name: pageTitle(zh),
        inLanguage: locale,
        description: description(zh),
        mainEntity: { '@id': pageUrl + '#generator' },
        video: { '@id': pageUrl + '#demo' },
        hasPart: [{ '@id': pageUrl + '#how' }, { '@id': pageUrl + '#faq' }],
        citation: [...new Set(timeline.map((item) => item[3]))],
      },
      {
        '@type': 'WebApplication',
        '@id': pageUrl + '#generator',
        name: t('GTA 6 Intro Generator', 'GTA 6 Intro 生成器'),
        url: pageUrl,
        description: description(zh),
        inLanguage: locale,
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Web',
        provider: {
          '@type': 'Organization',
          name: 'ViralReel',
          url: absoluteSiteUrl('/'),
        },
      },
      {
        '@type': 'VideoObject',
        '@id': pageUrl + '#demo',
        name: exampleTitle,
        description: exampleDescription,
        uploadDate: '2026-12-12T00:00:00+08:00',
        duration: `PT${gtaIntroExample.seconds}S`,
        contentUrl: absoluteSiteUrl(video),
        thumbnailUrl: absoluteSiteUrl(poster),
      },
      {
        '@type': 'HowTo',
        '@id': pageUrl + '#how',
        name: howTitle,
        step: steps.map(([name, text]) => ({
          '@type': 'HowToStep',
          name,
          text,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': pageUrl + '#faq',
        mainEntity: faq.map(([name, text]) => ({
          '@type': 'Question',
          name,
          acceptedAnswer: { '@type': 'Answer', text },
        })),
      },
    ],
  };
  return (
    <div className={`viral-home ${styles.page}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <GtaIntroHero
        heading={
          <>
            <span>{t('GTA 6 Intro Generator', 'GTA 6 Intro 生成器')}</span>{' '}
            <span>{t('Make Your Own', '五张照片拍出')}</span>
            {zh ? null : ' '}
            <span>{t('Avengers Edit', '《复仇者联盟》式片头')}</span>
          </>
        }
        lead={t(
          'Upload five portraits in order to make an 11-second widescreen intro. Your friends take the places of Tony Stark and his crew, sliding in from both sides before the title drops.',
          '按出场顺序上传五张单人照，就能做一段 11 秒的横屏片头。让好友接替钢铁侠等人的位置，左右交替滑入落日画面，最后切到片名和拼贴。'
        )}
      />
      <main className={styles.story}>
        <section className="sec sec-alt" id="demo">
          <div className="container">
            <header className="sec-head">
              <h2>
                {t(
                  'The Avengers edit, from Iron Man to Loki',
                  '《复仇者联盟》版怎么拍？从钢铁侠到洛基看五个位置'
                )}
              </h2>
              <p className="sub">
                {t(
                  'Put the most recognizable face first and the surprise guest last. The five portraits below are crops from the 11.3-second fan edit. The times mark where to pause for each shot.',
                  '第一张放一眼就能认出的人，第五张留给大家最意想不到的那位。下面五张图截自这段 11.3 秒的粉丝剪辑，按标出的时间暂停就能对照每个人的位置。'
                )}
              </p>
            </header>
            <div className={styles.demo}>
              <div>
                <h3>
                  {t(
                    'Match each photo to an entrance',
                    '照片 1 到 5 分别替换谁？'
                  )}
                </h3>
                <ol className={styles.cast}>
                  {cast.map(([label, time, action], i) => (
                    <li key={label}>
                      <img
                        src={gtaIntroTemplate.uploadHints[i]}
                        width="320"
                        height="416"
                        loading="lazy"
                        alt={`${label} · ${action}`}
                      />
                      <strong>{label}</strong>
                      <span>
                        {time}
                        {t(' s', ' 秒')}
                      </span>
                    </li>
                  ))}
                </ol>
                <a className="btn btn-primary" href="#generator">
                  {t('Upload your five photos', '上传你的五张照片')}
                  <ArrowRight size={16} aria-hidden />
                </a>
              </div>
              <figure>
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={poster}
                  width="1280"
                  height="720"
                  src={video}
                  aria-label={exampleTitle}
                />
                <figcaption>{exampleDescription}</figcaption>
              </figure>
            </div>
            <dl className={styles.beats}>
              <div>
                <dt>
                  {t('0–6.5 s · Build the lineup', '0–6.5 秒 · 五人交替入场')}
                </dt>
                <dd>
                  {t(
                    'Tony has the first beat to himself. Natasha balances the right side, then Steve and Wanda move in front. Notice how much of Tony disappears. Give the first two people a clear face rather than relying on a detail on their shirt.',
                    '托尼举杯时独占画面，娜塔莎从右边补进来。等史蒂夫和旺达来到前景，托尼的西装已经被挡住大半。前两张照片要靠脸就能认出人，别把笑点藏在衣服上。'
                  )}
                </dd>
              </div>
              <div>
                <dt>
                  {t('6.5–8 s · Cut to the title', '6.5–8 秒 · 从特写切到片名')}
                </dt>
                <dd>
                  {t(
                    'Loki gets the last close-up. The picture shrinks into the letters VI, leaving a moment of dark purple. Pick a fifth photo with an expression you can read in a glance. A raised eyebrow works better here than a prop.',
                    '洛基的特写刚占住左边，画面就缩进 VI 字样，紧接着短暂暗场。第五位离镜头最近，留给观众认人的时间却很短。挑一张挑眉或憋笑的近照，比拿道具更容易看清。'
                  )}
                </dd>
              </div>
              <div>
                <dt>
                  {t(
                    '8–11.3 s · A second reveal',
                    '8–11.3 秒 · 斜切后拼出封面'
                  )}
                </dt>
                <dd>
                  {t(
                    'A diagonal strip opens and new panels bring in Thor and Gamora. Your closing collage uses the same five portraits, so you won’t need any extra photos.',
                    '一道斜切重新露出棕榈树，雷神和卡魔拉等角色在分格中登场。你的片尾拼贴会沿用前面五张照片，无需另外上传。'
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </section>
        <section className="sec" id="templates">
          <div className="container">
            <header className="sec-head">
              <h2>
                {t('GTA 6 Intro template gallery', 'GTA 6 Intro 模板样片')}
              </h2>
              <p className="sub">
                {t(
                  'Compare the Avengers lineup with NewJeans, BLACKPINK and Stranger Things. Watch the last entrance in each clip to decide who should get yours. Playing a sample leaves the generation reference unchanged.',
                  '把《复仇者联盟》和 NewJeans、BLACKPINK、《怪奇物语》几版连着看，留意每段片名出现前的最后一张脸，再决定让谁压轴。播放样片不会切换生成器的参考视频。'
                )}
              </p>
            </header>
            <div className={styles.gallery}>
              {gtaIntroGallery.map(({ id, name, seconds }) => (
                <figure key={id}>
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={`${gtaIntroMedia}/${id}-poster.jpg`}
                    width="1280"
                    height="720"
                    src={`${gtaIntroMedia}/${id}.mp4`}
                    aria-label={name[zh ? 1 : 0]}
                  />
                  <figcaption>
                    <strong>{name[zh ? 1 : 0]}</strong>
                    <span>
                      {seconds.toFixed(1)}
                      {t(' s', ' 秒')} · 16:9
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
        <section className="sec sec-alt" id="how">
          <div className="container">
            <header className="sec-head">
              <h2>{howTitle}</h2>
            </header>
            <ol className={styles.steps}>
              {steps.map(([name, text], i) => (
                <li className="step" key={name}>
                  <div className="num" aria-hidden>
                    {i + 1}
                  </div>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            <a className={styles.read} href={blog(0)}>
              {t('Read the five-photo walkthrough', '阅读五张照片的制作教程')}{' '}
              <ArrowRight size={16} aria-hidden />
            </a>
          </div>
        </section>
        <section className="sec" id="timeline">
          <div className="container">
            <header className="sec-head">
              <h2>
                {t('Why the GTA 6 Intro caught on', 'GTA 6 Intro 为什么会火')}
              </h2>
              <p className="sub">
                {t(
                  'The fun is guessing who comes next. After Tony and Natasha, you know how the next face will arrive. Seeing Loki take the last spot gives fans a reason to argue about the lineup. A group of friends can play the same joke by putting the quietest person in the biggest close-up.',
                  '观众猜得到下一张脸会从哪边来，却猜不到是谁。托尼和娜塔莎一左一右定下节奏，洛基抢到压轴，漫威迷就有理由争论这个位置该给谁。换到朋友群里，让平时最不爱出镜的人拿到最大的特写，笑点一样成立。'
                )}
              </p>
            </header>
            <ol className={styles.timeline}>
              {timeline.map(([date, title, copy, href, source]) => (
                <li key={date}>
                  <time dateTime={date}>{date}</time>
                  <div>
                    <h3>{title}</h3>
                    <p>
                      {copy} <a href={href}>{source}</a>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <a className={styles.read} href={blog(1)}>
              {t('Read the story of the trend', '阅读这套入场剪辑走红的经过')}{' '}
              <ArrowRight size={16} aria-hidden />
            </a>
          </div>
        </section>
        <section className="sec sec-alt" id="faq">
          <div className="container">
            <header className="sec-head">
              <h2>
                {t('Photos, credits and common fixes', '选图、积分与常见问题')}
              </h2>
            </header>
            <div className="faq-list">
              {faq.map(([q, a], i) => (
                <details key={q} open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <ViralFooter />
    </div>
  );
}
