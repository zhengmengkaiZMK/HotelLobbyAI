'use client';

/* eslint-disable @next/next/no-img-element */

import { useLocale } from 'next-intl';

import { Link } from '@/core/i18n/navigation';
import { RENDER_TIME } from '@/shared/lib/render-time';
import { resolveInternalHref } from '@/shared/lib/seo-links';

import './home.css';

export function Brand() {
  return <Link href="/" className="brand"><svg width="32" height="32" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="viral-brand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f97316"/><stop offset="1" stopColor="#ea580c"/></linearGradient></defs><rect width="64" height="64" rx="12" fill="url(#viral-brand)"/><line x1="32" y1="14" x2="32" y2="26" stroke="#fff" strokeWidth="3" strokeLinecap="round"/><circle cx="32" cy="32" r="7" fill="#fff"/><circle cx="32" cy="32" r="2.6" fill="#ea580c"/><rect x="14" y="46" width="10" height="8" rx="4" fill="#fff" opacity=".9"/><rect x="40" y="46" width="10" height="8" rx="4" fill="#fff" opacity=".9"/></svg><span className="name">Viral<i>Reel</i></span>  </Link>;
}

/** One row in the trending-templates column: template link + optional inline chips. */
function FtplRow({
  href,
  label,
  chips,
}: {
  href: string;
  label: readonly [string, string];
  chips?: readonly { href: string; label: readonly [string, string] }[];
}) {
  // Footer links are hand-maintained and can lag behind a prune. Resolve them
  // at render so the footer never ships a link into a 410 or through a 301 hop.
  const mainHref = resolveInternalHref(href);
  if (!mainHref) return null;
  return (
    <div className="frow">
      <Link href={mainHref}>{label[0]}</Link>
      {chips?.map((chip) => {
        const chipHref = resolveInternalHref(chip.href);
        if (!chipHref) return null;
        return (
          <Link key={chipHref} href={chipHref} className="fchip">
            {chip.label[0]}
          </Link>
        );
      })}
    </div>
  );
}

export function ViralFooter() {
  const zh = useLocale().startsWith('zh');
  const t = (en: string, cn: string) => (zh ? cn : en);

  const templateRows: {
    href: string;
    label: readonly [string, string];
    chips?: { href: string; label: readonly [string, string] }[];
  }[] = [
    {
      href: '/headbop-ai',
      label: ['Headbop AI', 'Headbop AI 双人点头'],
      chips: [{ href: '/blog/how-to-make-headbop-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/waterfall-bob-haircut',
      label: ['Waterfall Bob Haircut', '瀑布波波头'],
      chips: [{ href: '/blog/how-to-make-a-waterfall-bob-haircut-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/elf-on-the-shelf-ai',
      label: ['Elf on the Shelf AI', 'Elf on the Shelf AI 床边精灵'],
    },
    {
      href: '/la-bamba-subway-ai',
      label: ['La Bamba Subway AI', 'La Bamba Subway AI'],
      chips: [{ href: '/blog/how-to-make-la-bamba-subway-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/bad-boys-reggie-scene-ai',
      label: ['Bad Boys Reggie Scene AI', 'Bad Boys Reggie 门口拷问'],
      chips: [{ href: '/blog/how-to-make-bad-boys-reggie-scene-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/last-christmas-tell-me-when-to-go-ai',
      label: ['Last Christmas Tell Me When to Go AI', 'Last Christmas Tell Me When to Go AI 打碟派对'],
      chips: [{ href: '/blog/how-to-make-last-christmas-tell-me-when-to-go-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/snapchat-recap-2026-ai',
      label: ['Snapchat Recap 2026 AI', 'Snapchat Recap 2026 AI 年度回顾'],
      chips: [{ href: '/blog/how-to-make-snapchat-recap-2026-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/olivia-la-flaca-2-ai',
      label: ['Olivia La Flaca 2 AI', 'Olivia La Flaca 2 AI 派对接管'],
      chips: [{ href: '/blog/how-to-make-olivia-la-flaca-2-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/wow-you-can-really-dance-ai',
      label: ['Wow You Can Really Dance AI', 'Wow You Can Really Dance AI 对唱'],
      chips: [{ href: '/blog/how-to-make-wow-you-can-really-dance-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/harry-potter-dance-ai',
      label: ['Harry Potter Dance AI', 'Harry Potter Dance AI 巫师三人组'],
      chips: [{ href: '/blog/how-to-make-harry-potter-dance-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }, { href: '/blog/harry-potter-dance-trend', label: [t('Trend', '趋势'), t('Trend', '趋势')] }],
    },
    {
      href: '/ai-hello-2027-trend',
      label: ['AI Hello 2027', 'AI Hello 2027 夜路独行'],
      chips: [{ href: '/blog/how-to-make-ai-hello-2027-video', label: [t('How-to', '教程'), t('How-to', '教程')] }, { href: '/blog/ai-hello-2027-trend', label: [t('Trend', '趋势'), t('Trend', '趋势')] }],
    },
    {
      href: '/single-ladies-ai-dance',
      label: ['Single Ladies AI Dance', 'Single Ladies AI Dance 影棚三人组'],
      chips: [{ href: '/blog/how-to-make-single-ladies-ai-dance-video', label: [t('How-to', '教程'), t('How-to', '教程')] }, { href: '/blog/single-ladies-ai-dance-trend', label: [t('Trend', '趋势'), t('Trend', '趋势')] }],
    },
    {
      href: '/to-me-my-x-men-ai',
      label: ['To Me My X-Men AI', 'To Me My X-Men AI 召集令'],
      chips: [{ href: '/blog/how-to-make-to-me-my-x-men-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/home-alone-new-york-prank',
      label: ['Home Alone New York Prank', 'Home Alone New York Prank 雪街整蛊'],
      chips: [{ href: '/blog/how-to-make-home-alone-new-york-prank-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/damon-salvatore-trend',
      label: ['Damon Salvatore Trend', 'Damon Salvatore Trend 教堂进门'],
      chips: [{ href: '/blog/how-to-make-damon-salvatore-trend-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/huss-huss-huss-ai-template',
      label: ['Huss Huss Huss', 'Huss Huss Huss 双人梗舞'],
      chips: [{ href: '/blog/how-to-make-huss-huss-huss-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/hand-of-god-ai-template',
      label: ['Hand of God', 'Hand of God 金色巨手'],
      chips: [{ href: '/blog/how-to-make-hand-of-god-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/aura-farming-ai-template',
      label: ['Aura Farming', 'Aura Farming 龙舟船头'],
      chips: [{ href: '/blog/how-to-make-aura-farming-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/365-elevator-ai-template',
      label: ['365 Elevator', '365 Elevator 电梯双人'],
      chips: [{ href: '/blog/how-to-make-365-elevator-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/gta-6-ai-templates',
      label: ['GTA 6 AI Templates', 'GTA 6 AI 模板专题'],
      chips: [
        { href: '/gta-6-trailer-ai', label: ['Trailer AI', 'Trailer AI 预告片'] },
        { href: '/gta-6-wanted-level', label: ['Wanted Level', 'Wanted Level 五星通缉'] },
        { href: '/gta-6-lovers-on-the-run', label: ['Lovers on the Run', 'Lovers 亡命情侣'] },
        { href: '/gta-6-intro', label: ['GTA 6 Intro', 'GTA 6 Intro 入场短片'] },
        { href: '/gta-6-vice-city-story', label: ['Vice City Story', 'Vice City Story 都市故事'] },
        { href: '/gta-6-nightclub', label: ['Nightclub', 'Nightclub 夜店之夜'] },
        { href: '/gta-6-getaway-duo', label: ['Getaway Duo', 'Getaway Duo 双人逃亡'] },
      ],
    },
    {
      href: '/gta-5-goodbye-ai-template',
      label: ['GTA 5 Goodbye AI', 'GTA 5 Goodbye AI 日落码头告别'],
      chips: [{ href: '/blog/how-to-make-gta-5-goodbye-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/give-it-all-ai-template',
      label: ['Give It All AI', 'Give It All AI 挂麦说唱'],
      chips: [{ href: '/blog/how-to-make-give-it-all-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/dance-with-santa-ai-template',
      label: ['Dance with Santa', 'Dance with Santa 和圣诞老人共舞'],
      chips: [{ href: '/blog/how-to-make-dance-with-santa-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/never-let-her-pay-ai-template',
      label: ['Never Let Her Pay', 'Never Let Her Pay 洗碗短剧'],
      chips: [{ href: '/blog/how-to-make-never-let-her-pay-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    { href: '/hotel-lobby-ai-template', label: ['Hotel Lobby', 'Hotel Lobby 对唱'] },
    { href: '/burning-bridges-ai-template', label: ['Burning Bridges', 'Burning Bridges 派对'] },
    { href: '/bulin-47-ai-template', label: ['Bulin 47', 'Bulin 47'] },
    { href: '/window-peeper-ai-template', label: ['Window Peeper', 'Window Peeper'] },
    {
      href: '/alors-on-danse-ai-template',
      label: ['Alors On Danse', 'Alors On Danse'],
      chips: [{ href: '/blog/how-to-make-alors-on-danse-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/hit-the-road-dude-ai-template',
      label: ['Hit the Road Dude', 'Hit the Road Dude'],
      chips: [{ href: '/blog/how-to-make-hit-the-road-dude-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/wassup-in-a-minute-ai-template',
      label: ['Wassup in a Minute', 'Wassup in a Minute'],
      chips: [{ href: '/blog/how-to-make-wassup-in-a-minute-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/pimpwalk-entrance-ai-template',
      label: ['Pimpwalk Entrance', 'Pimpwalk Entrance'],
      chips: [{ href: '/blog/how-to-make-pimpwalk-entrance', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/first-time-in-a-fancy-cafe-ai-template',
      label: ['Fancy Cafe', 'Fancy Cafe 咖啡厅初体验'],
      chips: [{ href: '/blog/how-to-make-fancy-cafe-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/sasha-la-catrina-ai-template',
      label: ['Sasha La Catrina', 'Sasha La Catrina'],
      chips: [{ href: '/blog/how-to-make-catrina-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    {
      href: '/charlie-brown-christmas-ai-template',
      label: ['Charlie Brown Christmas', '查理布朗圣诞节'],
      chips: [
        { href: '/blog/charlie-brown-christmas-filter-vs-capcut', label: [t('Filter', '滤镜'), t('Filter', '滤镜')] },
      ],
    },
    {
      href: '/nostalgia-ai-template',
      label: ['NostalgIA CapCut', 'NostalgIA 复古'],
      chips: [{ href: '/blog/how-to-make-nostalgia-ai-video', label: [t('How-to', '教程'), t('How-to', '教程')] }],
    },
    { href: '/ozil-ai-goal-template', label: ['Ozil Goal', 'Ozil Goal 进球'] },
    { href: '/cat-clapping-ai-template', label: ['Cat Clapping', 'Cat Clapping 猫猫鼓掌'] },
  ];

  return (
    <div className="viral-home">
      <footer><div className="container"><div className="fgrid"><div><Brand/><p>{t(`AI trend video templates for creators. Most templates render in ${RENDER_TIME.fewMinutes.en}.`,`为创作者打造的 AI 热梗视频模板，多数模板${RENDER_TIME.fewMinutes.zh}出片。`)}</p><div className="badges"><a className="badge-launchbuff" href="https://launchbuff.com/products/viralreel-0k8f3r" target="_blank" rel="noopener noreferrer" title="Featured on LaunchBuff"><img src="https://launchbuff.com/badge-featured-dark.svg" alt="Featured on LaunchBuff" width="128" height="40" loading="lazy"/></a><a className="badge-findly" href="https://findly.tools/viralreel?utm_source=viralreel" target="_blank" rel="noopener noreferrer" title="Featured on Findly.tools"><img src="https://findly.tools/badges/findly-tools-badge-light.svg" alt="Featured on Findly.tools" width="175" height="55" loading="lazy"/></a><a className="badge-submitaitools" href="https://submitaitools.org" target="_blank" rel="noopener noreferrer" title="Submit AI Tools"><img src="https://submitaitools.org/static_submitaitools/images/submitaitools.png" alt="Submit AI Tools" loading="lazy"/></a><a className="badge-aidirectories" href="https://www.aidirectori.es/ai-tools/viralreel" target="_blank" rel="noopener noreferrer" title="ViralReel on AI Directories"><img src="https://cdn.aidirectori.es/ai-tools/badges/light-mode.png" alt="ViralReel featured on AI Directories" loading="lazy"/></a><a className="badge-aiwizard" href="https://www.aiwizard.ai/" target="_blank" rel="noopener noreferrer" title="ViralReel on aiwizard"><img src="https://www.aiwizard.ai/badges/featured-on-aiwizard-light.svg" alt="ViralReel featured on aiwizard, the AI tools directory" loading="lazy"/></a><a className="badge-poweredbyai" href="https://poweredbyai.app?ref=embed&utm_source=badge&utm_medium=embed&utm_campaign=viralreel-7548b426" target="_blank" rel="noopener noreferrer" title="Featured on Poweredbyai.app"><img src="https://poweredbyai.gumlet.io/pba-badge.gif" alt="Featured on Poweredbyai.app" loading="lazy"/></a><a className="badge-dang" href="https://dang.ai" target="_blank" rel="dofollow noopener" title="Verified on DANG!"><img src="https://assets.dang.ai/badges/dang-verified-dark.png" alt="Verified on DANG!" loading="lazy"/></a></div></div><div><h3>{t('Product','产品')}</h3><a href={zh ? '/zh#trending' : '/#trending'}>{t('Templates','模板')}</a><Link href="/pricing">{t('Pricing','定价')}</Link><Link href="/ai-video-generator">{t('Video generator','视频生成器')}</Link><Link href="/tweenslop-maker">{t('Tweenslop maker','Tweenslop 生成器')}</Link></div><div><h3>{t('Resources','资源')}</h3><a href={zh ? '/zh#how' : '/#how'}>{t('How it works','使用教程')}</a><a href={zh ? '/zh#faq' : '/#faq'}>{t('FAQ','常见问题')}</a><Link href="/blog">{t('Blog','博客')}</Link><a href="https://indieai.directory/tools/viralreel/" target="_blank" rel="noopener">ViralReel on IndieAI Directory</a></div><div className="ftpl-col"><h3>{t('Trending templates','热门模板')}</h3><div className="ftpl">{templateRows.map((row) => (
            <FtplRow key={row.href} href={row.href} label={row.label} chips={row.chips} />
          ))}</div></div><div><h3>{t('Company','公司')}</h3><Link href="/privacy-policy">{t('Privacy Policy','隐私政策')}</Link><Link href="/terms-of-service">{t('Terms of Service','服务条款')}</Link><h3 className="fsup">{t('Support','客服支持')}</h3><a href="mailto:support@viralreel.app">support@viralreel.app</a><p>{t('Questions or issues? Email us any time.','有任何问题或疑问，随时邮件联系我们。')}</p></div></div><div className="legal">© {new Date().getFullYear()} ViralReel · All rights reserved.<p>{t('ViralReel is an independent AI video template site. It is not affiliated with the artists, songs, clubs, or platforms behind each trend.','ViralReel 是独立的 AI 视频模板站，与各条趋势背后的艺人、歌曲、俱乐部或平台均无关联。')}</p></div></div></footer>
    </div>
  );
}
