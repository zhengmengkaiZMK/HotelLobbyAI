import { appendGuaranteeFaq } from '@/shared/lib/faq-guarantee';
import { ArrowRight, Camera, Film, Scissors } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';

import { absoluteSiteUrl } from '@/config/site-url';
import { ViralFooter } from '@/shared/blocks/viral-home/footer';
import { BobHero } from '@/shared/blocks/waterfall-bob-haircut/hero';
import styles from '@/shared/blocks/waterfall-bob-haircut/page.module.css';
import {
  bobArticles,
  bobDuration,
  bobMedia,
  bobPath,
  bobSampleSeconds,
  bobTemplate,
} from '@/shared/blocks/waterfall-bob-haircut/template';
import {
  getFalKlingV4VideoCost,
  getHappyWanVideoCost,
} from '@/shared/lib/video-cost';

import '@/shared/blocks/viral-home/home.css';

type Props = { params: Promise<{ locale: string }> };
const poster = bobMedia + '-poster.jpg';
const cover = bobMedia + '-og.jpg';
const title = (zh: boolean) =>
  zh
    ? 'Waterfall Bob Haircut｜用一张照片试剪瀑布波波头'
    : 'Waterfall Bob Haircut | Try the Cut in a 5-Second AI Video';
const description = (zh: boolean) =>
  zh
    ? '上传一张人像，用 5 秒竖屏视频预览 Waterfall Bob Haircut。对照长发和肩上短发，看看侧分、脸侧弧度和发尾落点，再决定要不要剪。'
    : 'Try a waterfall bob haircut with one photo. See the side part, soft waves and shoulder-length change in a 5-second vertical video before your salon visit.';

export async function generateMetadata({ params }: Props) {
  const zh = (await params).locale === 'zh';
  const canonical = absoluteSiteUrl((zh ? '/zh' : '') + bobPath);
  const meta = { title: title(zh), description: description(zh) };
  return {
    ...meta,
    alternates: {
      canonical,
      languages: {
        en: absoluteSiteUrl(bobPath),
        zh: absoluteSiteUrl('/zh' + bobPath),
        'x-default': absoluteSiteUrl(bobPath),
      },
    },
    openGraph: {
      ...meta,
      type: 'website',
      url: canonical,
      images: [
        {
          url: absoluteSiteUrl(cover),
          width: 1200,
          height: 630,
          alt: bobTemplate.name[zh ? 1 : 0],
        },
      ],
    },
    twitter: {
      ...meta,
      card: 'summary_large_image',
      images: [absoluteSiteUrl(cover)],
    },
  };
}

export default async function WaterfallBobPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const zh = locale === 'zh';
  const t = (en: string, cn: string) => (zh ? cn : en);
  const prefix = zh ? '/zh' : '';
  const url = absoluteSiteUrl(prefix + bobPath);
  const blog = (i: 0 | 1) => prefix + '/blog/' + bobArticles[i];
  const sample = bobTemplate.name[zh ? 1 : 0];
  const synopsis = t(
    'A woman in a grey sweater smiles by a café window. Her long hair sweeps to one side and settles just above her shoulders. Watch the ends against the sweater as the change finishes.',
    '灰毛衣女生坐在咖啡馆窗边微笑。长发渐渐收短，分缝移向一侧，发尾轻轻落在肩膀上方。看着毛衣上的发梢，就能看清长度的变化。'
  );
  const how = t(
    'How to make a Waterfall Bob Haircut video',
    '怎样制作 Waterfall Bob Haircut 视频？'
  );
  const steps = [
    [
      t('Frame the shoulders', '拍到肩线'),
      t(
        'Face a window with the camera at eye level. Let your hair fall naturally. Leave space above your head and include the top of your chest so the new ends have room to move.',
        '面对窗户，镜头和眼睛齐平，让头发自然垂下。头顶留一点空，画面下沿拍到胸口，给发尾收短留出空间。'
      ),
    ],
    [
      t('Add one portrait', '上传一张照片'),
      t(
        'Tap the example photo above to replace it with yours. Keep the vertical 9:16 frame and start at 720p. The five-second timing is already set.',
        '点击生成器里的示例图换成自己的照片。保留 9:16 竖屏，建议先选 720p。时长已设为 5 秒。'
      ),
    ],
    [
      t('Compare the first and last frames', '对照首尾两帧'),
      t(
        'Check the credits below Generate, then submit once. Pause near the end. Compare where the hair meets the jaw and collar before saving the MP4.',
        '核对生成按钮下方的积分后提交一次。快结束时暂停，对比发尾离下巴和衣领还有多远，再下载 MP4。'
      ),
    ],
  ];
  const history = [
    [
      '2026-05-20',
      'Who What Wear',
      'https://www.whowhatwear.com/beauty/hair/waterfall-bob',
      t('A summer wave gets a name', '夏日水波纹有了名字'),
      t(
        'A beauty editor used “waterfall bob” to describe the loose bends in Carey Mulligan’s blonde bob, pairing the look with examples from Instagram.',
        '美妆编辑用 waterfall bob 形容凯瑞·穆里根金色短发上的松弛弧度，并把 Instagram 上的造型照片放在一起比较。'
      ),
    ],
    [
      '2026-10-30',
      'Harper’s Bazaar UK',
      'https://www.harpersbazaar.com/uk/beauty/hair/a74294349/keira-knightley-waterfall-french-bob/',
      t('The shorter French version', '法式短款出现'),
      t(
        'Keira Knightley’s jaw-length version put the focus on a deep side part and the curve beside the cheek. You can see that sweep in the café clip, with more length left at the neck.',
        '凯拉·奈特莉的法式版本短至下颌，深侧分带出脸颊旁的弧线。咖啡馆样片也有这种侧分，但后颈处留得更长。'
      ),
    ],
    [
      '2026-11-09',
      'ELLE',
      'https://www.elle.com/beauty/hair/a74254154/waterfall-bob-trend/',
      t('The wave gets a polished finish', '秋季造型更光洁'),
      t(
        'Reporting from the Paris fashion week circuit highlighted a smoother take on summer beach waves, including Naomi Watts’ front-row look.',
        '巴黎时装周前排的娜奥米·沃茨等人展示了秋季版本。相比夏天的海滩卷，波纹更顺，发丝表面更有光泽。'
      ),
    ],
    [
      '2026-12-09',
      'Vogue',
      'https://www.vogue.com/article/waterfall-bob',
      t('What to ask for in the chair', '理发时怎么描述'),
      t(
        'Stylists Derek Yuen and Mara Roszak explained how discreet layers create movement while keeping the bottom edge full. That distinction helps if you want the wave but worry about thin ends.',
        '发型师 Derek Yuen 和 Mara Roszak 解释了怎样用不明显的层次让短发有动感，同时保留底部厚度。想要弧度又怕发尾打薄时，可以带着这一点去沟通。'
      ),
    ],
  ];
  const kling = getFalKlingV4VideoCost('720p', bobDuration);
  const wan = getHappyWanVideoCost('720p', bobDuration, bobSampleSeconds, {});
  const faq = appendGuaranteeFaq([
    [
      t('What is a waterfall bob haircut?', '瀑布波波头是什么发型？'),
      t(
        'It is a bob with subtle internal layers and loose waves that fall in a continuous curve. A blunt bob draws the eye to a straight bottom edge. Here the first bend beside the cheek leads the eye down to a softer, still full edge.',
        '瀑布波波头用内部的细微层次带出连续的波纹。齐切波波头的视觉重点在底部的一条直线，瀑布波波头则从脸颊旁开始弯曲，发尾柔和又保留厚度。'
      ),
    ],
    [
      t(
        'How many credits does a five-second clip cost?',
        '生成一条 5 秒视频要多少积分？'
      ),
      t(
        `Check the quote under Generate for your model and resolution. At example 720p rates, Kling v4 costs ${kling} credits for 5 seconds at 2.256 credits per second. Happy-Wan counts both the 5.03-second reference and 5-second output. At 1.2 credits per second that rounds up to ${wan} credits. Rates and reference length can change.`,
        `以生成按钮下方的实时报价为准。按 720p 示例费率，可灵 V4 每秒 2.256 积分，5 秒向上取整为 ${kling} 积分。Happy-Wan 同时计算约 5.03 秒参考片和 5 秒输出，按每秒 1.2 积分向上取整为 ${wan} 积分。实际费率或参考片时长变化时，报价也会变。`
      ),
    ],
    [
      t(
        'Can I try this with a short bob or curly hair?',
        '本来就是短发或自然卷，可以试吗？'
      ),
      t(
        'Yes. With a short bob, compare the part and volume at the cheek. With curls, use a dry, loose-hair photo and compare the outline. A video cannot predict how far your own curls will spring up after a cut.',
        '可以。短发主要比较分缝和脸侧蓬松度。自然卷建议用干发、披发的照片，重点看轮廓。视频无法预测真实剪短后卷发会回弹多少。'
      ),
    ],
    [
      t('Which photo files work best?', '上传什么照片最合适？'),
      t(
        'Use a JPG, PNG or WebP under 10 MB, at least 300 pixels on each side. Pick one person with visible eyes, a clear hairline and both shoulders. Avoid hats, hands on the cheek and portrait blur around the ends.',
        '选小于 10 MB、宽高都至少 300 像素的 JPG、PNG 或 WebP。画面中只留一人，露出眼睛、发际线和双肩。避开帽子、托腮动作和把发尾虚化的人像模式。'
      ),
    ],
    [
      t(
        'Why did one side stay long or merge with my collar?',
        '为什么一边还留着长发，或发尾粘在衣领上？'
      ),
      t(
        'Look at the original at shoulder height. If a dark curl disappears into a black collar, change into a lighter, plain top. Bring both sides of the hair forward and leave a little background visible beyond each shoulder.',
        '先看原图的肩线。深色长发如果和黑衣领混在一起，换件浅色纯色上衣。把两侧头发拨到肩前，肩膀外侧各留一点背景。'
      ),
    ],
    [
      t('What if my face or hair color changes?', '脸或发色跟着变了怎么办？'),
      t(
        'Use a sharper, eye-level portrait in a single light source. Turn off skin smoothing and avoid mixing a warm ceiling lamp with blue window light. Check the eyebrows and roots against the first frame.',
        '换一张清晰的平视照，关掉磨皮。拍摄时尽量只用一种光，别让暖黄顶灯和偏蓝的窗光同时照到头发。回看时对照第一帧的眉形和发根颜色。'
      ),
    ],
    [
      t(
        'Why is the reference duration unavailable?',
        '提示读不到参考视频时长怎么办？'
      ),
      t(
        'Tap Retry to refresh the quote. If that fails, the site operator needs to check the saved reference video. Keep your photo and check generation history before resubmitting any task.',
        '点重试刷新报价。如果仍失败，需要站点管理员检查已保存的参考视频。可以保留你的照片，若已提交过任务，先看生成记录再决定是否重试。'
      ),
    ],
    [
      t('Can I take the preview to a stylist?', '能带着视频去理发店吗？'),
      t(
        'Yes. Save the last frame and point to the length you like. Ask where the ends would sit when air-dried and how much of the wave needs styling. Bring a photo of your everyday hair for comparison.',
        '可以。保存末帧，指出你喜欢的长度，再问发型师自然吹干后发尾会停在哪里、波纹需要多少打理。最好再带一张平时发型的照片作对照。'
      ),
    ],
  ], zh);

  const reference =
    'https://www.makeviral.ai/templates/ai-waterfall-bob-haircut';
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': url,
        url,
        name: title(zh),
        description: description(zh),
        inLanguage: locale,
        mainEntity: { '@id': url + '#generator' },
        video: { '@id': url + '#demo' },
        hasPart: [{ '@id': url + '#how' }, { '@id': url + '#faq' }],
        citation: [...history.map((row) => row[2]), reference],
      },
      {
        '@type': 'WebApplication',
        '@id': url + '#generator',
        url,
        name: 'Waterfall Bob Haircut',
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
        '@id': url + '#demo',
        name: sample,
        description: synopsis,
        uploadDate: '2026-12-12T00:00:00+08:00',
        duration: `PT${bobSampleSeconds}S`,
        thumbnailUrl: absoluteSiteUrl(poster),
        contentUrl: absoluteSiteUrl(bobTemplate.previewVideo),
        width: 720,
        height: 1280,
      },
      {
        '@type': 'HowTo',
        '@id': url + '#how',
        name: how,
        step: steps.map(([name, text], i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name,
          text,
          url: url + '#step-' + (i + 1),
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': url + '#faq',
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
      <BobHero zh={zh} />
      <main className={styles.story}>
        <section className="sec sec-alt" id="demo">
          <div className="container">
            <header className="sec-head">
              <h2>
                {t(
                  'One portrait, two lengths',
                  '同一张脸，长发和肩上短发差在哪？'
                )}
              </h2>
              <p className="sub">
                {t(
                  'The still is the opening frame of the sample. Upload a clear portrait to take her place in the same sequence. The template supplies the timing and the new shape.',
                  '左边的参考图截自样片第一帧。上传一张清晰的单人照，就能把画面中的主角换成你，沿用样片的变化节奏和短发轮廓。'
                )}
              </p>
            </header>
            <div className={styles.comparison}>
              <figure>
                <img
                  src={bobTemplate.uploadHint}
                  alt={t(
                    'Long waves falling over a grey sweater before the change',
                    '试剪前，长发披在灰毛衣上'
                  )}
                  width="540"
                  height="960"
                  loading="lazy"
                />
                <figcaption>
                  <Camera size={16} aria-hidden />
                  {t('Before · first frame', '原图 · 首帧截图')}
                </figcaption>
              </figure>
              <figure>
                <video
                  src={bobTemplate.previewVideo}
                  poster={poster}
                  width="720"
                  height="1280"
                  playsInline
                  controls
                  preload="none"
                  aria-label={sample}
                />
                <figcaption>
                  <Film size={16} aria-hidden />
                  {t('After · play the clip', '效果 · 播放样片')}
                </figcaption>
              </figure>
              <div className={styles.notes}>
                <h3>{t('Follow the ends', '看发尾在哪里停下')}</h3>
                <p>{synopsis}</p>
                <dl>
                  {[
                    [
                      '0–2 s',
                      t(
                        'Long waves rest on the sweater.',
                        '长发垂到胸前，盖住毛衣。'
                      ),
                    ],
                    [
                      '2–3 s',
                      t(
                        'The part shifts and the ends lift.',
                        '分缝偏向一侧，发尾向上收。'
                      ),
                    ],
                    [
                      '3–5 s',
                      t(
                        'The waves settle just above the shoulders.',
                        '发尾落定，肩线露出来。'
                      ),
                    ],
                  ].map(([time, action]) => (
                    <div key={time}>
                      <dt>{time}</dt>
                      <dd>{action}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>
        <section className="sec" id="templates">
          <div className="container">
            <h2>
              {t(
                'Waterfall Bob Haircut templates',
                'Waterfall Bob Haircut 视频模板'
              )}
            </h2>
            <article className={styles.sample}>
              <video
                src={bobTemplate.previewVideo}
                poster={poster}
                width="720"
                height="1280"
                controls
                playsInline
                preload="none"
                aria-label={sample}
              />
              <div>
                <span className={styles.tag}>
                  {t(
                    '5 s · Vertical 9:16 · Silent sample',
                    '5 秒 · 9:16 竖屏 · 静音样片'
                  )}
                </span>
                <h3>
                  {t('Café window · soft side part', '咖啡馆窗边 · 侧分微卷')}
                </h3>
                <p>
                  {t(
                    'Choose this look if you want to see how much of your neck a shorter cut will show. The steady window light makes it easy to compare the curve under the cheek and the gap above the collar.',
                    '想知道短发能露出多少脖颈，可以试试这一款。窗边光线稳定，脸颊下方的弧度、发梢和衣领之间的距离都看得很清楚。'
                  )}
                </p>
                <a className="btn btn-primary" href="#generator">
                  {t('Try it with my photo', '用我的照片试试')}{' '}
                  <ArrowRight size={16} aria-hidden />
                </a>
              </div>
            </article>
          </div>
        </section>
        <section className="sec sec-alt" id="how">
          <div className="container">
            <h2>{how}</h2>
            <ol className={styles.steps}>
              {steps.map(([name, text], i) => (
                <li key={name} id={'step-' + (i + 1)}>
                  <span>0{i + 1}</span>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            <details className={styles.prompt}>
              <summary>
                {t(
                  'What prompt describes this look?',
                  '这款发型的推荐提示词是什么？'
                )}
              </summary>
              <p>
                {t(
                  'The generator already includes the instructions. You only need to upload your photo.',
                  '生成器已内置指令，直接上传照片即可。'
                )}
              </p>
              <blockquote>
                {zh
                  ? '沿用参考视频的构图和节奏，保持照片人物的脸、表情、肤色和自然发色。从原发型开始，在稳定的竖屏镜头里，将发尾收至肩膀上方，变成侧分、带柔和 S 形波纹的瀑布波波头。停留展示成型效果，保持光线、衣服和背景稳定。'
                  : bobTemplate.prompt}
              </blockquote>
            </details>
            <a className={styles.read} href={blog(0)}>
              {t('See the full photo and video tutorial', '阅读选图与制作教程')}{' '}
              <ArrowRight size={16} aria-hidden />
            </a>
          </div>
        </section>
        <section className="sec" id="timeline">
          <div className="container">
            <header className="sec-head">
              <h2>
                {t('Why the waterfall bob caught on', '瀑布波波头为什么走红？')}
              </h2>
              <p className="sub">
                {t(
                  'A haircut photo leaves one question open. Where would those waves fall on my face? A five-second clip lets you compare both lengths on the same face, in the same light.',
                  '收藏一张发型照，最难判断的是那道弯落在自己脸上的哪个位置。五秒钟的前后对比，能在相同光线下看清两种长度对脸侧轮廓的影响。'
                )}
              </p>
            </header>
            <ol className={styles.history}>
              {history.map(([date, source, href, name, copy]) => (
                <li key={date}>
                  <time dateTime={date}>{date}</time>
                  <div>
                    <h3>{name}</h3>
                    <p>
                      {copy} <a href={href}>{source}</a>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <aside className={styles.aside}>
              <Scissors size={22} aria-hidden />
              <div>
                <h3>
                  {t(
                    'From a saved photo to a group chat vote',
                    '从收藏发型照到发给朋友投票'
                  )}
                </h3>
                <p>
                  {t('One-photo previews such as the ', '现在，像 ')}
                  <a href={reference}>
                    {t('MakeViral example', 'MakeViral 样例')}
                  </a>
                  {t(
                    ' let someone try the silhouette on their own face. For a Reel, leave the first frame clear, then ask “Above the shoulder or a little longer?” once the ends settle. The dates above document the haircut’s spread. No single first TikTok post has been verified.',
                    ' 这样的单图试发型工具让人能用自己的脸看轮廓。发短视频时，开头留出原发型，等发尾落定再问朋友「肩上好看，还是再留长一点？」上面记录的是发型的传播节点，尚无可靠资料能确认哪条 TikTok 视频首创了这种玩法。'
                  )}
                </p>
              </div>
            </aside>
            <a className={styles.read} href={blog(1)}>
              {t('Read the story behind the trend', '阅读这款发型走红的故事')}{' '}
              <ArrowRight size={16} aria-hidden />
            </a>
          </div>
        </section>
        <section className="sec sec-alt" id="faq">
          <div className="container">
            <h2>
              {t('Photo tips, credits and fixes', '选图、积分和常见问题')}
            </h2>
            <div className="faq-list">
              {faq.map(([q, a], i) => (
                <details key={q} open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
            <a className={styles.read} href="#generator">
              {t('Try the waterfall bob', '试试瀑布波波头')}{' '}
              <ArrowRight size={16} aria-hidden />
            </a>
          </div>
        </section>
      </main>
      <ViralFooter />
    </div>
  );
}
