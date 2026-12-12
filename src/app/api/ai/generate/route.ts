import { bobDuration, bobFamily } from '@/shared/blocks/waterfall-bob-haircut/template';
import { gtaIntroDuration, gtaIntroFamily, gtaIntroSlots } from '@/shared/blocks/gta-6-intro/templates';
import { envConfigs } from '@/config';
import { AIMediaType } from '@/extensions/ai';
import { getGtaIntroReferenceModels, getRelayModels, getTaskRelayModels, getFalReferenceModel, getFalWanReferenceModel, getHappyWanReferenceModel, isHappyWanReferenceEndpoint, getFalKlingV4ReferenceModel, getBaiduSeedanceModel, BAIDU_SEEDANCE_MODEL, FAL_KLING_REFERENCE_DEFAULT_MODEL, FAL_WAN_REFERENCE_DEFAULT_MODEL, FAL_KLING_V4_DEFAULT_MODEL } from '@/shared/lib/ai-models';
import { getAllConfigs } from '@/shared/models/config';
import { getUuid } from '@/shared/lib/hash';
import { canUse1080p } from '@/shared/lib/plan-entitlements';
import { getCookieFromHeader } from '@/shared/lib/cookie';
import { addShareFamily, SHARE_COOKIE } from '@/shared/lib/video-share';
import { prepareVideoShare, recordAttributedEvent, scheduleShareWork, sharingEnabled } from '@/shared/models/video-share';
import { respData, respErr } from '@/shared/lib/resp';
import { createAITask, NewAITask } from '@/shared/models/ai_task';
import { getRemainingCredits } from '@/shared/models/credit';
import { getUserInfo } from '@/shared/models/user';
import { getHappyWanReferenceSeconds } from '@/shared/services/happy-wan-reference';
import { getAIService } from '@/shared/services/ai';
import { getVideoGenerationCost, getOmniVideoCost, getFalReferenceVideoCost, getFalWanReferenceVideoCost, getFalKlingV4VideoCost, getHappyWanVideoCost } from '@/shared/lib/video-cost';

export async function POST(request: Request) {
  try {
    let { provider, mediaType, model, prompt, options, scene, family, expectedCredits } =
      await request.json();

    if (!provider || !mediaType || !model) {
      throw new Error('invalid params');
    }

    // Use the same canonical endpoint for model gating, billing and the queue URL.
    if (provider === 'fal' && (typeof model !== 'string' ||
      !model.split('/').every((part: string) => /^[a-z0-9_-][a-z0-9._-]*$/i.test(part)))) {
      throw new Error('Invalid fal model ID');
    }

    if (!prompt && !options) {
      throw new Error('prompt or options is required');
    }

    // fresh read: model gating, whitelist and billing keys must reflect admin
    // changes immediately (unstable_cache is per-isolate on Cloudflare)
    const configs = await getAllConfigs(true);
    const isHappyWan = provider === 'fal' && isHappyWanReferenceEndpoint(model);
    const aiService = await getAIService(configs);
    // per-family model gating (server-side enforcement of the admin
    // multi-select in 业务素材): when the family has a non-empty checked list,
    // the requested model must be in it — blocks bypassing the dialog filter.
    // Unset/empty list = allow all (same fallback as the dialog).
    const familyId = typeof family === 'string' && /^[a-z0-9_]{1,64}$/.test(family) ? family : '';
    if (familyId === 'elf_on_the_shelf_ai' &&
      (!Array.isArray(options?.image_input) || options.image_input.length !== 1)) {
      throw new Error('Elf on the Shelf AI requires one portrait');
    }
    if (familyId === bobFamily) {
      if (mediaType !== AIMediaType.VIDEO || !Array.isArray(options?.image_input) ||
          options.image_input.length !== 1 || !options.image_input[0]) {
        throw new Error('Waterfall Bob Haircut requires one portrait');
      }
      if (Number(options.duration) !== bobDuration) {
        throw new Error('Waterfall Bob Haircut requires a five-second video');
      }
      if (scene === 'video-to-video' || options.video_input?.length) {
        const reference = configs[`viral_family_reference_video_${bobFamily}`]?.trim();
        if (!reference || !Array.isArray(options.video_input) ||
            options.video_input.length !== 1 || options.video_input[0] !== reference) {
          throw new Error('Select the configured Waterfall Bob Haircut reference video');
        }
      }
    }
    if (familyId === gtaIntroFamily) {
      if (mediaType !== AIMediaType.VIDEO || scene !== 'video-to-video' ||
        !getGtaIntroReferenceModels(configs).some((item) => item.provider === provider && item.value === model)) {
        throw new Error('Select a GTA 6 Intro reference-video model');
      }
      if (!Array.isArray(options?.image_input) || options.image_input.length !== gtaIntroSlots) {
        throw new Error('GTA 6 Intro requires five reference photos');
      }
      if (Number(options.duration) !== gtaIntroDuration) {
        throw new Error('GTA 6 Intro uses an 11-second output');
      }
      const referenceVideo = configs[`viral_family_reference_video_${gtaIntroFamily}`]?.trim();
      if (!referenceVideo || !Array.isArray(options.video_input) ||
          options.video_input.length !== 1 || options.video_input[0] !== referenceVideo) {
        throw new Error('Select the configured GTA 6 Intro reference video');
      }
    }
    if (familyId) {
      let familyAllowed: string[] = [];
      const allowedRaw = configs[`viral_family_models_${familyId}`];
      if (allowedRaw) {
        try {
          const parsed = JSON.parse(allowedRaw);
          if (Array.isArray(parsed)) familyAllowed = parsed.filter((x: unknown) => typeof x === 'string');
        } catch { /* malformed list → treat as unset */ }
      }
      if (familyAllowed.length > 0 && !familyAllowed.includes(model)) {
        throw new Error('model is not allowed for this template family');
      }
    }
    if (provider === 'media-relay') {
      if (mediaType !== AIMediaType.IMAGE && mediaType !== AIMediaType.VIDEO) {
        throw new Error('unsupported relay media type');
      }
      const configured = getRelayModels(configs, mediaType);
      if (!configured.some((item) => item.value === model && item.scenes.includes(scene))) {
        throw new Error('model or scene is not configured');
      }
      const images = options?.image_input;
      const requiresImage = scene === 'image-to-image' || scene === 'image-to-video';
      const supportsReferenceImages = mediaType === AIMediaType.VIDEO && model === 'grok-imagine-video-1.5' && scene === 'image-to-video';
      const validImageCount = supportsReferenceImages
        ? Array.isArray(images) && images.length >= 1 && images.length <= 7
        : Array.isArray(images) && images.length === 1;
      if (requiresImage && !validImageCount) {
        throw new Error(
          supportsReferenceImages
            ? 'Please provide between one and seven reference images for the relay'
            : 'Please provide exactly one reference image for the relay'
        );
      }
      if (requiresImage) {
        const allowedOrigins = [configs.r2_domain, configs.s3_domain, configs.r2_endpoint, configs.s3_endpoint]
          .filter(Boolean).map((url) => new URL(url).origin);
        for (const imageUrl of images) {
          const image = new URL(imageUrl);
          if (image.protocol !== 'https:' || image.username || image.password || !allowedOrigins.includes(image.origin)) {
            throw new Error('Reference image must come from the configured HTTPS storage domain');
          }
        }
      }
      options = {
        ...(requiresImage ? { image_input: images } : {}),
        ...(mediaType === AIMediaType.VIDEO
          ? {
              duration: options?.duration,
              aspect_ratio: options?.aspect_ratio,
              resolution: options?.resolution,
            }
          : {}),
      };
    } else if (provider === 'task-relay') {
      if (mediaType !== AIMediaType.VIDEO) {
        throw new Error('task relay only supports video generation');
      }
      const configured = getTaskRelayModels(configs, 'video');
      if (!configured.some((item) => item.value === model && item.scenes.includes(scene))) {
        throw new Error('model or scene is not configured');
      }
      const images = options?.image_input;
      if (!Array.isArray(images) || images.length < 1 || images.length > 9) {
        throw new Error('Please provide between one and nine reference images');
      }
      // reference materials must be publicly reachable: user uploads come from
      // our storage domain; the motion reference video comes from our own site
      const storageOrigins = [configs.r2_domain, configs.s3_domain, configs.r2_endpoint, configs.s3_endpoint]
        .filter(Boolean).map((url: string) => new URL(url).origin);
      const allowedOrigins = [...storageOrigins, new URL(envConfigs.app_url).origin];
      const validateUrl = (rawUrl: string) => {
        const parsed = new URL(rawUrl);
        if (parsed.protocol !== 'https:' || parsed.username || parsed.password || !allowedOrigins.includes(parsed.origin)) {
          throw new Error('Reference material must come from a configured HTTPS domain');
        }
      };
      for (const imageUrl of images) validateUrl(imageUrl);
      const videos = options?.video_input;
      if (videos !== undefined && videos !== null) {
        if (!Array.isArray(videos) || videos.length < 1 || videos.length > 3) {
          throw new Error('Please provide up to three reference videos');
        }
        for (const videoUrl of videos) validateUrl(videoUrl);
      }
      // driving audio is a MiniMax-H3 capability (≤3 clips, 2-15s each; audio
      // cannot be the only reference — the image check above already enforces
      // at least one image). One admin-uploaded file for now.
      const isMinimaxModel = model === 'MiniMax-H3';
      const audios = options?.audio_input;
      if (audios !== undefined && audios !== null) {
        if (!isMinimaxModel) {
          throw new Error('Reference audio is only supported for MiniMax-H3');
        }
        if (!Array.isArray(audios) || audios.length < 1 || audios.length > 3) {
          throw new Error('Please provide up to three reference audio files');
        }
        for (const audioUrl of audios) validateUrl(audioUrl);
      }
      // gemini-omni models only accept 16:9 / 9:16 / auto
      const isOmniModel = model.toLowerCase().startsWith('gemini-omni');
      if (isOmniModel && options?.aspect_ratio && !['16:9', '9:16', 'auto'].includes(options.aspect_ratio)) {
        throw new Error('This model only supports 16:9, 9:16 or auto aspect ratio');
      }
      options = {
        image_input: images,
        // gemini-omni upstream rejects ANY video reference (verified 2026-10:
        // even clean self-produced clips fail with 400 invalid argument) —
        // drop the videos for Omni; other task-relay models receive whatever
        // the client sent (the client only includes the family reference
        // video when the admin configured one in 业务素材)
        ...(!isOmniModel && Array.isArray(videos) && videos.length ? { video_input: videos } : {}),
        ...(isMinimaxModel && Array.isArray(audios) && audios.length ? { audio_input: audios } : {}),
        duration: options?.duration,
        aspect_ratio: options?.aspect_ratio,
        resolution: options?.resolution,
      };
    } else if (
      (provider === 'fal' || provider === 'baidu') &&
      model === (configs.fal_kling_reference_model?.trim() || FAL_KLING_REFERENCE_DEFAULT_MODEL)
    ) {
      // Kling O3 Pro Reference V2V — dedicated whitelist so the generic fal
      // image-to-video flow is untouched. Admin switch gates the model; the
      // source switch (baidu_kling_source) picks the channel. Baidu Cloud
      // kling only supports 3-8s 16:9/9:16 1080P MP4/MOV reference videos
      // (enforced upstream; our family reference clips must comply).
      const configured = getFalReferenceModel(configs);
      if (!configured || configured.value !== model) {
        throw new Error('model is not configured');
      }
      if (mediaType !== AIMediaType.VIDEO || scene !== 'video-to-video') {
        throw new Error('Kling O3 Pro Reference only supports video-to-video');
      }

      const storageOrigins = [configs.r2_domain, configs.s3_domain, configs.r2_endpoint, configs.s3_endpoint]
        .filter(Boolean).map((url: string) => new URL(url).origin);
      const allowedOrigins = [...storageOrigins, new URL(envConfigs.app_url).origin];
      const validateUrl = (rawUrl: string) => {
        const parsed = new URL(rawUrl);
        if (parsed.protocol !== 'https:' || parsed.username || parsed.password || !allowedOrigins.includes(parsed.origin)) {
          throw new Error('Reference material must come from a configured HTTPS domain');
        }
      };

      const videos = options?.video_input;
      if (!Array.isArray(videos) || videos.length !== 1 || typeof videos[0] !== 'string') {
        throw new Error('Please provide exactly one reference video for Kling O3 Pro Reference');
      }
      validateUrl(videos[0]);

      const images = options?.image_input;
      if (images !== undefined && images !== null) {
        if (!Array.isArray(images) || images.length < 1 || images.length > 4) {
          throw new Error('Please provide between one and four reference images');
        }
        for (const imageUrl of images) validateUrl(imageUrl);
      }

      const duration = Number(options?.duration);
      if (!Number.isInteger(duration) || duration < 3 || duration > 15) {
        throw new Error('Duration must be a whole number between 3 and 15 seconds');
      }
      // Baidu Cloud kling: the reference-video channel only supports 3~8s
      // output — reject longer tiers here with a clear message instead of a
      // cryptic upstream failure after the element task was created.
      if (provider === 'baidu' && duration > 8) {
        throw new Error('Baidu Cloud Kling only supports durations of 3 to 8 seconds');
      }
      if (options?.aspect_ratio && !['auto', '16:9', '9:16', '1:1'].includes(options.aspect_ratio)) {
        throw new Error('Aspect ratio must be auto, 16:9, 9:16 or 1:1');
      }

      options = {
        video_input: videos,
        ...(Array.isArray(images) && images.length ? { image_input: images } : {}),
        duration,
        aspect_ratio: options?.aspect_ratio || 'auto',
        keep_audio: options?.keep_audio !== false,
      };
    } else if (
      isHappyWan || ((provider === 'fal' || provider === 'baidu') &&
      model === (configs.fal_wan_reference_model?.trim() || FAL_WAN_REFERENCE_DEFAULT_MODEL))
    ) {
      const configured = isHappyWan ? getHappyWanReferenceModel(configs) : getFalWanReferenceModel(configs);
      if (!configured || configured.value !== model) {
        throw new Error('model is not configured');
      }
      if (mediaType !== AIMediaType.VIDEO || scene !== 'video-to-video') {
        throw new Error(`${configured.label} only supports video-to-video`);
      }

      const storageOrigins = [configs.r2_domain, configs.s3_domain, configs.r2_endpoint, configs.s3_endpoint]
        .filter(Boolean).map((url) => new URL(url).origin);
      const allowedOrigins = [...storageOrigins, new URL(envConfigs.app_url).origin];
      const validateUrl = (rawUrl: string) => {
        const parsed = new URL(rawUrl);
        if (parsed.protocol !== 'https:' || parsed.username || parsed.password || !allowedOrigins.includes(parsed.origin)) {
          throw new Error('Reference material must come from a configured HTTPS domain');
        }
      };

      const videos = options?.video_input;
      if (!Array.isArray(videos) || videos.length !== 1 || typeof videos[0] !== 'string') {
        throw new Error(`Please provide exactly one reference video for ${configured.label}`);
      }
      validateUrl(videos[0]);

      const images = options?.image_input;
      if (images !== undefined && images !== null) {
        if (!Array.isArray(images) || images.length < 1 || images.length > 10) {
          throw new Error('Please provide between one and ten reference images');
        }
        for (const imageUrl of images) validateUrl(imageUrl);
      }

      // reference audio (admin-uploaded family audio track) guides the
      // generated soundtrack; up to 5 clips totaling 15 seconds upstream
      const audios = options?.audio_input;
      if (audios !== undefined && audios !== null) {
        if (!Array.isArray(audios) || audios.length < 1 || audios.length > 5) {
          throw new Error('Please provide up to five reference audio files');
        }
        for (const audioUrl of audios) validateUrl(audioUrl);
      }

      const duration = Number(options?.duration);
      // Wan 3.0 remains capped at 15s in ViralReel, even though the upstream
      // endpoint supports longer durations.
      const maxDuration = isHappyWan ? 30 : 15;
      if (!Number.isInteger(duration) || duration < 2 || duration > maxDuration) {
        throw new Error(`Duration must be a whole number between 2 and ${maxDuration} seconds`);
      }
      if (options?.aspect_ratio && !['adaptive', '16:9', '4:3', '1:1', '3:4', '9:16'].includes(options.aspect_ratio)) {
        throw new Error('Aspect ratio must be adaptive, 16:9, 4:3, 1:1, 3:4 or 9:16');
      }
      if (options?.resolution && !['480p', '720p', '1080p'].includes(options.resolution)) {
        throw new Error('Resolution must be 480p, 720p or 1080p');
      }

      options = {
        video_input: videos,
        ...(Array.isArray(images) && images.length ? { image_input: images } : {}),
        ...(Array.isArray(audios) && audios.length ? { audio_input: audios } : {}),
        duration,
        aspect_ratio: options?.aspect_ratio || 'adaptive',
        resolution: options?.resolution || '720p',
        audio: options?.audio !== false,
      };
    } else if (
      provider === 'fal' &&
      model === (configs.fal_kling_v4_model?.trim() || FAL_KLING_V4_DEFAULT_MODEL)
    ) {
      // Kling v4 Reference-to-Video (fal channel only) — dedicated whitelist
      // so the generic fal image-to-video flow is untouched. Admin switch
      // gates the model. Upstream: 3-30s integer duration, 720p/1080p only,
      // aspect_ratio auto/16:9/9:16/1:1/21:9, up to 10 reference images and
      // up to 5 reference videos; we keep the family convention of exactly
      // one motion video and a 15s output cap. Audio is generated natively —
      // the schema has no audio switch, so no audio options are forwarded.
      const configured = getFalKlingV4ReferenceModel(configs);
      if (!configured || configured.value !== model) {
        throw new Error('model is not configured');
      }
      if (mediaType !== AIMediaType.VIDEO || scene !== 'video-to-video') {
        throw new Error('Kling v4 Reference only supports video-to-video');
      }

      const storageOrigins = [configs.r2_domain, configs.s3_domain, configs.r2_endpoint, configs.s3_endpoint]
        .filter(Boolean).map((url) => new URL(url).origin);
      const allowedOrigins = [...storageOrigins, new URL(envConfigs.app_url).origin];
      const validateUrl = (rawUrl: string) => {
        const parsed = new URL(rawUrl);
        if (parsed.protocol !== 'https:' || parsed.username || parsed.password || !allowedOrigins.includes(parsed.origin)) {
          throw new Error('Reference material must come from a configured HTTPS domain');
        }
      };

      const videos = options?.video_input;
      if (!Array.isArray(videos) || videos.length !== 1 || typeof videos[0] !== 'string') {
        throw new Error('Please provide exactly one reference video for Kling v4 Reference');
      }
      validateUrl(videos[0]);

      const images = options?.image_input;
      if (images !== undefined && images !== null) {
        if (!Array.isArray(images) || images.length < 1 || images.length > 10) {
          throw new Error('Please provide between one and ten reference images');
        }
        for (const imageUrl of images) validateUrl(imageUrl);
      }

      // Kling v4 supports 3-30s; ViralReel exposes the full upstream range.
      const duration = Number(options?.duration);
      if (!Number.isInteger(duration) || duration < 3 || duration > 30) {
        throw new Error('Duration must be a whole number between 3 and 30 seconds');
      }
      if (options?.aspect_ratio && !['auto', '16:9', '9:16', '1:1'].includes(options.aspect_ratio)) {
        throw new Error('Aspect ratio must be auto, 16:9, 9:16 or 1:1');
      }
      if (options?.resolution && !['720p', '1080p'].includes(options.resolution)) {
        throw new Error('Resolution must be 720p or 1080p');
      }

      options = {
        video_input: videos,
        ...(Array.isArray(images) && images.length ? { image_input: images } : {}),
        duration,
        aspect_ratio: options?.aspect_ratio || 'auto',
        resolution: options?.resolution || '720p',
      };
    } else if (provider === 'baidu' && model === BAIDU_SEEDANCE_MODEL) {
      // Baidu Cloud Seedance 2.5 — net-new video-to-video model, same
      // reference-material contract as the Wan reference flow (one family
      // motion video + user photos). Billed with the Wan per-second formula
      // so user-side credits stay unchanged.
      const configured = getBaiduSeedanceModel(configs);
      if (!configured) {
        throw new Error('model is not configured');
      }
      if (mediaType !== AIMediaType.VIDEO || scene !== 'video-to-video') {
        throw new Error('Seedance 2.5 only supports video-to-video');
      }

      const storageOrigins = [configs.r2_domain, configs.s3_domain, configs.r2_endpoint, configs.s3_endpoint]
        .filter(Boolean).map((url) => new URL(url).origin);
      const allowedOrigins = [...storageOrigins, new URL(envConfigs.app_url).origin];
      const validateUrl = (rawUrl: string) => {
        const parsed = new URL(rawUrl);
        if (parsed.protocol !== 'https:' || parsed.username || parsed.password || !allowedOrigins.includes(parsed.origin)) {
          throw new Error('Reference material must come from a configured HTTPS domain');
        }
      };

      const videos = options?.video_input;
      if (!Array.isArray(videos) || videos.length !== 1 || typeof videos[0] !== 'string') {
        throw new Error('Please provide exactly one reference video for Seedance 2.5');
      }
      validateUrl(videos[0]);

      const images = options?.image_input;
      if (images !== undefined && images !== null) {
        if (!Array.isArray(images) || images.length < 1 || images.length > 10) {
          throw new Error('Please provide between one and ten reference images');
        }
        for (const imageUrl of images) validateUrl(imageUrl);
      }

      // Seedance 2.5 supports 2-30s in the configured gateway.
      const duration = Number(options?.duration);
      if (!Number.isInteger(duration) || duration < 2 || duration > 30) {
        throw new Error('Duration must be a whole number between 2 and 30 seconds');
      }
      if (options?.aspect_ratio && !['adaptive', '16:9', '4:3', '1:1', '3:4', '9:16'].includes(options.aspect_ratio)) {
        throw new Error('Aspect ratio must be adaptive, 16:9, 4:3, 1:1, 3:4 or 9:16');
      }
      if (options?.resolution && !['480p', '720p', '1080p'].includes(options.resolution)) {
        throw new Error('Resolution must be 480p, 720p or 1080p');
      }

      options = {
        video_input: videos,
        ...(Array.isArray(images) && images.length ? { image_input: images } : {}),
        duration,
        aspect_ratio: options?.aspect_ratio || 'adaptive',
        // kept for billing parity with the Wan formula; not sent upstream
        resolution: options?.resolution || '720p',
      };
    }

    // Product duration policy: Happy-Wan, Kling v4 and Seedance 2.5 may exceed 15s.
    // Keep this server-side guard in addition to the dialog options so crafted
    // requests cannot bypass the per-model limit.
    if (mediaType === AIMediaType.VIDEO && options?.duration !== undefined && options?.duration !== null) {
      const requestedDuration = Number(options.duration);
      const canUseLongDuration = isHappyWan ||
        (provider === 'fal' && model === (configs.fal_kling_v4_model?.trim() || FAL_KLING_V4_DEFAULT_MODEL)) ||
        (provider === 'baidu' && model === BAIDU_SEEDANCE_MODEL);
      if (!canUseLongDuration && Number.isFinite(requestedDuration) && requestedDuration > 15) {
        throw new Error('This model supports video durations up to 15 seconds');
      }
    }

    // check generate type
    if (!aiService.getMediaTypes().includes(mediaType)) {
      throw new Error('invalid mediaType');
    }

    // check ai provider
    const aiProvider = aiService.getProvider(provider);
    if (!aiProvider) {
      throw new Error('invalid provider');
    }

    // get current user
    const user = await getUserInfo();
    if (!user) {
      throw new Error('no auth, please sign in');
    }

    // starter-tier / unpaid users are capped at 480p/720p export (MiniMax 2K
    // is its 1080p tier and is capped the same way)
    if (['1080p', '2K'].includes(String(options?.resolution || '')) && !(await canUse1080p(user.id))) {
      throw new Error(
        '1080p export is available on the Popular plan and above — your current plan supports 480p and 720p. Upgrade to Popular to unlock 1080p.'
      );
    }

    // todo: get cost credits from settings
    let costCredits = 2;

    if (mediaType === AIMediaType.IMAGE) {
      // generate image
      if (scene === 'image-to-image') {
        costCredits = 4;
      } else if (scene === 'text-to-image') {
        costCredits = 2;
      } else {
        throw new Error('invalid scene');
      }
    } else if (mediaType === AIMediaType.VIDEO) {
      // generate video
      if (scene === 'text-to-video') {
        costCredits = 6;
      } else if (scene === 'image-to-video') {
        // gemini-omni-* models: free duration 3-10s billed per-second at the
        // configured 8s-tier unit price; MiniMax-H3 768P/2K bill at 720p/1080p tiers
        const isOmniModel = provider === 'task-relay' && model.toLowerCase().startsWith('gemini-omni');
        costCredits = isOmniModel
          ? getOmniVideoCost(options?.resolution, options?.duration, configs)
          : getVideoGenerationCost(
              ({ '768P': '720p', '2K': '1080p' } as Record<string, string>)[options?.resolution] ?? options?.resolution,
              options?.duration,
              configs
            );
        options = { ...options, resolution: options?.resolution ?? '720p', duration: Number(options?.duration ?? 8) };
      } else if (isHappyWan) {
        const referenceSeconds = await getHappyWanReferenceSeconds(configs, familyId, options.video_input[0]);
        costCredits = getHappyWanVideoCost(options.resolution, options.duration, referenceSeconds, configs);
        if (costCredits !== expectedCredits) {
          throw new Error('The Happy-Wan price has changed. Reload the generator for the current price.');
        }
        options = { ...options, reference_seconds: referenceSeconds };
      } else if (scene === 'video-to-video') {
        // Kling O3 Pro Reference bills per output second (admin-configured
        // credits/s); Wan 3.0 Reference and Baidu Seedance 2.5 also bill per
        // output second by resolution tier (the reference video is not
        // charged to users); other video-to-video models keep the flat price
        const isFalReference =
          (provider === 'fal' || provider === 'baidu') &&
          model === (configs.fal_kling_reference_model?.trim() || FAL_KLING_REFERENCE_DEFAULT_MODEL);
        const isFalWanReference =
          (provider === 'fal' || provider === 'baidu') &&
          model === (configs.fal_wan_reference_model?.trim() || FAL_WAN_REFERENCE_DEFAULT_MODEL);
        const isFalKlingV4 =
          provider === 'fal' &&
          model === (configs.fal_kling_v4_model?.trim() || FAL_KLING_V4_DEFAULT_MODEL);
        const isBaiduSeedance = provider === 'baidu' && model === BAIDU_SEEDANCE_MODEL;
        costCredits = isFalReference
          ? getFalReferenceVideoCost(options?.duration, configs)
          : isFalKlingV4
            ? getFalKlingV4VideoCost(options?.resolution, options?.duration, configs)
            : isFalWanReference || isBaiduSeedance
              ? getFalWanReferenceVideoCost(options?.resolution, options?.duration, configs)
              : 10;
      } else {
        throw new Error('invalid scene');
      }
    } else if (mediaType === AIMediaType.MUSIC) {
      // generate music
      costCredits = 10;
      scene = 'text-to-music';
    } else {
      throw new Error('invalid mediaType');
    }

    // check credits
    const remainingCredits = await getRemainingCredits(user.id);
    if (remainingCredits < costCredits) {
      throw new Error('insufficient credits');
    }

    const callbackUrl = `${envConfigs.app_url}/api/ai/notify/${provider}`;

    const params: any = {
      mediaType,
      model,
      prompt,
      callbackUrl,
      options,
    };

    // generate content
    const result = await aiProvider.generate({ params });
    if (!result?.taskId) {
      throw new Error(
        `ai generate failed, mediaType: ${mediaType}, provider: ${provider}, model: ${model}`
      );
    }

    // create ai task
    const newAITask: NewAITask = {
      id: getUuid(),
      userId: user.id,
      mediaType,
      provider,
      model,
      prompt,
      scene,
      options: options ? JSON.stringify(options) : null,
      status: result.taskStatus,
      costCredits,
      taskId: result.taskId,
      taskInfo: result.taskInfo ? JSON.stringify(result.taskInfo) : null,
      taskResult: result.taskResult ? JSON.stringify(result.taskResult) : null,
    };
    const savedTask = mediaType === AIMediaType.VIDEO && familyId && sharingEnabled()
      ? { ...newAITask, options: addShareFamily(newAITask.options ?? null, familyId) }
      : newAITask;
    await createAITask(savedTask);

    if (mediaType === AIMediaType.VIDEO) {
      const source = getCookieFromHeader(request.headers.get('cookie'), SHARE_COOKIE);
      if (source) {
        await scheduleShareWork(() => recordAttributedEvent(source, 'generate_from_share', newAITask.id, user.id, costCredits));
      }
      if (familyId && savedTask.status === 'success') {
        await scheduleShareWork(() => prepareVideoShare({ ...savedTask, options: savedTask.options ?? null }));
      }
    }

    return respData(newAITask);
  } catch (e: any) {
    console.log('generate failed', e);
    return respErr(e.message);
  }
}
