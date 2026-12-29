'use client';

// New Year 2027 welcome popup: first-time visitors get a festive one-time
// modal offering 20 free credits for signing up. Purely client-side —
// localStorage flag, no SSR markup, no interference with the sign modal
// (it only opens when the modal is not already shown).
import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

import { useAppContext } from '@/shared/contexts/app';
import styles from './new-year-2027-popup.module.css';

const STORAGE_KEY = 'viralreel-ny2027-popup-shown';

function markShown() {
  try { localStorage.setItem(STORAGE_KEY, '1'); } catch { /* private mode */ }
}

function alreadyShown() {
  try { return localStorage.getItem(STORAGE_KEY) === '1'; } catch { return false; }
}

export function NewYear2027Popup({ zh, preview = false }: { zh: boolean; preview?: boolean }) {
  const { user, setIsShowSignModal } = useAppContext();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (preview) { setOpen(true); return; } // dev visual check: always open, no flags touched
    if (user) { // signed-in users never see it (incl. sessions loaded later)
      setOpen(false);
      return;
    }
    if (alreadyShown()) return;
    const timer = setTimeout(() => {
      if (alreadyShown()) return;
      markShown();
      // On mobile the session-level login prompt may have opened the sign
      // drawer just before this popup. Close it so the popup is the only
      // layer on screen and "Claim" opens the drawer from a clean state.
      setIsShowSignModal(false);
      setOpen(true);
    }, 1400);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  if (!open) return null;

  const t = (en: string, cn: string) => (zh ? cn : en);

  const dismiss = () => { markShown(); setOpen(false); };
  const claim = () => { markShown(); setOpen(false); setIsShowSignModal(true); };

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label={t('New Year 2027 welcome offer', '2027 新年迎新礼包')} onClick={dismiss}>
      <div className={styles.card} onClick={(e) => e.stopPropagation()}>
        <button className={styles.close} aria-label="Close" onClick={dismiss}><X size={16} /></button>
        <span className={styles.spark} aria-hidden="true">✨</span>
        <span className={styles.spark} aria-hidden="true">🎊</span>
        <span className={styles.spark} aria-hidden="true">✨</span>
        <span className={styles.spark} aria-hidden="true">🎆</span>
        <span className={styles.spark} aria-hidden="true">✨</span>
        <div className={styles.body}>
          <div className={styles.icons} aria-hidden="true">🎆 🎁 🎊</div>
          <p className={styles.year}>HELLO 2027</p>
          <h2 className={styles.title}>{t('Welcome 2027 with a new video', '迎接 2027，做一条新视频')}</h2>
          <p className={styles.subtitle}>{t('New Year gift for new creators', '给新朋友的新年礼物')}</p>
          <div className={styles.credits}>
            <b>20</b>
            <span>{t('free credits on sign-up', '积分 · 注册即送')}</span>
          </div>
          <p className={styles.note}>
            {t('No payment needed — credits work on every AI video template.', '无需支付——积分适用于全部 AI 视频模板。')}
          </p>
          <button className={styles.cta} onClick={claim}>
            {t('Claim my New Year gift 🎉', '领取我的新年礼包 🎉')}
          </button>
          <button className={styles.later} onClick={dismiss}>
            {t('Maybe later', '先随便逛逛')}
          </button>
        </div>
      </div>
    </div>
  );
}
