'use client';

/* eslint-disable @next/next/no-img-element */

import { useEffect, type CSSProperties } from 'react';
import {
  ArrowRight,
  Check,
  Film,
  Image as ImageIcon,
  Layers,
  Music,
  Play,
  ShieldCheck,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { useLocale } from 'next-intl';

import { Link } from '@/core/i18n/navigation';
import { TRENDING_TEMPLATES } from '@/config/trending-templates';
import { track } from '@/shared/lib/analytics';
import { buildHowToJsonLdFromSteps } from '@/shared/lib/howto-schema';
import { ViralHeader } from '@/shared/blocks/viral-home/header';
import { ViralFooter } from '@/shared/blocks/viral-home/footer';

import { TweenslopStudio } from './TweenslopStudio';
import { TWEENSLOP_FAQ } from './faq';

import '@/shared/blocks/viral-home/home.css';

const PICK_IDS = [
  'headbop-ai',
  'ai-hello-2027-trend',
  'single-ladies-ai-dance',
  'harry-potter-dance-ai',
  'huss-huss-huss-ai-template',
  'la-bamba-subway-ai',
];

export function TweenslopHome({ pageUrl }: { pageUrl?: string }) {
  const locale = useLocale();
  const zh = locale === 'zh';
  const t = (en: string, cn: string) => (zh ? cn : en);

  useEffect(() => {
    track('view_template', { template: 'tweenslop_maker' });
  }, []);

  const scrollToStudio = () => {
    document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const steps = [
    [
      t('Add one clear photo', '添加一张清晰的图片'),
      t('Open the Stickers tab and click Upload Photo — or drag & drop, or paste with Ctrl+V. A pet, selfie, OC drawing, Roblox avatar or snack works; one subject on a plain background cuts out cleanest. For solid-color backgrounds, switch on Auto Cutout.', '打开「贴纸素材」标签，点「上传本地图片」——也可以拖拽或 Ctrl+V 粘贴。宠物、自拍、OC 手绘、Roblox 头像、零食都能用；主体单一、背景干净的照片抠图最干净。纯色背景请打开「自动抠除纯色背景」。'),
    ],
    [
      t('Pick a preset, beat and backdrop', '选择预设、鼓点和背景'),
      t('Choose one of 10 presets — Classic Bounce is the standard Tweenslop look — then a backdrop style and one of 8 built-in beats. Brazilian Funk at 130 BPM is the classic sound. Adjust the squash intensity, add a slam caption, or nudge the tempo from 95 to 180 BPM.', '10 种预设任选——Classic Bounce（经典弹跳）就是最标准的 Tweenslop 样子——再挑背景风格和 8 种内置鼓点之一，巴西 Funk 130 BPM 是经典搭配。可以调鬼畜强度、加卡点字幕，或把速度从 95 调到 180 BPM。'),
    ],
    [
      t('Export a video with sound or a looping GIF', '导出带声音的视频或循环 GIF'),
      t('Pick 9:16, 1:1 or 16:9, 720p or 1080p and 5, 8 or 15 seconds. Hit Export HD Video to record a clip with the beat baked in as MP4 (H.264 + AAC) in Chrome, Edge and Safari; other browsers fall back to WebM automatically, or Export Loop GIF for a silent seamless loop. The first export opens a sign-up / sign-in box — a free ViralReel account (email or Google, $0) is all it takes, then exports are free and unlimited. A small ViralReel logo + url sits in the bottom-right corner of every export, and the file downloads straight from your browser.', '选择 9:16 / 1:1 / 16:9、720p 或 1080p、5 / 8 / 15 秒，点「导出高清视频」录制带鼓点的视频（Chrome / Edge / Safari 导出 MP4（H.264 + AAC），不支持 MP4 录制的浏览器会自动改用 WebM），或点「导出循环 GIF」生成静音无缝循环动图。首次导出会弹出注册/登录框——免费注册一个 ViralReel 账号（邮箱或 Google 均可，$0）即可，之后导出免费且不限次数。导出的视频、GIF 和图片右下角会带上小号 ViralReel 标志和网址，文件直接从浏览器下载。'),
    ],
  ] as const;

  const howToJsonLd = buildHowToJsonLdFromSteps({
    name: t('How to make a Tweenslop video for free', '如何免费制作 Tweenslop 视频'),
    description: t(
      'Upload one photo to the free browser Tweenslop maker, pick a preset and beat, sign up or log in free to export, and download a 720p or 1080p video with sound or a looping GIF.',
      '在免费的浏览器 Tweenslop 生成器里上传一张照片，选择预设和鼓点，免费注册或登录后导出 720p / 1080p 带声音的视频或循环 GIF。'
    ),
    url: pageUrl,
    steps: steps.map(([name, text]) => ({ name, text })),
  });

  const compareRows = [
    [
      t('Motion', '动作'),
      t('Small, eased sways between poses', '在姿势之间平滑地小幅度摆动'),
      t('Hard zooms, spins, squash & stretch on the beat', '踩点硬切：猛推缩放、旋转、压扁拉伸'),
    ],
    [
      t('Timing', '节奏'),
      t('Smooth curves', '平滑曲线过渡'),
      t('Snapped to every kick and clap', '每一记鼓点和拍手都卡死'),
    ],
    [
      t('Extras', '特效'),
      t('Usually none', '通常没有'),
      t('Clone rows, rainbow trails, flash cuts, speedlines', '分身队列、彩虹拖尾、白闪硬切、速度线'),
    ],
    [
      t('Sound', '配乐'),
      t('Anything', '随便什么'),
      t('Brazilian funk or phonk, 95–180 BPM', '巴西 Funk 或 Phonk，95–180 BPM'),
    ],
  ] as const;

  const presets = [
    [t('Classic Bounce', '经典弹跳挤压'), t('The standard Tweenslop: beat-synced zooms with an elastic squash on every kick.', '最标准的 Tweenslop：每个底鼓都伴随弹性压扁和缩放。')],
    [t('Rainbow Trail', '彩虹拖尾残影'), t('A six-band rainbow of copies trails the sticker as it slides across the frame.', '贴纸滑动时，六色彩虹分身残影跟随其后。')],
    [t('Style vs. Tweenslop', '反差转场 Style vs. Slop'), t('Two bars of calm, professional tweening — then the slop switch flips.', '前两小节正经平滑补间——然后鬼畜开关瞬间拉满。')],
    [t('7-Shot TikTok Edit', '7连闪卡点 TikTok Edit'), t('Seven white-flash hard cuts that slam the sticker into a new pose each time.', '七次白闪硬切，每一镜把贴纸砸进新姿势。')],
    [t('Snack Rows', '排排队横扫'), t('Rows of copies slide past in opposite directions like a factory line of snacks.', '成排分身反方向横扫，像零食流水线一样冲过画面。')],
    [t('Spin Cycle', '极速旋转放射'), t('360° whip-spins with a sunburst backdrop and zoom pulses on the beat.', '360° 急停旋转配放射光束背景，踩点脉冲缩放。')],
    [t('3D Coin Flip', '3D 纸片翻转'), t('Cardboard-style horizontal flips with manga speedlines on the snap.', '纸片式水平 3D 翻转，翻转瞬间带漫画速度线。')],
    [t('Head Bop Orbit', '摇头环绕分身'), t('The sticker tilts side to side while six clones orbit around it.', '主角左右摇头，六个分身绕着它公转。')],
    [t('Retro CRT Arcade', '复古 CRT 街机'), t('RGB glitch, scanlines and arcade flicker for a retro screencap look.', 'RGB 色差故障、扫描线和街机闪烁，复古录屏质感。')],
    [t('Max Slop', '全特效拉满'), t('Everything at once: a hard cut every four beats and a 3×3 clone grid.', '所有特效一起上：每四拍硬切一次，外加 3×3 分身九宫格。')],
  ] as const;

  const specs = [
    [
      Film,
      t('HD video with sound — 720p / 1080p', '带声音的高清视频——720p / 1080p'),
      t('5, 8 or 15 seconds in 9:16, 1:1 or 16:9, with the beat baked into the audio track. Saves as MP4 (H.264 + AAC) in Chrome, Edge and Safari — ready to post on TikTok, Reels and Shorts.', '5 / 8 / 15 秒，9:16、1:1 或 16:9，鼓点直接混进音轨。Chrome / Edge / Safari 直接导出 MP4（H.264 + AAC），下载即可发 TikTok、Reels 和 Shorts。'),
    ],
    [
      ImageIcon,
      t('Seamless looping GIF', '无缝循环 GIF'),
      t('A looping GIF of the same routine, small enough for group chats, comments and Discord.', '同一套动作导出无缝循环 GIF，体积小，适合群聊、评论区和 Discord。'),
    ],
    [
      Wand2,
      t('PNG frame & transparent sticker', 'PNG 画面与透明贴纸'),
      t('Export the current frame as PNG or JPG, or the cutout with its outline as a transparent sticker PNG for other editors.', '当前画面可导出 PNG / JPG，抠好的主体加描边还能导出透明贴纸 PNG，方便拿到别的编辑器继续用。'),
    ],
    [
      Music,
      t('10 presets · 8 beats · 16-step sequencer', '10 种预设 · 8 种鼓点 · 16 步步进器'),
      t('Ten one-click motion styles, eight built-in royalty-free synth beats from 95 to 180 BPM, a 16-step kick/snare/bell sequencer, SFX pads and custom MP3/WAV upload.', '十种一键动效、八种内置免版权合成鼓点（95–180 BPM）、16 步底鼓/军鼓/铃铛步进器、音效垫，还支持上传自己的 MP3 / WAV。'),
    ],
    [
      ShieldCheck,
      t('100% local & private', '100% 本地运行，保护隐私'),
      t('Background cutout, rendering and encoding run in your browser. Your photo is never uploaded; exports only add a small ViralReel logo + url in the corner.', '自动抠图、渲染和编码全部在浏览器里完成。照片从不上传；导出的画面只在右下角加一个小号 ViralReel 标志和网址。'),
    ],
    [
      Sparkles,
      t('Free to use, unlimited exports', '免费使用，不限次数导出'),
      t('Using the studio is $0 with no account at all. Exporting a video, GIF or image asks you to sign up or log in to a free ViralReel account once — no card, no credits and no export queue. Then turn the same photo into a full AI video below.', '使用生成器完全 $0、无需账号；导出视频、GIF 或图片时免费注册或登录一次 ViralReel 账号即可——不需要银行卡、不扣积分、不用排队导出。还可以顺手把同一张照片做成下方的 AI 大片。'),
    ],
  ] as const;

  const tips = [
    t('One clear subject — crop close so the pet, person or object fills most of the frame; the sticker reads better when it is big.', '主体要单一——把宠物、人物或物品裁到占满画面大部分，贴纸越大越有冲击力。'),
    t('Plain background — a wall, a table or a solid color cuts out cleanest. Turn on Auto Cutout and tune the tolerance for solid backgrounds.', '背景要干净——墙面、桌面或纯色背景抠得最干净。纯色底请打开「自动抠除纯色背景」并调整容差。'),
    t('Strong silhouette — side views of snacks and front views of faces with both eyes visible survive being squashed and spun.', '轮廓要清楚——零食的侧面、双眼可见的正脸，压扁旋转后依然认得出。'),
    t('Your photos only — use pictures you have the rights to, and ask friends before you slop them. Never upload strangers or celebrities.', '只用你有权利使用的照片——给朋友做鬼畜前先征得同意，不要上传陌生人或名人。'),
  ] as const;

  const faq = TWEENSLOP_FAQ[zh ? 'zh' : 'en'];

  const picks = PICK_IDS.map((id) => TRENDING_TEMPLATES.find((item) => item.id === id)).filter(
    (item): item is (typeof TRENDING_TEMPLATES)[number] => Boolean(item)
  );

  return (
    <div className="viral-home">
      {howToJsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }} />
      ) : null}
      <ViralHeader onStart={scrollToStudio} />
      <main>
        <section className="hero">
          <div className="container">
            <div className="hero-badge">
              <Sparkles size={16} />
              <span>{t('Free Tweenslop Maker', '免费 Tweenslop 生成器')}</span>
              <span className="bar" />
              <span>{t('Runs 100% in your browser', '100% 在浏览器内运行')}</span>
            </div>
            <h1>
              {t('Tweenslop Maker', 'Tweenslop 生成器')}
              {zh ? (
                <span className="hl">
                  ——<span style={{ whiteSpace: 'nowrap' }}>免费 Tweenslop 制作工具</span>
                </span>
              ) : (
                <span className="hl"> — Free Tweenslop Generator</span>
              )}
            </h1>
            <p className="hero-sub">
              {t(
                'Tweenslop is the TikTok edit where one cut-out photo bounces, squashes, spins and multiplies on every beat of Brazilian funk or phonk. This free Tweenslop maker turns a single photo into a 1080p video with sound or a looping GIF in under a minute — 10 presets, 8 built-in beats, free to use with no account, and your photo never leaves your browser. A free sign-in is only needed when you export.',
                'Tweenslop 是那种把一张抠好的照片跟着巴西 Funk / Phonk 鼓点疯狂弹跳、压扁、旋转、分身的 TikTok 鬼畜视频。这个免费的 Tweenslop 生成器能把一张照片在一分钟内变成 1080p 带声音视频或循环 GIF——10 种预设、8 种内置鼓点，使用免费无需注册，照片全程不离开你的浏览器；只有导出成品时才需要免费注册/登录账号。'
              )}
            </p>
            <div className="hero-cta">
              <button type="button" className="btn btn-primary btn-lg" onClick={scrollToStudio}>
                {t('Make your Tweenslop — free', '免费制作你的 Tweenslop')}
                <ArrowRight size={16} />
              </button>
              <a className="btn btn-outline btn-lg" href="#how">
                {t('How to make a Tweenslop', '查看制作教程')}
              </a>
            </div>
            <div className="hero-proof">
              <span>{t('$0 · Free to use · Free sign-in to export · HD video + GIF', '$0 · 使用免费 · 导出需免费注册登录 · 高清视频 + GIF')}</span>
            </div>
          </div>
        </section>

        <section className="sec" id="studio" style={{ padding: '8px 0 56px' }}>
          <div className="container">
            <div className="sec-head" style={{ marginBottom: 24 }}>
              <p className="kick">{t('Free Tweenslop Maker', '免费 Tweenslop 生成器')}</p>
              <h2>{t('Make a Tweenslop right here — free, in your browser', '直接在这里做一个 Tweenslop——免费、浏览器内完成')}</h2>
              <p className="sub">
                {t(
                  'Upload one photo, pick a preset and a beat, then export — trying the maker is free without an account, and exporting only asks you to sign up or log in (free). Everything runs on your device and nothing is uploaded.',
                  '上传一张照片，选预设和鼓点，然后导出——试玩完全免费、无需注册登录；导出时只需免费注册或登录一下账号。全程在你的设备上运行，不上传任何内容。'
                )}
              </p>
            </div>
            <TweenslopStudio lang={zh ? 'zh' : 'en'} pageUrl={pageUrl} />
          </div>
        </section>

        <section className="sec sec-alt" id="what">
          <div className="container">
            <div className="sec-head">
              <p className="kick">{t('What is Tweenslop', 'Tweenslop 是什么')}</p>
              <h2>{t('Tweening, but make it slop', '正经补间，但偏要鬼畜')}</h2>
              <p className="sub">
                {t(
                  'A one-paragraph answer, then the short history of the name.',
                  '先给一句话答案，再讲讲这个名字的来历。'
                )}
              </p>
            </div>
            <p style={{ maxWidth: 820, margin: '0 auto 28px', fontSize: 16, lineHeight: 1.75, color: '#3f3f46' }}>
              {t(
                'Tweenslop is a TikTok edit style where one cut-out photo — a pet, a selfie, an original character, a Roblox avatar, even a snack — bounces, squashes, spins and multiplies on every beat of Brazilian funk or phonk. The name blends "tweening" (software filling in the frames between keyframes) with "slop" (a joke about cheap, mass-made content): a flat picture sliding around instead of real frame-by-frame animation. Then TikTok leaned in, and the insult became a format — one sticker slammed, spun and zoomed on every kick, with rows of copies, rainbow trails and a new background color on every beat.',
                'Tweenslop 是一种 TikTok 鬼畜剪辑风格：一张抠好的照片——宠物、自拍、原创角色、Roblox 头像，甚至一包零食——跟着巴西 Funk 或 Phonk 的每一拍弹跳、压扁、旋转、分身。名字由 tweening（补间动画）和 slop（粗制滥造）拼成：原本是吐槽「一张平面图滑来滑去、不做逐帧动画」的贬义词。后来 TikTok 网友把它玩成了格式——每记鼓点都把贴纸砸出去、转起来、放大，配上成排分身、彩虹拖尾，每一拍换一次背景色。'
              )}
            </p>
            <div className="compare-wrap" style={{ maxWidth: 880, margin: '0 auto' }}>
              <table className="compare">
                <thead>
                  <tr>
                    <th />
                    <th>{t('Normal tweening', '正经补间动画')}</th>
                    <th>{t('Tweenslop', 'Tweenslop 鬼畜')}</th>
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map(([label, normal, slop]) => (
                    <tr key={label}>
                      <th>{label}</th>
                      <td>{normal}</td>
                      <td className="us">{slop}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="sec" id="how">
          <div className="container">
            <div className="sec-head">
              <p className="kick">{t('How to make a Tweenslop', '如何制作 Tweenslop')}</p>
              <h2>{t('How to make a Tweenslop video in 3 steps', '三步做一个 Tweenslop 视频')}</h2>
              <p className="sub">
                {t(
                  'No app, no keyframes, no prompt to write — one photo and about a minute to a finished clip.',
                  '不用装 App、不用打关键帧、不用写提示词——一张照片加一分钟就能出片。'
                )}
              </p>
            </div>
            <div className="tw-how-steps">
              {steps.map(([title, desc], i) => (
                <div className="step" key={title}>
                  <div className="num">{i + 1}</div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec sec-alt" id="presets">
          <div className="container">
            <div className="sec-head">
              <p className="kick">{t('Presets', '动效预设')}</p>
              <h2>{t('10 Tweenslop presets you can switch in one click', '10 种一键切换的 Tweenslop 预设')}</h2>
              <p className="sub">
                {t(
                  'Each preset is a full motion routine timed to the beat — try one in the maker above, then mix in a backdrop, caption and intensity.',
                  '每个预设都是一整套踩点的动作编排——在上方生成器里随时切换，再叠加背景、字幕和强度。'
                )}
              </p>
            </div>
            <div className="grid4s" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
              {presets.map(([name, desc]) => (
                <div className="feat" key={name} style={{ borderTop: '1px solid #e4e4e7', paddingTop: 18 }}>
                  <h3 style={{ fontSize: 15 }}>{name}</h3>
                  <p style={{ fontSize: 14, color: '#71717a', marginTop: 6 }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="specs">
          <div className="container">
            <div className="sec-head">
              <p className="kick">{t('What you get', '工具能力')}</p>
              <h2>{t('What the free Tweenslop maker gives you', '免费 Tweenslop 生成器的全部能力')}</h2>
              <p className="sub">
                {t(
                  'Everything below is included at $0. Trying it needs no account; exporting is free after a quick sign-up or login, and exports only add a small ViralReel logo + url.',
                  '以下所有能力全部 $0：使用无需注册登录，导出前免费注册或登录一次即可，画面只在右下角带一个小号 ViralReel 标志和网址。'
                )}
              </p>
            </div>
            <div className="grid3">
              {specs.map(([Icon, title, desc]) => (
                <div className="feat" key={title} style={{ borderTop: '1px solid #e4e4e7', paddingTop: 20 }}>
                  <div className="ic">
                    <Icon size={20} />
                  </div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec sec-alt" id="tips">
          <div className="container">
            <div className="sec-head">
              <p className="kick">{t('Photo tips', '图片建议')}</p>
              <h2>{t('Better photos, better slop', '照片选得好，鬼畜才够味')}</h2>
              <p className="sub">
                {t(
                  'Four quick rules before you upload — they make the cutout cleaner and the squashes funnier.',
                  '上传前记住四条——抠图更干净，压扁旋转也更好笑。'
                )}
              </p>
            </div>
            <ul className="why-list">
              {tips.map((tip) => (
                <li key={tip}>
                  <Check size={15} />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sec" id="templates">
          <div className="container">
            <div className="sec-head">
              <p className="kick">{t('Recommended templates', '推荐模板视频')}</p>
              <h2>{t('Like making stickers? Turn the same photo into a full AI video', '贴纸玩上瘾了？把同样的照片做成完整 AI 视频')}</h2>
              <p className="sub">
                {t(
                  'ViralReel turns one or more photos into trending beat-synced clips with real backgrounds and effects. These six templates are the closest cousins of Tweenslop — tap any card to see the demo and make your own.',
                  'ViralReel 能把一张或几张照片做成带真实场景和特效的热门卡点视频。下面 6 个模板和 Tweenslop 最接近——点卡片看示例片并生成你的版本。'
                )}
              </p>
            </div>
            <div className="grid3" style={{ paddingTop: 6 }}>
              {picks.map((item) => {
                const name = item.name[zh ? 1 : 0];
                const style = {
                  '--g1': item.colors?.[0] || '#0f172a',
                  '--g2': item.colors?.[1] || '#b45309',
                } as CSSProperties;
                return (
                  <Link key={item.id} href={item.href || '/'} className="tcard" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
                    <div className="tv tv-full" style={style}>
                      <img
                        src={item.poster}
                        alt={name}
                        loading="lazy"
                        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', borderRadius: 10 }}
                      />
                      <span className="tv-play">
                        <Play size={16} />
                      </span>
                    </div>
                    <div className="tmeta">
                      <b>{name}</b>
                      <p className="sub">{item.pitch[zh ? 1 : 0]}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
            <p className="sub" style={{ textAlign: 'center', marginTop: 20, color: '#71717a' }}>
              <Link href="/ai-video-generator" style={{ color: '#ea580c', fontWeight: 600 }}>
                {t('Or go straight to the AI video generator →', '或者直接去 AI 视频生成器 →')}
              </Link>
            </p>
          </div>
        </section>

        <section className="sec sec-alt" id="faq">
          <div className="container">
            <div className="sec-head">
              <p className="kick">FAQ</p>
              <h2>{t('Frequently asked questions about Tweenslop', '关于 Tweenslop 的常见问题')}</h2>
            </div>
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

        <section className="sec" id="related">
          <div className="container">
            <div className="sec-head">
              <p className="kick">{t('Keep creating', '继续玩')}</p>
              <h2>{t('Keep exploring ViralReel', '继续逛逛 ViralReel')}</h2>
            </div>
            <div className="cluster">
              <div>
                <h3>{t('Free tools & pages', '免费工具与页面')}</h3>
                <a href="#studio">{t('Tweenslop maker', 'Tweenslop 生成器')}</a>
                <Link href="/ai-video-generator">{t('AI video generator', 'AI 视频生成器')}</Link>
                <Link href="/">{t('All AI templates', '全部 AI 模板')}</Link>
                <Link href="/blog">{t('Blog & guides', '博客与教程')}</Link>
                <Link href="/pricing">{t('Pricing', '定价')}</Link>
              </div>
              <div>
                <h3>{t('Trending AI templates', '热门 AI 模板')}</h3>
                <Link href="/headbop-ai">{t('Headbop AI', 'Headbop AI 双人点头')}</Link>
                <Link href="/ai-hello-2027-trend">{t('Hello 2027', 'Hello 2027 夜路独行')}</Link>
                <Link href="/single-ladies-ai-dance">{t('Single Ladies AI Dance', 'Single Ladies AI Dance 影棚三人组')}</Link>
                <Link href="/harry-potter-dance-ai">{t('Harry Potter Dance AI', 'Harry Potter Dance AI 巫师三人组')}</Link>
                <Link href="/to-me-my-x-men-ai">{t('To Me My X-Men AI', 'To Me My X-Men AI 召集令')}</Link>
                <Link href="/huss-huss-huss-ai-template">{t('Huss Huss Huss', 'Huss Huss Huss 双人梗舞')}</Link>
              </div>
              <div>
                <h3>{t('Guides', '指南')}</h3>
                <Link href="/blog/how-to-make-tweenslop-for-free">{t('How to make a Tweenslop for free', '如何免费制作 Tweenslop')}</Link>
                <Link href="/blog/how-to-make-ai-hello-2027-video">{t('How to make a Hello 2027 video', '怎么制作 Hello 2027 视频')}</Link>
                <Link href="/blog/ai-hello-2027-trend">{t('Why Hello 2027 went viral', 'Hello 2027 为什么爆火')}</Link>
                <Link href="/blog/how-to-make-single-ladies-ai-dance-video">{t('How to make a Single Ladies AI Dance video', '怎么制作 Single Ladies AI Dance 视频')}</Link>
                <Link href="/updates">{t('Product updates', '产品更新')}</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="container">
            <h2>{t('Make your first Tweenslop in under a minute', '一分钟内做好你的第一条 Tweenslop')}</h2>
            <p>
              {t(
                'One photo, one beat, $0 — free in your browser, free to try without an account, and HD video + GIF exports after a quick free sign-in.',
                '一张照片、一段鼓点、$0——浏览器里免费做，无需账号即可试用，免费注册登录后高清视频和 GIF 都能导出。'
              )}
            </p>
            <button className="btn btn-primary btn-lg" onClick={scrollToStudio}>
              {t('Open the Tweenslop maker', '打开 Tweenslop 生成器')}
              <ArrowRight size={16} />
            </button>
          </div>
        </section>
      </main>
      <ViralFooter />
    </div>
  );
}
