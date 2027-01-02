'use client';

/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { initTweenslopStudio } from './tweenslop-studio';
import { authClient, useSession } from '@/core/auth/client';
import { ShareActions } from '@/shared/blocks/share/share-actions';
import { useAppContext } from '@/shared/contexts/app';
import { track } from '@/shared/lib/analytics';
import './studio.css';

type ExportPayload = {
  source: string | Blob;
  filename: string;
  kindLabel: string;
  isVideo: boolean;
};

const SHARE_TEXT = {
  en: 'I made this Tweenslop on ViralReel 😂 Make yours free with one photo 👇',
  zh: '我在 ViralReel 做了个 Tweenslop 😂 一张照片就能免费做同款 👇',
};

type ExportIntent = 'video' | 'gif' | 'png' | 'jpg' | 'sticker';

// Export the visitor asked for before signing in. Kept in sessionStorage so
// it survives the reload/remount that the site auth flow can trigger; the
// freshly mounted studio replays it once the visitor is signed in.
const PENDING_EXPORT_KEY = 'vr_tweenslop_pending_export';
function setPendingExportIntent(intent: ExportIntent | null) {
  try {
    if (intent) sessionStorage.setItem(PENDING_EXPORT_KEY, intent);
    else sessionStorage.removeItem(PENDING_EXPORT_KEY);
  } catch {
    // ignore storage failures (private mode etc.)
  }
}
function takePendingExportIntent(): ExportIntent | null {
  try {
    const value = sessionStorage.getItem(PENDING_EXPORT_KEY);
    if (!value) return null;
    sessionStorage.removeItem(PENDING_EXPORT_KEY);
    return value === 'video' || value === 'gif' || value === 'png' || value === 'jpg' || value === 'sticker'
      ? value
      : null;
  } catch {
    return null;
  }
}

/**
 * Free Tweenslop Studio (client-only engine, SSR markup).
 * The engine (tweenslop-studio.js) is a self-contained port of the standalone
 * Tweenslop Studio Pro tool: canvas renderer, local sticker cutout, Web Audio
 * beats + 16-step sequencer, MP4 (H.264/AAC) recorder with WebM fallback, GIF89a encoder and PNG/JPG
 * exporters — 100% in the browser, no uploads. Scene exports carry a small
 * ViralReel watermark (logo + url) in the bottom-right corner.
 */
export function TweenslopStudio({ lang = 'en', pageUrl = '' }: { lang?: 'en' | 'zh'; pageUrl?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [shareData, setShareData] = useState<ExportPayload | null>(null);

  // Using the studio is free; exporting (video / GIF / image) requires a free
  // account. Reuse the site-wide auth state and sign modal — never add a second
  // auth flow, so the rest of the site's sign-in/sign-up stays untouched.
  const { user, isShowSignModal, setIsShowSignModal } = useAppContext();
  const { data: session } = useSession();
  const sessionUser = (session as any)?.user ?? (session as any)?.data?.user ?? null;
  // Confirmed straight from the auth server when client auth state lags behind
  // (e.g. right after a fresh sign-up through the modal).
  const [verifiedUser, setVerifiedUser] = useState(false);
  const authed = Boolean(user || sessionUser || verifiedUser);
  const authedRef = useRef(authed);

  useEffect(() => {
    authedRef.current = authed;
  }, [authed]);

  // Resume a blocked export as soon as the visitor is signed in.
  useEffect(() => {
    if (authed) rootRef.current?.dispatchEvent(new Event('ts-auth-ok'));
  }, [authed]);

  // When the site sign modal closes, confirm the session before re-arming the
  // export gate; drop the pending export if the visitor did not sign in.
  const wasSignModalOpen = useRef(false);
  useEffect(() => {
    const wasOpen = wasSignModalOpen.current;
    wasSignModalOpen.current = isShowSignModal;
    if (!wasOpen || isShowSignModal) return;
    let cancelled = false;
    void authClient
      .getSession()
      .then((res: any) => {
        if (cancelled) return;
        const fresh = res?.data?.user ?? res?.user ?? null;
        if (fresh?.id) {
          authedRef.current = true;
          setVerifiedUser(true);
        } else {
          setPendingExportIntent(null);
          rootRef.current?.dispatchEvent(new Event('ts-auth-cancel'));
        }
      })
      .catch(() => {
        if (cancelled) return;
        setPendingExportIntent(null);
        rootRef.current?.dispatchEvent(new Event('ts-auth-cancel'));
      });
    return () => {
      cancelled = true;
    };
  }, [isShowSignModal]);

  const requireLogin = useCallback(
    (opts?: { notify?: () => void; intent?: ExportIntent }) => {
      const notify = opts?.notify;
      setPendingExportIntent(opts?.intent ?? null);
      void authClient
        .getSession()
        .then((res: any) => {
          const fresh = res?.data?.user ?? res?.user ?? null;
          if (fresh?.id) {
            // Already signed in on the server; the UI just had not caught up.
            authedRef.current = true;
            setVerifiedUser(true);
            return;
          }
          track('signup_wall', { template: 'tweenslop_maker', surface: 'export' });
          notify?.();
          setIsShowSignModal(true);
        })
        .catch(() => {
          track('signup_wall', { template: 'tweenslop_maker', surface: 'export' });
          notify?.();
          setIsShowSignModal(true);
        });
    },
    [setIsShowSignModal]
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const cleanup = initTweenslopStudio(root, {
      lang,
      canExport: () => authedRef.current,
      onRequireLogin: requireLogin,
      consumePendingExport: () => takePendingExportIntent(),
    });
    const onShare = (event: Event) => {
      const detail = (event as CustomEvent<ExportPayload>).detail;
      if (detail?.source) setShareData(detail);
    };
    root.addEventListener('ts-share', onShare);
    return () => {
      root.removeEventListener('ts-share', onShare);
      if (typeof cleanup === 'function') cleanup();
    };
  }, [lang, requireLogin]);

  return (
    <div className="ts-studio" ref={rootRef} id="tweenslop-studio">
      <img id="defaultCatAsset" src="/tweenslop/default-cat.webp" alt="" aria-hidden="true" className="hidden" />

      {/* Top toolbar */}
      <div className="header">
        <div className="header-inner">
          <div className="brand">
            <div className="logo">TS</div>
            <span className="brand-title">Tweenslop Studio</span>
            <span className="brand-badge" data-i18n="brandBadge">10 Presets · Beat Sequencer · Video/GIF/PNG Export</span>
          </div>
          <div className="header-actions">
            <div className="beat-pill" title="Live Beat Indicator">
              <span>BEAT</span>
              <span id="beatDot0" className="beat-dot" />
              <span id="beatDot1" className="beat-dot" />
              <span id="beatDot2" className="beat-dot" />
              <span id="beatDot3" className="beat-dot" />
            </div>
            <button id="audioToggleBtn" type="button" className="btn">
              <span id="audioIcon">🔊</span>
              <span id="audioLabel">Sound On</span>
            </button>
            <button id="headerExportBtn" type="button" className="btn btn-lime">
              <span>📥</span>
              <span data-i18n="headerExport">Export Video / Image</span>
            </button>
          </div>
        </div>
      </div>

      {/* Workspace */}
      <div className="main">
        {/* Left: live stage + export dock */}
        <section className="stage-col">
          <div className="panel stage-bar">
            <div className="row-group">
              <span className="label-muted" data-i18n="ratioLabel">Ratio</span>
              <button type="button" data-ratio="9:16" className="ratio-btn chip active" data-i18n="ratio916">9:16 Vertical</button>
              <button type="button" data-ratio="1:1" className="ratio-btn chip" data-i18n="ratio11">1:1 Square</button>
              <button type="button" data-ratio="16:9" className="ratio-btn chip" data-i18n="ratio169">16:9 Wide</button>
            </div>
            <div className="row-group">
              <button id="playPauseBtn" type="button" className="chip">
                <span id="playPauseIcon">⏸</span>
                <span id="playPauseText">Pause</span>
              </button>
              <button id="slamBeatBtn" type="button" className="chip chip-accent" data-i18n="slamBtn">💥 Slam</button>
              <button id="quickPngBtn" type="button" className="chip" data-i18n="quickPngBtn">📷 Snapshot</button>
            </div>
          </div>

          <div className="stage-wrap">
            <div id="canvasFrame" className="canvas-shell">
              <canvas id="stageCanvas" />
              <button id="floatingSoundPill" type="button" className="floating-pill">
                <span>🔊</span>
                <span data-i18n="floatingSound">Tap anywhere to play the beat</span>
              </button>
              <div id="recordingBadge" className="rec-badge hidden">
                <span className="rec-dot" />
                <span id="recordingTimer">REC 0.0s</span>
              </div>
              <div id="stagePresetTag" className="preset-tag">Classic Bounce</div>
            </div>
          </div>

          <div className="panel sfx-strip">
            <div className="row-group">
              <span className="label-muted" data-i18n="sfxLabel">SFX Pads:</span>
              <button type="button" data-sfx="boom" className="sfx-pad-btn chip">💥 BOOM</button>
              <button type="button" data-sfx="huss" className="sfx-pad-btn chip">🗣️ HUSS</button>
              <button type="button" data-sfx="boing" className="sfx-pad-btn chip">🦘 BOING</button>
              <button type="button" data-sfx="cowbell" className="sfx-pad-btn chip">🔔 BELL</button>
            </div>
            <span id="fpsReadout" className="fps-text">60 FPS</span>
          </div>

          {/* Always-visible export dock */}
          <div id="coreExportDock" className="panel export-dock">
            <div className="dock-header">
              <div className="dock-title">
                <span>📥</span>
                <span data-i18n="dockTitle">Export Video &amp; Image</span>
              </div>
              <div className="row-group">
                <span id="videoFormatBadge" className="fmt-badge">MP4</span>
                <button type="button" data-res="720" className="res-btn chip active">720p</button>
                <button type="button" data-res="1080" className="res-btn chip">1080p</button>
                <button type="button" data-dur="5" className="dur-btn chip">5s</button>
                <button type="button" data-dur="8" className="dur-btn chip active">8s</button>
                <button type="button" data-dur="15" className="dur-btn chip">15s</button>
              </div>
            </div>

            <div id="exportProgressBox" className="progress-box hidden">
              <div className="progress-top">
                <span id="exportProgressLabel">Encoding...</span>
                <span id="exportProgressPct" className="mono-lime">0%</span>
              </div>
              <div className="progress-track">
                <div id="exportProgressBar" className="progress-bar" />
              </div>
            </div>

            <div className="grid-2">
              <button id="exportVideoBtn" type="button" className="btn btn-lime export-btn">
                <span id="exportVideoBtnText">🎬 Export HD Video (8s)</span>
              </button>
              <button id="exportGifBtn" type="button" className="btn btn-pink-grad export-btn">
                <span data-i18n="exportGifBtn">🎞️ Export Loop GIF</span>
              </button>
            </div>

            <div className="grid-3">
              <button id="exportFramePngBtn" type="button" className="chip export-mini" data-i18n="exportPngBtn">📸 Frame PNG</button>
              <button id="exportFrameJpgBtn" type="button" className="chip export-mini" data-i18n="exportJpgBtn">🌅 Cover JPG</button>
              <button id="exportStickerPngBtn" type="button" className="chip export-mini" data-i18n="exportStickerBtn">✂️ Sticker PNG</button>
            </div>

            <label className="check-inline">
              <input id="exportIncludeAudio" type="checkbox" defaultChecked />
              <span data-i18n="exportAudioNote">Include synthesized beat / custom music in video (100% local; a small ViralReel watermark is added on export)</span>
            </label>
            <div className="export-auth-note">
              {lang === 'zh'
                ? '使用工具免费、无需注册登录；导出视频、GIF 或图片前需免费注册/登录账号'
                : 'Using the maker is free — no account needed. Exporting a video, GIF or image asks you to sign up or log in (free).'}
            </div>
          </div>
        </section>

        {/* Right: 3-tab controls */}
        <aside className="panel controls-col">
          <div className="tabs">
            <button type="button" data-tab="presets" className="tab-btn active">
              <span>✨</span>
              <span data-i18n="tabPresets">Presets</span>
            </button>
            <button type="button" data-tab="stickers" className="tab-btn">
              <span>🖼️</span>
              <span data-i18n="tabStickers">Stickers</span>
            </button>
            <button type="button" data-tab="audio" className="tab-btn">
              <span>🎵</span>
              <span data-i18n="tabAudio">Audio</span>
            </button>
          </div>

          {/* Tab 1: presets & FX */}
          <div id="tab-presets" className="tab-pane">
            <div className="sec-head">
              <span className="sec-title" data-i18n="presetsTitle">10 Viral Tweenslop Presets</span>
              <span className="label-muted" data-i18n="liveSwitch">Live Preview</span>
            </div>
            <div className="grid-2" id="presetGrid">
              <button type="button" data-preset="classic" className="preset-card active">
                <div className="preset-name" data-i18n="p_classic_n">⚡ Classic Bounce</div>
                <div className="preset-desc" data-i18n="p_classic_d">Beat zooms + elastic squash</div>
              </button>
              <button type="button" data-preset="rainbow" className="preset-card">
                <div className="preset-name" data-i18n="p_rainbow_n">🌈 Rainbow Trail</div>
                <div className="preset-desc" data-i18n="p_rainbow_d">6-band neon clone ribbon</div>
              </button>
              <button type="button" data-preset="vsslop" className="preset-card">
                <div className="preset-name" data-i18n="p_vsslop_n">🎭 Style vs. Tweenslop</div>
                <div className="preset-desc" data-i18n="p_vsslop_d">Calm sway → instant chaos</div>
              </button>
              <button type="button" data-preset="sevenshot" className="preset-card">
                <div className="preset-name" data-i18n="p_sevenshot_n">🎬 7-Shot TikTok Edit</div>
                <div className="preset-desc" data-i18n="p_sevenshot_d">White-flash hard cuts</div>
              </button>
              <button type="button" data-preset="rows" className="preset-card">
                <div className="preset-name" data-i18n="p_rows_n">🍔 Snack Rows</div>
                <div className="preset-desc" data-i18n="p_rows_d">Sliding clone parades</div>
              </button>
              <button type="button" data-preset="spin" className="preset-card">
                <div className="preset-name" data-i18n="p_spin_n">🌀 Spin Cycle</div>
                <div className="preset-desc" data-i18n="p_spin_d">360° whip-spins + sunburst</div>
              </button>
              <button type="button" data-preset="coinflip" className="preset-card">
                <div className="preset-name" data-i18n="p_coinflip_n">🪙 3D Coin Flip</div>
                <div className="preset-desc" data-i18n="p_coinflip_d">Cardboard flips + speedlines</div>
              </button>
              <button type="button" data-preset="orbit" className="preset-card">
                <div className="preset-name" data-i18n="p_orbit_n">🪐 Head Bop Orbit</div>
                <div className="preset-desc" data-i18n="p_orbit_d">Head tilts + 6 orbiting clones</div>
              </button>
              <button type="button" data-preset="crt" className="preset-card">
                <div className="preset-name" data-i18n="p_crt_n">📺 Retro CRT Arcade</div>
                <div className="preset-desc" data-i18n="p_crt_d">RGB glitch + scanlines</div>
              </button>
              <button type="button" data-preset="maxslop" className="preset-card">
                <div className="preset-name" data-i18n="p_maxslop_n">🔥 Max Slop</div>
                <div className="preset-desc" data-i18n="p_maxslop_d">4-beat cuts + 3×3 grid</div>
              </button>
            </div>

            <div className="section-sep">
              <div className="sec-head">
                <label htmlFor="captionInput" className="sec-title" data-i18n="captionTitle">💬 Beat-Slam Caption (Optional)</label>
                <div className="row-group">
                  <button type="button" data-cap="TWEENSLOP 💀" className="cap-preset-btn chip">TWEENSLOP</button>
                  <button type="button" data-cap="哈哈哈哈" className="cap-preset-btn chip">哈哈哈哈</button>
                  <button type="button" data-cap="" className="cap-preset-btn chip" data-i18n="clearBtn">Clear</button>
                </div>
              </div>
              <input id="captionInput" type="text" maxLength={32} className="text-input" data-i18n-placeholder="captionPlaceholder" placeholder="Type text to slam in on every beat..." />
            </div>

            <div className="section-sep">
              <div className="slider-row">
                <div className="slider-meta">
                  <span className="label-muted" data-i18n="intensityLabel">Slop &amp; Squash Intensity</span>
                  <span id="intensityVal" className="mono-lime">1.2x</span>
                </div>
                <input id="intensitySlider" type="range" min="30" max="200" defaultValue="120" />
              </div>

              <div className="slider-row">
                <span className="label-muted" data-i18n="backdropLabel">Dynamic Backdrop</span>
                <div className="grid-5">
                  <button type="button" data-bg="neon" className="bg-style-btn chip active" data-i18n="bgNeon">Neon Flash</button>
                  <button type="button" data-bg="sunburst" className="bg-style-btn chip" data-i18n="bgSunburst">Sunburst</button>
                  <button type="button" data-bg="stars" className="bg-style-btn chip" data-i18n="bgStars">Pixel Sky</button>
                  <button type="button" data-bg="grid" className="bg-style-btn chip" data-i18n="bgGrid">Retro Grid</button>
                  <button type="button" data-bg="chroma" className="bg-style-btn chip" data-i18n="bgChroma">Chroma Green</button>
                </div>
              </div>

              <div className="grid-2">
                <label className="check-card">
                  <input id="fxRainbowToggle" type="checkbox" defaultChecked />
                  <span data-i18n="fxRainbow">🌈 Rainbow Trail</span>
                </label>
                <label className="check-card">
                  <input id="fxFlashToggle" type="checkbox" defaultChecked />
                  <span data-i18n="fxFlash">⚡ Beat Flash</span>
                </label>
                <label className="check-card">
                  <input id="fxShakeToggle" type="checkbox" defaultChecked />
                  <span data-i18n="fxShake">📳 Camera Shake</span>
                </label>
                <label className="check-card">
                  <input id="fxSpeedlinesToggle" type="checkbox" />
                  <span data-i18n="fxSpeedlines">💨 Speedlines</span>
                </label>
              </div>
            </div>
          </div>

          {/* Tab 2: stickers */}
          <div id="tab-stickers" className="tab-pane hidden">
            <div className="sec-head">
              <span className="sec-title" data-i18n="mainStickerTitle">Main Sticker Subject</span>
              <button id="uploadTriggerBtn" type="button" className="chip-link" data-i18n="uploadBtn">+ Upload Photo</button>
              <input id="fileInput" type="file" accept="image/*" className="hidden" />
            </div>

            <div id="dropZone" className="drop-zone">
              <div style={{ fontSize: 12.5, fontWeight: 700 }} data-i18n="dropTitle">Click to Upload / Drag &amp; Drop / Paste (Ctrl+V)</div>
              <div className="label-muted" style={{ marginTop: 4, fontSize: 11 }} data-i18n="dropSub">Supports PNG, pets, selfies, OCs (100% local in browser)</div>
            </div>

            <div className="grid-4">
              <button type="button" data-sample="cat" className="sample-btn chip sample-card active">
                <span style={{ fontSize: 18 }}>🐱</span>
                <span data-i18n="sCat">Deadpan Cat</span>
              </button>
              <button type="button" data-sample="burger" className="sample-btn chip sample-card">
                <span style={{ fontSize: 18 }}>🍔</span>
                <span data-i18n="sBurger">Burger</span>
              </button>
              <button type="button" data-sample="doge" className="sample-btn chip sample-card">
                <span style={{ fontSize: 18 }}>🐕</span>
                <span data-i18n="sDoge">Doge</span>
              </button>
              <button type="button" data-sample="alien" className="sample-btn chip sample-card">
                <span style={{ fontSize: 18 }}>👾</span>
                <span data-i18n="sAlien">Pixel Alien</span>
              </button>
            </div>

            <div className="section-sep">
              <div className="sec-head">
                <div>
                  <div className="sec-title" data-i18n="duoTitle">👯 Duo / Partner Sticker (Optional)</div>
                  <div className="label-muted" style={{ fontSize: 11 }} data-i18n="duoSub">Bounces or orbits alongside your main sticker</div>
                </div>
                <label className="check-inline">
                  <input id="duoModeToggle" type="checkbox" />
                  <span data-i18n="enableLabel">Enable</span>
                </label>
              </div>
              <div className="grid-2">
                <button id="uploadDuoBtn" type="button" className="chip export-mini" data-i18n="uploadDuoBtn">📤 Upload Partner</button>
                <input id="duoFileInput" type="file" accept="image/*" className="hidden" />
                <button id="duoPresetBtn" type="button" className="chip export-mini" data-i18n="switchDuoBtn">🍔 Cycle Partner</button>
              </div>
            </div>

            <div className="section-sep">
              <div className="sec-head">
                <label htmlFor="autoCutoutToggle" style={{ fontSize: 12, fontWeight: 600, cursor: 'pointer' }} data-i18n="autoCutoutLabel">✂️ Auto Remove Solid Background (Best for plain BG)</label>
                <input id="autoCutoutToggle" type="checkbox" />
              </div>

              <div id="cutoutTolWrap" className="slider-row" style={{ opacity: 0.5 }}>
                <div className="slider-meta">
                  <span className="label-muted" data-i18n="cutoutTolLabel">Cutout Tolerance</span>
                  <span id="cutoutTolVal" className="mono-lime">58</span>
                </div>
                <input id="cutoutTolSlider" type="range" min="15" max="115" defaultValue="58" />
              </div>

              <div className="sec-head">
                <span className="label-muted" data-i18n="outlineColorLabel">Sticker Border Color</span>
                <div className="row-group">
                  <button type="button" data-outline="#ffffff" className="outline-color-btn swatch active" style={{ background: '#ffffff' }} title="White" />
                  <button type="button" data-outline="#f97316" className="outline-color-btn swatch" style={{ background: '#f97316' }} title="Orange" />
                  <button type="button" data-outline="#ff2e93" className="outline-color-btn swatch" style={{ background: '#ff2e93' }} title="Pink" />
                  <button type="button" data-outline="#00d5ff" className="outline-color-btn swatch" style={{ background: '#00d5ff' }} title="Cyan" />
                  <button type="button" data-outline="#fde047" className="outline-color-btn swatch" style={{ background: '#fde047' }} title="Yellow" />
                  <button type="button" data-outline="none" className="outline-color-btn swatch" style={{ background: 'rgba(9,9,11,.08)' }} title="None">✕</button>
                </div>
              </div>

              <div className="slider-row">
                <div className="slider-meta">
                  <span className="label-muted" data-i18n="outlineWidthLabel">Border Thickness</span>
                  <span id="outlineWidthVal" className="mono-lime">10px</span>
                </div>
                <input id="outlineWidthSlider" type="range" min="0" max="22" defaultValue="10" />
              </div>
            </div>
          </div>

          {/* Tab 3: audio */}
          <div id="tab-audio" className="tab-pane hidden">
            <div className="sec-head">
              <span className="sec-title" data-i18n="beatsTitle">8 Synth Beats (Live Web Audio)</span>
              <span className="mono-lime" style={{ fontSize: 11 }} data-i18n="beatsSync">Auto-Synced</span>
            </div>

            <div className="grid-4" id="beatStyleGrid">
              <button type="button" data-beat="funk" data-bpm="130" className="beat-style-btn chip active" style={{ padding: '8px 4px' }} data-i18n="bFunk">Brazil Funk</button>
              <button type="button" data-beat="phonk" data-bpm="135" className="beat-style-btn chip" style={{ padding: '8px 4px' }} data-i18n="bPhonk">Dark Phonk</button>
              <button type="button" data-beat="automotivo" data-bpm="140" className="beat-style-btn chip" style={{ padding: '8px 4px' }}>Automotivo</button>
              <button type="button" data-beat="turbo" data-bpm="155" className="beat-style-btn chip" style={{ padding: '8px 4px' }}>Turbo Funk</button>
              <button type="button" data-beat="baile" data-bpm="126" className="beat-style-btn chip" style={{ padding: '8px 4px' }}>Baile Bounce</button>
              <button type="button" data-beat="arcade" data-bpm="148" className="beat-style-btn chip" style={{ padding: '8px 4px' }} data-i18n="bArcade">8-Bit Arcade</button>
              <button type="button" data-beat="bassboost" data-bpm="132" className="beat-style-btn chip" style={{ padding: '8px 4px' }} data-i18n="bBass">Bass Boost</button>
              <button type="button" data-beat="hyper" data-bpm="162" className="beat-style-btn chip" style={{ padding: '8px 4px' }} data-i18n="bHyper">Hyperpop</button>
            </div>

            <div className="section-sep">
              <div className="slider-row">
                <div className="slider-meta">
                  <span className="label-muted" data-i18n="bpmLabel">Tempo (BPM)</span>
                  <div className="row-group">
                    <button id="tapTempoBtn" type="button" className="chip" style={{ padding: '3px 8px', fontSize: 11 }} data-i18n="tapTempoBtn">👆 Tap Tempo</button>
                    <span id="bpmVal" className="mono-lime">130 BPM</span>
                  </div>
                </div>
                <input id="bpmSlider" type="range" min="95" max="180" defaultValue="130" />
              </div>
            </div>

            <div className="section-sep">
              <div className="sec-head">
                <span className="sec-title" data-i18n="seqTitle">🎹 16-Step Drum Sequencer</span>
                <button id="resetSeqBtn" type="button" className="label-muted" style={{ textDecoration: 'underline' }} data-i18n="resetSeqBtn">Reset Pattern</button>
              </div>
              <div className="seq-box">
                <div className="seq-line">
                  <span className="seq-label">KICK</span>
                  <div id="seqRowKick" className="seq-grid" />
                </div>
                <div className="seq-line">
                  <span className="seq-label">SNARE</span>
                  <div id="seqRowSnare" className="seq-grid" />
                </div>
                <div className="seq-line">
                  <span className="seq-label">BELL</span>
                  <div id="seqRowBell" className="seq-grid" />
                </div>
              </div>
            </div>

            <div className="section-sep">
              <div className="sec-head">
                <span className="sec-title" data-i18n="customAudioTitle">🎧 Upload Custom Audio (MP3 / WAV)</span>
                <button id="clearCustomAudioBtn" type="button" className="hidden" style={{ color: '#dc2626', fontSize: 11 }} data-i18n="clearAudioBtn">Remove</button>
              </div>
              <button id="uploadAudioBtn" type="button" className="chip" style={{ padding: '9px 12px', justifyContent: 'flex-start', width: '100%', overflow: 'hidden' }}>
                <span id="customAudioName" style={{ overflow: 'hidden', textOverflow: 'ellipsis' }} data-i18n="customAudioPlaceholder">📂 Choose local audio file (muxed into video export)</span>
              </button>
              <input id="audioFileInput" type="file" accept="audio/*" className="hidden" />
            </div>
          </div>
        </aside>
      </div>

      {/* Export preview modal */}
      <div id="exportModal" className="modal-backdrop hidden">
        <div className="modal-card">
          <div className="sec-head">
            <div>
              <div id="exportModalTitle" className="sec-title modal-title">Export ready</div>
              <div id="exportModalMeta" className="label-muted" style={{ fontSize: 11, marginTop: 2 }} />
            </div>
            <button id="closeExportModalBtn" type="button" className="chip" style={{ width: 28, height: 28, padding: 0 }}>✕</button>
          </div>
          <div id="exportPreviewWrap" className="preview-box" />
          <div className="modal-actions">
            <a id="exportModalDownloadLink" href="#" download="tweenslop.png" className="btn btn-lime download-btn">
              <span data-i18n="saveFileBtn">💾 Save File</span>
            </a>
            <button id="openShareModalBtn" type="button" className="btn btn-share" data-i18n="shareBtn">📲 Share</button>
            <button id="closeExportModalBtn2" type="button" className="btn" style={{ padding: '10px 12px' }} data-i18n="keepEditingBtn">Keep Editing</button>
          </div>
        </div>
      </div>

      {/* Toast */}
      <div id="toast" className="toast" />

      {shareData ? (
        <ShareSheet data={shareData} zh={lang === 'zh'} pageUrl={pageUrl} onClose={() => setShareData(null)} />
      ) : null}
    </div>
  );
}

/** Share sheet — reuses the site-wide ShareActions (copy link, SMS, native share,
 *  WhatsApp, X, Facebook, Threads) plus native file share where supported. */
function ShareSheet({ data, zh, pageUrl, onClose }: {
  data: ExportPayload; zh: boolean; pageUrl: string; onClose: () => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [canShareFile, setCanShareFile] = useState(false);
  const [previewSrc, setPreviewSrc] = useState<string>('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    let cancelled = false;
    let objectUrl = '';
    async function prepare() {
      try {
        let blob: Blob;
        if (data.source instanceof Blob) {
          blob = data.source;
        } else {
          const response = await fetch(data.source);
          blob = await response.blob();
        }
        if (cancelled) return;
        const guessedType = blob.type || (data.isVideo ? 'video/webm'
          : data.filename.endsWith('.gif') ? 'image/gif'
            : data.filename.endsWith('.jpg') ? 'image/jpeg' : 'image/png');
        const nextFile = new File([blob], data.filename, { type: guessedType });
        objectUrl = URL.createObjectURL(nextFile);
        setPreviewSrc(objectUrl);
        setFile(nextFile);
        try {
          setCanShareFile(typeof navigator.canShare === 'function' && navigator.canShare({ files: [nextFile] }));
        } catch {
          setCanShareFile(false);
        }
      } catch {
        if (!cancelled && typeof data.source === 'string') setPreviewSrc(data.source);
      }
    }
    void prepare();
    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [data]);

  async function shareFile() {
    if (!file) return;
    try {
      await navigator.share({
        files: [file],
        title: zh ? '我的 Tweenslop' : 'My Tweenslop',
        text: captionText,
      });
      setStatus(zh ? '已打开系统分享。' : 'System share opened.');
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) {
        setStatus(zh ? '系统分享不可用，请先保存文件再发送。' : 'System share is unavailable — save the file and send it instead.');
      }
    }
  }
  const captionText = zh ? SHARE_TEXT.zh : SHARE_TEXT.en;

  return createPortal(
    <div className="tss-backdrop" role="presentation" onClick={onClose}>
      <div
        className="tss-card"
        role="dialog"
        aria-modal="true"
        aria-label={zh ? '分享你的 Tweenslop' : 'Share your Tweenslop'}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="tss-head">
          <div>
            <div className="tss-title">
              <span className="tss-title-mark">📲</span>
              {zh ? '分享你的 Tweenslop' : 'Share your Tweenslop'}
            </div>
            <div className="tss-filename">{data.filename}</div>
          </div>
          <button type="button" className="tss-close" onClick={onClose} aria-label={zh ? '关闭' : 'Close'}>✕</button>
        </div>

        <div className="tss-preview">
          {previewSrc ? (
            data.isVideo ? (
              <video src={previewSrc} muted loop autoPlay playsInline />
            ) : (
              <img src={previewSrc} alt="" />
            )
          ) : null}
        </div>

        {canShareFile && file ? (
          <button type="button" className="tss-native" onClick={() => void shareFile()}>
            <span>📤</span>
            {zh ? '把文件直接分享给好友（图片 / GIF / 视频）' : 'Share the file directly with friends (image / GIF / video)'}
          </button>
        ) : (
          <p className="tss-hint">
            {zh
              ? '当前浏览器不支持直接分享文件——先点「保存文件」发给好友，或用下面的按钮分享工具链接与文案。'
              : 'This browser cannot share files directly — tap Save File and send it, or share the tool link with the buttons below.'}
          </p>
        )}

        <div className="tss-or"><span>{zh ? '或分享到社交媒体 / 复制链接' : 'Or share to social media / copy link'}</span></div>

        <ShareActions
          id="tweenslop-maker"
          url={pageUrl || 'https://www.viralreel.app/tweenslop-maker'}
          copy={captionText}
          zh={zh}
        />

        <p className="tss-note">
          {zh
            ? '文件只保存在你的设备上，不会上传。社交平台按钮分享的是工具页链接和这段文案；把保存好的成品附在帖子里即可。'
            : 'Your file stays on your device and is never uploaded. Social buttons share the tool link and this caption — attach the saved file to your post.'}
        </p>
        {status ? <p className="tss-status" role="status">{status}</p> : null}
      </div>
    </div>,
    document.body
  );
}
