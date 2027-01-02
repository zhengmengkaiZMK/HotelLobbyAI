/* Tweenslop Studio engine.
   Ported from the standalone Tweenslop Studio Pro tool (canvas renderer, sticker
   cutout, Web Audio beat synth + 16-step sequencer, MP4/WebM recorder, pure-JS
   GIF89a encoder, PNG/JPG/sticker export). Everything runs locally in the
   browser: no network calls, no uploads.
   Usage: const cleanup = initTweenslopStudio(rootEl, { lang: 'en' | 'zh' }); */

export function initTweenslopStudio(root, opts) {
  const __opts = opts || {};
  let __disposed = false;
  const __ac = typeof AbortController !== 'undefined' ? new AbortController() : null;
  if (!root) {
    return function noop() {};
  }


      'use strict';

      const I18N = {
        en: {
          title: 'Tweenslop Studio Pro — Bouncy Sticker Animator & Video/GIF/PNG Exporter',
          langSwitch: '中文',
          brandBadge: '10 Presets · Beat Sequencer · Video/GIF/PNG Export',
          headerExport: 'Export Video / Image',
          soundOff: 'Sound Off',
          soundOn: 'Sound On',
          ratioLabel: 'Ratio',
          ratio916: '9:16 Vertical',
          ratio11: '1:1 Square',
          ratio169: '16:9 Wide',
          pause: 'Pause',
          play: 'Play',
          slamBtn: '💥 Slam',
          quickPngBtn: '📷 Snapshot',
          floatingSound: 'Tap anywhere to play the beat',
          sfxLabel: 'SFX Pads:',
          dockTitle: 'Export Video & Image',
          exportVideoBtn: (d) => `🎬 Export HD Video (${d}s)`,
          exportStopBtn: '⏹ Stop & Export',
          exportGifBtn: '🎞️ Export Loop GIF',
          exportPngBtn: '📸 Frame PNG',
          exportJpgBtn: '🌅 Cover JPG',
          exportStickerBtn: '✂️ Sticker PNG',
          exportAudioNote: 'Include synthesized beat / custom music in video (100% local; a small ViralReel watermark is added on export)',
          tabPresets: 'Presets',
          tabStickers: 'Stickers',
          tabAudio: 'Audio',
          presetsTitle: '10 Viral Tweenslop Presets',
          liveSwitch: 'Live Preview',
          p_classic_n: '⚡ Classic Bounce', p_classic_d: 'Beat zooms + elastic squash',
          p_rainbow_n: '🌈 Rainbow Trail', p_rainbow_d: '6-band neon clone ribbon',
          p_vsslop_n: '🎭 Style vs. Tweenslop', p_vsslop_d: 'Calm sway → instant chaos',
          p_sevenshot_n: '🎬 7-Shot TikTok Edit', p_sevenshot_d: 'White-flash hard cuts',
          p_rows_n: '🍔 Snack Rows', p_rows_d: 'Sliding clone parades',
          p_spin_n: '🌀 Spin Cycle', p_spin_d: '360° whip-spins + sunburst',
          p_coinflip_n: '🪙 3D Coin Flip', p_coinflip_d: 'Cardboard flips + speedlines',
          p_orbit_n: '🪐 Head Bop Orbit', p_orbit_d: 'Head tilts + 6 orbiting clones',
          p_crt_n: '📺 Retro CRT Arcade', p_crt_d: 'RGB glitch + scanlines',
          p_maxslop_n: '🔥 Max Slop', p_maxslop_d: '4-beat cuts + 3×3 grid',
          captionTitle: '💬 Beat-Slam Caption (Optional)',
          clearBtn: 'Clear',
          captionPlaceholder: 'Type text to slam in on every beat...',
          intensityLabel: 'Slop & Squash Intensity',
          backdropLabel: 'Dynamic Backdrop',
          bgNeon: 'Neon Flash', bgSunburst: 'Sunburst', bgStars: 'Pixel Sky', bgGrid: 'Retro Grid', bgChroma: 'Chroma Green',
          fxRainbow: '🌈 Rainbow Trail', fxFlash: '⚡ Beat Flash', fxShake: '📳 Camera Shake', fxSpeedlines: '💨 Speedlines',
          mainStickerTitle: 'Main Sticker Subject',
          uploadBtn: '+ Upload Photo',
          dropTitle: 'Click to Upload / Drag & Drop / Paste (Ctrl+V)',
          dropSub: 'Supports PNG, pets, selfies, OCs (100% local in browser)',
          sCat: 'Deadpan Cat', sBurger: 'Burger', sDoge: 'Doge', sAlien: 'Pixel Alien',
          duoTitle: '👯 Duo / Partner Sticker (Optional)',
          duoSub: 'Bounces or orbits alongside your main sticker',
          enableLabel: 'Enable',
          uploadDuoBtn: '📤 Upload Partner',
          switchDuoBtn: '🍔 Cycle Partner',
          autoCutoutLabel: '✂️ Auto Remove Solid Background (Best for plain BG)',
          cutoutTolLabel: 'Cutout Tolerance',
          outlineColorLabel: 'Sticker Border Color',
          outlineWidthLabel: 'Border Thickness',
          beatsTitle: '8 Royalty-Free Synth Beats (Live Web Audio)',
          beatsSync: 'Auto-Synced',
          bFunk: 'Brazil Funk', bPhonk: 'Dark Phonk', bArcade: '8-Bit Arcade', bBass: 'Bass Boost', bHyper: 'Hyperpop',
          bpmLabel: 'Tempo (BPM)',
          tapTempoBtn: '👆 Tap Tempo',
          seqTitle: '🎹 16-Step Drum Sequencer',
          resetSeqBtn: 'Reset Pattern',
          customAudioTitle: '🎧 Upload Custom Audio (MP3 / WAV)',
          clearAudioBtn: 'Remove',
          customAudioPlaceholder: '📂 Choose local audio file (muxed into video export)',
          saveFileBtn: '💾 Save File',
          keepEditingBtn: 'Keep Editing',
          shareBtn: '📲 Share',
          fmtPrefix: 'Format: ',
          gifOnly: 'GIF / Image only',
          readySuffix: ' Ready',
          presetNames: {
            classic: 'Classic Bounce', rainbow: 'Rainbow Trail', vsslop: 'Style vs. Tweenslop',
            sevenshot: '7-Shot TikTok Edit', rows: 'Snack Rows', spin: 'Spin Cycle',
            coinflip: '3D Coin Flip', orbit: 'Head Bop Orbit', crt: 'Retro CRT Arcade', maxslop: 'Max Slop'
          }
        },
        zh: {
          title: 'Tweenslop Studio Pro — 贴纸弹跳动画与视频/GIF/图片导出',
          langSwitch: 'EN',
          brandBadge: '10种动效 · 鼓点步进器 · 视频/GIF/贴纸导出',
          headerExport: '导出图片 / 视频',
          soundOff: '开启鼓点',
          soundOn: '鼓点已开',
          ratioLabel: '画幅',
          ratio916: '9:16 竖屏',
          ratio11: '1:1 方形',
          ratio169: '16:9 横屏',
          pause: '暂停',
          play: '播放',
          slamBtn: '💥 重拍',
          quickPngBtn: '📷 存图',
          floatingSound: '点击任意处播放鼓点',
          sfxLabel: '音效垫:',
          dockTitle: '导出视频 & 图片',
          exportVideoBtn: (d) => `🎬 导出高清视频 (${d}秒)`,
          exportStopBtn: '⏹ 提前结束并导出',
          exportGifBtn: '🎞️ 导出循环 GIF 动图',
          exportPngBtn: '📸 画面 PNG',
          exportJpgBtn: '🌅 封面 JPG',
          exportStickerBtn: '✂️ 透明贴纸',
          exportAudioNote: '导出视频时自动混入内置鼓点 / 自定义音乐（100% 本地渲染；导出画面会带小号 ViralReel 水印）',
          tabPresets: '动效预设',
          tabStickers: '贴纸素材',
          tabAudio: '音乐鼓点',
          presetsTitle: '10 种 Tweenslop 爆款动效模板',
          liveSwitch: '实时无损切换',
          p_classic_n: '⚡ 经典弹跳挤压', p_classic_d: '重拍缩放 + 弹性形变',
          p_rainbow_n: '🌈 彩虹拖尾残影', p_rainbow_d: '六彩分身轨迹连环甩动',
          p_vsslop_n: '🎭 反差转场 Style vs Slop', p_vsslop_d: '前2小节温柔 → 瞬间鬼畜',
          p_sevenshot_n: '🎬 7连闪卡点 TikTok Edit', p_sevenshot_d: '白闪硬切 + 7镜轮播冲击',
          p_rows_n: '🍔 排排队横扫', p_rows_d: '多层贴纸队列反向狂飙',
          p_spin_n: '🌀 极速旋转放射', p_spin_d: '360° 急停旋转 + 放射线',
          p_coinflip_n: '🪙 3D 纸片翻转', p_coinflip_d: '立体水平翻转 + 速度线',
          p_orbit_n: '🪐 摇头环绕分身', p_orbit_d: '主角摇摆 + 6分身公转',
          p_crt_n: '📺 复古 CRT 街机', p_crt_d: 'RGB 色差故障 + 扫描线',
          p_maxslop_n: '🔥 全特效拉满', p_maxslop_d: '每4拍自动硬切 + 九宫格',
          captionTitle: '💬 鬼畜卡点字幕（可选）',
          clearBtn: '清空',
          captionPlaceholder: '输入文字，将随重拍弹跳砸入画面...',
          intensityLabel: '鬼畜形变与震动强度',
          backdropLabel: '动态背景风格',
          bgNeon: '霓虹频闪', bgSunburst: '放射光束', bgStars: '像素星空', bgGrid: '复古网格', bgChroma: '绿幕抠像',
          fxRainbow: '🌈 彩虹残影', fxFlash: '⚡ 节拍闪光', fxShake: '📳 镜头震动', fxSpeedlines: '💨 漫画速度线',
          mainStickerTitle: '主角贴纸素材',
          uploadBtn: '+ 上传本地图片',
          dropTitle: '点击上传 / 拖拽图片到此处 / Ctrl+V 直接粘贴',
          dropSub: '支持透明 PNG、宠物照、自拍、OC（100% 本地处理）',
          sCat: '淡定猫', sBurger: '汉堡', sDoge: '柴犬', sAlien: '像素怪',
          duoTitle: '👯 双人合拍 / 副贴纸（可选）',
          duoSub: '启用后与主角同屏对战或交替环绕',
          enableLabel: '启用',
          uploadDuoBtn: '📤 上传副贴纸',
          switchDuoBtn: '🍔 切换默认副贴纸',
          autoCutoutLabel: '✂️ 自动抠除纯色背景（适合白底照片）',
          cutoutTolLabel: '抠图容差',
          outlineColorLabel: '贴纸描边颜色',
          outlineWidthLabel: '描边粗细',
          beatsTitle: '8 种无版权合成鼓点（本地实时合成）',
          beatsSync: '自动同步动画节拍',
          bFunk: '巴西 Funk', bPhonk: '暗黑 Phonk', bArcade: '8-Bit 街机', bBass: '重低音轰炸', bHyper: '超速电音',
          bpmLabel: '节奏速度 (BPM)',
          tapTempoBtn: '👆 点拍测速',
          seqTitle: '🎹 16 步自定义鼓点步进器',
          resetSeqBtn: '恢复默认节拍',
          customAudioTitle: '🎧 上传自定义背景音乐 (MP3 / WAV)',
          clearAudioBtn: '移除音频',
          customAudioPlaceholder: '📂 选择本地音频文件（将自动混入导出视频）',
          saveFileBtn: '💾 保存文件到本地',
          keepEditingBtn: '继续编辑',
          shareBtn: '📲 分享',
          fmtPrefix: '格式: ',
          gifOnly: '仅支持 GIF/图片',
          readySuffix: ' 已就绪',
          presetNames: {
            classic: '经典弹跳挤压', rainbow: '彩虹拖尾残影', vsslop: '反差转场 Style vs Slop',
            sevenshot: '7连闪卡点 TikTok Edit', rows: '排排队横扫', spin: '极速旋转放射',
            coinflip: '3D 纸片翻转', orbit: '摇头环绕分身', crt: '复古 CRT 街机', maxslop: '全特效拉满'
          }
        }
      };

      const state = {
        lang: 'en',
        preset: 'classic',
        sample: 'cat',
        ratio: '9:16',
        bpm: 130,
        intensity: 1.2,
        beatStyle: 'funk',
        bgStyle: 'neon',
        outlineColor: '#ffffff',
        outlineWidth: 10,
        autoCutout: false,
        cutoutTolerance: 58,
        duoEnabled: false,
        duoSampleIdx: 0,
        caption: '',
        fxRainbow: true,
        fxFlash: true,
        fxShake: true,
        fxSpeedlines: false,
        isPlaying: true,
        audioEnabled: true,
        isExporting: false,
        exportType: null,
        exportRes: 720,
        exportDur: 8,
        manualSlam: 0
      };

      const L = (en, zh) => (state.lang === 'zh' ? zh : en);

      const PRESET_NAMES = {
        classic: '经典弹跳挤压',
        rainbow: '彩虹拖尾残影',
        vsslop: '反差转场 Style vs Slop',
        sevenshot: '7连闪卡点 TikTok Edit',
        rows: '排排队横扫',
        spin: '极速旋转放射',
        coinflip: '3D 纸片翻转',
        orbit: '摇头环绕分身',
        crt: '复古 CRT 街机',
        maxslop: '全特效拉满'
      };

      const RAINBOW_COLORS = ['#ff2a6d', '#ff7b00', '#ffe600', '#00f59b', '#00e5ff', '#8b5cf6'];
      const NEON_BG_PALETTE = [
        ['#ff2e93', '#7b2cbf'], ['#00f0ff', '#0055ff'], ['#c8ff2e', '#00c896'],
        ['#ff6b00', '#ff0055'], ['#9d4edd', '#ff2e93'], ['#00ffaa', '#0099ff']
      ];

      const BEAT_PATTERNS = {
        funk:       { kick: [1,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0], snare: [0,0,0,1,1,0,0,0,0,0,0,1,1,0,0,0], bell: [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0] },
        phonk:      { kick: [1,0,0,0,1,0,0,0,1,0,1,0,1,0,0,0], snare: [0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0], bell: [1,0,1,1,1,0,1,0,1,0,1,1,1,1,1,0] },
        automotivo: { kick: [1,0,0,1,0,0,1,0,1,0,1,0,0,1,0,0], snare: [0,0,0,0,1,0,0,1,0,0,0,0,1,0,1,0], bell: [1,0,0,1,0,0,1,0,1,0,0,1,0,1,0,1] },
        turbo:      { kick: [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0], snare: [0,0,0,0,1,0,0,0,0,0,0,0,1,0,1,0], bell: [1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0] },
        baile:      { kick: [1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0], snare: [0,0,0,1,0,0,0,0,0,1,0,0,1,0,0,1], bell: [1,0,0,1,0,1,0,0,1,0,0,1,0,1,0,0] },
        arcade:     { kick: [1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0], snare: [0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0], bell: [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1] },
        bassboost:  { kick: [1,0,0,0,1,0,1,0,1,0,0,0,1,0,1,1], snare: [0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0], bell: [1,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0] },
        hyper:      { kick: [1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0], snare: [0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0], bell: [1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,1] }
      };
      const seqState = {
        kick: [...BEAT_PATTERNS.funk.kick],
        snare: [...BEAT_PATTERNS.funk.snare],
        bell: [...BEAT_PATTERNS.funk.bell]
      };

      const $ = (id) => root.querySelector('#' + id);
      const canvas = $('stageCanvas');
      const ctx = canvas.getContext('2d');
      const canvasFrame = $('canvasFrame');
      const defaultCatAsset = $('defaultCatAsset');
      const stagePresetTag = $('stagePresetTag');
      const floatingSoundPill = $('floatingSoundPill');
      const audioToggleBtn = $('audioToggleBtn');
      const audioIcon = $('audioIcon');
      const audioLabel = $('audioLabel');
      const langToggleBtn = $('langToggleBtn');
      const langLabel = $('langLabel');
      const headerExportBtn = $('headerExportBtn');
      const playPauseBtn = $('playPauseBtn');
      const playPauseIcon = $('playPauseIcon');
      const playPauseText = $('playPauseText');
      const slamBeatBtn = $('slamBeatBtn');
      const quickPngBtn = $('quickPngBtn');
      const recordingBadge = $('recordingBadge');
      const recordingTimer = $('recordingTimer');
      const fpsReadout = $('fpsReadout');
      const toastEl = $('toast');
      const exportModal = $('exportModal');
      const exportModalTitle = $('exportModalTitle');
      const exportModalMeta = $('exportModalMeta');
      const exportPreviewWrap = $('exportPreviewWrap');
      const exportModalDownloadLink = $('exportModalDownloadLink');
      const closeExportModalBtn = $('closeExportModalBtn');
      const closeExportModalBtn2 = $('closeExportModalBtn2');
      const openShareModalBtn = $('openShareModalBtn');

      const captionInput = $('captionInput');
      const intensitySlider = $('intensitySlider');
      const intensityVal = $('intensityVal');
      const fxRainbowToggle = $('fxRainbowToggle');
      const fxFlashToggle = $('fxFlashToggle');
      const fxShakeToggle = $('fxShakeToggle');
      const fxSpeedlinesToggle = $('fxSpeedlinesToggle');

      const dropZone = $('dropZone');
      const fileInput = $('fileInput');
      const uploadTriggerBtn = $('uploadTriggerBtn');
      const duoModeToggle = $('duoModeToggle');
      const uploadDuoBtn = $('uploadDuoBtn');
      const duoFileInput = $('duoFileInput');
      const duoPresetBtn = $('duoPresetBtn');
      const autoCutoutToggle = $('autoCutoutToggle');
      const cutoutTolWrap = $('cutoutTolWrap');
      const cutoutTolSlider = $('cutoutTolSlider');
      const cutoutTolVal = $('cutoutTolVal');
      const outlineWidthSlider = $('outlineWidthSlider');
      const outlineWidthVal = $('outlineWidthVal');

      const bpmSlider = $('bpmSlider');
      const bpmVal = $('bpmVal');
      const tapTempoBtn = $('tapTempoBtn');
      const resetSeqBtn = $('resetSeqBtn');
      const seqRowKick = $('seqRowKick');
      const seqRowSnare = $('seqRowSnare');
      const seqRowBell = $('seqRowBell');
      const uploadAudioBtn = $('uploadAudioBtn');
      const audioFileInput = $('audioFileInput');
      const customAudioName = $('customAudioName');
      const clearCustomAudioBtn = $('clearCustomAudioBtn');

      const exportProgressBox = $('exportProgressBox');
      const exportProgressLabel = $('exportProgressLabel');
      const exportProgressPct = $('exportProgressPct');
      const exportProgressBar = $('exportProgressBar');
      const videoFormatBadge = $('videoFormatBadge');
      const exportIncludeAudio = $('exportIncludeAudio');
      const exportVideoBtn = $('exportVideoBtn');
      const exportVideoBtnText = $('exportVideoBtnText');
      const exportGifBtn = $('exportGifBtn');
      const exportFramePngBtn = $('exportFramePngBtn');
      const exportFrameJpgBtn = $('exportFrameJpgBtn');
      const exportStickerPngBtn = $('exportStickerPngBtn');
      const beatDots = [$('beatDot0'), $('beatDot1'), $('beatDot2'), $('beatDot3')];

      let toastTimer = null;
      function showToast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
      }

      // Using the studio is free; exporting (video / GIF / image) requires a
      // free ViralReel account. TweenslopStudio supplies canExport /
      // onRequireLogin and fires ts-auth-ok / ts-auth-cancel: a blocked export
      // is remembered and resumes automatically once the visitor signs in.
      let pendingAuthExport = null;
      function triggerExportByIntent(intent) {
        if (intent === 'video') startTimedVideoExport();
        else if (intent === 'gif') generateAndDownloadGif();
        else if (intent === 'jpg') exportFrameImage('jpg');
        else if (intent === 'sticker') exportTransparentSticker();
        else if (intent === 'png') exportFrameImage('png');
      }
      function requestExport(action, intent) {
        if (typeof __opts.canExport === 'function' && !__opts.canExport()) {
          pendingAuthExport = action;
          if (typeof __opts.onRequireLogin === 'function') {
            try {
              __opts.onRequireLogin({
                intent,
                notify: () => showToast(L('Free to use — sign up or log in (free) to export', '使用免费，免费注册/登录后即可导出')),
              });
            } catch (e) {}
          }
          return;
        }
        pendingAuthExport = null;
        action();
      }

      function setExportProgress(show, label = '', pct = 0) {
        if (!show) { exportProgressBox.classList.add('hidden'); return; }
        exportProgressBox.classList.remove('hidden');
        exportProgressLabel.textContent = label;
        const clamped = Math.max(0, Math.min(100, Math.round(pct)));
        exportProgressPct.textContent = `${clamped}%`;
        exportProgressBar.style.width = `${clamped}%`;
      }

      // Tabs
      root.querySelectorAll('.tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.tab;
          root.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === target));
          root.querySelectorAll('.tab-pane').forEach((p) => p.classList.toggle('hidden', p.id !== `tab-${target}`));
        });
      });

      headerExportBtn.addEventListener('click', () => {
        const dock = $('coreExportDock');
        dock.scrollIntoView({ behavior: 'smooth', block: 'center' });
        dock.classList.add('highlight');
        setTimeout(() => dock.classList.remove('highlight'), 1100);
      });

      // Canvas Sizing
      const RATIO_DIMS = {
        '9:16': { w720: 720, h720: 1280, w1080: 1080, h1080: 1920, previewW: 540, previewH: 960, maxW: '235px', aspect: '9 / 16' },
        '1:1':  { w720: 720, h720: 720,  w1080: 1080, h1080: 1080, previewW: 720, previewH: 720, maxW: '330px', aspect: '1 / 1' },
        '16:9': { w720: 1280, h720: 720, w1080: 1920, h1080: 1080, previewW: 960, previewH: 540, maxW: '100%',  aspect: '16 / 9' }
      };

      const trailHistory = [];
      let stars = [];
      function initStars() {
        stars = [];
        for (let i = 0; i < 65; i++) {
          stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() < 0.3 ? 6 : 3,
            speed: 0.4 + Math.random() * 1.4,
            phase: Math.random() * Math.PI * 2
          });
        }
      }

      function applyRatio(ratio, exportResOverride = null) {
        state.ratio = ratio;
        const cfg = RATIO_DIMS[ratio];
        if (exportResOverride === 1080) { canvas.width = cfg.w1080; canvas.height = cfg.h1080; }
        else if (exportResOverride === 720) { canvas.width = cfg.w720; canvas.height = cfg.h720; }
        else { canvas.width = cfg.previewW; canvas.height = cfg.previewH; }
        canvasFrame.style.width = cfg.maxW;
        canvasFrame.style.aspectRatio = cfg.aspect;
        trailHistory.length = 0;
        initStars();
      }

      // Sticker Sprite Engine
      let stickerCanvas = document.createElement('canvas');
      let duoStickerCanvas = document.createElement('canvas');
      let rainbowTintedCanvases = [];
      let customUploadedImg = null;
      let customDuoImg = null;
      const DUO_EMOJI_POOL = ['🍔', '🐕', '😎', '🍕', '🔥'];

      function createEmojiCanvas(emoji) {
        const c = document.createElement('canvas');
        c.width = 400; c.height = 400;
        const x = c.getContext('2d');
        x.font = '250px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
        x.textAlign = 'center'; x.textBaseline = 'middle';
        x.fillText(emoji, 200, 214);
        return c;
      }

      function createPixelAlienCanvas() {
        const c = document.createElement('canvas');
        c.width = 400; c.height = 400;
        const x = c.getContext('2d');
        const pat = ['00100000100','00010001000','00111111100','01101110110','11111111111','10111111101','10100000101','00011011000'];
        const cell = 28, ox = (400 - 11 * cell) / 2, oy = (400 - 8 * cell) / 2;
        for (let r = 0; r < pat.length; r++) {
          for (let col = 0; col < pat[r].length; col++) {
            if (pat[r][col] === '1') { x.fillStyle = '#a855f7'; x.fillRect(ox + col * cell, oy + r * cell, cell, cell); }
          }
        }
        x.fillStyle = '#c8ff2e';
        x.fillRect(ox + 3 * cell, oy + 3 * cell, cell, cell);
        x.fillRect(ox + 7 * cell, oy + 3 * cell, cell, cell);
        return c;
      }

      function removeCornerBackground(sourceCanvas, tol) {
        const w = sourceCanvas.width, h = sourceCanvas.height;
        const out = document.createElement('canvas');
        out.width = w; out.height = h;
        const octx = out.getContext('2d');
        octx.drawImage(sourceCanvas, 0, 0);
        const imgData = octx.getImageData(0, 0, w, h);
        const d = imgData.data;
        const corners = [0, (w - 1) * 4, ((h - 1) * w) * 4, ((h - 1) * w + (w - 1)) * 4];
        let br = 0, bg = 0, bb = 0, valid = 0;
        for (const idx of corners) {
          if (d[idx + 3] > 200) { br += d[idx]; bg += d[idx + 1]; bb += d[idx + 2]; valid++; }
        }
        if (valid === 0) return out;
        br /= valid; bg /= valid; bb /= valid;
        const visited = new Uint8Array(w * h);
        const stack = [0, w - 1, (h - 1) * w, h * w - 1];
        while (stack.length > 0) {
          const p = stack.pop();
          if (visited[p]) continue;
          visited[p] = 1;
          const idx = p * 4;
          if (d[idx + 3] < 20) continue;
          if (Math.hypot(d[idx] - br, d[idx + 1] - bg, d[idx + 2] - bb) < tol) {
            d[idx + 3] = 0;
            const px = p % w, py = (p - px) / w;
            if (px > 0) stack.push(p - 1);
            if (px < w - 1) stack.push(p + 1);
            if (py > 0) stack.push(p - w);
            if (py < h - 1) stack.push(p + w);
          }
        }
        octx.putImageData(imgData, 0, 0);
        return out;
      }

      function buildRawFromImage(img) {
        const maxSide = 400;
        const scale = Math.min(maxSide / img.naturalWidth, maxSide / img.naturalHeight, 1);
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        return state.autoCutout ? removeCornerBackground(c, state.cutoutTolerance) : c;
      }

      function applyOutlineToCanvas(rawC) {
        const pad = 26;
        const w = rawC.width + pad * 2, h = rawC.height + pad * 2;
        const out = document.createElement('canvas');
        out.width = w; out.height = h;
        const sctx = out.getContext('2d');
        const ow = state.outlineColor === 'none' ? 0 : state.outlineWidth;
        if (ow > 0) {
          const sil = document.createElement('canvas');
          sil.width = rawC.width; sil.height = rawC.height;
          const silCtx = sil.getContext('2d');
          silCtx.drawImage(rawC, 0, 0);
          silCtx.globalCompositeOperation = 'source-in';
          silCtx.fillStyle = state.outlineColor;
          silCtx.fillRect(0, 0, sil.width, sil.height);
          for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            sctx.drawImage(sil, pad + Math.cos(ang) * ow, pad + Math.sin(ang) * ow);
          }
        }
        sctx.drawImage(rawC, pad, pad);
        return out;
      }

      function rebuildStickerSprites() {
        let rawMain;
        if (state.sample === 'custom' && customUploadedImg) rawMain = buildRawFromImage(customUploadedImg);
        else if (state.sample === 'cat' && defaultCatAsset.complete && defaultCatAsset.naturalWidth > 0) rawMain = buildRawFromImage(defaultCatAsset);
        else if (state.sample === 'burger') rawMain = createEmojiCanvas('🍔');
        else if (state.sample === 'doge') rawMain = createEmojiCanvas('🐕');
        else if (state.sample === 'alien') rawMain = createPixelAlienCanvas();
        else rawMain = createEmojiCanvas('🐱');

        stickerCanvas = applyOutlineToCanvas(rawMain);
        const rawDuo = customDuoImg ? buildRawFromImage(customDuoImg) : createEmojiCanvas(DUO_EMOJI_POOL[state.duoSampleIdx % DUO_EMOJI_POOL.length]);
        duoStickerCanvas = applyOutlineToCanvas(rawDuo);

        rainbowTintedCanvases = RAINBOW_COLORS.map((color) => {
          const rc = document.createElement('canvas');
          rc.width = stickerCanvas.width; rc.height = stickerCanvas.height;
          const rctx = rc.getContext('2d');
          rctx.drawImage(stickerCanvas, 0, 0);
          rctx.globalCompositeOperation = 'source-atop';
          rctx.fillStyle = color; rctx.globalAlpha = 0.72;
          rctx.fillRect(0, 0, rc.width, rc.height);
          return rc;
        });
      }

      // Web Audio API Synthesizer
      let audioCtx = null, audioDest = null, nextNoteTime = 0, current16th = 0, schedulerTimer = null;
      let customAudioBuffer = null, customAudioSource = null;

      function ensureAudioContext() {
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          audioCtx = new AC();
          audioDest = audioCtx.createMediaStreamDestination();
          const silentOsc = audioCtx.createOscillator();
          const silentGain = audioCtx.createGain();
          silentGain.gain.value = 0.00001;
          silentOsc.connect(silentGain); silentGain.connect(audioDest);
          silentOsc.start();
        }
        return audioCtx.state === 'suspended' ? audioCtx.resume() : Promise.resolve();
      }
      function routeNode(node) { node.connect(audioCtx.destination); if (audioDest) node.connect(audioDest); }

      function playKick(time, gainVal = 0.9, heavy = false) {
        if (!audioCtx) return;
        const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
        osc.type = heavy ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(heavy ? 185 : 155, time);
        osc.frequency.exponentialRampToValueAtTime(38, time + 0.12);
        g.gain.setValueAtTime(gainVal, time);
        g.gain.exponentialRampToValueAtTime(0.001, time + 0.24);
        osc.connect(g); routeNode(g);
        osc.start(time); osc.stop(time + 0.25);
      }
      function playSnare(time, gainVal = 0.36) {
        if (!audioCtx) return;
        const len = Math.floor(audioCtx.sampleRate * 0.11);
        const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
        const src = audioCtx.createBufferSource(); src.buffer = buf;
        const f = audioCtx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1250;
        const g = audioCtx.createGain();
        g.gain.setValueAtTime(gainVal, time); g.gain.exponentialRampToValueAtTime(0.001, time + 0.1);
        src.connect(f); f.connect(g); routeNode(g); src.start(time);
      }
      function playCowbell(time, freq = 587.33, gainVal = 0.22) {
        if (!audioCtx) return;
        const o1 = audioCtx.createOscillator(), o2 = audioCtx.createOscillator();
        const f = audioCtx.createBiquadFilter(), g = audioCtx.createGain();
        o1.type = 'square'; o2.type = 'square';
        o1.frequency.setValueAtTime(freq, time); o2.frequency.setValueAtTime(freq * 1.48, time);
        f.type = 'bandpass'; f.frequency.setValueAtTime(1150, time); f.Q.value = 2.4;
        g.gain.setValueAtTime(gainVal, time); g.gain.exponentialRampToValueAtTime(0.001, time + 0.13);
        o1.connect(f); o2.connect(f); f.connect(g); routeNode(g);
        o1.start(time); o2.start(time); o1.stop(time + 0.14); o2.stop(time + 0.14);
      }

      function triggerSfx(type) {
        ensureAudioContext();
        const now = audioCtx.currentTime;
        state.manualSlam = 1;
        if (type === 'boom') { playKick(now, 1.0, true); playKick(now + 0.04, 0.8, true); }
        else if (type === 'huss') {
          const osc = audioCtx.createOscillator(), f = audioCtx.createBiquadFilter(), g = audioCtx.createGain();
          osc.type = 'sawtooth'; osc.frequency.setValueAtTime(280, now); osc.frequency.exponentialRampToValueAtTime(140, now + 0.15);
          f.type = 'bandpass'; f.frequency.setValueAtTime(950, now); f.Q.value = 4;
          g.gain.setValueAtTime(0.55, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
          osc.connect(f); f.connect(g); routeNode(g); osc.start(now); osc.stop(now + 0.17);
          playSnare(now, 0.4);
        } else if (type === 'boing') {
          const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
          osc.type = 'sine'; osc.frequency.setValueAtTime(180, now);
          osc.frequency.exponentialRampToValueAtTime(660, now + 0.12);
          osc.frequency.exponentialRampToValueAtTime(240, now + 0.25);
          g.gain.setValueAtTime(0.5, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
          osc.connect(g); routeNode(g); osc.start(now); osc.stop(now + 0.27);
        } else if (type === 'cowbell') playCowbell(now, 698.46, 0.35);
      }

      const MELODY_NOTES = [523.25, 587.33, 622.25, 698.46, 783.99, 622.25, 587.33, 523.25];
      function scheduleStep(step, time) {
        if (customAudioBuffer) return;
        const s = step % 16;
        const heavy = state.beatStyle === 'bassboost' || state.beatStyle === 'phonk';
        if (seqState.kick[s]) playKick(time, heavy ? 1.0 : 0.9, heavy);
        if (seqState.snare[s]) playSnare(time, 0.38);
        if (seqState.bell[s]) {
          const freq = MELODY_NOTES[s % MELODY_NOTES.length] * (state.beatStyle === 'arcade' ? 1.5 : 1);
          playCowbell(time, freq, state.beatStyle === 'phonk' ? 0.26 : 0.18);
        }
      }

      function audioScheduler() {
        if (!state.audioEnabled || !state.isPlaying || !audioCtx) return;
        const secPer16th = (60 / state.bpm) / 4;
        while (nextNoteTime < audioCtx.currentTime + 0.12) {
          scheduleStep(current16th, nextNoteTime);
          updateSequencerPlayhead(current16th % 16);
          nextNoteTime += secPer16th;
          current16th = (current16th + 1) % 64;
        }
      }

      function stopCustomAudioLoop() {
        if (customAudioSource) { try { customAudioSource.stop(); } catch (e) {} customAudioSource = null; }
      }
      function startCustomAudioLoop() {
        stopCustomAudioLoop();
        if (!customAudioBuffer || !audioCtx) return;
        customAudioSource = audioCtx.createBufferSource();
        customAudioSource.buffer = customAudioBuffer;
        customAudioSource.loop = true;
        routeNode(customAudioSource);
        customAudioSource.start(0);
      }

      // Browsers keep AudioContext suspended until the first user gesture. The
      // beat is ON by default, so any pointer/key interaction resumes it; the
      // floating pill stays visible only while the context is still locked.
      function syncAudioPill() {
        if (state.audioEnabled && audioCtx && audioCtx.state !== 'running') floatingSoundPill.classList.remove('hidden');
        else floatingSoundPill.classList.add('hidden');
      }
      function resumeAudioOnGesture() {
        if (!state.audioEnabled) return;
        ensureAudioContext();
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().then(() => {
            if (audioCtx && audioCtx.state === 'running') {
              nextNoteTime = audioCtx.currentTime + 0.04;
              current16th = Math.floor(totalBeats * 4) % 64;
            }
            syncAudioPill();
          }).catch(() => {});
        } else {
          syncAudioPill();
        }
      }

      function setAudioEnabled(enable) {
        state.audioEnabled = enable;
        if (enable) {
          ensureAudioContext();
          nextNoteTime = audioCtx.currentTime + 0.04;
          current16th = Math.floor(totalBeats * 4) % 64;
          if (customAudioBuffer) startCustomAudioLoop();
          if (!schedulerTimer) schedulerTimer = setInterval(audioScheduler, 25);
          audioIcon.textContent = '🔊'; audioLabel.textContent = I18N[state.lang].soundOn;
          audioToggleBtn.classList.add('btn-audio-on');
          syncAudioPill();
          if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().then(syncAudioPill).catch(() => {});
        } else {
          stopCustomAudioLoop();
          if (schedulerTimer) { clearInterval(schedulerTimer); schedulerTimer = null; }
          updateSequencerPlayhead(-1);
          audioIcon.textContent = '🔇'; audioLabel.textContent = I18N[state.lang].soundOff;
          audioToggleBtn.classList.remove('btn-audio-on');
          floatingSoundPill.classList.add('hidden');
        }
      }

      // 16-Step Sequencer
      function renderSequencerGrid() {
        [{ el: seqRowKick, key: 'kick', cls: 'on-kick' }, { el: seqRowSnare, key: 'snare', cls: 'on-snare' }, { el: seqRowBell, key: 'bell', cls: 'on-bell' }].forEach(({ el, key, cls }) => {
          el.innerHTML = '';
          for (let i = 0; i < 16; i++) {
            const cell = document.createElement('button');
            cell.type = 'button';
            cell.className = `step-cell ${seqState[key][i] ? cls : ''} ${i % 4 === 0 ? 'bar-start' : ''}`;
            cell.addEventListener('click', () => {
              seqState[key][i] = seqState[key][i] ? 0 : 1;
              cell.classList.toggle(cls, !!seqState[key][i]);
              if (!state.audioEnabled) setAudioEnabled(true);
            });
            el.appendChild(cell);
          }
        });
      }
      function updateSequencerPlayhead(activeIdx) {
        [seqRowKick, seqRowSnare, seqRowBell].forEach((row) => {
          Array.from(row.children).forEach((cell, idx) => cell.classList.toggle('playing', idx === activeIdx));
        });
      }

      // Animation Renderer
      let totalBeats = 0, lastTimestamp = performance.now(), fpsFrames = 0, fpsLastCheck = performance.now(), lastLitBeat = -1;

      function drawBackground(targetCtx, w, h, beatIndex, beatFrac, timeSec, activePreset, isCalmAct) {
        if (isCalmAct) {
          const g = targetCtx.createLinearGradient(0, 0, w, h);
          g.addColorStop(0, '#fbcfe8'); g.addColorStop(0.5, '#e0e7ff'); g.addColorStop(1, '#cffafe');
          targetCtx.fillStyle = g; targetCtx.fillRect(0, 0, w, h);
          return;
        }
        const bg = (activePreset === 'crt') ? 'grid' : (activePreset === 'spin' && state.bgStyle === 'neon') ? 'sunburst' : state.bgStyle;
        if (bg === 'chroma') { targetCtx.fillStyle = '#00ff00'; targetCtx.fillRect(0, 0, w, h); return; }

        if (bg === 'neon') {
          const pair = NEON_BG_PALETTE[((beatIndex % NEON_BG_PALETTE.length) + NEON_BG_PALETTE.length) % NEON_BG_PALETTE.length] || NEON_BG_PALETTE[0];
          const grad = targetCtx.createLinearGradient(0, 0, w, h);
          grad.addColorStop(0, pair[0]); grad.addColorStop(1, pair[1]);
          targetCtx.fillStyle = grad; targetCtx.fillRect(0, 0, w, h);
          targetCtx.save();
          targetCtx.globalAlpha = 0.14; targetCtx.fillStyle = '#ffffff';
          const stripeW = Math.max(24, Math.round(w * 0.08));
          const offset = (timeSec * 140) % (stripeW * 2);
          targetCtx.translate(w / 2, h / 2); targetCtx.rotate(-0.45);
          for (let x = -w * 1.5; x < w * 1.5; x += stripeW * 2) targetCtx.fillRect(x + offset, -h * 1.5, stripeW, h * 3);
          targetCtx.restore();
        } else if (bg === 'sunburst') {
          const pair = NEON_BG_PALETTE[(((beatIndex + 2) % NEON_BG_PALETTE.length) + NEON_BG_PALETTE.length) % NEON_BG_PALETTE.length] || NEON_BG_PALETTE[0];
          targetCtx.fillStyle = pair[0]; targetCtx.fillRect(0, 0, w, h);
          targetCtx.save();
          targetCtx.translate(w / 2, h / 2); targetCtx.rotate(timeSec * 1.6 + beatIndex * 0.25);
          const maxR = Math.hypot(w, h); targetCtx.fillStyle = pair[1];
          for (let i = 0; i < 16; i++) {
            targetCtx.beginPath(); targetCtx.moveTo(0, 0);
            targetCtx.arc(0, 0, maxR, (i / 16) * Math.PI * 2, ((i + 0.5) / 16) * Math.PI * 2);
            targetCtx.closePath(); targetCtx.fill();
          }
          targetCtx.restore();
        } else if (bg === 'stars') {
          const grad = targetCtx.createLinearGradient(0, 0, 0, h);
          grad.addColorStop(0, '#13052b'); grad.addColorStop(0.65, '#3b0764'); grad.addColorStop(1, '#0f172a');
          targetCtx.fillStyle = grad; targetCtx.fillRect(0, 0, w, h);
          for (let i = 0; i < stars.length; i++) {
            const st = stars[i];
            const sx = (st.x / canvas.width) * w;
            const sy = ((st.y + timeSec * 120 * st.speed) % canvas.height) / canvas.height * h;
            targetCtx.fillStyle = `rgba(255,255,220,${0.55 + 0.45 * Math.sin(timeSec * 8 + st.phase)})`;
            targetCtx.fillRect(Math.round(sx), Math.round(sy), st.size, st.size);
          }
        } else if (bg === 'grid') {
          targetCtx.fillStyle = '#090418'; targetCtx.fillRect(0, 0, w, h);
          const horizon = h * 0.52;
          const glow = targetCtx.createLinearGradient(0, horizon - 100, 0, horizon + 70);
          glow.addColorStop(0, 'rgba(255,46,147,0)'); glow.addColorStop(0.5, 'rgba(255,46,147,0.35)'); glow.addColorStop(1, 'rgba(0,240,255,0)');
          targetCtx.fillStyle = glow; targetCtx.fillRect(0, horizon - 100, w, 170);
          targetCtx.strokeStyle = 'rgba(0,240,255,0.45)'; targetCtx.lineWidth = Math.max(1.5, w / 350);
          for (let i = -8; i <= 8; i++) {
            targetCtx.beginPath(); targetCtx.moveTo(w / 2 + i * (w * 0.05), horizon); targetCtx.lineTo(w / 2 + i * (w * 0.3), h); targetCtx.stroke();
          }
          const zShift = (timeSec * 2.2) % 1;
          for (let j = 0; j < 10; j++) {
            const t = (j + zShift) / 10, y = horizon + (h - horizon) * (t * t);
            targetCtx.beginPath(); targetCtx.moveTo(0, y); targetCtx.lineTo(w, y); targetCtx.stroke();
          }
        }

        if (state.fxSpeedlines || activePreset === 'coinflip') {
          targetCtx.save(); targetCtx.translate(w / 2, h / 2);
          targetCtx.strokeStyle = 'rgba(255,255,255,0.45)'; targetCtx.lineWidth = Math.max(2, w / 220);
          const rIn = Math.min(w, h) * 0.36, rOut = Math.hypot(w, h) * 0.65;
          for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2 + beatIndex * 0.37;
            targetCtx.beginPath(); targetCtx.moveTo(Math.cos(a) * rIn, Math.sin(a) * rIn);
            targetCtx.lineTo(Math.cos(a) * rOut, Math.sin(a) * rOut); targetCtx.stroke();
          }
          targetCtx.restore();
        }
        if (state.fxFlash) {
          const punch = Math.pow(1 - beatFrac, 3.2);
          if (punch > 0.04) {
            targetCtx.fillStyle = `rgba(255,255,255,${punch * 0.28 * Math.min(state.intensity, 1.5)})`;
            targetCtx.fillRect(0, 0, w, h);
          }
        }
      }

      function drawSprite(targetCtx, sprite, cx, cy, baseSize, sx, sy, rot, alpha = 1) {
        if (!sprite || sprite.width === 0) return;
        const aspect = sprite.width / sprite.height;
        const dw = aspect >= 1 ? baseSize : baseSize * aspect;
        const dh = aspect >= 1 ? baseSize / aspect : baseSize;
        targetCtx.save();
        targetCtx.globalAlpha = alpha;
        targetCtx.translate(cx, cy); targetCtx.rotate(rot); targetCtx.scale(sx, sy);
        if (alpha > 0.9) { targetCtx.shadowColor = 'rgba(0,0,0,0.4)'; targetCtx.shadowBlur = 18; targetCtx.shadowOffsetY = 10; }
        targetCtx.drawImage(sprite, -dw / 2, -dh / 2, dw, dh);
        targetCtx.restore();
      }

      function drawCaptionOverlay(targetCtx, w, h, text, punch, isCalmAct) {
        if (!text) return;
        targetCtx.save();
        const fontSize = Math.round(Math.min(w, h) * (isCalmAct ? 0.068 : 0.095));
        const scale = isCalmAct ? 1 : (1 + punch * 0.22 * state.intensity);
        targetCtx.translate(w / 2, h * 0.78); targetCtx.scale(scale, scale);
        targetCtx.font = `900 ${fontSize}px -apple-system, "PingFang SC", sans-serif`;
        targetCtx.textAlign = 'center'; targetCtx.textBaseline = 'middle'; targetCtx.lineJoin = 'round';
        targetCtx.lineWidth = Math.max(5, fontSize * 0.16);
        targetCtx.strokeStyle = isCalmAct ? '#6d28d9' : '#090910';
        targetCtx.strokeText(text, 0, 0);
        targetCtx.fillStyle = isCalmAct ? '#ffffff' : '#c8ff2e';
        targetCtx.fillText(text, 0, 0);
        targetCtx.restore();
      }

      function renderSceneToContext(targetCtx, w, h, beatsVal, manualSlamVal, recordTrail) {
        const beatIndex = Math.floor(beatsVal);
        const beatFrac = beatsVal - beatIndex;
        const timeSec = beatsVal / (state.bpm / 60);
        const minDim = Math.min(w, h), baseSize = minDim * 0.55, inten = state.intensity;
        const punch = Math.min(1, Math.pow(1 - beatFrac, 2.8) + manualSlamVal);
        const altSign = (beatIndex % 2 === 0) ? 1 : -1;

        let activePreset = state.preset, isCalmAct = false, autoCaption = '';
        if (state.preset === 'vsslop') {
          const barPhase = beatIndex % 16;
          if (barPhase < 8) { isCalmAct = true; autoCaption = 'My normal tweening style ✨'; }
          else { activePreset = (barPhase % 4 < 2) ? 'classic' : 'rainbow'; autoCaption = 'TWEENSLOP 💀'; }
        } else if (state.preset === 'sevenshot') {
          const shots = ['classic', 'zoomface', 'rainbow', 'coinflip', 'rows', 'grid2x2', 'spin'];
          activePreset = shots[beatIndex % shots.length];
        } else if (state.preset === 'maxslop') {
          const cycle = ['classic', 'rainbow', 'rows', 'spin', 'grid3x3', 'coinflip', 'crt'];
          activePreset = cycle[Math.floor(beatIndex / 4) % cycle.length];
        }

        targetCtx.save();
        if (!isCalmAct && state.fxShake && punch > 0.15) {
          const mag = punch * (w * 0.024) * inten;
          targetCtx.translate((Math.sin(beatsVal * 97) * 0.5) * mag, (Math.cos(beatsVal * 83) * 0.5) * mag);
        }

        drawBackground(targetCtx, w, h, beatIndex, beatFrac, timeSec, activePreset, isCalmAct);

        let cx = w / 2, cy = h / 2, sx = 1, sy = 1, rot = 0;
        if (isCalmAct) {
          cy = h / 2 + Math.sin(beatsVal * Math.PI) * (minDim * 0.03);
          rot = Math.sin(beatsVal * Math.PI * 0.5) * 0.08;
          drawSprite(targetCtx, stickerCanvas, cx, cy, baseSize * 0.9, 1, 1, rot, 1);
        } else if (activePreset === 'classic' || activePreset === 'zoomface') {
          const squash = Math.sin(beatFrac * Math.PI), slamSquash = punch * 0.42 * inten;
          const zoomBoost = activePreset === 'zoomface' ? 1.45 : 1;
          sx = (1 + slamSquash - squash * 0.22 * inten) * (1 + punch * 0.22 * inten) * zoomBoost;
          sy = (1 - slamSquash * 0.72 + squash * 0.34 * inten) * (1 + punch * 0.22 * inten) * zoomBoost;
          cy = h / 2 - Math.abs(Math.sin(beatFrac * Math.PI)) * minDim * 0.14 * inten + punch * 22;
          cx = w / 2 + Math.sin(beatsVal * Math.PI) * minDim * 0.1 * inten;
          rot = altSign * (0.24 * inten * (1 - beatFrac) + Math.sin(beatsVal * Math.PI) * 0.12);
        } else if (activePreset === 'rainbow') {
          cx = w / 2 + Math.sin(beatsVal * Math.PI * 0.85) * (w * 0.26);
          cy = h / 2 + Math.sin(beatsVal * Math.PI * 1.7) * (h * 0.2);
          const stretch = punch * 0.38 * inten;
          sx = 1 + stretch; sy = 1 - stretch * 0.55;
          rot = Math.cos(beatsVal * Math.PI * 0.85) * 0.45 * inten;
        } else if (activePreset === 'rows') {
          const rowSpriteSize = minDim * 0.25;
          for (let r = 0; r < 3; r++) {
            const dir = r % 2 === 0 ? 1 : -1, ry = (h / 4) * (r + 1), spacing = rowSpriteSize * 1.25;
            const speedPx = (beatsVal * spacing * 1.2 * dir) % spacing;
            const rowSprite = (state.duoEnabled && r === 1) ? duoStickerCanvas
              : (state.fxRainbow && rainbowTintedCanvases.length ? rainbowTintedCanvases[(r + beatIndex) % rainbowTintedCanvases.length] : stickerCanvas);
            for (let rx = -spacing; rx < w + spacing * 2; rx += spacing) {
              const sq = 1 + punch * 0.25 * inten;
              drawSprite(targetCtx, rowSprite, rx + speedPx, ry, rowSpriteSize, sq, 1 / sq, dir * 0.18 * altSign, 0.8);
            }
          }
          sx = 1 + punch * 0.38 * inten; sy = 1 - punch * 0.25 * inten;
          cy = h / 2 - Math.abs(Math.sin(beatFrac * Math.PI)) * minDim * 0.1 * inten;
          rot = altSign * 0.16 * inten * (1 - beatFrac);
        } else if (activePreset === 'spin') {
          const eased = 1 - Math.pow(1 - beatFrac, 3);
          rot = (beatIndex + eased) * Math.PI * 2 * (inten > 1.3 ? 1 : 0.5);
          const zoom = 0.82 + punch * 0.52 * inten;
          sx = zoom * (1 + punch * 0.18); sy = zoom * (1 - punch * 0.12);
        } else if (activePreset === 'coinflip') {
          const flipX = Math.cos(beatsVal * Math.PI * 2);
          sx = (Math.abs(flipX) < 0.08 ? 0.08 * Math.sign(flipX || 1) : flipX) * (1 + punch * 0.3 * inten);
          sy = 1 + punch * 0.25 * inten;
          cy = h / 2 - Math.abs(Math.sin(beatFrac * Math.PI)) * minDim * 0.12 * inten;
          rot = altSign * 0.15 * punch;
        } else if (activePreset === 'orbit') {
          const orbitR = minDim * 0.35;
          for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + beatsVal * 1.4;
            const sp = (state.duoEnabled && i % 2 === 1) ? duoStickerCanvas
              : (rainbowTintedCanvases.length ? rainbowTintedCanvases[i % rainbowTintedCanvases.length] : stickerCanvas);
            drawSprite(targetCtx, sp, w / 2 + Math.cos(ang) * orbitR, h / 2 + Math.sin(ang) * orbitR * 0.78, baseSize * 0.34, 1 + punch * 0.25, 1 - punch * 0.15, ang, 0.92);
          }
          sx = 1 + punch * 0.3 * inten; sy = 1 - punch * 0.22 * inten; rot = altSign * 0.28 * inten;
        } else if (activePreset === 'crt') {
          cx = w / 2 + altSign * (punch * 18 * inten); cy = h / 2 + (punch * 14 * inten);
          sx = 1 + punch * 0.35 * inten; sy = 1 - punch * 0.22 * inten; rot = altSign * (0.14 * inten);
          const split = (10 + punch * 26) * inten;
          if (rainbowTintedCanvases.length >= 5) {
            drawSprite(targetCtx, rainbowTintedCanvases[0], cx - split, cy, baseSize, sx, sy, rot, 0.55);
            drawSprite(targetCtx, rainbowTintedCanvases[4], cx + split, cy, baseSize, sx, sy, rot, 0.55);
          }
        } else if (activePreset === 'grid3x3' || activePreset === 'grid2x2') {
          const dim = activePreset === 'grid2x2' ? 2 : 3;
          const cellW = w / dim, cellH = h / dim, cellSize = Math.min(cellW, cellH) * 0.78;
          for (let r = 0; r < dim; r++) {
            for (let c = 0; c < dim; c++) {
              const flip = ((r + c + beatIndex) % 2 === 0) ? 1 : -1;
              const sp = (state.duoEnabled && (r + c) % 2 === 1) ? duoStickerCanvas : stickerCanvas;
              drawSprite(targetCtx, sp, cellW * (c + 0.5), cellH * (r + 0.5), cellSize, flip * (1 + punch * 0.28 * inten), 1 - punch * 0.18 * inten, flip * 0.22 * punch, 1);
            }
          }
        }

        if (!isCalmAct && activePreset !== 'grid3x3' && activePreset !== 'grid2x2') {
          if (recordTrail && state.isPlaying) {
            trailHistory.unshift({ cx: cx / w, cy: cy / h, sx, sy, rot });
            if (trailHistory.length > 18) trailHistory.pop();
          }
          const showTrail = state.fxRainbow && ['rainbow', 'classic', 'spin', 'coinflip', 'zoomface'].includes(activePreset);
          if (showTrail && rainbowTintedCanvases.length > 0) {
            const maxGhosts = activePreset === 'rainbow' ? 6 : 4;
            for (let g = maxGhosts; g >= 1; g--) {
              const colorIdx = (g - 1 + beatIndex) % rainbowTintedCanvases.length;
              let gx, gy, gsx, gsy, grot;
              if (recordTrail && trailHistory.length > g * 2) {
                const hp = trailHistory[Math.min(trailHistory.length - 1, g * 2)];
                gx = hp.cx * w; gy = hp.cy * h; gsx = hp.sx; gsy = hp.sy; grot = hp.rot;
              } else {
                gx = cx - g * (minDim * 0.03) * altSign * inten; gy = cy + g * 8; gsx = sx; gsy = sy; grot = rot;
              }
              drawSprite(targetCtx, rainbowTintedCanvases[colorIdx], gx, gy, baseSize * (1 - g * 0.04), gsx, gsy, grot, 0.76 - g * 0.1);
            }
          }
          if (state.duoEnabled && ['classic', 'rainbow', 'spin', 'coinflip', 'crt'].includes(activePreset)) {
            const offset = minDim * 0.22;
            drawSprite(targetCtx, stickerCanvas, cx - offset, cy, baseSize * 0.72, sx, sy, rot, 1);
            drawSprite(targetCtx, duoStickerCanvas, cx + offset, cy, baseSize * 0.72, -sx, sy, -rot, 1);
          } else {
            drawSprite(targetCtx, stickerCanvas, cx, cy, baseSize, sx, sy, rot, 1);
          }
        }

        if (activePreset === 'crt') {
          targetCtx.fillStyle = 'rgba(0,0,0,0.22)';
          for (let y = 0; y < h; y += 6) targetCtx.fillRect(0, y, w, 2);
          if (punch > 0.65) { targetCtx.fillStyle = 'rgba(0,240,255,0.25)'; targetCtx.fillRect(0, ((beatIndex * 137) % h), w, 12); }
        }
        const finalCap = state.caption.trim() || autoCaption;
        if (finalCap) drawCaptionOverlay(targetCtx, w, h, finalCap, punch, isCalmAct);
        targetCtx.restore();
      }

      function renderLoop(now) {
        if (__disposed) return;
        const dt = Math.max(0, Math.min((now - lastTimestamp) / 1000, 0.05)); // clamp: rAF timestamp can precede init performance.now()
        lastTimestamp = now;
        fpsFrames++;
        if (now - fpsLastCheck >= 500) {
          fpsReadout.textContent = `${Math.round((fpsFrames * 1000) / (now - fpsLastCheck))} FPS`;
          fpsFrames = 0; fpsLastCheck = now;
        }
        if (state.isPlaying) totalBeats += dt * (state.bpm / 60);
        if (state.manualSlam > 0) state.manualSlam = Math.max(0, state.manualSlam - dt * 4.5);
        const ledIdx = Math.floor(totalBeats) % 4;
        if (ledIdx !== lastLitBeat) {
          beatDots.forEach((dot, i) => dot.classList.toggle('lit', i === ledIdx));
          lastLitBeat = ledIdx;
        }
        renderSceneToContext(ctx, canvas.width, canvas.height, totalBeats, state.manualSlam, true);
        // Video recording captures this canvas, so the watermark is painted on
        // the live frames only while a video export is recording. The editor
        // preview stays clean outside of that.
        if (state.isExporting && state.exportType === 'video') drawWatermark(ctx, canvas.width, canvas.height);
        if (!__disposed) requestAnimationFrame(renderLoop);
      }

      // ---------- ViralReel export watermark (logo + name + url) ----------
      function wmRoundRect(c, x, y, w, h, r) {
        const rr = Math.min(r, w / 2, h / 2);
        c.beginPath();
        c.moveTo(x + rr, y);
        c.arcTo(x + w, y, x + w, y + h, rr);
        c.arcTo(x + w, y + h, x, y + h, rr);
        c.arcTo(x, y + h, x, y, rr);
        c.arcTo(x, y, x + w, y, rr);
        c.closePath();
      }
      function drawBrandMark(c, x, y, size) {
        // Same mark as the site header logo: orange tile, white pin + ring + base.
        const u = size / 64;
        const grad = c.createLinearGradient(x, y, x + size, y + size);
        grad.addColorStop(0, '#f97316'); grad.addColorStop(1, '#ea580c');
        c.save();
        c.fillStyle = grad; wmRoundRect(c, x, y, size, size, 12 * u); c.fill();
        c.strokeStyle = '#ffffff'; c.lineWidth = 3 * u; c.lineCap = 'round';
        c.beginPath(); c.moveTo(x + 32 * u, y + 14 * u); c.lineTo(x + 32 * u, y + 26 * u); c.stroke();
        c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x + 32 * u, y + 32 * u, 7 * u, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ea580c'; c.beginPath(); c.arc(x + 32 * u, y + 32 * u, 2.6 * u, 0, Math.PI * 2); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.92)';
        wmRoundRect(c, x + 14 * u, y + 46 * u, 10 * u, 8 * u, 4 * u); c.fill();
        wmRoundRect(c, x + 40 * u, y + 46 * u, 10 * u, 8 * u, 4 * u); c.fill();
        c.restore();
      }
      function drawWatermark(c, w, h) {
        try {
          const s = Math.max(0.3, Math.min(w, h) / 720);
          const padX = Math.max(4, 10 * s), padY = Math.max(3, 6 * s), gap = Math.max(3, 6 * s);
          const mark = Math.max(8, 24 * s);
          const titleSize = Math.max(9, 17 * s), urlSize = Math.max(7, 10.5 * s);
          const lineGap = Math.max(1, 1.5 * s);
          const margin = Math.max(8, 14 * s);
          const titleFont = `800 ${titleSize}px Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
          const urlFont = `600 ${urlSize}px Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
          c.save();
          c.font = titleFont; const titleW = c.measureText('ViralReel').width;
          c.font = urlFont; const urlW = c.measureText('viralreel.app').width;
          const textW = Math.max(titleW, urlW);
          const contentH = titleSize + lineGap + urlSize;
          const pillH = Math.max(mark, contentH) + padY * 2;
          const pillW = padX * 2 + mark + gap + textW;
          const x = w - margin - pillW, y = h - margin - pillH;
          c.shadowColor = 'rgba(0,0,0,0.30)'; c.shadowBlur = Math.max(4, 10 * s); c.shadowOffsetY = Math.max(1, 2.5 * s);
          c.fillStyle = 'rgba(255,255,255,0.94)';
          wmRoundRect(c, x, y, pillW, pillH, pillH / 2); c.fill();
          c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetY = 0;
          drawBrandMark(c, x + padX, y + (pillH - mark) / 2, mark);
          const tx = x + padX + mark + gap, ty = y + (pillH - contentH) / 2;
          c.textAlign = 'left'; c.textBaseline = 'top';
          c.font = titleFont; c.fillStyle = '#09090b'; c.fillText('ViralReel', tx, ty);
          c.font = urlFont; c.fillStyle = '#52525b'; c.fillText('viralreel.app', tx, ty + titleSize + lineGap);
          c.restore();
        } catch (e) { /* watermark must never break an export */ }
      }

      // Pure-JS GIF89a Encoder
      const GIF_PALETTE = new Uint8Array(256 * 3);
      (function () {
        let idx = 0;
        for (let r = 0; r < 6; r++)
          for (let g = 0; g < 6; g++)
            for (let b = 0; b < 6; b++) {
              GIF_PALETTE[idx++] = Math.round(r * 51);
              GIF_PALETTE[idx++] = Math.round(g * 51);
              GIF_PALETTE[idx++] = Math.round(b * 51);
            }
        for (let i = 0; i < 40; i++) {
          const v = Math.round((i / 39) * 255);
          GIF_PALETTE[idx++] = v; GIF_PALETTE[idx++] = v; GIF_PALETTE[idx++] = v;
        }
      })();
      function rgbToPaletteIndex(r, g, b) {
        return Math.round(r / 51) * 36 + Math.round(g / 51) * 6 + Math.round(b / 51);
      }
      function encodeGifLZW(indices, minCodeSize) {
        const clearCode = 1 << minCodeSize, eoiCode = clearCode + 1, out = [];
        let codeSize = minCodeSize + 1, nextCode = eoiCode + 1, dict = new Map(), bitBuf = 0, bitCount = 0;
        function emit(code) {
          bitBuf |= (code << bitCount); bitCount += codeSize;
          while (bitCount >= 8) { out.push(bitBuf & 0xff); bitBuf >>= 8; bitCount -= 8; }
        }
        emit(clearCode);
        let prefix = indices[0];
        for (let i = 1; i < indices.length; i++) {
          const k = indices[i], key = (prefix << 8) | k, found = dict.get(key);
          if (found !== undefined) prefix = found;
          else {
            emit(prefix);
            if (nextCode < 4096) {
              dict.set(key, nextCode++);
              if (nextCode > (1 << codeSize) && codeSize < 12) codeSize++;
            } else {
              emit(clearCode); dict = new Map(); codeSize = minCodeSize + 1; nextCode = eoiCode + 1;
            }
            prefix = k;
          }
        }
        emit(prefix); emit(eoiCode);
        if (bitCount > 0) out.push(bitBuf & 0xff);
        return out;
      }

      async function generateAndDownloadGif() {
        if (state.isExporting) return;
        state.isExporting = true; state.exportType = 'gif'; exportGifBtn.disabled = true;
        setExportProgress(true, L('Rendering GIF loop frames...', '正在渲染 GIF 循环帧...'), 5);
        try {
          const aspect = canvas.width / canvas.height;
          const gw = aspect >= 1 ? 300 : Math.round(300 * aspect);
          const gh = aspect >= 1 ? Math.round(300 / aspect) : 300;
          const off = document.createElement('canvas'); off.width = gw; off.height = gh;
          const octx = off.getContext('2d', { willReadFrequently: true });
          const loopBeats = 4, loopSec = loopBeats * (60 / state.bpm);
          const frameCount = Math.max(12, Math.min(44, Math.round(loopSec * 15)));
          const delayCs = Math.max(4, Math.round((loopSec / frameCount) * 100));

          const bytes = [];
          const pushStr = (str) => { for (let i = 0; i < str.length; i++) bytes.push(str.charCodeAt(i)); };
          const pushU16 = (v) => bytes.push(v & 0xff, (v >> 8) & 0xff);
          pushStr('GIF89a'); pushU16(gw); pushU16(gh); bytes.push(0xf7, 0x00, 0x00);
          for (let i = 0; i < GIF_PALETTE.length; i++) bytes.push(GIF_PALETTE[i]);
          bytes.push(0x21, 0xff, 0x0b); pushStr('NETSCAPE2.0'); bytes.push(0x03, 0x01, 0x00, 0x00, 0x00);

          const startBeat = Math.floor(totalBeats);
          for (let f = 0; f < frameCount; f++) {
            renderSceneToContext(octx, gw, gh, startBeat + (f / frameCount) * loopBeats, 0, false);
            drawWatermark(octx, gw, gh);
            const rgba = octx.getImageData(0, 0, gw, gh).data;
            const indices = new Uint8Array(gw * gh);
            for (let p = 0, q = 0; p < indices.length; p++, q += 4) indices[p] = rgbToPaletteIndex(rgba[q], rgba[q + 1], rgba[q + 2]);
            bytes.push(0x21, 0xf9, 0x04, 0x00); pushU16(delayCs); bytes.push(0x00, 0x00);
            bytes.push(0x2c); pushU16(0); pushU16(0); pushU16(gw); pushU16(gh); bytes.push(0x00, 8);
            const lzw = encodeGifLZW(indices, 8);
            for (let offIdx = 0; offIdx < lzw.length; offIdx += 255) {
              const chunkLen = Math.min(255, lzw.length - offIdx);
              bytes.push(chunkLen);
              for (let k = 0; k < chunkLen; k++) bytes.push(lzw[offIdx + k]);
            }
            bytes.push(0x00);
            setExportProgress(true, L(`Encoding GIF (frame ${f + 1}/${frameCount})...`, `正在编码 GIF (${f + 1}/${frameCount} 帧)...`), 10 + (f / frameCount) * 85);
            await new Promise((r) => setTimeout(r, 0));
          }
          bytes.push(0x3b);
          const blob = new Blob([new Uint8Array(bytes)], { type: 'image/gif' });
          setExportProgress(true, L('GIF loop ready!', 'GIF 动图导出完成！'), 100);
          showExportResult(blob, `tweenslop-${state.preset}-${Date.now()}.gif`, L('Seamless looping GIF', '无缝循环 GIF 动图'), false);
          showToast(L('Seamless looping GIF is ready!', '无缝循环 GIF 动图已生成！'));
        } catch (err) {
          showToast(L('GIF encoding failed. Please try again.', 'GIF 编码失败，请重试'));
        } finally {
          setTimeout(() => setExportProgress(false), 1600);
          state.isExporting = false; state.exportType = null; exportGifBtn.disabled = false;
        }
      }

      // Export Modal & Video Export
      let activePreviewUrl = null;
      let lastExport = null;
      function closeExportModal() {
        exportModal.classList.add('hidden'); exportPreviewWrap.innerHTML = '';
        if (activePreviewUrl) { URL.revokeObjectURL(activePreviewUrl); activePreviewUrl = null; }
      }
      closeExportModalBtn.addEventListener('click', closeExportModal);
      closeExportModalBtn2.addEventListener('click', closeExportModal);
      exportModal.addEventListener('click', (e) => { if (e.target === exportModal) closeExportModal(); });
      if (openShareModalBtn) openShareModalBtn.addEventListener('click', () => {
        if (!lastExport) return;
        root.dispatchEvent(new CustomEvent('ts-share', { detail: lastExport, bubbles: true }));
      });

      function showExportResult(blobOrUrl, filename, kindLabel, isVideo = false) {
        if (activePreviewUrl) { URL.revokeObjectURL(activePreviewUrl); activePreviewUrl = null; }
        const isBlob = blobOrUrl instanceof Blob;
        const url = isBlob ? URL.createObjectURL(blobOrUrl) : blobOrUrl;
        if (isBlob) activePreviewUrl = url;
        lastExport = { source: blobOrUrl, filename, kindLabel, isVideo };

        const a = document.createElement('a'); a.href = url; a.download = filename;
        document.body.appendChild(a); a.click(); a.remove();

        exportModalTitle.textContent = `${kindLabel}${I18N[state.lang].readySuffix}`;
        exportModalMeta.textContent = `${filename}${isBlob ? ` · ${(blobOrUrl.size / 1024).toFixed(1)} KB` : ''}`;
        exportModalDownloadLink.href = url; exportModalDownloadLink.download = filename;
        exportPreviewWrap.innerHTML = '';
        if (isVideo) {
          const vid = document.createElement('video');
          vid.src = url; vid.controls = true; vid.autoplay = true; vid.loop = true; vid.playsInline = true;
          exportPreviewWrap.appendChild(vid);
        } else {
          const img = document.createElement('img'); img.src = url; img.alt = filename;
          exportPreviewWrap.appendChild(img);
        }
        exportModal.classList.remove('hidden');
      }

      let mediaRecorder = null, recordedChunks = [], recTimerInterval = null;
      let activeVideoFmt = { mime: '', ext: 'webm', label: 'WebM' };

      function getSupportedVideoCandidates() {
        if (!window.MediaRecorder) return [];
        // MP4 (H.264 + AAC) is the preferred export format; WebM is only a
        // fallback for browsers whose MediaRecorder cannot mux MP4.
        const list = [
          { mime: 'video/mp4;codecs=avc1.640028,mp4a.40.2', ext: 'mp4', label: 'MP4 (H.264)' },
          { mime: 'video/mp4;codecs=avc1.4d0028,mp4a.40.2', ext: 'mp4', label: 'MP4 (H.264)' },
          { mime: 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', ext: 'mp4', label: 'MP4 (H.264)' },
          { mime: 'video/mp4;codecs=avc1.640028', ext: 'mp4', label: 'MP4 (H.264)' },
          { mime: 'video/mp4;codecs=avc1.42E01E', ext: 'mp4', label: 'MP4 (H.264)' },
          { mime: 'video/mp4', ext: 'mp4', label: 'MP4 (H.264)' },
          { mime: 'video/webm;codecs=vp9,opus', ext: 'webm', label: 'WebM (VP9)' },
          { mime: 'video/webm;codecs=vp8,opus', ext: 'webm', label: 'WebM (VP8)' },
          { mime: 'video/webm', ext: 'webm', label: 'WebM' }
        ];
        return list.filter((c) => { try { return MediaRecorder.isTypeSupported(c.mime); } catch (e) { return false; } });
      }
      const supportedCandidates = getSupportedVideoCandidates();
      if (supportedCandidates.length > 0) {
        activeVideoFmt = supportedCandidates[0];
        videoFormatBadge.textContent = `${I18N[state.lang].fmtPrefix}${activeVideoFmt.label}`;
      } else {
        videoFormatBadge.textContent = I18N[state.lang].gifOnly;
      }

      function resetVideoExportUI() {
        state.isExporting = false; state.exportType = null;
        if (recTimerInterval) { clearInterval(recTimerInterval); recTimerInterval = null; }
        recordingBadge.classList.add('hidden'); exportGifBtn.disabled = false;
        exportVideoBtn.classList.remove('btn-danger'); exportVideoBtn.classList.add('btn-lime');
        exportVideoBtnText.textContent = I18N[state.lang].exportVideoBtn(state.exportDur);
      }

      function createWorkingRecorder(videoStream, audioStream, bps) {
        const streamsToTry = audioStream ? [
          new MediaStream([...videoStream.getVideoTracks(), ...audioStream.getAudioTracks()]),
          videoStream
        ] : [videoStream];
        const candidates = [...supportedCandidates, { mime: '', ext: 'webm', label: 'WebM' }];
        for (const stream of streamsToTry) {
          for (const fmt of candidates) {
            try {
              const opts = fmt.mime ? { mimeType: fmt.mime, videoBitsPerSecond: bps } : { videoBitsPerSecond: bps };
              const mr = new MediaRecorder(stream, opts);
              mr.start(200);
              // Trust the recorder's actual mimeType so the file extension always
              // matches the container the browser really produced.
              const actual = String(mr.mimeType || fmt.mime || '').toLowerCase();
              let resolved = fmt;
              if (actual.includes('mp4')) {
                resolved = { mime: mr.mimeType || fmt.mime || 'video/mp4', ext: 'mp4', label: 'MP4 (H.264)' };
              } else if (actual.includes('webm')) {
                resolved = { mime: mr.mimeType || fmt.mime || 'video/webm', ext: 'webm', label: fmt.ext === 'webm' ? fmt.label : 'WebM' };
              }
              return { recorder: mr, fmt: resolved };
            } catch (e) {}
          }
        }
        return null;
      }

      async function startTimedVideoExport() {
        if (state.isExporting) { if (state.exportType === 'video') stopTimedVideoExport(); return; }
        if (!window.MediaRecorder || !canvas.captureStream) {
          showToast(L('This browser cannot record video. Export a GIF or image instead.', '当前浏览器不支持视频录制，请使用 GIF 或图片导出')); return;
        }
        applyRatio(state.ratio, state.exportRes);
        if (!state.isPlaying) { state.isPlaying = true; playPauseIcon.textContent = '⏸'; playPauseText.textContent = I18N[state.lang].pause; }
        if (exportIncludeAudio.checked) {
          if (!state.audioEnabled) setAudioEnabled(true);
          // Never let a locked AudioContext stall the recording: wait max 400ms.
          try { await Promise.race([ensureAudioContext(), new Promise((r) => setTimeout(r, 400))]); } catch (e) {}
        }

        const videoStream = canvas.captureStream(30);
        const audioStream = (exportIncludeAudio.checked && audioDest && audioDest.stream.getAudioTracks().length > 0) ? audioDest.stream : null;
        const started = createWorkingRecorder(videoStream, audioStream, state.exportRes === 1080 ? 5500000 : 3200000);
        if (!started) { applyRatio(state.ratio); showToast(L('Could not start the video encoder. Try the GIF export instead.', '无法启动视频编码器，建议改用 GIF 导出')); return; }

        mediaRecorder = started.recorder; activeVideoFmt = started.fmt;
        videoFormatBadge.textContent = `${I18N[state.lang].fmtPrefix}${activeVideoFmt.label}`;
        recordedChunks = [];
        mediaRecorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) recordedChunks.push(e.data); };
        mediaRecorder.onerror = () => { applyRatio(state.ratio); resetVideoExportUI(); setExportProgress(false); showToast(L('Video recording was interrupted. Please try again.', '视频录制中断，请重试')); };
        mediaRecorder.onstop = () => {
          applyRatio(state.ratio); resetVideoExportUI();
          if (recordedChunks.length === 0) { setExportProgress(false); showToast(L('No video frames were captured. Please try again.', '未捕获到视频画面，请重试')); return; }
          const blob = new Blob(recordedChunks, { type: activeVideoFmt.mime || (activeVideoFmt.ext === 'mp4' ? 'video/mp4' : 'video/webm') });
          setExportProgress(true, L('Video export complete!', '视频导出完成！'), 100); setTimeout(() => setExportProgress(false), 1500);
          showExportResult(blob, `tweenslop-${state.preset}-${state.exportRes}p-${Date.now()}.${activeVideoFmt.ext}`, L(`${state.exportRes}p HD video`, `${state.exportRes}p 高清视频`), true);
          showToast(L(`Your ${state.exportRes}p video is ready!`, `高清 ${state.exportRes}p 视频已生成！`));
        };

        state.isExporting = true; state.exportType = 'video'; exportGifBtn.disabled = true;
        const startTime = performance.now(), targetMs = state.exportDur * 1000;
        recordingBadge.classList.remove('hidden');
        exportVideoBtn.classList.remove('btn-lime'); exportVideoBtn.classList.add('btn-danger');
        exportVideoBtnText.textContent = I18N[state.lang].exportStopBtn;

        recTimerInterval = setInterval(() => {
          const elapsed = performance.now() - startTime;
          recordingTimer.textContent = `REC ${(elapsed / 1000).toFixed(1)}s / ${state.exportDur}s`;
          setExportProgress(true, L(`Recording ${state.exportRes}p video (${(elapsed / 1000).toFixed(1)}s / ${state.exportDur}s)...`, `正在录制 ${state.exportRes}p 视频 (${(elapsed / 1000).toFixed(1)}s / ${state.exportDur}s)...`), (elapsed / targetMs) * 100);
          if (elapsed >= targetMs) stopTimedVideoExport();
        }, 100);
      }

      function stopTimedVideoExport() {
        if (recTimerInterval) { clearInterval(recTimerInterval); recTimerInterval = null; }
        if (mediaRecorder && mediaRecorder.state !== 'inactive') {
          try { mediaRecorder.stop(); } catch (e) { applyRatio(state.ratio); resetVideoExportUI(); }
        } else { applyRatio(state.ratio); resetVideoExportUI(); }
      }

      function exportFrameImage(format) {
        // Paint onto an offscreen copy so the brand watermark lands on the
        // exported picture only (the live preview stays clean).
        const off = document.createElement('canvas');
        off.width = canvas.width; off.height = canvas.height;
        const octx = off.getContext('2d');
        octx.drawImage(canvas, 0, 0);
        drawWatermark(octx, off.width, off.height);
        const dataUrl = format === 'jpg' ? off.toDataURL('image/jpeg', 0.94) : off.toDataURL('image/png');
        showExportResult(dataUrl, `tweenslop-frame-${state.preset}-${Date.now()}.${format}`, L(`HD ${format.toUpperCase()} frame`, `高清画面 ${format.toUpperCase()} 图片`), false);
        showToast(L(`Frame exported as ${format.toUpperCase()}!`, `当前画面已生成 ${format.toUpperCase()} 图片！`));
      }
      function exportTransparentSticker() {
        showExportResult(stickerCanvas.toDataURL('image/png'), `tweenslop-sticker-${Date.now()}.png`, L('Transparent sticker PNG', '透明底带描边贴纸 PNG'), false);
        showToast(L('Transparent sticker PNG is ready!', '透明底带描边贴纸 PNG 已生成！'));
      }

      function loadImageFile(file, isDuo = false) {
        if (!file || !file.type.startsWith('image/')) { showToast(L('Please upload a JPG, PNG or WebP image.', '请上传 JPG、PNG 或 WebP 图片')); return; }
        const reader = new FileReader();
        reader.onload = (e) => {
          const img = new Image();
          img.onload = () => {
            if (isDuo) { customDuoImg = img; state.duoEnabled = true; duoModeToggle.checked = true; rebuildStickerSprites(); showToast(L('Partner sticker uploaded — duo mode is on!', '副贴纸已上传并开启双人模式！')); }
            else {
              customUploadedImg = img; state.sample = 'custom';
              root.querySelectorAll('.sample-btn').forEach((b) => b.classList.remove('active'));
              rebuildStickerSprites(); trailHistory.length = 0;
              showToast(L('Sticker replaced! Try Auto Cutout for plain backgrounds.', '主角贴纸已替换！可开启「自动抠除纯色背景」'));
            }
          };
          img.src = e.target.result;
        };
        reader.readAsDataURL(file);
      }

      // Bind Controls
      root.querySelectorAll('#presetGrid .preset-card').forEach((btn) => {
        btn.addEventListener('click', () => {
          root.querySelectorAll('#presetGrid .preset-card').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active'); state.preset = btn.dataset.preset;
          stagePresetTag.textContent = I18N[state.lang].presetNames[state.preset] || state.preset;
          trailHistory.length = 0;
        });
      });
      captionInput.addEventListener('input', () => { state.caption = captionInput.value; });
      root.querySelectorAll('.cap-preset-btn').forEach((btn) => {
        btn.addEventListener('click', () => { captionInput.value = btn.dataset.cap; state.caption = btn.dataset.cap; });
      });
      root.querySelectorAll('.ratio-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (state.isExporting) return;
          root.querySelectorAll('.ratio-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active'); applyRatio(btn.dataset.ratio);
        });
      });
      root.querySelectorAll('.sample-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          root.querySelectorAll('.sample-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active'); state.sample = btn.dataset.sample;
          rebuildStickerSprites(); trailHistory.length = 0;
        });
      });
      duoModeToggle.addEventListener('change', () => { state.duoEnabled = duoModeToggle.checked; });
      uploadDuoBtn.addEventListener('click', () => duoFileInput.click());
      duoFileInput.addEventListener('change', (e) => { if (e.target.files[0]) { loadImageFile(e.target.files[0], true); duoFileInput.value = ''; } });
      duoPresetBtn.addEventListener('click', () => {
        customDuoImg = null; state.duoSampleIdx = (state.duoSampleIdx + 1) % DUO_EMOJI_POOL.length;
        state.duoEnabled = true; duoModeToggle.checked = true; rebuildStickerSprites();
        showToast(L(`Partner sticker switched to ${DUO_EMOJI_POOL[state.duoSampleIdx]}`, `副贴纸已切换为 ${DUO_EMOJI_POOL[state.duoSampleIdx]}`));
      });
      autoCutoutToggle.addEventListener('change', () => {
        state.autoCutout = autoCutoutToggle.checked; cutoutTolWrap.style.opacity = state.autoCutout ? '1' : '0.5'; rebuildStickerSprites();
      });
      cutoutTolSlider.addEventListener('input', () => {
        state.cutoutTolerance = Number(cutoutTolSlider.value); cutoutTolVal.textContent = String(state.cutoutTolerance);
        if (state.autoCutout) rebuildStickerSprites();
      });
      root.querySelectorAll('.outline-color-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          root.querySelectorAll('.outline-color-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active'); state.outlineColor = btn.dataset.outline; rebuildStickerSprites();
        });
      });
      outlineWidthSlider.addEventListener('input', () => {
        state.outlineWidth = Number(outlineWidthSlider.value); outlineWidthVal.textContent = `${state.outlineWidth}px`; rebuildStickerSprites();
      });
      root.querySelectorAll('.beat-style-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          root.querySelectorAll('.beat-style-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active'); state.beatStyle = btn.dataset.beat;
          const b = Number(btn.dataset.bpm);
          if (b) { state.bpm = b; bpmSlider.value = String(b); bpmVal.textContent = `${b} BPM`; }
          const pat = BEAT_PATTERNS[state.beatStyle];
          if (pat) { seqState.kick = [...pat.kick]; seqState.snare = [...pat.snare]; seqState.bell = [...pat.bell]; renderSequencerGrid(); }
          if (!state.audioEnabled) setAudioEnabled(true);
        });
      });
      bpmSlider.addEventListener('input', () => { state.bpm = Number(bpmSlider.value); bpmVal.textContent = `${state.bpm} BPM`; });

      let tapTimes = [];
      tapTempoBtn.addEventListener('click', () => {
        const now = performance.now(); tapTimes = tapTimes.filter((t) => now - t < 2500); tapTimes.push(now);
        if (tapTimes.length >= 2) {
          let sum = 0; for (let i = 1; i < tapTimes.length; i++) sum += tapTimes[i] - tapTimes[i - 1];
          const nb = Math.max(95, Math.min(180, Math.round(60000 / (sum / (tapTimes.length - 1)))));
          state.bpm = nb; bpmSlider.value = String(nb); bpmVal.textContent = `${nb} BPM`;
        }
        state.manualSlam = 0.8;
      });
      resetSeqBtn.addEventListener('click', () => {
        const pat = BEAT_PATTERNS[state.beatStyle] || BEAT_PATTERNS.funk;
        seqState.kick = [...pat.kick]; seqState.snare = [...pat.snare]; seqState.bell = [...pat.bell];
        renderSequencerGrid(); showToast(L('Default 16-step beat restored.', '已恢复默认 16 步鼓点'));
      });
      uploadAudioBtn.addEventListener('click', () => audioFileInput.click());
      audioFileInput.addEventListener('change', (e) => {
        const file = e.target.files[0]; if (!file) return;
        ensureAudioContext();
        const reader = new FileReader();
        reader.onload = (ev) => {
          audioCtx.decodeAudioData(ev.target.result, (buf) => {
            customAudioBuffer = buf; customAudioName.textContent = L(`🎵 Loaded: ${file.name}`, `🎵 已加载: ${file.name}`);
            clearCustomAudioBtn.classList.remove('hidden'); setAudioEnabled(true);
            showToast(L('Custom audio loaded!', '自定义音乐已加载！'));
          }, () => showToast(L('Could not decode that audio. Use MP3 or WAV.', '音频解码失败，请使用 MP3 或 WAV')));
        };
        reader.readAsArrayBuffer(file); audioFileInput.value = '';
      });
      clearCustomAudioBtn.addEventListener('click', () => {
        stopCustomAudioLoop(); customAudioBuffer = null;
        customAudioName.textContent = I18N[state.lang].customAudioPlaceholder;
        clearCustomAudioBtn.classList.add('hidden'); showToast(L('Switched back to the built-in beat.', '已切回内置合成鼓点'));
      });

      intensitySlider.addEventListener('input', () => { state.intensity = Number(intensitySlider.value) / 100; intensityVal.textContent = `${state.intensity.toFixed(1)}x`; });
      root.querySelectorAll('.bg-style-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          root.querySelectorAll('.bg-style-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active'); state.bgStyle = btn.dataset.bg;
        });
      });
      fxRainbowToggle.addEventListener('change', () => { state.fxRainbow = fxRainbowToggle.checked; });
      fxFlashToggle.addEventListener('change', () => { state.fxFlash = fxFlashToggle.checked; });
      fxShakeToggle.addEventListener('change', () => { state.fxShake = fxShakeToggle.checked; });
      fxSpeedlinesToggle.addEventListener('change', () => { state.fxSpeedlines = fxSpeedlinesToggle.checked; });

      audioToggleBtn.addEventListener('click', () => setAudioEnabled(!state.audioEnabled));
      floatingSoundPill.addEventListener('click', () => resumeAudioOnGesture());
      // First interaction anywhere in the tool unlocks the default-ON beat.
      root.addEventListener('pointerdown', resumeAudioOnGesture, __ac ? { signal: __ac.signal } : false);
      root.addEventListener('keydown', resumeAudioOnGesture, __ac ? { signal: __ac.signal } : false);
      playPauseBtn.addEventListener('click', () => {
        state.isPlaying = !state.isPlaying;
        playPauseIcon.textContent = state.isPlaying ? '⏸' : '▶';
        playPauseText.textContent = state.isPlaying ? I18N[state.lang].pause : I18N[state.lang].play;
        if (audioCtx) {
          if (state.isPlaying && state.audioEnabled) { audioCtx.resume(); nextNoteTime = audioCtx.currentTime + 0.04; }
          else if (!state.isPlaying) audioCtx.suspend();
        }
      });
      slamBeatBtn.addEventListener('click', () => triggerSfx('boom'));
      canvas.addEventListener('click', () => triggerSfx('boom'));
      root.querySelectorAll('.sfx-pad-btn').forEach((btn) => btn.addEventListener('click', () => triggerSfx(btn.dataset.sfx)));

      root.querySelectorAll('.res-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          root.querySelectorAll('.res-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active'); state.exportRes = Number(btn.dataset.res);
        });
      });
      root.querySelectorAll('.dur-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          root.querySelectorAll('.dur-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active'); state.exportDur = Number(btn.dataset.dur);
          if (!state.isExporting) exportVideoBtnText.textContent = I18N[state.lang].exportVideoBtn(state.exportDur);
        });
      });
      exportVideoBtn.addEventListener('click', () => requestExport(() => startTimedVideoExport(), 'video'));
      exportGifBtn.addEventListener('click', () => requestExport(() => generateAndDownloadGif(), 'gif'));
      quickPngBtn.addEventListener('click', () => requestExport(() => exportFrameImage('png'), 'png'));
      exportFramePngBtn.addEventListener('click', () => requestExport(() => exportFrameImage('png'), 'png'));
      exportFrameJpgBtn.addEventListener('click', () => requestExport(() => exportFrameImage('jpg'), 'jpg'));
      exportStickerPngBtn.addEventListener('click', () => requestExport(exportTransparentSticker, 'sticker'));
      let authResumeTimer = null;
      root.addEventListener('ts-auth-ok', () => {
        if (typeof __opts.canExport === 'function' && !__opts.canExport()) return;
        // The auth flow may reload the page right after sign-in; wait a beat so
        // the replay happens on the fresh instance instead of being wiped.
        if (authResumeTimer) clearTimeout(authResumeTimer);
        authResumeTimer = setTimeout(() => {
          authResumeTimer = null;
          if (__disposed) return;
          if (typeof __opts.canExport === 'function' && !__opts.canExport()) return;
          const action = pendingAuthExport;
          const intent = typeof __opts.consumePendingExport === 'function' ? __opts.consumePendingExport() : null;
          if (action) {
            pendingAuthExport = null;
            try { action(); } catch (e) {}
          } else if (intent) {
            try { triggerExportByIntent(intent); } catch (e) {}
          }
        }, 900);
      }, __ac ? { signal: __ac.signal } : false);
      root.addEventListener('ts-auth-cancel', () => {
        pendingAuthExport = null;
        if (authResumeTimer) { clearTimeout(authResumeTimer); authResumeTimer = null; }
      }, __ac ? { signal: __ac.signal } : false);

      uploadTriggerBtn.addEventListener('click', () => fileInput.click());
      dropZone.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', (e) => { if (e.target.files[0]) { loadImageFile(e.target.files[0], false); fileInput.value = ''; } });
      dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('dragover'); });
      dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
      dropZone.addEventListener('drop', (e) => { e.preventDefault(); dropZone.classList.remove('dragover'); if (e.dataTransfer.files[0]) loadImageFile(e.dataTransfer.files[0], false); });
      const __pasteHandler = (e) => {
        const items = e.clipboardData && e.clipboardData.items; if (!items) return;
        for (const item of items) { if (item.type.startsWith('image/')) { loadImageFile(item.getAsFile(), false); break; } }
      };
      window.addEventListener('paste', __pasteHandler, __ac ? { signal: __ac.signal } : false);

      function applyLanguage(lang) {
        state.lang = lang;
        const t = I18N[lang];
        if (langLabel) langLabel.textContent = t.langSwitch;

        root.querySelectorAll('[data-i18n]').forEach((el) => {
          const key = el.dataset.i18n;
          if (typeof t[key] === 'string') el.textContent = t[key];
        });
        root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
          const key = el.dataset.i18nPlaceholder;
          if (typeof t[key] === 'string') el.placeholder = t[key];
        });

        audioIcon.textContent = state.audioEnabled ? '🔊' : '🔇';
        audioLabel.textContent = state.audioEnabled ? t.soundOn : t.soundOff;
        playPauseText.textContent = state.isPlaying ? t.pause : t.play;
        stagePresetTag.textContent = t.presetNames[state.preset] || state.preset;
        exportVideoBtnText.textContent = (state.isExporting && state.exportType === 'video')
          ? t.exportStopBtn : t.exportVideoBtn(state.exportDur);
        videoFormatBadge.textContent = supportedCandidates.length > 0
          ? `${t.fmtPrefix}${activeVideoFmt.label}` : t.gifOnly;
        if (!customAudioBuffer) customAudioName.textContent = t.customAudioPlaceholder;
      }


      // Init
      applyLanguage(__opts.lang === 'zh' ? 'zh' : 'en');
      setAudioEnabled(true); // beat sound is ON by default; unlocks on first gesture
      applyRatio('9:16');
      renderSequencerGrid();
      if (defaultCatAsset.complete && defaultCatAsset.naturalWidth > 0) rebuildStickerSprites();
      else { defaultCatAsset.addEventListener('load', rebuildStickerSprites); rebuildStickerSprites(); }
      if (!__disposed) requestAnimationFrame(renderLoop);
      // The sign-in flow can remount the page (router.refresh), so a blocked
      // export is also remembered by TweenslopStudio as a plain intent. Once
      // this instance mounts for a signed-in visitor, replay it.
      if (typeof __opts.consumePendingExport === 'function' &&
          (typeof __opts.canExport !== 'function' || __opts.canExport())) {
        const pendingIntent = __opts.consumePendingExport();
        if (pendingIntent) {
          setTimeout(() => {
            if (__disposed) return;
            if (typeof __opts.canExport === 'function' && !__opts.canExport()) return;
            try { triggerExportByIntent(pendingIntent); } catch (e) {}
          }, 500);
        }
      }
  return function cleanup() {
    __disposed = true;
    try { if (schedulerTimer) { clearInterval(schedulerTimer); schedulerTimer = null; } } catch (e) {}
    try { if (recTimerInterval) { clearInterval(recTimerInterval); recTimerInterval = null; } } catch (e) {}
    try { if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; } } catch (e) {}
    try { if (typeof authResumeTimer !== 'undefined' && authResumeTimer) { clearTimeout(authResumeTimer); authResumeTimer = null; } } catch (e) {}
    if (__ac) { try { __ac.abort(); } catch (e) {} }
    try { if (mediaRecorder && mediaRecorder.state !== 'inactive') mediaRecorder.stop(); } catch (e) {}
    try { if (audioCtx) audioCtx.close(); } catch (e) {}
    try { if (activePreviewUrl) { URL.revokeObjectURL(activePreviewUrl); activePreviewUrl = null; } } catch (e) {}
  };
}
