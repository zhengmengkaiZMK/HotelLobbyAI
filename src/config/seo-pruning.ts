/**
 * SEO content pruning — generated 2026-11-20, review before changing.
 *
 * Why this exists: between 2026-10-24 and 2026-11-10 Google indexed 971 of our
 * URLs, then removed 695 of them. The Coverage report shows 718 URLs sitting in
 * "Crawled - currently not indexed", which is a quality verdict, not a crawl
 * error. Root cause: ~720 unique URLs, most of them keyword variants of the same
 * template landing page with 57-87% duplicated body copy.
 *
 * Disposition rules (derived from Search Console, 2026-10-15 .. 2026-11-19):
 *   - keep   : core pages, blog, the 27 series hubs, and any page with a real click
 *   - 301    : the page had impressions but no clicks -> consolidate into its hub
 *   - 410    : the page never received a single impression -> remove it
 *
 * Do not add long-tail pages that only swap the keyword. Every new thin page
 * restarts the same quality evaluation that emptied the index.
 *
 * Regeneration is deliberate, not automatic: edit the lists below by hand.
 * To rescue a page, move its slug out of SEO_GONE_SLUGS / SEO_REDIRECTS.
 */

/** Removed for good. Never received an impression in 36 days of Search Console. */
export const SEO_GONE_SLUGS: readonly string[] = [
    'alors-on-danse-ai-generator','alors-on-danse-ai-label','alors-on-danse-best','alors-on-danse-capcut',
    'alors-on-danse-chatgpt','alors-on-danse-free','alors-on-danse-from-photo','alors-on-danse-generator',
    'alors-on-danse-kling','alors-on-danse-makeviral','alors-on-danse-no-watermark','alors-on-danse-online',
    'alors-on-danse-original','alors-on-danse-pets','alors-on-danse-photo-order','alors-on-danse-prompt',
    'alors-on-danse-seedance','alors-on-danse-song','alors-on-danse-sound','alors-on-danse-video',
    'alors-on-danse-with-friends','ba-ba-ba-ai-label','ba-ba-ba-best','ba-ba-ba-chatgpt',
    'ba-ba-ba-dance-template','ba-ba-ba-dance-without-capcut','ba-ba-ba-free','ba-ba-ba-friends',
    'ba-ba-ba-from-photo','ba-ba-ba-instagram','ba-ba-ba-mp4','ba-ba-ba-no-watermark',
    'ba-ba-ba-online','ba-ba-ba-price','ba-ba-ba-prompt','ba-ba-ba-sound',
    'ba-ba-ba-youtube-shorts','bailando-con-santa','bby-wow-ai-dance','bby-wow-ai-label',
    'bby-wow-best','bby-wow-chatgpt','bby-wow-free','bby-wow-instagram',
    'bby-wow-mp4','bby-wow-no-watermark','bby-wow-online','bby-wow-price',
    'bby-wow-prompt','bby-wow-sound','bby-wow-tiktok','bby-wow-youtube-shorts',
    'bicep-heart-7-seconds','bicep-heart-ai-free','bicep-heart-cat','bicep-heart-free',
    'bicep-heart-online','bicep-heart-photo-tips','bicep-heart-sleeper-build','bicep-heart-vs-overhead-heart',
    'bicep-heart-without-capcut','bigxthaplug-give-it-all-ai','bulin-47-chatgpt','bulin-47-dance',
    'bulin-47-free','bulin-47-no-watermark','bulin-47-sound','bulin-47-tiktok',
    'catrin-ai','catrina-day-of-the-dead-pet','catrina-makeup-vs-ai','charlie-brown-christmas-1965',
    'charlie-brown-christmas-ai-label','charlie-brown-christmas-best','charlie-brown-christmas-capcut','charlie-brown-christmas-chatgpt',
    'charlie-brown-christmas-filter-effect','charlie-brown-christmas-free','charlie-brown-christmas-instagram','charlie-brown-christmas-kling',
    'charlie-brown-christmas-mp4','charlie-brown-christmas-no-watermark','charlie-brown-christmas-online','charlie-brown-christmas-pets',
    'charlie-brown-christmas-prompt','charlie-brown-christmas-seedance','charlie-brown-christmas-song','charlie-brown-christmas-sound',
    'charlie-brown-christmas-template','charlie-brown-christmas-tiktok','charlie-brown-christmas-with-friends','charlie-brown-christmas-youtube-shorts',
    'chatgpt-tiny-desk-outstanding','dance-with-santa-ai','dance-with-santa-ai-video','dance-with-santa-capcut',
    'dance-with-santa-claus','dance-with-santa-free','dance-with-santa-generator','dance-with-santa-kids',
    'dance-with-santa-meme','dance-with-santa-song','dance-with-santa-template','dance-with-santa-tiktok',
    'dime-dime-baby-generator','dime-dime-baby-original','dime-dime-baby-without-capcut','fancy-cafe-ai-label',
    'fancy-cafe-first-time','fancy-cafe-free','fancy-cafe-from-photo','fancy-cafe-instagram',
    'fancy-cafe-mp4','fancy-cafe-no-watermark','fancy-cafe-online','fancy-cafe-trend',
    'fancy-cafe-with-friend','fancy-cafe-without-capcut','fancy-cafe-without-kling','fancy-cafe-youtube-shorts',
    'first-time-in-a-fancy-cafe-ai','gangstas-paradise-ai-label','gangstas-paradise-best','gangstas-paradise-capcut',
    'gangstas-paradise-chatgpt','gangstas-paradise-free','gangstas-paradise-friends','gangstas-paradise-from-photo',
    'gangstas-paradise-how-long','gangstas-paradise-how-to','gangstas-paradise-instagram','gangstas-paradise-kling',
    'gangstas-paradise-make','gangstas-paradise-mp4','gangstas-paradise-no-watermark','gangstas-paradise-online',
    'gangstas-paradise-original','gangstas-paradise-price','gangstas-paradise-prompt','gangstas-paradise-sound',
    'gangstas-paradise-without-capcut','gangstas-paradise-youtube-shorts','give-it-all-ai-generator','give-it-all-to-me-ai',
    'grandpa-dinner-ai-label','grandpa-dinner-best','grandpa-dinner-capcut','grandpa-dinner-chatgpt',
    'grandpa-dinner-free','grandpa-dinner-from-photo','grandpa-dinner-how-long','grandpa-dinner-how-to',
    'grandpa-dinner-instagram','grandpa-dinner-kling','grandpa-dinner-make','grandpa-dinner-mp4',
    'grandpa-dinner-no-watermark','grandpa-dinner-online','grandpa-dinner-original','grandpa-dinner-price',
    'grandpa-dinner-prompt','grandpa-dinner-sound','grandpa-dinner-without-capcut','grandpa-dinner-youtube-shorts',
    'hit-the-road-dude-ai-label','hit-the-road-dude-best','hit-the-road-dude-chatgpt','hit-the-road-dude-free',
    'hit-the-road-dude-from-photo','hit-the-road-dude-kling','hit-the-road-dude-mp4','hit-the-road-dude-no-watermark',
    'hit-the-road-dude-online','hit-the-road-dude-price','hit-the-road-dude-prompt','hit-the-road-dude-sound',
    'hit-the-road-dude-tiktok','hit-the-road-dude-without-capcut','hotel-lobby-chatgpt','hotel-lobby-free',
    'hotel-lobby-how-to','hotel-lobby-price','never-let-her-pay-12-seconds','never-let-her-pay-best',
    'never-let-her-pay-capcut','never-let-her-pay-chatgpt','never-let-her-pay-free','never-let-her-pay-from-photo',
    'never-let-her-pay-how-to','never-let-her-pay-instagram','never-let-her-pay-mushroom-cut','never-let-her-pay-no-watermark',
    'never-let-her-pay-original','never-let-her-pay-part-2','never-let-her-pay-pov','never-let-her-pay-price',
    'never-let-her-pay-prompt','never-let-her-pay-sora','never-let-her-pay-sound','never-let-her-pay-tiktok',
    'never-let-her-pay-waiter','never-let-her-pay-without-capcut','never-let-her-pay-youtube-shorts','nostalgia-ai',
    'nostalgia-ai-label','nostalgia-chatgpt','nostalgia-free','nostalgia-from-photo',
    'nostalgia-instagram','nostalgia-mp4','nostalgia-no-watermark','nostalgia-price',
    'nostalgia-prompt','nostalgia-sound','nostalgia-template','nostalgia-trend',
    'nostalgia-without-capcut','nostalgia-youtube-shorts','peanuts-christmas-filter','pedra-do-sal-chatgpt',
    'pedra-do-sal-free','pedra-do-sal-from-photo','pedra-do-sal-how-to','pedra-do-sal-no-watermark',
    'pedra-do-sal-sound','pimpwalk-ai-label','pimpwalk-best','pimpwalk-chatgpt',
    'pimpwalk-friends','pimpwalk-from-photo','pimpwalk-instagram','pimpwalk-kling',
    'pimpwalk-make','pimpwalk-mp4','pimpwalk-no-watermark','pimpwalk-online',
    'pimpwalk-price','pimpwalk-prompt','pimpwalk-sound','pimpwalk-youtube-shorts',
    'santa-dance-trend','sasha-la-catrina-best','sasha-la-catrina-free','sasha-la-catrina-instagram',
    'sasha-la-catrina-kling','sasha-la-catrina-no-watermark','sasha-la-catrina-original','sasha-la-catrina-pets',
    'sasha-la-catrina-seedance','sasha-la-catrina-template','seu-ze-pedra-do-sal','sports-fan-tiny-desk-outstanding',
    'state-property-hit-the-road-dude','tiny-desk-outstanding-birthday','tiny-desk-outstanding-capcut-hh','tiny-desk-outstanding-fan-parody',
    'tiny-desk-outstanding-five-person-band','tiny-desk-outstanding-group-photo','tiny-desk-outstanding-instagram','tiny-desk-outstanding-no-watermark',
    'tiny-desk-outstanding-office','tiny-desk-outstanding-one-photo','tiny-desk-outstanding-original','tiny-desk-outstanding-pets',
    'tiny-desk-outstanding-seedance','tiny-desk-outstanding-sound-in-video','tiny-desk-outstanding-tiktok','tiny-desk-outstanding-without-kling',
    'tiny-desk-outstanding-without-seedance','vossi-bop-ai-label','vossi-bop-best','vossi-bop-capcut',
    'vossi-bop-chatgpt','vossi-bop-free','vossi-bop-from-photo','vossi-bop-how-long',
    'vossi-bop-how-to','vossi-bop-instagram','vossi-bop-kling','vossi-bop-make',
    'vossi-bop-mp4','vossi-bop-no-watermark','vossi-bop-online','vossi-bop-original',
    'vossi-bop-price','vossi-bop-prompt','vossi-bop-sound','vossi-bop-without-capcut',
    'vossi-bop-youtube-shorts','wassup-in-a-minute-all-black','wassup-in-a-minute-angles','wassup-in-a-minute-atlas-cloud',
    'wassup-in-a-minute-best','wassup-in-a-minute-four-photos','wassup-in-a-minute-from-photo','wassup-in-a-minute-heavyweight',
    'wassup-in-a-minute-how-to','wassup-in-a-minute-jersey-look','wassup-in-a-minute-keep-outfit','wassup-in-a-minute-kling',
    'wassup-in-a-minute-money-fan','wassup-in-a-minute-no-watermark','wassup-in-a-minute-puffer','wassup-in-a-minute-sceneflare',
    'wassup-in-a-minute-seedance','wassup-in-a-minute-sway','wassup-in-a-minute-tryh3','wassup-in-a-minute-viralremake',
    'wassup-in-a-minute-without-kling','wassup-in-a-minute-without-seedance','what-happened-at-pimpwalk-entrance','where-is-pimpwalk-entrance-located',
    'window-peeper-ai-label','window-peeper-best','window-peeper-capcut','window-peeper-chatgpt',
    'window-peeper-free','window-peeper-from-photo','window-peeper-how-long','window-peeper-how-to',
    'window-peeper-instagram','window-peeper-kling','window-peeper-make','window-peeper-mp4',
    'window-peeper-no-watermark','window-peeper-online','window-peeper-original','window-peeper-price',
    'window-peeper-prompt','window-peeper-sound','window-peeper-without-capcut','window-peeper-youtube-shorts',
];

/** Consolidated into a stronger page. Key and value are slugs without the leading slash. */
export const SEO_REDIRECTS: Readonly<Record<string, string>> = {
  // empty string = the homepage (the template gallery hub)
  'ai-video-generator-from-photos': '',
  'ai-tiny-desk-band': 'tiny-desk-outstanding-ai-template',
  'all-loss-tiny-desk': 'tiny-desk-outstanding-ai-template',
  'alors-on-danse-ai': 'alors-on-danse-ai-template',
  'alors-on-danse-instagram': 'alors-on-danse-ai-template',
  'alors-on-danse-making-of': 'alors-on-danse-ai-template',
  'alors-on-danse-meaning': 'alors-on-danse-ai-template',
  'alors-on-danse-meme': 'alors-on-danse-ai-template',
  'alors-on-danse-mp4': 'alors-on-danse-ai-template',
  'alors-on-danse-template': 'alors-on-danse-ai-template',
  'alors-on-danse-tiktok': 'alors-on-danse-ai-template',
  'alors-on-danse-youtube-shorts': 'alors-on-danse-ai-template',
  'atlanta-lock': 'wassup-in-a-minute-ai-template',
  'atlanta-lock-ai': 'wassup-in-a-minute-ai-template',
  'ba-ba-ba-dance-ai': 'ba-ba-ba-dance-ai-template',
  'ba-ba-ba-dance-ai-generator': 'ba-ba-ba-dance-ai-template',
  'ba-ba-ba-dance-ai-video': 'ba-ba-ba-dance-ai-template',
  'ba-ba-ba-dance-capcut': 'ba-ba-ba-dance-ai-template',
  'ba-ba-ba-dance-generator': 'ba-ba-ba-dance-ai-template',
  'ba-ba-ba-dance-meme': 'ba-ba-ba-dance-ai-template',
  'ba-ba-ba-dance-original': 'ba-ba-ba-dance-ai-template',
  'ba-ba-ba-dance-song': 'ba-ba-ba-dance-ai-template',
  'ba-ba-ba-dance-tiktok': 'ba-ba-ba-dance-ai-template',
  'ba-ba-ba-duo-dance': 'ba-ba-ba-dance-ai-template',
  'ba-ba-ba-tiktok-dance': 'ba-ba-ba-dance-ai-template',
  'bby-wow-ai': 'bby-wow-ai-dance-template',
  'bby-wow-ai-generator': 'bby-wow-ai-dance-template',
  'bby-wow-from-photo': 'bby-wow-ai-dance-template',
  'bby-wow-guy': 'bby-wow-ai-dance-template',
  'bby-wow-meme': 'bby-wow-ai-dance-template',
  'bby-wow-song': 'bby-wow-ai-dance-template',
  'best-tiny-desk-outstanding-ai': 'tiny-desk-outstanding-ai-template',
  'bicep-heart-ai': 'bicep-heart-ai-template',
  'bicep-heart-ai-generator': 'bicep-heart-ai-template',
  'bicep-heart-ai-label': 'bicep-heart-ai-template',
  'bicep-heart-ai-video': 'bicep-heart-ai-template',
  'bicep-heart-capcut': 'bicep-heart-ai-template',
  'bicep-heart-from-photo': 'bicep-heart-ai-template',
  'bicep-heart-generator': 'bicep-heart-ai-template',
  'bicep-heart-kling': 'bicep-heart-ai-template',
  'bicep-heart-meaning': 'bicep-heart-ai-template',
  'bicep-heart-meme': 'bicep-heart-ai-template',
  'bicep-heart-pet': 'bicep-heart-ai-template',
  'bicep-heart-pose': 'bicep-heart-ai-template',
  'bicep-heart-prompt': 'bicep-heart-ai-template',
  'bicep-heart-tiktok': 'bicep-heart-ai-template',
  'bicep-heart-trend': 'bicep-heart-ai-template',
  'bulin-47-ai': 'bulin-47-ai-template',
  'bulin-47-ai-video': 'bulin-47-ai-template',
  'bulin-47-freestyle': 'bulin-47-ai-template',
  'bulin-47-meme': 'bulin-47-ai-template',
  'bulin-47-original': 'bulin-47-ai-template',
  'bulin-47-remix': 'bulin-47-ai-template',
  'bulin-47-song': 'bulin-47-ai-template',
  'catrina-ai': 'sasha-la-catrina-ai-template',
  'catrina-ai-filter': 'sasha-la-catrina-ai-template',
  'charlie-brown-christmas-ai': 'charlie-brown-christmas-ai-template',
  'charlie-brown-christmas-ai-video': 'charlie-brown-christmas-ai-template',
  'charlie-brown-christmas-filter': 'charlie-brown-christmas-ai-template',
  'charlie-brown-christmas-generator': 'charlie-brown-christmas-ai-template',
  'charlie-brown-christmas-meme': 'charlie-brown-christmas-ai-template',
  // B 组瘦身（2026-12-21）：6 条同义长尾并入主模板，中英同 slug 一并 301
  'charlie-brown-christmas-from-photo': 'charlie-brown-christmas-ai-template',
  'charlie-brown-christmas-how-to': 'charlie-brown-christmas-ai-template',
  'charlie-brown-christmas-original': 'charlie-brown-christmas-ai-template',
  'charlie-brown-christmas-without-capcut': 'charlie-brown-christmas-ai-template',
  'charlie-brown-christmas-without-kling': 'charlie-brown-christmas-ai-template',
  'make-charlie-brown-christmas-ai': 'charlie-brown-christmas-ai-template',
  'charlie-wilson-outstanding-ai': 'tiny-desk-outstanding-ai-template',
  'charlie-wilson-tiny-desk-ai': 'tiny-desk-outstanding-ai-template',
  'charme-dance-ai': 'pedra-do-sal-ai-template',
  'charme-dance-ai-video': 'pedra-do-sal-ai-template',
  'college-football-coaches-tiny-desk': 'tiny-desk-outstanding-ai-template',
  'create-alors-on-danse-ai': 'make-alors-on-danse-ai',
  'create-bicep-heart-ai': 'bicep-heart-ai-template',
  'create-hit-the-road-dude-ai': 'make-hit-the-road-dude-ai',
  'create-sasha-la-catrina-ai': 'sasha-la-catrina-ai-template',
  'create-tiny-desk-outstanding-ai': 'tiny-desk-outstanding-ai-template',
  'create-wassup-in-a-minute-ai': 'wassup-in-a-minute-ai-template',
  'dame-hombro-ai': 'bulin-47-ai-template',
  'dime-dime-baby': 'bby-wow-ai-dance-template',
  'dime-dime-baby-ai': 'bby-wow-ai-dance-template',
  'dime-dime-baby-ai-video': 'bby-wow-ai-dance-template',
  'dime-dime-baby-capcut': 'bby-wow-ai-dance-template',
  'dime-dime-baby-dance': 'bby-wow-ai-dance-template',
  'dime-dime-baby-meme': 'bby-wow-ai-dance-template',
  'dime-dime-baby-song': 'bby-wow-ai-dance-template',
  'dime-dime-baby-tiktok': 'bby-wow-ai-dance-template',
  'fairytale-catrina-ai': 'sasha-la-catrina-ai-template',
  'fancy-cafe-dog': 'first-time-in-a-fancy-cafe-ai-template',
  'fancy-cafe-filter': 'first-time-in-a-fancy-cafe-ai-template',
  'fancy-cafe-generator': 'first-time-in-a-fancy-cafe-ai-template',
  'fancy-cafe-meme': 'first-time-in-a-fancy-cafe-ai-template',
  'fancy-cafe-song': 'first-time-in-a-fancy-cafe-ai-template',
  'fancy-cafe-template': 'first-time-in-a-fancy-cafe-ai-template',
  // B 组瘦身（2026-12-21）：9 条同义长尾并入主模板；sound/capcut 两条并入
  // 已有的对应博客；中英同 slug 一并 301
  'fancy-cafe-best': 'first-time-in-a-fancy-cafe-ai-template',
  // 旧拼写别名此前指向即将合并的 fancy-cafe-capcut（现为两跳）；拉直为
  // 单跳 301 直达英文对照博客（2026-12-21）
  'fancy-cafe-cap-cut': 'blog/fancy-cafe-capcut-vs-viralreel',
  'fancy-cafe-capcut': 'blog/fancy-cafe-capcut-vs-viralreel',
  'fancy-cafe-capcut-template': 'blog/fancy-cafe-capcut-vs-viralreel',
  'fancy-cafe-chatgpt': 'first-time-in-a-fancy-cafe-ai-template',
  'fancy-cafe-how-to': 'first-time-in-a-fancy-cafe-ai-template',
  'fancy-cafe-kling': 'first-time-in-a-fancy-cafe-ai-template',
  'fancy-cafe-prompt': 'first-time-in-a-fancy-cafe-ai-template',
  'fancy-cafe-seedance': 'first-time-in-a-fancy-cafe-ai-template',
  'fancy-cafe-sound': 'blog/fancy-cafe-song-oh-yeah',
  'first-time-at-a-fancy-cafe': 'first-time-in-a-fancy-cafe-ai-template',
  'kevkevkiwi-fancy-cafe': 'first-time-in-a-fancy-cafe-ai-template',
  'make-fancy-cafe-ai': 'first-time-in-a-fancy-cafe-ai-template',
  'first-time-in-a-fancy-cafe-ai-video': 'first-time-in-a-fancy-cafe-ai-template',
  'first-time-in-a-fancy-cafe-original': 'first-time-in-a-fancy-cafe-ai-template',
  'first-time-in-a-fancy-cafe-tiktok': 'first-time-in-a-fancy-cafe-ai-template',
  'gap-band-tiny-desk-ai': 'tiny-desk-outstanding-ai-template',
  'hit-the-road-dude-ai': 'hit-the-road-dude-ai-template',
  'hit-the-road-dude-ai-generator': 'hit-the-road-dude-ai-template',
  'hit-the-road-dude-ai-video': 'hit-the-road-dude-ai-template',
  'hit-the-road-dude-capcut': 'hit-the-road-dude-ai-template',
  'hit-the-road-dude-generator': 'hit-the-road-dude-ai-template',
  'hit-the-road-dude-gif': 'hit-the-road-dude-ai-template',
  'hit-the-road-dude-guy': 'hit-the-road-dude-ai-template',
  'hit-the-road-dude-instagram': 'hit-the-road-dude-ai-template',
  'hit-the-road-dude-meme': 'hit-the-road-dude-ai-template',
  'hit-the-road-dude-original': 'hit-the-road-dude-ai-template',
  'hit-the-road-dude-remix': 'hit-the-road-dude-ai-template',
  'hit-the-road-dude-song': 'hit-the-road-dude-ai-template',
  'hit-the-road-dude-youtube-shorts': 'hit-the-road-dude-ai-template',
  'hold-the-door-trend': 'pimpwalk-entrance-ai-template',
  'how-do-i-get-into-pimpwalk': 'pimpwalk-entrance-ai-template',
  'how-to-make-alors-on-danse-ai': 'alors-on-danse-ai-template',
  'how-to-make-outstanding-tiny-desk-ai': 'tiny-desk-outstanding-ai-template',
  'how-to-make-pimpwalk-entrance': 'pimpwalk-entrance-ai-template',
  'how-youd-look-in-this-ad': 'nostalgia-ai-template',
  'in-a-minute-wassup': 'wassup-in-a-minute-ai-template',
  'la-catrina-history': 'sasha-la-catrina-ai-template',
  'lock-em-up-meme': 'hit-the-road-dude-ai-template',
  'make-ba-ba-ba-dance-ai': 'ba-ba-ba-dance-ai-template',
  'make-bicep-heart-ai': 'bicep-heart-ai-template',
  'make-dime-dime-baby-ai': 'bby-wow-ai-dance-template',
  'make-nostalgia-ai': 'nostalgia-ai-template',
  'make-tiny-desk-outstanding-ai': 'tiny-desk-outstanding-ai-template',
  'make-wassup-in-a-minute-ai': 'wassup-in-a-minute-ai-template',
  'nostalgia-ai-generator': 'nostalgia-ai-template',
  'nostalgia-ai-video': 'nostalgia-ai-template',
  'nostalgia-capcut': 'nostalgia-ai-template',
  'nostalgia-generator': 'nostalgia-ai-template',
  'nostalgia-meme': 'nostalgia-ai-template',
  'nostalgia-online': 'nostalgia-ai-template',
  'nostalgia-tiktok': 'nostalgia-ai-template',
  'npr-tiny-desk-outstanding-ai': 'tiny-desk-outstanding-ai-template',
  'outstanding-tiny-desk-ai': 'tiny-desk-outstanding-ai-template',
  'outstanding-tiny-desk-ai-video': 'tiny-desk-outstanding-ai-template',
  'outstanding-tiny-desk-generator': 'tiny-desk-outstanding-ai-template',
  'outstanding-tiny-desk-meme': 'tiny-desk-outstanding-ai-template',
  'pedra-do-sal-ai': 'pedra-do-sal-ai-template',
  'pedra-do-sal-ai-video': 'pedra-do-sal-ai-template',
  'pedra-do-sal-dance': 'pedra-do-sal-ai-template',
  'pedra-do-sal-meme': 'pedra-do-sal-ai-template',
  'pedra-do-sal-tiktok': 'pedra-do-sal-ai-template',
  'pimpwalk-barbershop': 'pimpwalk-entrance-ai-template',
  'pimpwalk-entrance-ai': 'pimpwalk-entrance-ai-template',
  'pimpwalk-entrance-generator': 'pimpwalk-entrance-ai-template',
  'pimpwalk-entrance-meme': 'pimpwalk-entrance-ai-template',
  'pimpwalk-entrance-template': 'pimpwalk-entrance-ai-template',
  'pimpwalk-entrance-tiktok': 'pimpwalk-entrance-ai-template',
  'pov-fancy-cafe': 'first-time-in-a-fancy-cafe-ai-template',
  'private-property-meme-ai': 'hit-the-road-dude-ai-template',
  'quince-concha-meme': 'bby-wow-ai-dance-template',
  'sasha-la-catrina-ai-label': 'sasha-la-catrina-ai-template',
  'sasha-la-catrina-capcut': 'sasha-la-catrina-ai-template',
  'sasha-la-catrina-chatgpt': 'sasha-la-catrina-ai-template',
  'sasha-la-catrina-from-photo': 'sasha-la-catrina-ai-template',
  'sasha-la-catrina-generator': 'sasha-la-catrina-ai-template',
  'sasha-la-catrina-makeviral': 'sasha-la-catrina-ai-template',
  'sasha-la-catrina-meme': 'sasha-la-catrina-ai-template',
  'sasha-la-catrina-mp4': 'sasha-la-catrina-ai-template',
  'sasha-la-catrina-online': 'sasha-la-catrina-ai-template',
  'sasha-la-catrina-prompt': 'sasha-la-catrina-ai-template',
  'sasha-la-catrina-video': 'sasha-la-catrina-ai-template',
  'sasha-la-catrina-with-friends': 'sasha-la-catrina-ai-template',
  'sasha-la-catrina-youtube-shorts': 'sasha-la-catrina-ai-template',
  'send-bicep-hearts': 'bicep-heart-ai-template',
  'snoopy-christmas-filter': 'charlie-brown-christmas-ai-template',
  'state-property-ai-video': 'hit-the-road-dude-ai-template',
  'stromae-jamel-debbouze-ai': 'alors-on-danse-ai-template',
  'tiny-desk-ai-template': 'tiny-desk-outstanding-ai-template',
  'tiny-desk-concert-ai': 'tiny-desk-outstanding-ai-template',
  'tiny-desk-outstanding-19-seconds': 'tiny-desk-outstanding-ai-template',
  'tiny-desk-outstanding-ai-label': 'tiny-desk-outstanding-ai-template',
  'tiny-desk-outstanding-free': 'tiny-desk-outstanding-ai-template',
  'tiny-desk-outstanding-from-photo': 'tiny-desk-outstanding-ai-template',
  'tiny-desk-outstanding-higgsfield': 'tiny-desk-outstanding-ai-template',
  'tiny-desk-outstanding-kling': 'tiny-desk-outstanding-ai-template',
  'tiny-desk-outstanding-meme': 'tiny-desk-outstanding-ai-template',
  'tiny-desk-outstanding-online': 'tiny-desk-outstanding-ai-template',
  'tiny-desk-outstanding-prompt': 'tiny-desk-outstanding-ai-template',
  'tiny-desk-outstanding-remix': 'tiny-desk-outstanding-ai-template',
  'tiny-desk-outstanding-sax': 'tiny-desk-outstanding-ai-template',
  'tiny-desk-outstanding-song': 'tiny-desk-outstanding-ai-template',
  'tiny-desk-outstanding-sound': 'tiny-desk-outstanding-ai-template',
  'tiny-desk-outstanding-with-friends': 'tiny-desk-outstanding-ai-template',
  'tiny-desk-outstanding-without-capcut': 'tiny-desk-outstanding-ai-template',
  'tiny-desk-outstanding-youtube-shorts': 'tiny-desk-outstanding-ai-template',
  'wassup-been-a-minute': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-15-seconds': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-ai': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-ai-generator': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-ai-label': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-ai-video': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-blue-lock': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-capcut': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-character-shake': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-chatgpt': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-free': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-instagram': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-jump': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-makeviral': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-one-photo': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-online': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-original': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-pets': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-prompt': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-smew': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-template': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-tiktok': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-with-friends': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-without-capcut': 'wassup-in-a-minute-ai-template',
  'wassup-in-a-minute-youtube-shorts': 'wassup-in-a-minute-ai-template',
  'wassup-wait-a-minute': 'wassup-in-a-minute-ai-template',
};

const goneSet = new Set(SEO_GONE_SLUGS);

/**
 * noindex 的中文主模板（方案 A，2026-12-21 用户要求）：/zh/ 路径保持 200 可
 * 访问，但 robots noindex,follow 且移出 sitemap。sitemap 与跳转判定共用此表。
 */
export const ZH_NOINDEX_TEMPLATE_PATHS: readonly string[] = [
  '/charlie-brown-christmas-ai-template',
  '/first-time-in-a-fancy-cafe-ai-template',
];

/**
 * B 组瘦身（2026-12-21）：这些 301 并入英文博客。目标是英文博客页，
 * 不在 ZH_NOINDEX_TEMPLATE_PATHS 里，但 /zh/ 命中时同样按用户要求丢弃
 * locale 前缀、直达英文页，避免继续给中文长尾页导权重。
 * cap-cut / capcut-template 是并入 capcut 对照博客的两条旧拼写别名。
 */
export const SEO_REDIRECTS_ZH_TO_EN: readonly string[] = [
  'fancy-cafe-cap-cut',
  'fancy-cafe-capcut',
  'fancy-cafe-capcut-template',
  'fancy-cafe-sound',
];

/**
 * /zh/ 命中 301 时是否丢弃 locale 前缀、单跳直达英文保留页。
 * 两种情况生效：目标本身是 noindex 的中文主模板（所有指向这两个主模板的
 * 跳转，含 B 组 17 条与本轮之前已有的旧条目），或 key 在英文直达名单里。
 * 目标可收录的跳转（其他系列）不受影响，仍保留 /zh/ 前缀。
 */
export function redirectDropsLocalePrefix(key: string, to: string): boolean {
  return (
    ZH_NOINDEX_TEMPLATE_PATHS.includes(`/${to}`) ||
    SEO_REDIRECTS_ZH_TO_EN.includes(key)
  );
}

export type PruneDecision =
  | { type: 'gone' }
  | { type: 'redirect'; to: string }
  | null;

/**
 * @param slug a slug, or a path with a leading slash. Both are accepted so the
 *   same helper works in middleware (pathname) and in JSX link lists (href).
 */
export function getPruneDecision(slug: string): PruneDecision {
  const key = slug.replace(/^\/+/, '').replace(/\/+$/, '');
  if (!key) return null;
  if (goneSet.has(key)) return { type: 'gone' };
  const to = SEO_REDIRECTS[key];
  // `to` may be '' (= the homepage); only undefined means "not pruned".
  if (to !== undefined) return { type: 'redirect', to };
  return null;
}

/** True when the page must stay out of the sitemap. */
export function isPrunedPath(path: string): boolean {
  return getPruneDecision(path) !== null;
}
