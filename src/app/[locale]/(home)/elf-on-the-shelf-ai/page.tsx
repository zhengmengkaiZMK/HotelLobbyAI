import { appendGuaranteeFaq } from '@/shared/lib/faq-guarantee';
import { ArrowRight, Clapperboard, ImageIcon, Quote } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';

import { absoluteSiteUrl } from '@/config/site-url';
import { ElfHero } from '@/shared/blocks/elf-on-the-shelf-ai/hero';
import styles from '@/shared/blocks/elf-on-the-shelf-ai/page.module.css';
import { elfTemplate } from '@/shared/blocks/elf-on-the-shelf-ai/template';
import { ViralFooter } from '@/shared/blocks/viral-home/footer';

import '@/shared/blocks/viral-home/home.css';

type Props = { params: Promise<{ locale: string }> };
const path = '/elf-on-the-shelf-ai';
const clip = '/templates/elf-bedtime.mp4';
const poster = '/templates/elf-bedtime-poster.jpg';
const description = (zh: boolean) =>
  zh
    ? '用一张人物照复刻约 14 秒的竖屏床边精灵视频。对照原图和样片，查看精灵比 V 的分镜、提示词与积分说明。'
    : 'Turn one portrait into a 14-second bedside elf video. Compare the source photo with the moving elf, see the peace-sign reveal and check the credit quote before generating.';

export async function generateMetadata({ params }: Props) {
  const zh = (await params).locale === 'zh';
  const canonical = absoluteSiteUrl((zh ? '/zh' : '') + path);
  const title = zh
    ? 'Elf on the Shelf AI 床边精灵视频生成器'
    : 'Elf on the Shelf AI Video Generator | The Bedside Elf';
  return {
    title,
    description: description(zh),
    alternates: {
      canonical,
      languages: {
        en: absoluteSiteUrl(path),
        zh: absoluteSiteUrl('/zh' + path),
        'x-default': absoluteSiteUrl(path),
      },
    },
    openGraph: {
      title,
      description: description(zh),
      url: canonical,
      images: [absoluteSiteUrl(poster)],
    },
  };
}

export default async function ElfPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const zh = locale === 'zh';
  const t = (en: string, cn: string) => (zh ? cn : en);
  const prefix = zh ? '/zh' : '';
  const faq = appendGuaranteeFaq([
    [
      t('Which photo should I use?', '什么照片最合适？'),
      t(
        'Use one clear side or three-quarter portrait, at least 300 pixels on each side. Leave the cheek, hairline and shoulder visible. You can use an adult portrait for the sleeper.',
        '选一张侧脸或四分之三侧脸照，宽高至少各 300 像素，露出脸颊、发际线和肩膀。成年人也可以饰演熟睡者。'
      ),
    ],
    [
      t(
        'Do I need to photograph an elf or a bedroom?',
        '要自己拍玩偶和卧室吗？'
      ),
      t(
        'Your photo supplies the person. The template supplies the bedside action and the doll. Use a solo portrait for a family greeting or a playful holiday video of yourself.',
        '你提供人物，模板提供床边动作和精灵。用一张单人照，就能做家庭节日问候，或让自己客串一段圣诞短片。'
      ),
    ],
    [
      t('How many credits does a clip use?', '一条视频用多少积分？'),
      t(
        'Read the quote below Generate for the selected model and resolution. Happy-Wan bills the reference plus output. For example, at 5 credits per second, a 13.84-second reference and a 14-second output cost 140 credits after rounding up. Other models have their own rates.',
        '以生成按钮下方所选模型和分辨率的报价为准。Happy-Wan 把参考片和输出时长相加。例如费率为每秒 5 积分，13.84 秒参考片加 14 秒输出，向上取整是 140 积分。其他模型按各自费率计算。'
      ),
    ],
    [
      t(
        'Why does the face change when the elf climbs up?',
        '为什么精灵爬上去时人物会变脸？'
      ),
      t(
        'Check the cheek at the moment the toy crosses it. If the uploaded face is behind a hand or heavy bangs, crop a different portrait with that side visible. Leave room above the head for the final pose.',
        '暂停在玩偶经过脸颊的那一帧。若原图的手或刘海挡住了这侧脸，换一张轮廓清楚的侧脸照，让头顶也留有空间。'
      ),
    ],
    [
      t(
        'What if the generator cannot read the reference duration?',
        '提示无法读取参考时长怎么办？'
      ),
      t(
        'Press Retry to refresh the quote. If it still fails, the site operator should check the reference MP4 saved for this series. Changing your portrait will not repair a missing reference clip.',
        '点击重试刷新报价。若仍失败，请让管理员检查本系列后台保存的参考 MP4 是否可读取；重新上传人物照无法修复参考片缺失的问题。'
      ),
    ],
  ], zh);
  const scenes = [
    {
      image: '/templates/elf-bedtime-glow.jpg',
      time: '0–4',
      title: t('The first flicker', '微光闪过'),
      text: t(
        'A violet spark lights up the elf in the sleeper’s arms. It turns toward the face.',
        '紫色微光照亮臂弯里的精灵，它转过头，望向熟睡的人。'
      ),
    },
    {
      image: '/templates/elf-bedtime-climb.jpg',
      time: '4–8',
      title: t('Up to the shoulder', '爬上肩头'),
      text: t(
        'The elf brushes past the cheek and pulls itself onto the shoulder. The sleeper barely stirs.',
        '精灵贴着脸颊爬上肩头，熟睡的人几乎没动。'
      ),
    },
    {
      image: '/templates/elf-bedtime-pose.jpg',
      time: '8–14',
      title: t('A pose for the camera', '朝镜头比 V'),
      text: t(
        'Perched on the sleeper’s hair, the elf flashes a peace sign, then slips back into their arms.',
        '精灵趴在头发上，朝镜头比了个 V，又悄悄滑回臂弯。'
      ),
    },
  ];
  const steps = [
    {
      name: t('Choose a portrait', '选一张侧脸照'),
      text: t(
        'Upload the portrait of the person who will play the sleeper. Match the sample’s side view as closely as you can.',
        '上传饰演熟睡者的单人照，尽量选接近示例的侧脸角度。'
      ),
    },
    {
      name: t('Check the length and cost', '核对时长与积分'),
      text: t(
        'Keep the vertical 9:16 framing. For the full 14-second scene, choose a reference-video model that supports that length. Check the displayed credit total.',
        '保留 9:16 竖屏。要制作完整 14 秒情节，选择支持该时长的参考视频模型，核对页面显示的总积分。'
      ),
    },
    {
      name: t('Generate and review', '生成并检查成片'),
      text: t(
        'Select Generate. When the MP4 is ready, check the cheek, the shoulder climb and the two raised fingers before downloading.',
        '点击生成。成片出来后依次看脸颊、爬上肩头和比 V 三处，确认满意再下载 MP4。'
      ),
    },
  ];
  const title = t(
    'How to film the bedtime visit from one photo',
    '三步制作床边精灵短片'
  );
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'Elf on the Shelf AI',
        url: absoluteSiteUrl(prefix + path),
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Web',
        provider: {
          '@type': 'Organization',
          name: 'ViralReel',
          url: absoluteSiteUrl('/'),
        },
        description: description(zh),
      },
      {
        '@type': 'VideoObject',
        name: t('The bedside elf', '床边的小精灵'),
        description: description(zh),
        uploadDate: '2026-12-10T00:00:00+08:00',
        duration: 'PT13.84S',
        contentUrl: absoluteSiteUrl(clip),
        thumbnailUrl: absoluteSiteUrl(poster),
      },
      {
        '@type': 'HowTo',
        name: title,
        step: steps.map(({ name, text }) => ({
          '@type': 'HowToStep',
          name,
          text,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faq.map(([name, text]) => ({
          '@type': 'Question',
          name,
          acceptedAnswer: { '@type': 'Answer', text },
        })),
      },
    ],
  };
  return (
    <div className="viral-home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ElfHero zh={zh} />
      <main className={styles.story}>
        <section className="sec sec-alt" id="demo">
          <div className="container">
            <div className="sec-head">
              <h2>
                {t(
                  'One sleeping profile. One very awake elf.',
                  '你睡着了，精灵醒了'
                )}
              </h2>
              <p className="sub">
                {t(
                  'Upload one clear portrait to replace the sleeper. The template sets the room, the camera angle and the little elf’s route.',
                  '上传一张清晰的单人照，替换样片里熟睡的人。卧室、机位和精灵的动作都由模板提供。'
                )}
              </p>
            </div>
            <div className={styles.pair}>
              <figure>
                <img
                  width="530"
                  height="650"
                  loading="lazy"
                  src={elfTemplate.uploadHint}
                  alt={t(
                    'Side profile cropped from the opening bedside frame',
                    '从床边首帧裁出的人物侧脸'
                  )}
                />
                <figcaption>
                  <strong>
                    <ImageIcon size={17} aria-hidden />
                    {t('Reference photo', '人物原图示意')}
                  </strong>
                  {t(
                    'Cropped from the opening frame. Match this angle in your photo.',
                    '从样片首帧截取，选照片时可参考这个角度。'
                  )}
                </figcaption>
              </figure>
              <ArrowRight className={styles.arrow} aria-hidden />
              <figure>
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={poster}
                  width="540"
                  height="960"
                  src={clip}
                  aria-label={t(
                    'Play the bedside elf example',
                    '播放床边精灵示例'
                  )}
                />
                <figcaption>
                  <strong>
                    <Clapperboard size={17} aria-hidden />
                    {t('Video result', '效果样片')}
                  </strong>
                  {t(
                    'Follow the red hat from the cheek to the top of the head.',
                    '跟着红帽子，看精灵从脸颊一路爬到头顶。'
                  )}
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="sec templates-section" id="templates">
          <div className="container">
            <div className="sec-head">
              <h2>
                {t(
                  'Elf on the Shelf AI video templates',
                  'Elf on the Shelf AI 视频模板'
                )}
              </h2>
            </div>
            <article className={styles.template}>
              <div className={styles.intro}>
                <h3>{elfTemplate.name[zh ? 1 : 0]}</h3>
                <p className={styles.specs}>
                  {t(
                    '14 seconds · 9:16 · 1 photo',
                    '14 秒 · 9:16 竖屏 · 1 张照片'
                  )}
                </p>
                <p>
                  {t(
                    'Watch the pillow and the sleeper’s hands. They stay almost still, so even on mute you can follow every move of the red hat.',
                    '留意枕头和熟睡者的双手。它们几乎静止，所以即使关掉声音，也能看清红帽子的每一个小动作。'
                  )}
                </p>
                <a href="#generator" className="btn btn-primary">
                  {t('Use this template', '使用这个模板')}
                  <ArrowRight size={16} aria-hidden />
                </a>
              </div>
              <ol
                className={styles.scenes}
                aria-label={t('Scene notes', '分镜参考')}
              >
                {scenes.map((scene) => (
                  <li key={scene.time}>
                    <div className={styles.frame}>
                      <img
                        width="480"
                        height="520"
                        loading="lazy"
                        src={scene.image}
                        alt=""
                      />
                      <span>
                        {scene.time}
                        {t(' s', ' 秒')}
                      </span>
                    </div>
                    <h4>{scene.title}</h4>
                    <p>{scene.text}</p>
                  </li>
                ))}
              </ol>
            </article>
          </div>
        </section>
        <section className="sec sec-alt" id="how">
          <div className="container">
            <div className="sec-head">
              <h2>{title}</h2>
            </div>
            <ol className={styles.steps}>
              {steps.map(({ name, text }, index) => (
                <li className="step" key={name}>
                  <div className="num" aria-hidden>
                    {index + 1}
                  </div>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            <div className={styles.prompt}>
              <h3>
                <Quote size={18} aria-hidden />
                {t('Recommended motion prompt', '推荐动作提示词')}
              </h3>
              <blockquote lang="en">{elfTemplate.prompt}</blockquote>
            </div>
            <a
              className={styles.read}
              href={prefix + '/blog/how-to-make-elf-on-the-shelf-ai-video'}
            >
              {t(
                'Read the photo and editing walkthrough',
                '阅读选图与成片检查教程'
              )}
              <ArrowRight size={16} aria-hidden />
            </a>
          </div>
        </section>
        <section className="sec" id="timeline">
          <div className="container">
            <div className="sec-head">
              <h2>
                {t('Why the bedside elf caught on', '床边精灵是怎么火的？')}
              </h2>
              <p className="sub">
                {t(
                  'Every morning the elf turns up somewhere new. The video shows what happens while everyone sleeps.',
                  '每天早晨，精灵总会出现在新的地方。这条短片把家人睡着后错过的那一幕拍了出来。'
                )}
              </p>
            </div>
            <div className="wow-tl">
              <div className="wow-tl-item">
                <b>2005 – 2025</b>
                <p>
                  {t(
                    'The original Christmas picture book turned finding the elf’s new hiding place into a daily family game. The tradition turned twenty in 2025.',
                    '2005 年，一本圣诞绘本把每天寻找精灵新藏身处变成了家庭游戏。到 2025 年，这个传统已经延续了二十年。'
                  )}
                </p>
                <a
                  className={styles.source}
                  href="https://lumistella.com/en/our-story/"
                >
                  The Lumistella Company
                </a>
              </div>
              <div className="wow-tl-item">
                <b>{t('7–8 December 2026', '2026 年 12 月 7–8 日')}</b>
                <p>
                  {t(
                    'MakeViral traces the bedside clip to a December 7 post by @memoriesmadebylexi. Tutorials followed the next day. The peace sign gives the joke away. The elf knows it’s on camera.',
                    '据 MakeViral 记录，@memoriesmadebylexi 在 12 月 7 日发布了床边版本，第二天就出现了教程。精灵一比 V，观众就明白了，原来它早知道有人在拍。'
                  )}
                </p>
                <a
                  className={styles.source}
                  href="https://www.makeviral.ai/templates/elf-on-the-shelf-moving-ai-video"
                >
                  MakeViral
                </a>
              </div>
            </div>
            <a
              className={styles.read}
              href={prefix + '/blog/why-elf-on-the-shelf-ai-videos-went-viral'}
            >
              {t(
                'Read the story behind the moving-elf trend',
                '阅读床边精灵走红的来龙去脉'
              )}
              <ArrowRight size={16} aria-hidden />
            </a>
          </div>
        </section>
        <section className="sec sec-alt" id="faq">
          <div className="container">
            <div className="sec-head">
              <h2>
                {t('Photos, credits and common fixes', '选图、积分与常见问题')}
              </h2>
            </div>
            <div className="faq-list">
              {faq.map(([q, a], index) => (
                <details key={q} open={index === 0}>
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
