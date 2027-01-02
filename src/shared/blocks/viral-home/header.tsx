'use client';

/* eslint-disable @next/next/no-img-element */

import { Suspense } from 'react';
import { ChevronDown, Flame, Menu, Sparkles, Video, Wrench } from 'lucide-react';
import { useLocale } from 'next-intl';

import { Link, usePathname } from '@/core/i18n/navigation';
import {
  TRENDING_TEMPLATES,
  type TrendingTemplate,
} from '@/config/trending-templates';
import { LocaleSelector } from '@/shared/blocks/common/locale-selector';
// NewYear2027Popup 2026-12-29 下线（按需恢复：见文件末尾注释）
import { SignUser } from '@/shared/blocks/sign/sign-user';
import { useAppContext } from '@/shared/contexts/app';
import { useIsMobile } from '@/shared/hooks/use-mobile';

import { Brand } from './footer';
import './home.css';

// Top-nav Trending submenu: newest-first list, capped at TWELVE entries in
// trendingNavItems() so the dropdown stays scannable, plus a fixed "All
// trends" entry pointing at the homepage templates hub. Templates that fall
// off the cap (and older ones like wassup, ba-ba-ba, tiny-desk, pedra, bulin,
// ozil, hotel) are still listed in the footer links and on the homepage
// trending hub.
const TRENDING_NAV_ORDER = [
  'ai-hello-2027-trend',
  'single-ladies-ai-dance',
  'harry-potter-dance-ai',
  'la-bamba-subway-ai',
  'bad-boys-reggie-scene-ai',
  'last-christmas-tell-me-when-to-go-ai',
  'snapchat-recap-2026-ai',
  'olivia-la-flaca-2-ai',
  'headbop-ai',
  'waterfall-bob-haircut',
  'elf-on-the-shelf-ai',
  'wow-you-can-really-dance-ai',
  'to-me-my-x-men-ai',
  'home-alone-new-york-prank',
  'damon-salvatore-trend',
  'huss-huss-huss-ai-template',
  'hand-of-god-ai-template',
  'aura-farming-ai-template',
  '365-elevator-ai-template',
  'gta-5-goodbye-ai',
  'give-it-all-ai',
  'dance-with-santa',
  'never-let-her-pay',
  'santa-nice-list',
  'gangsta-paradise',
  'grandpa-dinner',
  'vossi-bop',
  'bicep-heart',
  'pimpwalk-entrance',
  'fancy-cafe',
  'charlie-brown',
  'sasha-la-catrina',
] as const;

const TRENDING_NAV_MAX = 12;

function trendingNavItems(): TrendingTemplate[] {
  // Newest first — hard cap so the submenu never grows past nine entries
  // regardless of how many series get added to the front of the list.
  return TRENDING_NAV_ORDER.slice(0, TRENDING_NAV_MAX)
    .map((id) => TRENDING_TEMPLATES.find((item) => item.id === id))
    .filter((item): item is TrendingTemplate => Boolean(item?.href));
}

function closeMobileMenu(event: { currentTarget: EventTarget & Element }) {
  event.currentTarget.closest('details.mobile-menu')?.removeAttribute('open');
}

// Shared site header for all ViralReel pages.
// onStart opens the page's own generator dialog (each page passes its own).
export function ViralHeader({ onStart }: { onStart: () => void }) {
  const zh = useLocale().startsWith('zh');
  const t = (en: string, cn: string) => (zh ? cn : en);
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const { user, setIsShowSignModal } = useAppContext();
  const showThumbs = !isMobile;
  const series = trendingNavItems();
  const homeHash = (id: string) =>
    pathname === '/' ? `#${id}` : zh ? `/zh#${id}` : `/#${id}`;
  const links: { href: string; label: string }[] = [
    { href: homeHash('trending'), label: t('Templates', '模板') },
    { href: homeHash('how'), label: t('How it works', '使用教程') },
    { href: '/pricing', label: t('Pricing', '定价') },
    { href: '/blog', label: t('Blog', '博客') },
  ];
  // Tools submenu (GTA 6 entry hidden from the top nav per 2027-01-02 request).
  const toolLinks: { href: string; label: string }[] = [
    { href: '/tweenslop-maker', label: t('Tweenslop Maker', 'Tweenslop 生成器') },
  ];
  const generationsLabel = t('My generations', '生成记录');
  // Logged-in users go straight to their generation records; anonymous users
  // get the sign-in modal first (same flow as the generator's signup wall).
  const openGenerations = () => {
    if (user) return;
    setIsShowSignModal(true);
  };
  const GenerationsLink = ({ onClose }: { onClose?: () => void }) =>
    user ? (
      <Link href="/activity/ai-tasks" onClick={onClose} className="notranslate">
        {generationsLabel}
      </Link>
    ) : (
      <button type="button" className="menu-link notranslate" onClick={onClose ?? openGenerations}>
        {generationsLabel}
      </button>
    );

  return (
    <>
    <header className="site">
      <div className="container">
        <div className="nav">
          <Brand />
          <nav className="menu" aria-label={t('Main navigation', '主导航')}>
            <div className="has-sub">
              <button type="button" className="trending-link" aria-haspopup="true">
                <Flame size={15} aria-hidden="true" />
                {t('Trending', '热门')}
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              <div className="submenu" role="menu">
                {series.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href || '/'}
                    role="menuitem"
                    className="sub-item"
                  >
                    {showThumbs && item.poster ? (
                      <span className="sub-thumb" aria-hidden="true">
                        <img
                          src={item.poster}
                          alt=""
                          width={36}
                          height={52}
                          loading="lazy"
                          decoding="async"
                        />
                      </span>
                    ) : null}
                    <span>{item.name[zh ? 1 : 0]}</span>
                  </Link>
                ))}
                <Link
                  href={homeHash('trending')}
                  role="menuitem"
                  className="sub-item sub-all"
                >
                  <span className="sub-all-icon" aria-hidden="true">
                    <Sparkles size={15} />
                  </span>
                  <span>{t('All trends', '全部模板')}</span>
                </Link>
              </div>
            </div>
            <div className="has-sub">
              <button type="button" className="trending-link" aria-haspopup="true">
                <Wrench size={15} aria-hidden="true" />
                {t('Tools', '工具')}
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              <div className="submenu submenu-tools" role="menu">
                {toolLinks.map((item) => (
                  <Link key={item.href} href={item.href} role="menuitem" className="sub-item">
                    {showThumbs ? (
                      <span className="sub-thumb" aria-hidden="true">
                        <img
                          src="/tweenslop/default-cat.webp"
                          alt=""
                          width={36}
                          height={52}
                          loading="lazy"
                          decoding="async"
                        />
                      </span>
                    ) : null}
                    <span>{item.label}</span>
                    <span className="sub-pill">{t('Free', '免费')}</span>
                  </Link>
                ))}
              </div>
            </div>
            {links.map((item) =>
              item.href.startsWith('#') || item.href.includes('#') ? (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ) : (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              )
            )}
            <GenerationsLink />
          </nav>
          <div className="right">
            {/* Suspense boundary: LocaleSelector reads useSearchParams, which
                cannot be prerendered without one (Next.js CSR bailout). It
                hydrates right after mount; nav rendering is unaffected. */}
            <Suspense fallback={null}>
              <LocaleSelector type="button" />
            </Suspense>
            <div className="signin notranslate">
              <SignUser
                userNav={{
                  show_name: true,
                  show_credits: true,
                  show_sign_out: true,
                  items: [
                    {
                      title: generationsLabel,
                      url: '/activity/ai-tasks',
                      icon: 'Video',
                    },
                  ],
                }}
              />
            </div>
            <button className="btn btn-primary start-button" onClick={onStart}>
              {t('Start creating', '开始创作')}
            </button>
            <details className="mobile-menu">
              <summary aria-label={t('Open menu', '打开菜单')}>
                <Menu size={20} />
              </summary>
              <nav>
                <details className="mobile-sub" open>
                  <summary>
                    <Flame size={15} aria-hidden="true" />
                    {t('Trending', '热门')}
                  </summary>
                  {series.map((item) => (
                    <Link
                      key={item.id}
                      href={item.href || '/'}
                      onClick={closeMobileMenu}
                    >
                      {item.name[zh ? 1 : 0]}
                    </Link>
                  ))}
                  <Link
                    href={homeHash('trending')}
                    onClick={closeMobileMenu}
                    className="mobile-all"
                  >
                    <Sparkles size={14} aria-hidden="true" />
                    {t('All trends', '全部模板')}
                  </Link>
                </details>
                <details className="mobile-sub" open>
                  <summary>
                    <Wrench size={15} aria-hidden="true" />
                    {t('Tools', '工具')}
                  </summary>
                  {toolLinks.map((item) => (
                    <Link key={item.href} href={item.href} onClick={closeMobileMenu}>
                      {item.label}
                    </Link>
                  ))}
                </details>
                {links.map((item) =>
                  item.href.startsWith('#') || item.href.includes('#') ? (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={closeMobileMenu}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMobileMenu}
                    >
                      {item.label}
                    </Link>
                  )
                )}
                {user ? (
                  <Link href="/activity/ai-tasks" onClick={closeMobileMenu} className="notranslate">
                    <Video size={15} aria-hidden="true" />
                    {generationsLabel}
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="menu-link notranslate"
                    onClick={(e) => {
                      closeMobileMenu(e);
                      setIsShowSignModal(true);
                    }}
                  >
                    <Video size={15} aria-hidden="true" />
                    {generationsLabel}
                  </button>
                )}
              </nav>
            </details>
          </div>
        </div>
      </div>
    </header>
    {/* NewYear2027Popup 2026-12-29 按用户要求下线，恢复时加回：
        <NewYear2027Popup zh={zh} /> 并恢复顶部 import（组件与样式保留在
        new-year-2027-popup.tsx / .module.css，含手机端 pointer-events 修复） */}
    </>
  );
}
