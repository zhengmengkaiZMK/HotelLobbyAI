'use client';

import { useEffect, useRef, useState } from 'react';
import { Camera, Download, Volume2, VolumeX } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { ShareBar } from '@/shared/blocks/share/share-bar';
import { useLocale } from 'next-intl';
import { Link, useRouter } from '@/core/i18n/navigation';
import { bobDuration, bobFamily } from '@/shared/blocks/waterfall-bob-haircut/template';
import { gtaIntroDuration, gtaIntroFamily } from '@/shared/blocks/gta-6-intro/templates';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/shared/components/ui/dialog';
import { Progress } from '@/shared/components/ui/progress';
import { useAppContext } from '@/shared/contexts/app';
import { useHappyWanReference } from '@/shared/hooks/use-happy-wan-reference';
import { useIsMobile } from '@/shared/hooks/use-mobile';
import { getGtaIntroReferenceModels, getRelayModels, getTaskRelayModels, getFalReferenceModel, getFalWanReferenceModel, getHappyWanReferenceModel, getFalKlingV4ReferenceModel, getBaiduSeedanceModel, BAIDU_SEEDANCE_MODEL } from '@/shared/lib/ai-models';
import { track } from '@/shared/lib/analytics';
import { isShareId } from '@/shared/lib/video-share';
import { RENDER_TIME } from '@/shared/lib/render-time';
import { TemplateDef } from './templates';
import { StarterPackDialog } from './starter-pack-dialog';
import { getVideoGenerationCost, getOmniVideoCost, getFalReferenceVideoCost, getFalWanReferenceVideoCost, getHappyWanVideoCost, getFalKlingV4VideoCost, hasVideoPricingConfig } from '@/shared/lib/video-cost';
import { checkImageSpec, measureImage, measureImageFile, formatRatio, type ImageMeta, type ImageRequirementIssue } from '@/shared/lib/image-requirements';
import { LazyVideo, type LazyVideoHandle } from '@/shared/blocks/common/lazy-video';

const defaults = [
  { value: 'google/veo-3.1', label: 'Veo 3.1 · Replicate', provider: 'replicate' },
  { value: 'openai/sora-2', label: 'Sora 2 · Replicate', provider: 'replicate' },
  { value: 'fal-ai/wan-pro/image-to-video', label: 'Wan Pro · Fal', provider: 'fal' },
  { value: 'sora-2-pro-image-to-video', label: 'Sora 2 Pro · Kie', provider: 'kie' },
];
function urls(raw: string | null): string[] {
  try {
    const data = JSON.parse(raw || '{}');
    const output = data.videos ?? data.output ?? data.video ?? data.data ?? [];
    return (Array.isArray(output) ? output : [output]).map((v: any) => typeof v === 'string' ? v : v?.url ?? v?.uri ?? v?.videoUrl ?? v?.src).filter((v: unknown): v is string => typeof v === 'string' && /^https?:\/\//.test(v));
  } catch { return []; }
}
// Sample-rail thumbnail: try the poster image first (site-hosted clips have
// a matching -poster.jpg); when the poster is missing (admin-uploaded
// multi-video slots have no poster file) fall back to the video's own first
// frame via preload="metadata" — shows a frame without playing or a full
// download, so the card never renders as a black box.
function SampleThumb({ video, poster }: { video: string; poster: string }) {
  const [posterBroken, setPosterBroken] = useState(false);
  useEffect(() => { setPosterBroken(false); }, [poster]);
  if (posterBroken) {
    return <video src={`${video}#t=0.1`} preload="metadata" muted playsInline aria-hidden="true" />;
  }
  return <img src={poster} alt="" aria-hidden="true" onError={() => setPosterBroken(true)} />;
}
export function TemplateGenerator({ template, open, onOpenChange, allowPromptEdit = false, preferModel, embedded = false }: { template: TemplateDef; open: boolean; onOpenChange: (open: boolean) => void; allowPromptEdit?: boolean; preferModel?: string; embedded?: boolean }) {
  const zh = useLocale() === 'zh';
  const pagePath = usePathname();
  const text = (en: string, cn: string) => zh ? cn : en;
  const { user, configs, configsStatus, fetchConfigs, setIsShowSignModal, fetchUserCredits, isCheckSign } = useAppContext();
  const router = useRouter();
  const isMobile = useIsMobile();
  const [showStarterPack, setShowStarterPack] = useState(false);
  // The embedded form is in the server HTML. AUTH_SECRET exists only on the
  // server, so isCheckSign starts true there and false in the browser. Hold
  // the account-check label until after mount so both renders match.
  const [embedHydrated, setEmbedHydrated] = useState(false);
  useEffect(() => {
    if (embedded) setEmbedHydrated(true);
  }, [embedded]);
  const checkingAccount = embedded ? !embedHydrated || isCheckSign : isCheckSign;
  const relay = getRelayModels(configs, 'video').filter((m) => m.scenes.includes('image-to-video'));
  const taskRelay = getTaskRelayModels(configs, 'video').filter((m) => m.scenes.includes('image-to-video'));
  const falRefModel = getFalReferenceModel(configs);
  const falRefList = falRefModel ? [falRefModel] : [];
  const falWanModel = getFalWanReferenceModel(configs);
  const falWanList = falWanModel ? [falWanModel] : [];
  const happyWanModel = getHappyWanReferenceModel(configs);
  const falV4Model = getFalKlingV4ReferenceModel(configs);
  const falV4List = falV4Model ? [falV4Model] : [];
  const baiduSeedanceModel = getBaiduSeedanceModel(configs);
  const baiduSeedanceList = baiduSeedanceModel ? [baiduSeedanceModel] : [];
  const relayList = configs.media_relay_enabled === 'true' ? relay : [];
  const taskRelayList = configs.task_relay_enabled === 'true' ? taskRelay : [];
  // per-family model gating: the admin multi-select (viral_family_models_*)
  // stores a JSON array of model values; only checked models show in the
  // dialog and are accepted by the generate route. Empty/unset → show all
  // (compatibility fallback for families the admin has not configured yet).
  const family = template.family || (template.id.startsWith('party-') ? 'burning_bridges' : 'hotel');
  // multi-video families: the admin fills up to 4 reference-video slots
  // (viral_family_video_N_<family>), each with its own prompt, duration,
  // photo count and label. Presence-driven — a family becomes multi-video as
  // soon as slot 1 has a video; with zero filled slots this resolves to the
  // legacy single-video path below (familyRefVideo / family prompt).
  const variants = Array.from({ length: 12 }, (_, i) => i + 1)
    .map((n) => {
      const video = (configs[`viral_family_video_${n}_${family}`] as string | undefined)?.trim() || '';
      if (!video) return null;
      return {
        n,
        video,
        label: (configs[`viral_family_video_label_${n}_${family}`] as string | undefined)?.trim() || '',
        prompt: (configs[`viral_family_video_prompt_${n}_${family}`] as string | undefined)?.trim() || '',
        duration: Number(configs[`viral_family_video_duration_${n}_${family}`]) || 0,
        slots: Number(configs[`viral_family_video_slots_${n}_${family}`]) || 0,
      };
    })
    .filter((v): v is NonNullable<typeof v> => v !== null);
  const isMultiVideo = variants.length > 0;
  // a card of a multi-video family can preselect its own sample slot
  // (template.variantSlot, 1-based) so the preview matches the clicked card
  const [variantIdx, setVariantIdx] = useState(() => (template.variantSlot && template.variantSlot > 1 ? template.variantSlot - 1 : 0));
  const activeVariant = isMultiVideo ? variants[Math.min(variantIdx, variants.length - 1)] : null;
  const familyAllowedModels: string[] = (() => {
    const raw = (configs[`viral_family_models_${family}`] as string | undefined)?.trim();
    if (!raw) return [];
    try { const v = JSON.parse(raw); return Array.isArray(v) ? v.filter((x: unknown) => typeof x === 'string') : []; } catch { return []; }
  })();
  const familyDefaultModel = (configs[`viral_family_default_model_${family}`] as string | undefined)?.trim() || '';
  const connectedModels = [...relayList, ...taskRelayList, ...falRefList,
    ...falWanList, ...falV4List, ...baiduSeedanceList];
  const models = connectedModels.length ? connectedModels : defaults;
  const gatedModels = models.filter((m) => familyAllowedModels.includes(m.value));
  const happyWanIsAllowed = happyWanModel && (
    familyAllowedModels.length === 0 || familyAllowedModels.includes(happyWanModel.value)
  );
  const isGtaIntro = family === gtaIntroFamily;
  const allowedModels = isGtaIntro
    ? getGtaIntroReferenceModels(configs).filter((m) => !familyAllowedModels.length || familyAllowedModels.includes(m.value))
    : happyWanIsAllowed
    ? [...(familyAllowedModels.length ? gatedModels : models), happyWanModel]
    : gatedModels.length ? gatedModels : models;
  const [selected, setSelected] = useState('');
  const selectedModel = allowedModels.find((m) => `${m.provider}:${m.value}` === selected);
  const model = selectedModel
    ?? (preferModel ? allowedModels.find((m) => m.value.toLowerCase() === preferModel.toLowerCase()) : undefined)
    ?? (familyDefaultModel ? allowedModels.find((m) => m.value === familyDefaultModel) : undefined)
    ?? allowedModels.find((m) => m.value === 'grok-imagine-video-1.5')
    ?? allowedModels[0];
  const unsupported1080 = model?.value === 'grok-imagine-video-1.5';
  const single = model?.provider === 'media-relay' && model.value !== 'grok-imagine-video-1.5';
  const isTaskRelay = model?.provider === 'task-relay';
  // fal / baidu Kling O3 Pro Reference: template motion video + user photos, billed per second
  const isFalRef = ['fal', 'baidu'].includes(model?.provider || '') && !!falRefModel && model.value === falRefModel.value;
  // fal / baidu Wan 3.0 Reference: same family behavior, plus resolution tiers.
  // Upstream allows 2-30s; the dialog hides 20s and 30s until we turn them back on.
  const isFalWan = ['fal', 'baidu'].includes(model?.provider || '') && !!falWanModel && model.value === falWanModel.value;
  const isHappyWan = model?.provider === 'fal' && !!happyWanModel && model.value === happyWanModel.value;
  // fal Kling v4 Reference: fal channel only, 720p/1080p tiers, 3-30s, no audio switch — audio is generated natively
  const isFalV4 = model?.provider === 'fal' && !!falV4Model && model.value === falV4Model.value;
  // baidu Seedance 2.5: net-new model, same dialog behavior as the Wan reference
  const isBaiduSeedance = model?.provider === 'baidu' && model.value === BAIDU_SEEDANCE_MODEL;
  // gemini-omni-1.1-flash: 3-10s, 360p/720p/1080p, reference clips capped at 10s
  const isOmni = isTaskRelay && !!model && model.value.toLowerCase().startsWith('gemini-omni');
  const usesTemplateVideo = isHappyWan || isFalRef || isFalWan || isFalV4 || isBaiduSeedance;
  // Kling reference: output resolution follows the reference video — show only 720p
  const resolutionOptions = isFalRef
    ? ['720p']
    : isFalV4
      ? ['720p', '1080p']
      : isHappyWan || isFalWan || isBaiduSeedance
      ? ['480p', '720p', '1080p']
      : !isTaskRelay
        ? ['480p', '720p', '1080p']
        : isOmni
          ? ['360p', '720p', '1080p']
          : model!.value.toLowerCase() === 'minimax-h3' ? ['768P', '2K'] : ['720p'];
  // Families whose template videos have a fixed length: only that duration
  // option is offered, everything else stays hidden.
  const familyFixedDurations: Record<string, number[]> = {
    bicep_heart: [7],
    vossi_bop_dance: [10],
    cat_clapping: [4, 6],
    baba_dance: [20, 30],
    tiny_desk_outstanding: [15],
    hand_of_god: [10],
    aura_farming: [10],
    huss_huss_huss: [18],
    damon_salvatore_trend: [17],
    home_alone_new_york_prank: [10],
    [bobFamily]: [bobDuration],
    to_me_my_x_men_ai: [15],
    harry_potter_dance: [14],
    single_ladies_dance: [14],
    hello_2027: [12],
    headbop_ai: [5],
    wow_you_can_really_dance_ai: [22],
    olivia_la_flaca_2_ai: [30],
    snapchat_recap_2026_ai: [10],
    last_christmas_tell_me_when_to_go_ai: [30],
    la_bamba_subway_ai: [15],
    bad_boys_reggie_scene_ai: [15],
    elf_on_the_shelf_ai: [14],
    [gtaIntroFamily]: [gtaIntroDuration],
    never_let_her_pay: [12],
    dance_with_santa: [15],
    give_it_all_ai: [15],
    gta5_goodbye: [30],
    gta6_trailer_ai: [12],
    gta6_wanted_level: [10],
    gta6_lovers_on_the_run: [15],
    gta6_vice_city_story: [15],
    gta6_nightclub: [12],
    gta6_getaway_duo: [12],
    elevator_365: [15],
    grandpa_dinner: [10],
    santa_nice_list: [10],
    charlie_brown_christmas: [8],
    fancy_cafe: [15],
    pimpwalk_entrance: [15],
    window_peeper: [15],
    bby_wow: [10],
    pedra_do_sal: [15],
    hit_the_road_dude: [10],
    wassup_in_a_minute: [15],
    nostalgia_capcut: [10],
    alors_on_danse: [30],
    sasha_la_catrina: [5, 10, 15],
    gangstas_paradise: [20, 30],
  };
  const durationOptions =
    family === 'elf_on_the_shelf_ai' && isOmni ? [10] :
    activeVariant?.duration
      ? [activeVariant.duration]
      : familyFixedDurations[family] ??
    (isHappyWan || isFalV4 || isBaiduSeedance
      ? [5, 10, 15, 20, 30]
      : isFalWan ? [5, 10, 15] : isFalRef ? [3, 5, 8, 10, 12, 15] : isOmni ? [4, 6, 8, 10] : [8, 12, 15]);
  // Omni only supports 16:9 / 9:16 / auto; Kling reference + v4 add auto + 1:1;
  // Wan reference / Seedance use "adaptive" (shown as auto). The Gangsta's
  // Paradise family defaults to auto — per fal's docs auto "adapts the output
  // to the references", so the 4:3 reference clips drive the framing. Kling v4
  // has no 4:3 enum (verified 2026-11: auto/16:9/9:16/1:1/21:9 only), so no
  // explicit 4:3 option is offered.
  const ratioOptionsRaw = (isHappyWan || isFalWan || isBaiduSeedance)
    ? ['adaptive', '16:9', '9:16', '1:1']
    : isFalRef || isFalV4 ? ['auto', '16:9', '9:16', '1:1'] : isOmni ? ['16:9', '9:16'] : ['16:9', '9:16', '1:1'];
  // 365 Elevator: the framing follows its 4:3 reference clip, so auto must
  // always be offered (and defaults to it) even when the resolved model does
  // not declare an auto enum — admins should pick reference-capable models.
  const ratioOptions = (family === 'elevator_365' || family === 'damon_salvatore_trend' || family === 'headbop_ai' || family === 'bad_boys_reggie_scene_ai') && !ratioOptionsRaw.includes('auto') && !ratioOptionsRaw.includes('adaptive')
    ? ['auto', ...ratioOptionsRaw]
    : ratioOptionsRaw;
  const defaultKeepAudio = configs.fal_kling_reference_keep_audio !== 'false';
  const [keepAudio, setKeepAudio] = useState(defaultKeepAudio);
  // family-level admin config: all templates of a family share one prompt and
  // one reference video (hotel lobby family vs burning bridges family);
  // `family` and the model-gating parse live above (before the model list)
  const familyRefVideo = (configs[`viral_family_reference_video_${family}`] as string | undefined)?.trim() || '';
  const familyRefAudio = (configs[`viral_family_reference_audio_${family}`] as string | undefined)?.trim() || '';
  // admin switch: allow the user to pick model-generated audio for Wan 3.0
  // (off = reference audio or no audio only)
  const wanAllowGenerated = configs.fal_wan_reference_allow_generated_audio !== 'false';
  // TEMP DEBUG (remove after testing): request-payload viewer state
  const [debugOpen, setDebugOpen] = useState(false);
  const [debugPayload, setDebugPayload] = useState('');
  const effectivePrompt = (configs[`viral_family_prompt_${family}`] as string | undefined)?.trim() || template.prompt;
  // active variant overrides: the selected slot's reference video wins over
  // the legacy single-video setting; its prompt falls back to the family
  // prompt, then to the template's built-in one
  const refVideo = activeVariant?.video || familyRefVideo;
  const reference = useHappyWanReference(isHappyWan && (embedded || open), family, refVideo);
  const awaitingReference = isHappyWan && reference.seconds === null;
  const effectiveVariantPrompt = activeVariant ? (activeVariant.prompt || effectivePrompt) : effectivePrompt;
  // prompt is sent to the model VERBATIM — no hidden suffixes are appended.
  // The admin-configured family prompt (or the user's own edit) is the whole
  // instruction; casting/motion guidance belongs in the admin prompt itself.
  const maxSlots = template.slots ?? 2;
  // the widest photo requirement across the family's variants — upload
  // arrays are padded to this so any slot count the admin picks works
  const totalSlots = Math.max(maxSlots, ...variants.map((v) => v.slots));
  const previewVideo = template.previewVideo === undefined ? `/templates/${template.id}.mp4` : template.previewVideo;
  const defaultImages = template.images ? [...template.images] : [`/templates/frames/${template.id}-a.jpg`, `/templates/frames/${template.id}-b.jpg`];
  while (defaultImages.length < totalSlots) defaultImages.push(null);
  const activePreviewVideo = activeVariant?.video || previewVideo;
  // Every template ships a `<id>-poster.jpg` next to its mp4. Showing it as
  // the video poster means the first paint is a real frame (~40KB image)
  // instead of a dark gradient — critical on mobile, where iOS Low Power
  // Mode blocks autoplay/preload and left users staring at an empty box.
  const posterOf = (videoPath: string) => {
    const q = videoPath.indexOf('?');
    const base = q === -1 ? videoPath : videoPath.slice(0, q);
    const poster = base.replace(/\.mp4$/, '-poster.jpg');
    return q === -1 ? poster : `${poster}${videoPath.slice(q)}`;
  };
  const activePoster = activePreviewVideo ? posterOf(activePreviewVideo) : null;
  // how many upload cards show right now: the selected variant's photo
  // count when it has one, otherwise the template's own slot count
  const slotCount = activeVariant?.slots || maxSlots;
  const [images, setImages] = useState<(string | null)[]>(defaultImages);
  const [custom, setCustom] = useState<boolean[]>(defaultImages.map(() => false));
  const imageCacheKey = `viral-gen-images:${template.id}`;
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(imageCacheKey);
      if (!raw) return;
      const saved = JSON.parse(raw) as { images?: (string | null)[]; custom?: boolean[] };
      if (Array.isArray(saved.images) && saved.images.some(Boolean)) {
        setImages(saved.images);
        if (Array.isArray(saved.custom)) setCustom(saved.custom);
      }
    } catch {
      // ignore restore errors
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [template.id]);
  useEffect(() => {
    if (!custom.some(Boolean)) return;
    try {
      sessionStorage.setItem(imageCacheKey, JSON.stringify({ images, custom }));
    } catch {
      // ignore quota errors
    }
  }, [images, custom, imageCacheKey]);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (new URLSearchParams(window.location.search).get('checkout') !== 'success') return;
    void fetchUserCredits();
    document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [fetchUserCredits]);
  const [uploading, setUploading] = useState<boolean[]>(defaultImages.map(() => false));
  // per-slot pixel size recorded at upload time — used by the Kling v4
  // pre-flight check so image-spec failures surface before credits are spent
  const [imageMeta, setImageMeta] = useState<Record<number, ImageMeta>>({});
  const [imageIssues, setImageIssues] = useState<{ slot: number; issues: ImageRequirementIssue[] }[]>([]);
  const [imageWarnOpen, setImageWarnOpen] = useState(false);
  const [promptDraft, setPromptDraft] = useState('');
  // keep the editable prompt in sync with the template / config override /
  // selected multi-video sample
  useEffect(() => {
    if (embedded || open) setPromptDraft(effectiveVariantPrompt);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, embedded, template.id, variantIdx]);
  const prompt = allowPromptEdit && promptDraft.trim() ? promptDraft.trim() : effectiveVariantPrompt;
  // Gangsta's Paradise defaults to auto: with Kling v4 Reference as the
  // default model there is no 4:3 enum, and auto adapts the output to the
  // 4:3 reference clips. Wan/Seedance lack 'auto' in their options, so
  // activeRatio falls back to 'adaptive' (also displayed as auto).
  const [ratio, setRatio] = useState(family === 'gangstas_paradise' || family === 'gta5_goodbye' || family === 'gta6_vice_city_story' || family === 'elevator_365' || family === 'damon_salvatore_trend' || family === 'headbop_ai' || family === 'olivia_la_flaca_2_ai' || family === 'snapchat_recap_2026_ai' || family === 'bad_boys_reggie_scene_ai' ? 'auto' : ['bicep_heart', 'bulin_47', 'ozil_goal', 'cat_clapping', 'hit_the_road_dude', 'pedra_do_sal', 'bby_wow', 'window_peeper', 'tiny_desk_outstanding', 'hand_of_god', 'aura_farming', 'huss_huss_huss', 'never_let_her_pay', 'grandpa_dinner', 'santa_nice_list', 'charlie_brown_christmas', 'dance_with_santa', 'give_it_all_ai', 'last_christmas_tell_me_when_to_go_ai', 'la_bamba_subway_ai', 'fancy_cafe', 'pimpwalk_entrance', 'baba_dance', 'wassup_in_a_minute', 'nostalgia_capcut', 'sasha_la_catrina', 'vossi_bop_dance', 'gta6_trailer_ai', 'gta6_wanted_level', 'gta6_lovers_on_the_run', 'gta6_nightclub', 'gta6_getaway_duo', 'home_alone_new_york_prank', 'elf_on_the_shelf_ai', bobFamily].includes(family) ? '9:16' : '16:9');
  // true once the user clicks a ratio chip. configs arrive asynchronously, so
  // the model starts as a built-in default (no 'auto' in its option list) and
  // the clamp effect below would latch 16:9 in that window — an untouched
  // ratio must follow the family default once the real model supports it.
  const ratioTouched = useRef(false);
  const [resolution, setResolution] = useState('720p');
  const [duration, setDuration] = useState(activeVariant?.duration || (family === 'gangstas_paradise' ? 30 : family === 'santa_nice_list' ? 10 : family === 'cat_clapping' ? 4 : 8));
  // switching multi-video sample: lock the duration to the new sample's own
  useEffect(() => {
    if (activeVariant?.duration) setDuration(activeVariant.duration);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variantIdx, isMultiVideo]);
  // transient-safe values: while switching models the state may briefly hold the
  // previous model's tier (the reset effects run after render) — cost functions
  // throw on invalid tiers, so always compute from clamped values, never in-render raw state
  const activeRatio = ratioOptions.includes(ratio) ? ratio : ratioOptions[0];
  const activeResolution = resolutionOptions.includes(resolution) ? resolution : resolutionOptions[0];
  const activeDuration = durationOptions.includes(duration) ? duration : durationOptions[0];
  // keep the selected ratio valid for the current model. Untouched ratios
  // follow the family default ('auto' for Gangsta's Paradise) as soon as the
  // resolved model supports it; ratios the user picked manually are only
  // clamped when the new model cannot serve them.
  useEffect(() => {
    if (!model) return;
    if (ratioTouched.current) {
      if (!ratioOptions.includes(ratio)) setRatio(ratioOptions[0]);
      return;
    }
    if ((family === 'gangstas_paradise' || family === 'gta5_goodbye' || family === 'gta6_vice_city_story' || family === 'elevator_365' || family === 'damon_salvatore_trend' || family === 'headbop_ai') && ratioOptions.includes('auto')) { setRatio('auto'); return; }
    if ((family === 'gangstas_paradise' || family === 'gta5_goodbye' || family === 'gta6_vice_city_story' || family === 'elevator_365' || family === 'damon_salvatore_trend' || family === 'headbop_ai') && ratioOptions.includes('adaptive')) { setRatio('adaptive'); return; }
    if (!ratioOptions.includes(ratio)) setRatio(ratioOptions[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [model?.provider, model?.value]);
  useEffect(() => {
    if (model && !resolutionOptions.includes(resolution)) setResolution(resolutionOptions[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [model?.provider, model?.value]);
  // plan entitlement: starter-tier / free users are capped at 480p/720p —
  // demote an already-selected HD tier once credits (and hdAllowed) load
  const hdAllowed = user?.credits?.hdAllowed !== false;
  const isHdTier = (v: string) => v === '1080p' || v === '2K';
  useEffect(() => {
    if (!hdAllowed && isHdTier(resolution)) {
      setResolution(resolutionOptions.find((v) => !isHdTier(v)) ?? resolutionOptions[0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hdAllowed, resolution, model?.provider, model?.value]);
  useEffect(() => {
    if (model && !durationOptions.includes(duration)) setDuration(durationOptions[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [model?.provider, model?.value]);
  const costTier = activeResolution === '768P' ? '720p' : activeResolution === '2K' ? '1080p' : activeResolution;
  const costCredits = isHappyWan
    ? (reference.seconds === null ? 0 : getHappyWanVideoCost(activeResolution, activeDuration, reference.seconds, configs))
    : isFalRef
    ? getFalReferenceVideoCost(activeDuration, configs)
    : isFalV4
      ? getFalKlingV4VideoCost(activeResolution, activeDuration, configs)
      : isFalWan || isBaiduSeedance
      ? getFalWanReferenceVideoCost(activeResolution, activeDuration, configs)
      : isOmni
        ? getOmniVideoCost(activeResolution, activeDuration, configs)
        : getVideoGenerationCost(costTier, activeDuration, configs);
  // The credit figure above is only true once configs arrive: the model, its
  // duration options and the per-second rate all come from `configs`, which is
  // fetched in the browser (POST /api/config/get-configs). Before that the code
  // falls back to the built-in model list, and the price it computes is one no
  // user is ever charged. So the line stays at a placeholder until the settings
  // are really in — but it must not sit there forever: when the request fails
  // (or a header-less page never starts one) the placeholder would be a lie.
  const [configsRequested, setConfigsRequested] = useState(false);
  useEffect(() => {
    if (configsStatus !== 'idle' || configsRequested) return;
    setConfigsRequested(true);
    fetchConfigs();
  }, [configsStatus, configsRequested, fetchConfigs]);
  // A 200 with an empty or truncated payload counts as unavailable, not as
  // ready: the pricers would then answer with their built-in defaults, which is
  // the number #39 was about. A payload that merely leaves some key out is fine
  // - the server falls back the same way, so client and charge still agree.
  const creditState: 'pending' | 'known' | 'unavailable' =
    awaitingReference ? (reference.failed ? 'unavailable' : 'pending') :
    configsStatus === 'ready'
      ? (!isGtaIntro || model) && (isHappyWan || hasVideoPricingConfig(configs))
        ? 'known'
        : 'unavailable'
      : configsStatus === 'error'
        ? 'unavailable'
        : 'pending';
  const [busy, setBusy] = useState(false);
  const [task, setTask] = useState<{ id: string; start: number } | null>(null);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<'uploading' | 'pending' | 'processing' | null>(null);
  const [result, setResult] = useState<string>('');
  const [sharedTaskId, setSharedTaskId] = useState('');
  const [restoreState, setRestoreState] = useState<'loading' | 'signin' | 'unavailable'>();
  const [restoreLoginLink, setRestoreLoginLink] = useState('');
  const [error, setError] = useState('');
  const [downloading, setDownloading] = useState(false);
  const [previewMuted, setPreviewMuted] = useState(true);
  const previewMutedRef = useRef(true);
  const previewRef = useRef<LazyVideoHandle | null>(null);
  const resultRef = useRef<HTMLVideoElement | null>(null);
  // autoplay the finished video — browsers allow sound playback because the
  // user clicked "Generate" (user activation); fall back to muted autoplay
  // if the engine still refuses
  useEffect(() => {
    if (!result) return;
    const el = resultRef.current;
    if (!el) return;
    el.play().catch(() => {
      el.muted = true;
      el.play().catch(() => {});
    });
  }, [result]);
  const togglePreviewSound = () => {
    const next = !previewMutedRef.current;
    previewMutedRef.current = next;
    setPreviewMuted(next);
    previewRef.current?.playFromGesture({ muted: next });
  };
  const lock = useRef(false);
  const generatedHere = useRef(false);
  useEffect(() => {
    if (!embedded || generatedHere.current) return;
    const id = new URLSearchParams(window.location.search).get('result');
    if (!id || !isShareId(id)) return;

    const controller = new AbortController();
    setRestoreState('loading');
    const params = new URLSearchParams({ path: pagePath });
    async function restore() {
      try {
        const response = await fetch('/api/share/' + id + '/result?' + params, {
          signal: controller.signal,
          cache: 'no-store',
        });
        if (controller.signal.aborted || generatedHere.current) return;
        if (response.status === 401) {
          const callback = window.location.pathname + window.location.search + '#generator';
          setRestoreLoginLink((zh ? '/zh' : '') + '/sign-in?' + new URLSearchParams({ callbackUrl: callback }));
          setRestoreState('signin');
          return;
        }
        if (!response.ok) throw new Error('Saved video unavailable');
        const { taskId, videoUrl } = await response.json();
        if (controller.signal.aborted || generatedHere.current) return;
        setSharedTaskId(taskId);
        setResult(videoUrl);
        setRestoreState(undefined);
      } catch {
        if (!controller.signal.aborted && !generatedHere.current) setRestoreState('unavailable');
      }
    }
    void restore();
    return () => controller.abort();
  }, [embedded, pagePath, zh, user?.id]);
  const creditsRef = useRef(fetchUserCredits);
  creditsRef.current = fetchUserCredits;
  // progress creeps smoothly toward the cap of the current stage between polls
  useEffect(() => {
    if (!busy || !stage) return;
    const cap = stage === 'processing' ? 92 : stage === 'pending' ? 45 : 20;
    const timer = setInterval(() => setProgress((p) => Math.min(cap, p + Math.max(0.4, (cap - p) * 0.035))), 700);
    return () => clearInterval(timer);
  }, [busy, stage]);
  useEffect(() => {
    if (!task) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    const poll = async () => {
      try {
        if (Date.now() - task.start > 900000) throw new Error(text('Timed out. Check your task history before retrying.', '等待超时，请先在生成记录中查看任务，避免重复扣费。'));
        const response = await fetch('/api/ai/query', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ taskId: task.id }) });
        const payload = await response.json();
        if (!response.ok || payload.code !== 0) throw new Error(payload.message || 'Query failed');
        if (cancelled) return;
        const data = payload.data;
        if (data.status === 'pending') { setStage((s) => (s === 'processing' ? s : 'pending')); setProgress((p) => Math.max(p, 30)); }
        if (data.status === 'processing') { setStage('processing'); setProgress((p) => Math.max(p, 55)); }
        if (data.status === 'failed' || data.status === 'canceled') {
          const rawError = String((data.taskInfo as { errorMessage?: string } | null)?.errorMessage || '');
          const rejectedReference = /invalid argument|HTTP 400|real person|sensitive content|privacy|content policy/i.test(rawError);
          throw new Error(rejectedReference
            ? text('The model rejected this request — the reference material likely contains restricted content such as real people, movie characters or celebrity faces. Try your own photos or switch to another model. Credits were refunded.', '模型拒绝了本次请求——参考素材可能包含受限制内容（如真人、影视角色或名人面孔）。请更换为你自己的照片，或改用其他模型。积分已退回。')
            : text('Generation canceled or failed. Credits were refunded.', '生成已取消或失败，积分已退回。'));
        }
        if (data.status === 'success') {
          const video = [...urls(data.taskInfo), ...urls(data.taskResult)][0];
          if (!video) throw new Error(text('No video returned.', '模型没有返回视频。'));
          track('render_success', {
            template: family,
            model: model?.value,
            credits: costCredits,
            render_seconds: Math.round((Date.now() - task.start) / 1000),
          });
          setProgress(100); setStage(null);
          setSharedTaskId(task.id);
          setResult(video); setTask(null); setBusy(false); lock.current = false;
          void creditsRef.current();
          return;
        }
        timer = setTimeout(poll, 15000);
      } catch (e) {
        if (cancelled) return;
        track('render_failed', {
          template: family,
          reason: (e instanceof Error ? e.message : 'query failed').slice(0, 120),
        });
        setError(e instanceof Error ? e.message : 'Query failed'); setTask(null); setBusy(false); setStage(null); setProgress(0); lock.current = false;
        void creditsRef.current();
      }
    };
    void poll();
    return () => { cancelled = true; clearTimeout(timer); };
  }, [task, zh]);
  async function upload(file: File | undefined, index: number) {
    if (!file) return;
    if (!user) { track('signup_wall', { template: family, surface: 'upload' }); onOpenChange(false); setIsShowSignModal(true); return; }
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 10 * 1024 * 1024) {
      setError(text('Use a JPG, PNG or WebP image under 10 MB.', '请上传 10 MB 以内的 JPG、PNG 或 WebP 图片。')); return;
    }
    setUploading((s) => s.map((v, i) => i === index ? true : v)); setError('');
    // record the pixel size now — the generate-time Kling v4 pre-flight uses
    // it; a failed read is not fatal, generate() re-measures from the URL
    try {
      const meta = await measureImageFile(file);
      setImageMeta((s) => ({ ...s, [index]: meta }));
    } catch { /* size unknown; generate-time fallback re-measures */ }
    try {
      const body = new FormData(); body.append('files', file);
      const response = await fetch('/api/storage/upload-image', { method: 'POST', body });
      const payload = await response.json();
      if (!response.ok || payload.code !== 0 || !payload.data?.urls?.[0]) throw new Error(payload.message || 'Upload failed');
      setImages((s) => s.map((v, i) => i === index ? payload.data.urls[0] : v));
      setCustom((s) => s.map((v, i) => i === index ? true : v));
      track('upload_photo', { template: family, slot: index + 1 });
    } catch (e) { setError(e instanceof Error ? e.message : 'Upload failed'); }
    finally { setUploading((s) => s.map((v, i) => i === index ? false : v)); }
  }
  const uploadedCache = useRef<Record<string, string>>({});
  async function ensureUploadable(src: string): Promise<string> {
    if (/^https?:\/\//.test(src)) return src;
    if (uploadedCache.current[src]) return uploadedCache.current[src];
    const blob = await (await fetch(src)).blob();
    const file = new File([blob], `${template.id}-${src.endsWith('-a.jpg') ? 'a' : 'b'}.jpg`, { type: blob.type || 'image/jpeg' });
    const body = new FormData(); body.append('files', file);
    const response = await fetch('/api/storage/upload-image', { method: 'POST', body });
    const payload = await response.json();
    if (!response.ok || payload.code !== 0 || !payload.data?.urls?.[0]) throw new Error(payload.message || 'Upload failed');
    uploadedCache.current[src] = payload.data.urls[0];
    return payload.data.urls[0];
  }
  async function generate() {
    // 1) must be signed in — reuse the framework sign modal
    if (!user) { track('signup_wall', { template: family, surface: 'generator' }); if (!embedded) onOpenChange(false); setIsShowSignModal(true); return; }
    if (lock.current || !model || awaitingReference) return;
    // 2) credits / plan check — not enough: send the user to the pricing page
    if ((user.credits?.remainingCredits ?? 0) < costCredits) {
      track('insufficient_credits', {
        template: family,
        cost_credits: costCredits,
        balance: user.credits?.remainingCredits ?? 0,
        surface: isMobile ? 'mobile_pack' : 'pricing',
      });
      if (isMobile) {
        setShowStarterPack(true);
        return;
      }
      setError(text('Insufficient credits. Taking you to the pricing page…', '积分不足，正在前往购买页…'));
      setTimeout(() => router.push('/pricing'), 1200);
      return;
    }
    if (unsupported1080 && activeResolution === '1080p') { setError(text('This model supports up to 720p. Choose another model for 1080p.', '当前模型最高支持 720p，1080p 请切换其他模型。')); return; }
    if (!hdAllowed && isHdTier(activeResolution)) { setError(text('1080p export is available on the Popular plan and above — your plan supports 480p and 720p.', '1080p 导出为 Popular 及以上方案权益，当前方案支持 480p 和 720p。')); return; }
    const usable = images.slice(0, slotCount);
    // wassup_in_a_minute: 1–4 photos, position-free — a row of as many
    // swaying characters as the uploaded photos; at least one is required.
    const input = single ? usable.slice(0, 1) : family === 'wassup_in_a_minute' ? usable.filter(Boolean) : usable;
    if (!input.length || input.some((v) => !v)) { setError(text('Please upload the reference images.', '请先上传参考图片。')); return; }
    // Image pre-flight for every model: upstream (Kling, and photo-to-video
    // models generally) rejects photos with a side under 300px or an aspect
    // ratio outside 0.4–2.5. Those failures otherwise reach the user only as
    // an opaque generation error after credits were spent — check the
    // uploaded photos here and explain exactly which photo fails and why.
    {
      const problems: { slot: number; issues: ImageRequirementIssue[] }[] = [];
      for (let i = 0; i < input.length; i++) {
        const src = input[i];
        if (!src) continue;
        let meta = imageMeta[i];
        if (!meta) {
          try { meta = await measureImage(src); setImageMeta((s) => ({ ...s, [i]: meta! })); } catch { continue; }
        }
        const issues = checkImageSpec(meta);
        if (issues.length) problems.push({ slot: i + 1, issues });
      }
      if (problems.length) {
        setImageIssues(problems);
        setImageWarnOpen(true);
        track('image_rejected_precheck', { template: family, count: problems.length });
        return;
      }
    }
    // 2b) reference models (Kling / Wan / Baidu Seedance): the family's
    // admin-configured reference video (multi-video sample or single-video
    // setting) is required — never fall back to a built-in clip silently
    if (usesTemplateVideo && !refVideo) {
      setError(text('This template has no reference video configured yet. Please try again later.', '该模板尚未配置参考视频，请稍后再试。'));
      return;
    }
    // 3) all checks passed — start generation
    generatedHere.current = true;
    setRestoreState(undefined);
    lock.current = true; setBusy(true); setError(''); setResult(''); setSharedTaskId('');
    setProgress(8); setStage('uploading');
    try {
      const resolved = await Promise.all(input.map((v) => ensureUploadable(v!)));
      setProgress(18); setStage('pending');
      // task-relay models: the family's admin-configured reference video
      // (业务素材) is the single motion-reference source — configured means
      // passed, missing means photos + prompt only (no built-in fallback).
      // Omni caps reference clips at 10s, but the 12ai Omni channel rejects
      // ANY video reference (verified 2026-10: even clean clips fail with
      // "invalid argument"), so Omni always runs photo-only.
      // fal reference models (Kling / Wan) use exactly one motion video: the
      // family's admin-configured reference video (validated above), and
      // replace the people with the user photos.
      const body = buildPayload(resolved);
      if (!body) throw new Error('No model selected');
      const response = await fetch('/api/ai/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const payload = await response.json();
      if (!response.ok || payload.code !== 0 || !payload.data?.id) throw new Error(payload.message || 'Generation failed');
      track('generate_submit', {
        template: family,
        model: model.value,
        resolution: activeResolution,
        duration: activeDuration,
        credits: costCredits,
        ...(activeVariant ? { sample: activeVariant.label || activeVariant.n } : {}),
      });
      setTask({ id: payload.data.id, start: Date.now() });
      void creditsRef.current();
    } catch (e) { setError(e instanceof Error ? e.message : 'Generation failed'); setBusy(false); setStage(null); setProgress(0); lock.current = false; }
  }
  // TEMP DEBUG (remove after testing): builds the exact body posted to
  // /api/ai/generate. generate() calls it with the uploaded image URLs; the
  // debug panel calls it with the pre-upload image paths — everything else
  // (prompt, reference video/audio, flags) is byte-identical to the request.
  function buildPayload(resolved: string[]) {
    if (!model) return null;
    const videoInput = usesTemplateVideo
      ? [refVideo]
      : isTaskRelay && !isOmni && refVideo
        ? [refVideo]
        : [];
    const isMinimax = isTaskRelay && model.value === 'MiniMax-H3';
    const audioRef = isMinimax && configs.minimax_h3_reference_audio_enabled !== 'false' ? familyRefAudio : '';
    const scene = usesTemplateVideo ? 'video-to-video' : 'image-to-video';
    // Wan 3.0 audio: when the admin switch forbids generated audio and the
    // family has no reference audio, the audio flag is forced off.
    const wanAudioOn = familyRefAudio ? keepAudio : wanAllowGenerated && keepAudio;
    const options: Record<string, unknown> = isFalRef
      ? { image_input: resolved, video_input: videoInput, duration: activeDuration, aspect_ratio: activeRatio, keep_audio: keepAudio }
      : isFalWan
        ? { image_input: resolved, video_input: videoInput, ...(familyRefAudio ? { audio_input: [familyRefAudio] } : {}), duration: activeDuration, aspect_ratio: activeRatio, resolution: activeResolution, audio: wanAudioOn }
        : isFalV4 || isHappyWan || isBaiduSeedance
          ? { image_input: resolved, video_input: videoInput, duration: activeDuration, aspect_ratio: activeRatio, resolution: activeResolution }
          : { image_input: resolved, ...(videoInput.length ? { video_input: videoInput } : {}), ...(audioRef ? { audio_input: [audioRef] } : {}), duration: activeDuration, aspect_ratio: activeRatio, resolution: activeResolution };
    return { mediaType: 'video', scene, provider: model.provider, model: model.value, prompt, options, family, ...(isHappyWan ? { expectedCredits: costCredits } : {}) };
  }
  async function download() {
    setDownloading(true);
    try {
      const response = await fetch(`/api/proxy/file?url=${encodeURIComponent(result)}`);
      if (!response.ok) throw new Error('Download failed');
      const url = URL.createObjectURL(await response.blob());
      const a = document.createElement('a'); a.href = url; a.download = `viralreel-${template.id}.mp4`; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (e) { setError(e instanceof Error ? e.message : 'Download failed'); }
    finally { setDownloading(false); }
  }
  const liveLabel = (value: string) => {
    const base = value.replace(/[.…]+$/u, '');
    return <>{base}<span className="gp-dots" aria-hidden="true"><span>.</span><span>.</span><span>.</span></span></>;
  };
  // multi-video sample rail (left column): thumbnail + duration badge +
  // selected highlight — mirrors the reference layout (picker left, preview
  // right). Hidden when the family has fewer than 2 filled samples.
  const sampleRail = variants.length >= 2 ? (
    <div className="mv-rail" role="listbox" aria-label={text('Pick a sample', '选择一个样本')}>
      <p className="mv-title">{text('Pick a sample', '选择一个样本')}</p>
      {variants.map((v, i) => (
        <button key={v.n} type="button" role="option" aria-selected={i === variantIdx} className={`mv-card ${i === variantIdx ? 'sel' : ''}`} onClick={() => { if (i !== variantIdx) { setVariantIdx(i); track('select_sample', { template: family, sample: v.label || v.n }); } }}>
          <SampleThumb video={v.video} poster={posterOf(v.video)} />
          {!!v.duration && <span className="mv-dur">{text(`${v.duration}s`, `${v.duration}秒`)}</span>}
          <span className="mv-name">{v.label || text(`Sample ${v.n}`, `样本 ${v.n}`)}</span>
        </button>
      ))}
    </div>
  ) : null;
  const panel = <div className="gen-modal notranslate">
    <div className={`gen-left${sampleRail ? ' mv' : ''}${family === 'to_me_my_x_men_ai' || family === 'wow_you_can_really_dance_ai' || family === 'olivia_la_flaca_2_ai' || family === 'snapchat_recap_2026_ai' || family === 'last_christmas_tell_me_when_to_go_ai' || family === 'la_bamba_subway_ai' || family === 'bad_boys_reggie_scene_ai' || isGtaIntro ? ' gen-left-full' : ''}`}>{embedded ? <h2>{template.name[zh ? 1 : 0]}</h2> : <DialogTitle>{template.name[zh ? 1 : 0]}</DialogTitle>}<div className={sampleRail ? 'mv-wrap' : undefined}>{sampleRail}<div className="gp-video">{result ? <video ref={resultRef} src={result} controls autoPlay playsInline /> : activePreviewVideo ? <LazyVideo ref={previewRef} src={activePreviewVideo} poster={activePoster ?? undefined} priority muted={previewMuted} loop style={{ background: `linear-gradient(135deg, ${template.colors[0]}, ${template.colors[1]})` }}/> : <div className="gp-placeholder" style={{ width: '100%', height: '100%', minHeight: 380, display: 'grid', placeItems: 'center', background: `linear-gradient(135deg, ${template.colors[0]}, ${template.colors[1]})` }} role="img" aria-label={text('Preview media not available yet', '预览媒体暂未提供')}><span style={{ color: '#fff', background: '#0008', padding: '8px 14px', borderRadius: 8 }}>{text('Preview coming soon', '预览即将提供')}</span></div>}{!result && <><span className="gp-badge">{activeVariant ? `${text('REFERENCE VIDEO', '参考视频')}${activeVariant.label ? ` · ${activeVariant.label}` : ''}` : previewVideo ? text('TEMPLATE PREVIEW', '模板示意') : text('PREVIEW COMING SOON', '预览待上线')}</span>{(previewVideo || activeVariant) && <span className="gp-sound" role="button" tabIndex={0} aria-label={previewMuted ? text('Unmute video', '开启声音') : text('Mute video', '关闭声音')} onClick={togglePreviewSound} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') togglePreviewSound(); }}>{previewMuted ? <VolumeX size={15}/> : <Volume2 size={15}/>}</span>}</>}</div>{sampleRail && !result && <p className="mv-hint">{text('Your photos replace the people in the sample — its motion, camera and sound are kept.', '你的照片会替换样本中的人物，动作、镜头和声音都会保留。')}</p>}</div>{result && <div className="result-actions"><button className="btn btn-primary" disabled={downloading} onClick={download}><Download size={16}/>{text('Download', '下载视频')}</button></div>}
      {restoreState && <p className="gen-hint" role="status">
        {restoreState === 'loading' && text('Loading your saved video…', '正在加载你的成片…')}
        {restoreState === 'unavailable' && text('This result is unavailable for this account or template.', '当前账号或模板无法打开这条成片。')}
        {restoreState === 'signin' && <a className="underline" href={restoreLoginLink}>{text('Sign in to view your result', '登录后查看你的成片')}</a>}
      </p>}
      {result && sharedTaskId && <ShareBar key={sharedTaskId} taskId={sharedTaskId} path={pagePath} family={family} name={template.name[0]} zh={zh} />}
    </div>
    <div className="gen-right"><p className="g-label">{text('Upload Image', '上传照片')}</p><fieldset disabled={busy} className="border-0 p-0"><div className={`up-row ${slotCount >= 5 ? 'up-row-compact' : ''}`}>{Array.from({ length: slotCount }).map((_, index) => <label key={index} className={`up-card ${images[index] ? 'upfilled' : ''}`} style={single && index > 0 ? { opacity: .4, pointerEvents: 'none' } : undefined}><input className="sr-only" type="file" accept="image/jpeg,image/png,image/webp" disabled={uploading[index] || (single && index === 1)} onChange={(e) => { void upload(e.target.files?.[0], index); e.target.value = ''; }}/><div className="up-ph">{images[index] ? <img src={images[index]!} alt={text('Reference image', '参考图片')}/> : (template.uploadHints?.[index] ?? template.uploadHint) ? <><img className="up-hint" src={(template.uploadHints?.[index] ?? template.uploadHint)!} alt={text('Example photo — upload one like this', '示例照片——传一张类似的')}/><span className="up-hint-tag">{text('Example', '示例')}</span></> : <Camera size={28}/>}</div><span className="up-txt"><b>{single ? text('Reference image', '参考图片') : maxSlots === 1 && !activeVariant ? text(family === bobFamily || family === 'elf_on_the_shelf_ai' || family === 'bulin_47' || family === 'ozil_goal' || family === 'hit_the_road_dude' || family === 'bicep_heart' || family === 'hand_of_god' || family === 'aura_farming' || family === 'vossi_bop_dance' || family === 'grandpa_dinner' || family === 'santa_nice_list' || family === 'dance_with_santa' || family === 'give_it_all_ai' || family === 'gta5_goodbye' || family === 'gta6_trailer_ai' || family === 'gta6_wanted_level' || family === 'gta6_vice_city_story' || family === 'gta6_nightclub' ? 'Your photo' : family === 'cat_clapping' ? 'Your cat' : 'Main dancer photo', family === bobFamily || family === 'elf_on_the_shelf_ai' || family === 'bulin_47' || family === 'ozil_goal' || family === 'hit_the_road_dude' || family === 'bicep_heart' || family === 'hand_of_god' || family === 'aura_farming' || family === 'vossi_bop_dance' || family === 'grandpa_dinner' || family === 'santa_nice_list' || family === 'dance_with_santa' || family === 'give_it_all_ai' || family === 'gta5_goodbye' || family === 'gta6_trailer_ai' || family === 'gta6_wanted_level' || family === 'gta6_vice_city_story' || family === 'gta6_nightclub' ? '你的照片' : family === 'cat_clapping' ? '你的猫' : '领舞主角照片') : family === 'gangstas_paradise' ? text(index === 0 ? 'Rapper photo' : 'Singer photo', index === 0 ? '说唱者照片' : '演唱者照片') : family === 'gta6_lovers_on_the_run' || family === 'gta6_getaway_duo' ? text(['Driver photo', 'Passenger photo'][index] ?? `Photo ${index + 1}`, ['司机照片', family === 'gta6_getaway_duo' ? '搭档照片' : '副驾照片'][index] ?? `照片 ${index + 1}`) : family === 'elevator_365' ? text(['Elevator singer', 'Walk-in guest'][index] ?? `Photo ${index + 1}`, ['电梯里唱歌的人', '走进去的人'][index] ?? `照片 ${index + 1}`) : activeVariant || isGtaIntro ? text(`Photo ${index + 1}`, `照片 ${index + 1}`) : family === 'cat_clapping' ? text(index === 0 ? 'Your photo' : 'Your cat', index === 0 ? '你的照片' : '你的猫') : family === 'tiny_desk_outstanding' ? text(['Center Lead', 'Left Role', 'Right Role'][index] ?? `Performer ${index + 1}`, ['中间主角', '左边角色', '右边角色'][index] ?? `主角 ${index + 1}`) : family === 'never_let_her_pay' ? text(index === 0 ? 'The diner (star)' : 'The waiter', index === 0 ? '买单的主角' : '餐厅服务员') : family === 'alors_on_danse' ? text(['Keyboard Player', 'Dance Partner'][index] ?? `Performer ${index + 1}`, ['弹键盘的人', '伴舞的人'][index] ?? `主角 ${index + 1}`) : family === 'baba_dance' ? text(['Left Dancer', 'Right Dancer'][index] ?? `Dancer ${index + 1}`, ['左舞者', '右舞者'][index] ?? `舞者 ${index + 1}`) : family === 'fancy_cafe' ? text(['Left role (Man)', 'Right role (Woman)'][index] ?? `Performer ${index + 1}`, ['左边角色（男士）', '右边角色（女士）'][index] ?? `主角 ${index + 1}`) : family === 'pimpwalk_entrance' ? text(['Who walks in', 'Who holds the door'][index] ?? `Performer ${index + 1}`, ['进门的人', '拉门的人'][index] ?? `主角 ${index + 1}`) : family === 'wassup_in_a_minute' ? text(`Character ${index + 1}`, `角色 ${index + 1}`) : family === 'huss_huss_huss' ? text(['Left dancer photo', 'Right dancer photo'][index] ?? `Dancer ${index + 1}`, ['左边舞者照片', '右边舞者照片'][index] ?? `舞者 ${index + 1}`) : family === 'wow_you_can_really_dance_ai' ? text(['First singer photo (you)', 'Second singer photo', 'Briefcase dancer photo'][index] ?? `Photo ${index + 1}`, ['第一领唱照片（你）', '第二领唱照片', '拎公文包舞者照片'][index] ?? `照片 ${index + 1}`) : family === 'bad_boys_reggie_scene_ai' ? text(['The man at the door (you)', 'The buddy with the bottle', 'Reggie — the date'][index] ?? `Guest ${index + 1} photo`, ['门口主审（你）', '提瓶兄弟', 'Reggie · 约会对象'][index] ?? `客人 ${index + 1} 照片`) : family === 'last_christmas_tell_me_when_to_go_ai' ? text(['DJ photo (you)', 'Reindeer-sweater homie photo', 'Navy-sweater homie photo'][index] ?? `Homie ${index + 1} photo`, ['DJ 照片（你）', '驯鹿毛衣朋友照片', '藏青毛衣朋友照片'][index] ?? `朋友 ${index + 1} 照片`) : family === 'snapchat_recap_2026_ai' ? text(['Your avatar photo (you)', 'Cowboy-hat friend photo', 'Varsity-jacket friend photo', 'Auburn-haired friend photo', 'Blond friend photo'][index] ?? `Friend ${index + 1} photo`, ['你的头像照片（你）', '牛仔帽朋友照片', '棒球夹克朋友照片', '棕红发朋友照片', '金发朋友照片'][index] ?? `朋友 ${index + 1} 照片`) : family === 'olivia_la_flaca_2_ai' ? text(['Lead singer photo (you)', 'Bucket-hat friend photo', 'Fedora-and-vest friend photo', 'Colour-block cap photo', 'Young friend photo 1', 'Young friend photo 2'][index] ?? `Friend ${index + 1} photo`, ['主唱照片（你）', '渔夫帽朋友照片', '礼帽马甲朋友照片', '三色帽朋友照片', '年轻朋友照片一', '年轻朋友照片二'][index] ?? `朋友 ${index + 1} 照片`) : family === 'harry_potter_dance' ? text(['Your photo (the trio\'s center)', 'Left dancer photo', 'Right dancer photo'][index] ?? `Dancer ${index + 1} photo`, ['中间领舞照片（你）', '左侧舞者照片', '右侧舞者照片'][index] ?? `舞者 ${index + 1} 照片`) : family === 'single_ladies_dance' ? text(['Your photo (the middle lead)', 'Left dancer photo', 'Right dancer photo'][index] ?? `Dancer ${index + 1} photo`, ['中间领舞照片（你）', '左侧舞者照片', '右侧舞者照片'][index] ?? `舞者 ${index + 1} 照片`) : family === 'to_me_my_x_men_ai' ? text(['Your photo (the caller)', 'First hero photo', 'Second hero photo', 'Third hero photo', 'Fourth hero photo', 'Fifth hero photo', 'Sixth hero photo'][index] ?? `Hero ${index + 1} photo`, ['召集者照片（你）', '第一顺位英雄照片', '第二顺位英雄照片', '第三顺位英雄照片', '第四顺位英雄照片', '第五顺位英雄照片', '第六顺位英雄照片'][index] ?? `英雄 ${index + 1} 照片`): family === 'home_alone_new_york_prank' ? text(['Your photo (the star)', 'Left supporting role photo', 'Right supporting role photo'][index] ?? `Photo ${index + 1}`, ['主角照片（你）', '左边配角照片', '右边配角照片'][index] ?? `照片 ${index + 1}`): family === 'headbop_ai' ? text(['Left head', 'Right head'][index] ?? `Photo ${index + 1}`, ['左边的头', '右边的头'][index] ?? `照片 ${index + 1}`) : family === 'damon_salvatore_trend' ? text(['Your photo (the lead)', 'The man who turns (pew)', 'Pew guest photo'][index] ?? `Photo ${index + 1}`, ['主角照片（你）', '教堂里回头的人', '长椅来宾照片'][index] ?? `照片 ${index + 1}`) : text(`Performer ${index + 1}`, `主角 ${index === 0 ? 'A' : 'B'}`)}</b><small>{uploading[index] ? text('Uploading…', '上传中…') : images[index] ? (custom[index] ? text('uploaded · tap to replace', '已上传 · 点击更换') : text('template cast · tap to replace', '模板角色 · 点击更换')) : text('tap to upload', '点击上传')}</small></span></label>)}</div>
    {allowPromptEdit && <div className="prompt-edit"><p className="g-label">{text('Prompt', '文字提示词')}</p><textarea className="prompt-input" rows={4} value={promptDraft} onChange={(e) => setPromptDraft(e.target.value)} placeholder={text('Describe the scene or how to cast your photo — the template prompt is pre-filled.', '描述场景或如何使用你的照片——已预填模板提示词。')}/><p className="notice">{text('The template prompt is pre-filled. Add casting notes like "put my dad in the suit as the main dancer".', '已预填模板提示词，可追加说明，例如"把照片里的爸爸换成领舞者、穿上西装"。')}</p></div>}
    {(family !== 'tiny_desk_outstanding' && (isFalRef || (isFalWan && (familyRefAudio || wanAllowGenerated)))) && <div className="param-row"><div className="seg" aria-label={text('Audio', '音频')}><button type="button" aria-pressed={keepAudio} className={keepAudio ? 'sel' : ''} onClick={() => setKeepAudio((v) => !v)}>{keepAudio ? (isFalWan ? (familyRefAudio ? text('Use reference audio', '使用参考音频') : text('Generate audio', '生成音频')) : text('Keep original audio', '保留参考视频原声')) : text('No audio', '不带原声')}</button></div></div>}
    <div className="param-row"><div className="seg" aria-label={text('Aspect ratio', '画幅比例')}>{ratioOptions.map((v) => <button key={v} aria-pressed={activeRatio === v} className={activeRatio === v ? 'sel' : ''} onClick={() => { ratioTouched.current = true; setRatio(v); }}>{v === 'adaptive' ? text('auto', '自动') : v}</button>)}</div><div className="seg" aria-label={text('Resolution', '分辨率')}>{resolutionOptions.map((v) => { const hdLocked = isHdTier(v) && !hdAllowed; const modelLocked = !isTaskRelay && v === '1080p' && unsupported1080; return <button key={v} disabled={hdLocked || modelLocked} title={hdLocked ? text('1080p is available on the Popular plan and above', '1080p 为 Popular 及以上方案权益') : modelLocked ? text('This model supports up to 720p', '此模型最高支持720p') : undefined} aria-pressed={activeResolution === v} className={activeResolution === v ? 'sel' : ''} onClick={() => setResolution(v)}>{v}</button>; })}</div><div className="seg" aria-label={text('Duration', '视频时长')}>{durationOptions.map((v) => <button key={v} aria-pressed={activeDuration === v} className={activeDuration === v ? 'sel' : ''} onClick={() => setDuration(v)}>{text(`${v}s`, `${v} 秒`)}</button>)}</div></div>
    {configs.viral_show_model_selector !== 'false' && <details className="advanced"><summary>{text('Model', '模型')}</summary><label>{text('Model', '模型')}<select value={model ? `${model.provider}:${model.value}` : ''} onChange={(e) => setSelected(e.target.value)}>{allowedModels.map((m) => <option key={`${m.provider}:${m.value}`} value={`${m.provider}:${m.value}`}>{m.label}</option>)}</select></label></details>}</fieldset>
    <button className="btn-gen" disabled={busy || checkingAccount || awaitingReference || uploading.some(Boolean) || !model || !prompt.trim()} onClick={generate}>{checkingAccount ? text('Checking account…', '登录状态检查中…') : busy ? liveLabel(text('Generating…', '生成中…')) : text('Generate', '立即生成')}</button><p className="gen-hint">{text('Minimum image resolution: 300×300 or above', '图片分辨率最低要求 300×300 以上')}</p>{busy && (() => { const label = stage === 'uploading' ? text('Uploading reference photos…', '正在上传参考照片…') : stage === 'pending' ? text('Waiting in queue…', '排队等待模型…') : text('Generating your video…', '正在生成视频…'); return <div className="gen-progress" role="status"><div className="gp-row"><span>{liveLabel(label)}</span><b>{Math.round(progress)}%</b></div><Progress value={progress} className="gp-bar"/><p className="gp-hint">{text(RENDER_TIME.hint.en, RENDER_TIME.hint.zh)}</p></div>; })()}<p className="credits" data-state={creditState}>{creditState === 'known' ? <>{text(`This generation = ${costCredits} credits`, `本次生成 = ${costCredits} 积分`)}{family === 'baba_dance' && ` · ${text('the full video is 30s — the Popular credit pack is recommended', '本视频完整版共 30s，建议购买 Popular 积分包')}`}{user && ` · ${text('Balance', '余额')} ${user.credits?.remainingCredits ?? 0}`}</> : creditState === 'pending' ? text('Calculating credits…', '积分计算中…') : awaitingReference ? <>{refVideo ? text('Could not read the reference video duration.', '无法读取参考视频时长。') : text('No reference video configured.', '该模板尚未配置参考视频。')}{refVideo && <button type="button" onClick={reference.retry}>{text('Retry', '重试')}</button>}</> : text('Credit settings didn’t load — the charge shows in My generations', '积分配置加载失败——实际扣费以「生成记录」为准')}</p>{!model && <p className="error">{text('No image-to-video model configured.', '尚未配置图生视频模型。')}</p>}{error && <p role="alert" className="error">{error}</p>}<div className="result-actions"><Link className="btn btn-outline" href="/activity/ai-tasks">{text('My generations', '生成记录')}</Link><Link className="btn btn-outline" href="/pricing">{text('Get credits', '购买积分')}</Link></div>
    {isGtaIntro && configsStatus === 'ready' && !model && <p className="gen-hint" role="status">{text('The site operator needs to enable a five-photo reference model for this series.', '请管理员为该系列启用支持五张照片的参考视频模型。')}</p>}
    {configs.debug_show_request_payload === 'true' && <div className="result-actions"><button type="button" className="btn btn-outline" style={{ fontSize: 12, opacity: .7 }} onClick={() => { if (debugOpen) { setDebugOpen(false); return; } setDebugPayload(JSON.stringify(buildPayload(images.slice(0, slotCount).filter(Boolean) as string[]), null, 2)); setDebugOpen(true); }}>{text('Debug: request payload', '调试：查看 Request 参数')}</button></div>}
    {configs.debug_show_request_payload === 'true' && debugOpen && <pre style={{ maxHeight: 260, overflow: 'auto', fontSize: 11, lineHeight: 1.5, background: 'rgba(127,127,127,.12)', padding: '8px 10px', borderRadius: 8, whiteSpace: 'pre-wrap', wordBreak: 'break-all', textAlign: 'left', margin: 0 }}>{debugPayload}</pre>}
    </div></div>;
  const starter = (
    <StarterPackDialog
      open={showStarterPack}
      onOpenChange={setShowStarterPack}
      costCredits={costCredits}
      balance={user?.credits?.remainingCredits ?? 0}
    />
  );
  // Image pre-flight warning dialog — must be defined before the embedded
  // early-return below, otherwise the embedded generator (landing pages)
  // never renders it and a rejected photo looks like a dead Generate button.
  const imageWarnDialog = (
    <Dialog open={imageWarnOpen} onOpenChange={setImageWarnOpen}>
      <DialogContent className="viral-dialog" style={{ maxWidth: 420 }}>
        <DialogDescription className="sr-only">{text('A photo needs a small tweak', '照片需要小小调整')}</DialogDescription>
        <DialogTitle>{text('A quick photo tweak', '照片需要小小调整')}</DialogTitle>
        <ul style={{ listStyle: 'none', margin: '12px 0 0', padding: 0, display: 'grid', gap: 10 }}>
          {imageIssues.map(({ slot, issues }) => issues.map((issue) => (
            <li key={`${slot}-${issue.kind}`} style={{ fontSize: 14, lineHeight: 1.55, background: 'rgba(239,68,68,.08)', border: '1px solid rgba(239,68,68,.25)', borderRadius: 10, padding: '10px 12px' }}>
              {issue.kind === 'too_small'
                ? text(`Photo ${slot} is too small (${issue.width}×${issue.height}) — try one of 300×300 or larger.`, `第 ${slot} 张照片太小啦（${issue.width}×${issue.height}），换张 300×300 以上的吧。`)
                : text(`Photo ${slot} is too stretched (ratio ${formatRatio(issue.width, issue.height)}) — keep it between 1:2.5 and 2.5:1.`, `第 ${slot} 张照片太长或太宽啦，比例调到 1:2.5 ~ 2.5:1 就好。`)}
            </li>
          )))}
        </ul>
        <p style={{ fontSize: 14, margin: '14px 0 0' }}>{text('Swap the photo and try again.', '换张照片再试试～')}</p>
        <button className="btn btn-primary" style={{ marginTop: 14, width: '100%' }} onClick={() => setImageWarnOpen(false)}>
          {text('Got it', '知道了')}
        </button>
      </DialogContent>
    </Dialog>
  );
  if (embedded) return <><div id="generator" className="viral-dialog viral-embed">{panel}</div>{starter}{imageWarnDialog}</>;
  return <><Dialog open={open} onOpenChange={onOpenChange}><DialogContent className="viral-dialog"><DialogDescription className="sr-only">{text('Create a video from your reference photos', '上传参考照片生成视频')}</DialogDescription>{panel}</DialogContent></Dialog>{starter}{imageWarnDialog}</>;
}
