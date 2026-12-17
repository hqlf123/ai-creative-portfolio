const boards={
 "amazon": {
  "nodes": [
   {
    "id": 1,
    "name": "A3 老公角色图",
    "type": "image",
    "prompt": "A white American man in his early 30s, slightly messy hair, wearing a wrinkled plaid flannel shirt or old graphic tee and athletic shorts, slouched deep into a couch with a TV remote in one hand and a snack in the other. His expression is the peak of innocent obliviousness — eyebrows raised, mouth slightly open, totally unbothered, as if he has done absolutely nothing wrong. Dirty sneakers scattered on the floor around his feet. Natural living room light, real skin texture, no retouching. UGC phone camera quality, TikTok-native feel. He looks like a classic lovable-but-useless husband, not a model. Genuinely funny, exaggerated lazy energy.",
    "model": "lib-image-2",
    "mode": "text2image",
    "ratio": "3:4",
    "resolution": "2K"
   },
   {
    "id": 2,
    "name": "A4 客厅+洗衣房场景",
    "type": "image",
    "prompt": "Two-part American suburban home interior, 9:16 vertical. Left half: cozy living room with a large couch, big flat-screen TV showing a video game, patterned rug, 5–6 pairs of dirty muddy sneakers scattered messily on the floor. Right half: adjacent laundry room with a white front-loading washing machine, counter with cleaning supplies, warm natural daylight from a window. The overall look is a real lived-in American home — not staged, not a showroom. Natural light, realistic textures, UGC phone camera feel.",
    "model": "lib-image-2",
    "mode": "text2image",
    "ratio": "9:16",
    "resolution": "2K"
   },
   {
    "id": 3,
    "name": "A2 妻子角色图",
    "type": "image",
    "prompt": "A white American woman in her early 30s, golden-brown hair loosely pulled back in a messy ponytail, wearing an oversized home T-shirt and jogger pants, standing in a laundry room. Her expression is hilariously exaggerated — eyes rolling hard, mouth open in disbelief, one hand on her hip, the other holding a dirty sneaker at arm's length as if it smells terrible. Natural daylight, real skin texture with slight imperfections, no beauty filter, no studio lighting. UGC phone camera quality, 9:16 vertical, TikTok-native feel. She looks like a real suburban American wife, not a model or celebrity. Genuine comedic energy, over-the-top but relatable.",
    "model": "lib-image-2",
    "mode": "text2image",
    "ratio": "3:4",
    "resolution": "2K"
   },
   {
    "id": 4,
    "name": "Codex 图像 2026年8月7日 18_35_36.png",
    "type": "image"
   },
   {
    "id": 5,
    "name": "A2 模特身份图",
    "type": "image",
    "prompt": "一位居住在美国郊区、能自然使用美式英语的28岁非裔美国女性，站在公寓阳台水槽边，头发盘成高丸子头，穿灰色贴身T恤和深色短裤，手拿鞋刷，表情生动夸张，一脸烦躁疲惫。未经棚拍修饰的UGC质感，自然窗光，真实皮肤纹理、毛孔、轻微细纹和自然发丝，不过度磨皮，无美颜滤镜。生活化服装，可信但不夸张的表情，略微不完美的手持构图，背景有真实居住痕迹但不杂乱。人物明显为成年人，不像名人，不使用刻板民族服饰。竖屏9:16，手机前置摄像头自拍质感，TikTok UGC风格。",
    "model": "lib-image-2",
    "mode": "text2image",
    "ratio": "3:4",
    "resolution": "2K"
   },
   {
    "id": 6,
    "name": "A3 场景背景图",
    "type": "image",
    "prompt": "美国郊区公寓阳台洗衣房场景，白天自然光，窗外可见棕榈树，室内有一台白色前置滚筒洗衣机，水槽台面上堆着4-5双灰扑扑的运动鞋，地面干净整洁，整体氛围真实生活感，非摄影棚布光。UGC手机拍摄质感，9:16竖屏构图，自然窗光打入，背景有生活痕迹但不凌乱。",
    "model": "lib-image-2",
    "mode": "text2image",
    "ratio": "9:16",
    "resolution": "2K"
   },
   {
    "id": 7,
    "name": "A1 玉米洗鞋袋三视图",
    "type": "image",
    "prompt": "参考 {{Image 1}}，制作同一件玉米造型洗鞋袋的三视图产品身份板。纯白无缝背景，写实电商产品摄影，平视正交视角，均匀柔光，真实材质与比例。从左到右严格排列：正面、90度侧面、背面。三个视图等比例、等高度、同一基线。保持已知轮廓：圆柱形袋体，鲜黄色雪尼尔（chenille）刷毛覆盖主体，两端绿色网眼布收口，白色金属拉链纵向居中。不可见结构采用最保守推断，不增加新功能。无人物、无手、无道具、无标题、无尺寸线、无水印、无额外文字。",
    "model": "lib-image-2",
    "mode": "image2image",
    "ratio": "16:9",
    "resolution": "2K"
   },
   {
    "id": 8,
    "name": "智能剪辑",
    "type": "video-clip"
   },
   {
    "id": 9,
    "name": "V2 纯演示段 Shot6-10",
    "type": "video",
    "prompt": "A 15-second product demo montage, 9:16 vertical, TikTok UGC style, no dialogue, upbeat light background music. Handheld POV phone camera, natural daylight, slight shake, real textures.\n\nProduct anchor {{Image 1}}: corn-shaped shoe wash bag — bright yellow chenille bristle body, green mesh ends, white zipper — exact same product throughout, no shape or color drift.\n\nScene anchor {{Image 2}}: sunny suburban apartment laundry room, white front-loading washer, natural daylight.\n\nTIMELINE:\n15–18s (0–3s in clip): Macro/close-up shot. POV hands (man's hands, wedding ring) rotate and display a pair of sneakers caked in dried mud, showing sole and upper — dirty, grimy, before-state.\n18–21s (3–6s in clip): The corn bag laid flat on the counter, unzipped open. Extreme close-up of the dense yellow chenille bristles. A finger combs slowly through the bristles — satisfying texture reveal.\n21–24s (6–9s in clip): Quick-cut montage: muddy shoes stuffed into the corn bag → zipper closing → bag tossed into the washer → detergent poured → door shut → start button pressed. Fast rhythmic cuts synced to music.\n24–27s (9–12s in clip): Close shot through the washer glass door: the yellow corn bag tumbling in sudsy water — satisfying, calming, 2–3 seconds.\n27–31s (12–15s in clip): Bag opened, pristine white clean sneakers lifted out and held up to the camera in POV — clear before/after payoff. Hold on the clean shoes for 2 seconds.\n\nNO on-screen text (add in post), no dialogue, no face on camera — hands only. \nFORBIDDEN: studio lighting, beauty filter, extra fingers, wrong bag color, bag shape change, watermark, subtitle overlay. No BGM",
    "model": "star-video2.5",
    "mode": "image2video",
    "ratio": "9:16",
    "duration": 15,
    "resolution": "720p"
   },
   {
    "id": 10,
    "name": "智能剪辑",
    "type": "video-clip"
   },
   {
    "id": 11,
    "name": "玉米洗鞋袋 V2 主版本 · 白人夫妻喜剧",
    "type": "video"
   },
   {
    "id": 12,
    "name": "玉米洗鞋袋 Variant B · 痛点钩子+直接CTA",
    "type": "video"
   },
   {
    "id": 13,
    "name": "V3 Variant A 演示型钩子",
    "type": "video",
    "prompt": "A 15-second handheld POV UGC video, 9:16 vertical, TikTok-native style. Shot on a phone front camera, natural daylight, slight handheld shake, real skin texture, no beauty filter, no studio lighting.\n\nCharacter anchor {{Portrait 1}}: a Black woman in her late 20s, hair in a high bun, gray fitted tee, dark shorts — she is the ONLY person on camera face-wise. Her partner is NEVER seen — only his hands and forearms (wedding ring) in first-person POV.\n\nScene anchor {{Portrait 2}}: sunny suburban apartment laundry room, white front-loading washer, palm trees outside, warm daylight.\n\nProduct anchor {{Portrait 3}}: corn-shaped shoe wash bag — bright yellow chenille bristle body, green mesh ends, white zipper.\n\nVARIANT A — DEMO-FIRST HOOK (反差/演示型钩子):\n0–3s: POV hands unzip the corn bag and tilt it open toward the camera — the dense yellow chenille bristles fill the frame in extreme close-up. The woman leans in from the side, eyes wide, whispering: \"Wait… what IS this?\" — curiosity hook, no context yet.\n3–6s: POV hands grab a filthy mud-caked sneaker and stuff it straight into the bag, zip it shut in one smooth motion. She watches, one eyebrow raised.\n6–9s: Bag tossed into washer, door shut, start pressed. Close shot through glass: corn bag tumbling.\n9–12s: Bag out, unzipped — spotless white sneakers revealed. She grabs them, jaw drops: \"Are you SERIOUS right now?!\"\n12–15s: She holds the clean shoes up to the camera, big smile, direct address: \"Y'all… I'm never scrubbing shoes again.\"\n\nCONTINUITY: same woman, same corn bag, same room. American English, natural pace, clear audio.\nFORBIDDEN: studio lighting, beauty filter, extra fingers, wrong bag color, watermark. No BGM",
    "model": "star-video2.5",
    "mode": "image2video",
    "ratio": "9:16",
    "duration": 15,
    "resolution": "720p"
   },
   {
    "id": 14,
    "name": "V4 Variant B 争吵升级钩子",
    "type": "video",
    "prompt": "A 15-second exaggerated comedy UGC video, 9:16 vertical, TikTok-native. Handheld phone camera, natural home lighting, no beauty filter. VARIANT B — ARGUMENT ESCALATION HOOK: open mid-argument between couple, product is the surprise resolution.\n\nWife anchor {{Portrait 1}}: white woman, early 30s, messy ponytail, oversized tee.\nHusband anchor {{Portrait 2}}: white man, early 30s, slouched on couch.\nScene anchor {{Portrait 3}}: suburban living room + laundry room.\nProduct anchor {{Portrait 4}}: corn-shaped shoe wash bag, yellow chenille body, green mesh ends, white zipper.\n\nTIMELINE:\n0–3s: Mid-argument. Wife stands over husband on the couch, pointing at the pile of dirty sneakers, voice raised (but comedic, not aggressive): \"I am NOT touching those shoes AGAIN.\" Husband throws his hands up: \"Then don't!\" Both freeze, staring at each other. Beat of silence. Tension.\n3–5s: Wife's eyes slowly slide to the side. Cut to: a corn-shaped wash bag sitting on the counter. Dramatic orchestral sting sound effect. Close-up on the bag. Close-up on her face lighting up with an idea.\n5–8s: She grabs the bag, unzips it to reveal the chenille bristles, then starts stuffing shoes in with aggressive satisfaction — one, two, three pairs. Husband watches, confused but silent.\n8–11s: Bag into washer, start button pressed. She turns to husband, crosses arms, tilts head: \"Problem. Solved.\" Husband opens mouth to say something — she points at him — he closes it.\n11–15s: Washer done. She pulls out spotless shoes, lines them up neatly, then turns to camera with a shrug: \"You're welcome, ladies. Get the corn.\" Husband in background mouths \"wow\" silently, genuinely impressed.\n\nAmerican English, exaggerated sitcom comedy, punchy pacing, clear audio.\nFORBIDDEN: beauty filter, studio lighting, extra fingers, wrong bag color, watermark. No BGM",
    "model": "star-video2.5",
    "mode": "image2video",
    "ratio": "9:16",
    "duration": 15,
    "resolution": "720p"
   },
   {
    "id": 15,
    "name": "玉米洗鞋袋 UGC 广告 · Variant B 完整版 · Amazon 16:9",
    "type": "video"
   },
   {
    "id": 16,
    "name": "智能剪辑",
    "type": "video-clip"
   },
   {
    "id": 17,
    "name": "V2 演示收尾段 Shot6-9",
    "type": "video",
    "prompt": "A 13-second fast-paced product demo outro, 9:16 vertical, TikTok UGC style. No dialogue. Upbeat energetic background music. Handheld phone camera, natural daylight, real textures.\n\nWife character anchor {{Image 1}}: white woman, early 30s, messy ponytail, oversized tee — appears in shots 6 and 9 only.\nScene anchor {{Image 2}}: suburban home laundry room, white front-loading washer, natural daylight.\nProduct anchor {{Image 3}}: corn-shaped shoe wash bag — bright yellow chenille bristle body, green mesh ends, white zipper — exact same product, no drift.\n\nTIMELINE:\n0–3s: Wife holds up a pair of mud-caked sneakers toward the camera, face scrunched in exaggerated disgust — pinching her nose with two fingers, eyes watering dramatically, silently mouthing \"oh my GOD.\" On-screen text area (leave clear): top third of frame for \"His shoes 🤢\"\n3–6s: Extreme close-up of the corn bag laid open — dense yellow chenille bristles fill the frame. A finger slowly combs through them. Satisfying, tactile, ASMR quality. On-screen text area: \"The corn 🌽\"\n6–10s: Rapid montage, music-synced cuts: muddy shoes stuffed into bag → zipper pulled shut → bag tossed into washer → detergent poured → door slammed → start button pressed → corn bag tumbling behind glass in sudsy water. On-screen text area: \"Zip. Toss. Done. ✅\"\n10–13s: Wife faces camera, holds up gleaming white clean sneakers in both hands, shakes them toward the lens with a huge grin and points directly at camera. She winks. On-screen text area: \"Link in bio 🔗 #ad\"\n\nFORBIDDEN: dialogue, face other than wife, studio lighting, beauty filter, extra fingers, wrong bag color, product shape change, watermark. No BGM",
    "model": "star-video2.5",
    "mode": "image2video",
    "ratio": "9:16",
    "duration": 13,
    "resolution": "720p"
   },
   {
    "id": 18,
    "name": "智能剪辑",
    "type": "video-clip"
   },
   {
    "id": 19,
    "name": "智能剪辑",
    "type": "video-clip"
   },
   {
    "id": 20,
    "name": "玉米洗鞋袋 V2 Variant A · 痛点钩子",
    "type": "video"
   },
   {
    "id": 21,
    "name": "V4 Variant B 痛点钩子+直接CTA",
    "type": "video",
    "prompt": "A 15-second handheld POV UGC video, 9:16 vertical, TikTok-native style. Shot on a phone front camera, natural daylight, slight handheld shake, real skin texture, no beauty filter, no studio lighting.\n\nCharacter anchor {{Image 1}}: a Black woman in her late 20s, hair in a high bun, gray fitted tee, dark shorts — face visible. Partner: hands/forearms only (wedding ring), first-person POV.\n\nScene anchor {{Image 2}}: sunny suburban apartment laundry room, white front-loading washer, warm daylight.\n\nProduct anchor {{Image 3}}: corn-shaped shoe wash bag — bright yellow chenille bristle body, green mesh ends, white zipper.\n\nVARIANT B — PAIN-POINT HOOK + DIFFERENT CTA (痛点型钩子 + 不同CTA):\n0–3s: The woman stands at the sink, holding up a worn-out scrub brush with bristles bent and falling out. She looks directly into camera, exhausted: \"I have been scrubbing shoes by hand for YEARS. There has to be a better way.\"\n3–6s: POV hands place the yellow corn bag on the counter next to her. She picks it up, examines it curiously, unzips it.\n6–9s: She stuffs a dirty sneaker in, zips it, tosses it in the washer. Casual, easy motion — contrast to the struggle in the hook.\n9–12s: Washer running (through glass). She leans against the machine, arms crossed, looking satisfied and relaxed.\n12–15s: Opens washer, pulls out clean shoes, holds them up: \"This corn just changed my life. Go get one.\" — direct CTA, pointing toward camera.\n\nCONTINUITY: same woman, same corn bag, same room. American English, natural conversational pace.\nFORBIDDEN: studio lighting, beauty filter, extra fingers, wrong bag color, watermark. No BGM",
    "model": "star-video2.5",
    "mode": "image2video",
    "ratio": "9:16",
    "duration": 15,
    "resolution": "720p"
   },
   {
    "id": 22,
    "name": "V1 白人夫妻喜剧段 Shot1-5",
    "type": "video",
    "prompt": "A 15-second exaggerated comedy UGC couple video, 9:16 vertical, TikTok-native style. Handheld phone camera, natural home lighting, real skin textures, no beauty filter, no studio look. Over-the-top facial expressions, sitcom energy.\n\nWife character anchor {{Image 1}}: white woman, early 30s, messy ponytail, oversized tee and joggers — she is energetic, expressive, carries every scene.\nHusband character anchor {{Image 2}}: white man, early 30s, wrinkled flannel, slouched on couch — lazy, clueless, lovably useless.\nScene anchor {{Image 3}}: American suburban home — living room with couch, TV showing a video game, dirty sneakers scattered on the floor; adjacent laundry room with white front-loading washer.\nProduct anchor {{Image 4}}: corn-shaped shoe wash bag — bright yellow chenille bristle body, green mesh ends, white zipper — exact same product throughout, no shape or color drift.\n\nTIMELINE:\n0–3s: Wife stands facing camera in the living room, gesturing dramatically at the chaos behind her — husband is slumped on the couch, remote in hand, 5–6 filthy sneakers scattered at his feet. She looks directly at camera, exasperated deep sigh, then says with a deadpan smirk: \"I fixed my husband's shoe problem… with a CORN.\" Slight zoom-in on her face for comedic emphasis.\n3–6s: Quick cut to husband close-up. He looks up from the TV with the most innocent, unbothered face imaginable, shrugs his shoulders, and says: \"They're just shoes, babe.\" Wife's hand enters frame and does a slow, dramatic facepalm.\n6–9s: Wife turns to camera, holds up the yellow corn-shaped wash bag with both hands like she's presenting a trophy. She unzips it — the dense yellow chenille bristles spill open. She grins at camera: \"Watch this.\"\n9–12s: Fast sequence — wife grabs the dirtiest sneaker off the floor (holds it at arm's length, nose wrinkled), stuffs it into the corn bag, zips it shut, marches to the laundry room, tosses the bag into the washer, pours in detergent, slams the door, and hits start — all in one confident stride. Husband watches from the couch in the background, confused.\n12–15s: Wife walks back from the laundry room holding a pair of spotless white sneakers. She strides up to the husband on the couch and DROPS them into his lap from above. He looks down, picks one up, jaw drops, eyes go huge: \"…babe, these are CLEAN.\" Wife crosses her arms, looks at camera, delivers a perfect slow eye-roll and says: \"You're welcome.\" Hold on her smug face for 1 second.\n\nCONTINUITY: same wife and husband throughout; same corn bag; same living room and laundry room. Expressions must be exaggerated and comedic — this is a sitcom, not a drama. American English dialogue, clear audio, natural speaking pace.\nFORBIDDEN: beauty filter, studio lighting, extra fingers, wrong bag color or shape, product drift, watermark, subtitle overlay (add in post). No BGM",
    "model": "star-video2.5",
    "mode": "image2video",
    "ratio": "9:16",
    "duration": 15,
    "resolution": "720p"
   },
   {
    "id": 23,
    "name": "玉米洗鞋袋 UGC 广告 主版本 · 美国市场",
    "type": "video"
   },
   {
    "id": 24,
    "name": "智能剪辑",
    "type": "video-clip"
   },
   {
    "id": 25,
    "name": "智能剪辑 成片",
    "type": "video"
   },
   {
    "id": 26,
    "name": "智能剪辑",
    "type": "video-clip"
   },
   {
    "id": 27,
    "name": "玉米洗鞋袋 V2 Variant B · 争吵升级钩子",
    "type": "video"
   },
   {
    "id": 28,
    "name": "V3 Variant A 痛点钩子 \"3年没洗鞋\"",
    "type": "video",
    "prompt": "A 15-second exaggerated comedy UGC video, 9:16 vertical, TikTok-native. Handheld phone camera, natural home lighting, no beauty filter. VARIANT A — PAIN-POINT HOOK: open with wife's direct-to-camera confession, then pivot to product rescue.\n\nWife anchor {{Image 1}}: white woman, early 30s, messy ponytail, oversized tee — expressive, comedic energy.\nHusband anchor {{Image 2}}: white man, early 30s, slouched on couch, oblivious.\nScene anchor {{Image 3}}: suburban living room + laundry room.\nProduct anchor {{Image 4}}: corn-shaped shoe wash bag, yellow chenille body, green mesh ends, white zipper.\n\nTIMELINE:\n0–3s: Wife sits on the edge of the couch, leans toward camera, voice low and conspiratorial: \"My husband has not cleaned his sneakers… in THREE years.\" She holds up three fingers, dead serious. Camera slowly pushes in on her face.\n3–6s: Cut to the pile of absolutely destroyed sneakers on the floor — wife's hand enters frame and dramatically gestures at them like a crime scene presenter. She looks back at camera: \"I can't do this anymore.\"\n6–9s: She stands up, pulls the yellow corn bag out from behind her back like a magic trick, holds it up: \"So I got THIS.\" Husband looks up from TV, squints at it.\n9–12s: Fast sequence — stuff shoe in bag, zip, toss in washer, start. Husband cranes his neck watching from the couch, increasingly curious.\n12–15s: Clean shoes revealed. Wife holds them up to husband's face. He reaches out to touch them in disbelief. She pulls them back: \"Nope. These are MINE now.\" Smug smile to camera.\n\nAmerican English, exaggerated sitcom energy, clear audio.\nFORBIDDEN: beauty filter, studio lighting, extra fingers, wrong bag color, watermark. No BGM",
    "model": "star-video2.5",
    "mode": "image2video",
    "ratio": "9:16",
    "duration": 15,
    "resolution": "720p"
   },
   {
    "id": 29,
    "name": "玉米洗鞋袋 Variant A · 演示型钩子",
    "type": "video"
   },
   {
    "id": 30,
    "name": "V1 喜剧钩子段 Shot1-5",
    "type": "video",
    "prompt": "A 15-second handheld POV UGC video, 9:16 vertical, TikTok-native style. Shot on a phone front camera, natural daylight, slight handheld shake, real skin texture, no beauty filter, no studio lighting.\n\nCharacter anchor {{Portrait 1}}: a Black woman in her late 20s, hair in a high bun, gray fitted tee, dark shorts — she is the ONLY person on camera face-wise. Her partner is NEVER seen on camera — only his hands and forearms (wearing a wedding ring) appear in first-person POV.\n\nScene anchor {{Portrait 2}}: sunny suburban apartment laundry room / balcony utility sink, white front-loading washer, palm trees outside, warm daylight.\n\nProduct anchor {{Portrait 3}}: corn-shaped shoe wash bag — bright yellow chenille bristle body, green mesh ends, white zipper — this is the EXACT product shown throughout, shape and color must not drift.\n\nTIMELINE:\n0–2s: POV shot at the balcony sink. The woman hunches over scrubbing a grimy sneaker with a brush, 4–5 dirty sneakers piled on the counter. She looks exhausted and fed up. A man's hand (wedding ring visible) enters frame and taps her shoulder. She spins around, annoyed: \"WHAT?!\" — natural American English, clear lip sync.\n2–5s: POV hands hold up the yellow corn-shaped wash bag toward the camera, presenting it to her. She squints, tilts her head skeptically, says in disbelief: \"…a corn?\" — short pause, deadpan delivery.\n5–8s: POV close-up: hands unzip the corn bag revealing dense yellow chenille bristle fingers inside, then grab the dirtiest sneaker from the counter and stuff it in, zip it shut. In the background she watches with crossed arms and one raised eyebrow.\n8–11s: POV: hands toss the corn bag into the front-loading washer, close the door, press start. Cut to a close shot through the washer glass: the yellow corn bag tumbling gently in sudsy water.\n11–15s: POV: hands open the washer, take out the bag, unzip it to reveal spotless white sneakers. The woman leans in — eyes going wide — snatches the shoes and holds them to her face, shouting: \"NO WAY!\" — genuine shocked expression, big eyes.\n\nCONTINUITY: same woman throughout, same corn bag, same laundry room. No face swap, no product shape change, no scene jump. Dialogue in American English, natural speaking pace, audio clear over background.\nFORBIDDEN: studio lighting, beauty filter, plastic skin, extra fingers, wrong bag color, bag shape drift, logo/text on bag, subtitle overlay (add in post), watermark. No BGM",
    "model": "star-video2.5",
    "mode": "image2video",
    "ratio": "9:16",
    "duration": 15,
    "resolution": "720p"
   },
   {
    "id": 31,
    "name": "智能剪辑 成片",
    "type": "video"
   },
   {
    "id": 32,
    "name": "玉米洗鞋袋 UGC 广告 · Variant B · TikTok 9:16",
    "type": "video"
   },
   {
    "id": 33,
    "name": "智能剪辑",
    "type": "video-clip"
   }
  ],
  "edges": [
   [
    2,
    22
   ],
   [
    5,
    21
   ],
   [
    17,
    16
   ],
   [
    9,
    33
   ],
   [
    9,
    19
   ],
   [
    1,
    14
   ],
   [
    17,
    8
   ],
   [
    6,
    9
   ],
   [
    5,
    13
   ],
   [
    2,
    14
   ],
   [
    3,
    17
   ],
   [
    30,
    33
   ],
   [
    24,
    11
   ],
   [
    28,
    10
   ],
   [
    26,
    12
   ],
   [
    16,
    15
   ],
   [
    22,
    24
   ],
   [
    2,
    28
   ],
   [
    3,
    14
   ],
   [
    3,
    28
   ],
   [
    13,
    19
   ],
   [
    26,
    31
   ],
   [
    18,
    32
   ],
   [
    6,
    13
   ],
   [
    17,
    24
   ],
   [
    5,
    30
   ],
   [
    17,
    10
   ],
   [
    4,
    7
   ],
   [
    1,
    28
   ],
   [
    14,
    8
   ],
   [
    8,
    27
   ],
   [
    3,
    22
   ],
   [
    18,
    25
   ],
   [
    2,
    17
   ],
   [
    9,
    26
   ],
   [
    7,
    22
   ],
   [
    7,
    28
   ],
   [
    7,
    9
   ],
   [
    14,
    18
   ],
   [
    7,
    14
   ],
   [
    17,
    18
   ],
   [
    6,
    21
   ],
   [
    19,
    29
   ],
   [
    7,
    21
   ],
   [
    10,
    20
   ],
   [
    33,
    23
   ],
   [
    14,
    16
   ],
   [
    21,
    26
   ],
   [
    7,
    30
   ],
   [
    7,
    13
   ],
   [
    1,
    22
   ],
   [
    6,
    30
   ],
   [
    7,
    17
   ]
  ]
 },
 "arena": {
  "nodes": [
   {
    "id": 1,
    "name": "视频21_背景音",
    "type": "audio"
   },
   {
    "id": 2,
    "name": "视频故事",
    "type": "video-story"
   },
   {
    "id": 3,
    "name": "视频故事",
    "type": "video-story"
   },
   {
    "id": 4,
    "name": "视频故事",
    "type": "video-story"
   },
   {
    "id": 5,
    "name": "3",
    "type": "image"
   },
   {
    "id": 6,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 7,
    "name": "1",
    "type": "image"
   },
   {
    "id": 8,
    "name": "15",
    "type": "image"
   },
   {
    "id": 9,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 10,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 11,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 12,
    "name": "6",
    "type": "image"
   },
   {
    "id": 13,
    "name": "2",
    "type": "image"
   },
   {
    "id": 14,
    "name": "截图",
    "type": "image"
   },
   {
    "id": 15,
    "name": "12",
    "type": "image"
   },
   {
    "id": 16,
    "name": "导演台 9 机位3-shot-01",
    "type": "image"
   },
   {
    "id": 17,
    "name": "截图",
    "type": "image"
   },
   {
    "id": 18,
    "name": "8",
    "type": "image"
   },
   {
    "id": 19,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 20,
    "name": "13",
    "type": "image"
   },
   {
    "id": 21,
    "name": "截图",
    "type": "image"
   },
   {
    "id": 22,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 23,
    "name": "11",
    "type": "image"
   },
   {
    "id": 24,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 25,
    "name": "17",
    "type": "image"
   },
   {
    "id": 26,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 27,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 28,
    "name": "4",
    "type": "image"
   },
   {
    "id": 29,
    "name": "14",
    "type": "image"
   },
   {
    "id": 30,
    "name": "5",
    "type": "image"
   },
   {
    "id": 31,
    "name": "首帧",
    "type": "image"
   },
   {
    "id": 32,
    "name": "7",
    "type": "image"
   },
   {
    "id": 33,
    "name": "截图",
    "type": "image"
   },
   {
    "id": 34,
    "name": "机甲三视图",
    "type": "image"
   },
   {
    "id": 35,
    "name": "9",
    "type": "image"
   },
   {
    "id": 36,
    "name": "16",
    "type": "image"
   },
   {
    "id": 37,
    "name": "10",
    "type": "image"
   },
   {
    "id": 38,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 39,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 40,
    "name": "截图",
    "type": "image"
   },
   {
    "id": 41,
    "name": "18",
    "type": "image"
   },
   {
    "id": 42,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 43,
    "name": "导演台 9",
    "type": "director-console-3d"
   },
   {
    "id": 44,
    "name": "世界观设定",
    "type": "text"
   },
   {
    "id": 45,
    "name": "视频节点 26",
    "type": "video",
    "prompt": "把视频1中拥有重型哑光复合装甲、外露液压连杆和外挂反应装甲的重型军用机甲作为主体1，把另一台拥有粗犷金属框架、配备强化格斗抓钳且涂装斑驳的重型机甲作为主体2。\n\n参考视频1中的主体1，生成主体1与主体2在烟尘弥漫的工业基地中进行高强度、快节奏近战格斗（CQC）的视频，强调机械物理冲击感与快速剪辑节奏。\n\n镜头1：近景，手持摄影风格轻微抖动，主体1侧身滑步闪避主体2的重拳，机身姿态调整喷气阀爆发蓝光，液压杆极速收缩释放，主体1反手一记重拳轰在主体2胸甲，火花瞬间爆裂四溅，伴随沉重的金属撞击轰鸣与液压排气声。\n镜头2：特写，快速切镜，主体2装甲表面在重击下产生明显的凹陷与金属撕裂纹理，火星顺着裂缝喷涌，随后主体2稳住重心，机械臂猛然横扫，画面伴随动作剧烈震动，伴随刺耳的金属摩擦嘶鸣与碎石飞溅声。\n镜头3：中景，快速剪辑，两台机甲近身疯狂互搏，动作迅猛凌厉且顿挫有力，主体1利用膝撞连续顶击主体2关节，每一击都伴随金属形变的刺耳声与沉闷的肉搏打击感，碎片在镜头前景横飞。\n镜头4：极特写，主体1抓住主体2肩部，机体核心过载发光，猛力将其按向地面，镜头快速推近捕捉地面碎裂塌陷的瞬间，浓厚烟尘瞬间包裹画面，伴随巨大的建筑倒塌轰鸣与重物坠地的沉重撞击声。\n\n写实军事科幻电影画风，冷钢灰色调与高对比明黄火花，强体积光、金属镜面高光与硬阴影。写实军事科幻，电影级动作光照，，8K，无音乐，无配乐，无背景音乐",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 15,
    "resolution": "720p"
   },
   {
    "id": 46,
    "name": "视频节点 14",
    "type": "video",
    "prompt": "根据 {{Mixed 4}} 导演台中的站位表, {{Mixed 5}} 为角色c, {{Mixed 1}} 为角色a, {{Mixed 2}} 为角色b. {{Mixed 6}} 为场景参考.\n{{Mixed 1}} 首帧,红色机甲中枪倒下,角色b在角色a倒下时,就从后方赶过来.角色c不在镜头内,\n写实军事科幻，电影级动作光照，，8K，无音乐，无配乐，无背景音乐",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 5,
    "resolution": "720p"
   },
   {
    "id": 47,
    "name": "视频节点 20",
    "type": "video",
    "prompt": "根据视频拓展后续,红色机甲越走越快,然后奔跑,并变形更大的黑红色机甲.",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 10,
    "resolution": "720p"
   },
   {
    "id": 48,
    "name": "视频节点 5",
    "type": "video",
    "prompt": "{{Mixed 1}} 为首帧,导弹发射,机甲 {{Mixed 2}} 和机甲群 {{Mixed 3}} 站位要参考{{Mixed 5}},导弹轰向 {{Mixed 2}} 造成爆炸和烟雾,火花四溅，尘土和碎石被猛烈掀起,烟雾还没有散开的时候,机甲 {{Mixed 2}} 从烟雾中侧向冲刺，背部推进器喷射明亮的蓝色等离子火焰.写实军事科幻，电影级动作光照，体积火焰和烟雾，8K，无音乐，无配乐，无背景音乐",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 12,
    "resolution": "720p"
   },
   {
    "id": 49,
    "name": "视频18",
    "type": "video"
   },
   {
    "id": 50,
    "name": "高清",
    "type": "video"
   },
   {
    "id": 51,
    "name": "剪辑",
    "type": "video"
   },
   {
    "id": 52,
    "name": "7月9日(1)-1",
    "type": "video"
   },
   {
    "id": 53,
    "name": "视频26",
    "type": "video"
   },
   {
    "id": 54,
    "name": "视频节点 8",
    "type": "video",
    "prompt": "首帧 {{Mixed 1}} ， {{Mixed 6}} 为导演台里面的角色站位参考,设定 {{Mixed 4}} 为角色c ,角色a为 {{Mixed 2}} 模样 ,角色b也是 {{Mixed 2}} 模样.\n 首帧 {{Mixed 1}} ,角色c的蓝色推进器开启,急速越过角色a，然后迎击角色b。并且快速解决掉角色b。角色c，每次在角色b的攻击下，都能闪避成功。闪避成功后,切换到角色c的步枪特写,然后变形成 {{Mixed 7}} 的模样.写实军事科幻，电影级动作光照，8K，无音乐，无配乐，无背景音乐，16:9",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 15,
    "resolution": "720p"
   },
   {
    "id": 55,
    "name": "视频节点 7_3",
    "type": "video"
   },
   {
    "id": 56,
    "name": "视频20",
    "type": "video"
   },
   {
    "id": 57,
    "name": "视频节点 22",
    "type": "video",
    "prompt": "场景参考 {{Mixed 6}} ,蓝色机甲 {{Mixed 1}} {{Mixed 2}} 把枪 {{Mixed 3}} 随手丢掉,然后身上展开推进器,并摆出 {{Mixed 4}} 的造型,和迎面跑来的 {{Mixed 5}} ,准备进行近距离格斗.写实军事科幻，电影级动作光照，，8K，无音乐，无配乐，无背景音乐",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 9,
    "resolution": "720p"
   },
   {
    "id": 58,
    "name": "视频节点 3",
    "type": "video",
    "prompt": "{{Mixed 2}} 为首帧,第一秒为 {{Mixed 1}} 的右腿踩爆机械头.并接着向前走,然后镜头慢慢向上摇镜头,逐渐显露出 {{Mixed 1}} 的庞大身躯,镜头切换到 {{Mixed 1}} 的头部特写,一边走,镜头一边跟着走,伴随着机甲走路的动作,头部的冰蓝色传感器从完全熄灭到骤然亮起.最后停下来无音乐，无配乐，无背景音乐,写实军事科幻风格，Unreal Engine 5电影级光照，8K，大气雾效，缓慢而沉重的节奏",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 12,
    "resolution": "720p"
   },
   {
    "id": 59,
    "name": "豆包_001",
    "type": "video"
   },
   {
    "id": 60,
    "name": "7月9日(2)-1",
    "type": "video"
   },
   {
    "id": 61,
    "name": "高清",
    "type": "video"
   },
   {
    "id": 62,
    "name": "视频节点 10_2",
    "type": "video"
   },
   {
    "id": 63,
    "name": "视频节点 27",
    "type": "video",
    "prompt": "把竞技场上方巨大的半透明全息投影宣传屏作为主体1，把 {{Mixed 1}} 中满是残垣断壁、尘土弥漫且遍布闪烁霓虹广告牌的荒废竞技场作为主体2，把 {{Mixed 2}} 中机身涂装完整、充满重工业金属质感、散发冷峻光泽的胜利者机甲作为主体3，把 {{Mixed 3}} 中外壳焦黑断裂、暴露出内部电缆与跳动火花的损毁机甲作为主体4。\n\n参考 {{Mixed 2}} 的主体特征与 {{Mixed 3}} 的损毁细节，在 {{Mixed 1}} 的荒废竞技场背景下。生成一段从足部特写拉远至全景，展现主体3践踏主体4宣告胜利，随后主体1亮起宣传词并最终浮现金属标题“虚幻竞技场”的 3D 机战视频。\n\n镜头1：近景，低机位特写镜头聚焦主体3（胜利者机甲）沉重的金属足部，伴随液压杆的收缩，足部猛然发力踩踏在主体4（受损机甲）破碎的胸甲上，受力处迸发出耀眼的电火花与金属碎片，伴随沉重的金属撞击轰鸣与装甲碎裂的清脆声。\n镜头2：镜头由近景快速后拉缩至超大远景，展示出主体2（荒废竞技场）的全貌，焦黑的土地上主体3矗立在中央，四周看台上的霓虹广告牌无规则闪烁，主体3高举手臂指向天际，伴随震耳欲聋的模拟观众电子欢呼声与低频环境嗡鸣。\n镜头3：中景仰拍，主体1（全息投影屏）在竞技场上空骤然亮起，屏幕上跳动着发光的日文宣传语：“最強の鋼鉄が激突する！メカ・バトルの聖地へようこそ！”，伴随科技感十足的电子解说音频与全息信号干扰的滋滋声。\n镜头4：固定镜头，画面正中央浮现出巨大的金属质感文字标题：“虚幻竞技场”，文字表面带有明显的机械划痕与磨损锈迹，背景光影随霓虹闪烁不断变幻，伴随一声带有金属回响的重音打击音效。\n\n3D CGI 机甲电影画风，高对比度冷金属色调，强烈的体积感光影与霓虹光效，8K，写实军事科幻。",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 15,
    "resolution": "720p"
   },
   {
    "id": 64,
    "name": "高清",
    "type": "video"
   },
   {
    "id": 65,
    "name": "机甲战斗",
    "type": "video"
   },
   {
    "id": 66,
    "name": "视频21_无声",
    "type": "video"
   },
   {
    "id": 67,
    "name": "7月9日(4)-1",
    "type": "video"
   },
   {
    "id": 68,
    "name": "视频21",
    "type": "video"
   },
   {
    "id": 69,
    "name": "视频节点 18",
    "type": "video",
    "prompt": "场景参考 {{Mixed 2}} ,第一人称机甲的POV驾驶舱视角，红色HUD瞄准镜界面覆盖在玻璃上，。面前是浓密的灰色烟雾弥漫 {{Mixed 1}} ，遮挡了大部分视野，只能隐约看到废墟轮廓。烟雾中突然一道穿甲弹拖着尾焰高速飞来，直接击穿第一人称机甲的POV驾驶舱玻璃，玻璃呈蛛网状碎裂，弹孔中心爆发出刺眼的橙红色火光。然后整个画面被爆炸的火焰和浓烟吞没，写实军事科幻，电影级光照，8K，体积烟雾，无音乐，无配乐，无背景音乐,不是游戏模拟场景,",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 10,
    "resolution": "720p"
   },
   {
    "id": 70,
    "name": "高清",
    "type": "video"
   },
   {
    "id": 71,
    "name": "7月9日(3)-1",
    "type": "video"
   },
   {
    "id": 72,
    "name": "视频22",
    "type": "video"
   },
   {
    "id": 73,
    "name": "视频节点 10",
    "type": "video",
    "prompt": "{{Mixed 1}} 为场景坐标参考,是 {{Mixed 2}} 机甲和 {{Mixed 3}} 的站位坐标参考.\n{{Mixed 4}} 为上一段视频的尾帧,生成这次视频要符合这个尾帧的逻辑,第一个分镜是,等离子枪射出的覆盖着蓝色能量的能量束,直接贯穿 {{Mixed 1}} 场景中的 {{Mixed 3}} 胸口,胸口留下一个大坑特写.写实军事科幻，电影级动作光照，，8K，无音乐，无配乐，无背景音乐",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 6,
    "resolution": "720p"
   },
   {
    "id": 74,
    "name": "视频节点 7",
    "type": "video",
    "prompt": "根据首帧,有惯性的走路,无缝衔接到尾帧. 写实军事科幻，电影级动作光照，体积火焰和烟雾，8K，无音乐，无配乐，无背景音乐",
    "model": "star-video2",
    "mode": "frames2video",
    "ratio": "16:9",
    "duration": 4,
    "resolution": "720p"
   },
   {
    "id": 75,
    "name": "视频节点 7",
    "type": "video",
    "prompt": "把 {{Mixed 1}} 和 {{Mixed 2}} 中重型工业质感、带有外挂装甲的机甲作为主体1（第一人称视角），把 {{Mixed 3}} 中线条凌厉、配备大功率推进器和长管步枪的敌方机甲作为主体2，把 {{Mixed 4}} 和 {{Mixed 5}} 中弥漫着厚重体积雾、充满金属残骸的写实军事废墟作为主体3。\n\n参考 {{Mixed 4}} 和 {{Mixed 5}} 的环境，生成主体1在主体3中通过第一人称红黑 HUD 视角试图锁定主体2，却被主体2通过侧闪反杀的写实军事科幻视频。\n\n镜头1：第一人称 POV 视角，画面边缘覆盖红黑双色的 HUD 战术界面，实时跳动着距离与环境参数，机甲随驾驶员动作略微左右摇晃，十字准星颤抖着试图向主体2躯干闭合，伴随 HUD 系统的低频扫描电磁音。\n镜头2： {{Mixed 1}} 的第一人称 POV 视角，主体2在准星即将锁定的瞬间，机身多处推进器猛然爆发蓝色火光，产生强烈的空气扭曲，主体2以极高速度向右侧爆发侧闪，瞬间脱离第一人称视场，伴随推进器剧烈的喷气破空轰鸣。\n镜头3：POV 视角，视角由于丢失目标而产生慌乱的快速横摇，视野在厚重的体积雾中穿梭搜寻，HUD 界面频繁闪烁红色的“Target Lost”警告，伴随急促的雷达警报声。\n镜头4：特写，主体2突然近身出现在正前方，黑色步枪枪管重重地怼在第一人称视角的驾驶舱外壳上，金属撞击声清脆，枪口火光猛烈绽放，画面随着撞击和开火产生剧烈震动并迅速转黑，伴随震耳欲聋的近距离射击声。机舱内部产生爆炸\n\n写实军事科幻画风，高对比红黑色调，UE5电影级体积雾效与写实金属反光。",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 12,
    "resolution": "720p"
   },
   {
    "id": 76,
    "name": "视频合成 6",
    "type": "video-clip"
   },
   {
    "id": 77,
    "name": "视频节点 4",
    "type": "video",
    "prompt": "根据场景 {{Mixed 1}} 地面水平横移镜头，从 {{Mixed 4}} 浅蓝灰色机甲的侧边开始平移， reveal 三台深黑红色重型机甲 {{Mixed 2}} {{Mixed 3}} 从烟尘中呈扇形包夹浮现，造型参考上传图片，庞大而凶狠的轮廓，红色发光眼罩。背景是废墟城市建筑 {{Mixed 1}} 。然后切到第一人称瞄准镜视角，十字准星锁定中间敌机头部，HUD界面显示距离数据。最后极特写黑色敌机肩部导弹舱盖滑开，露出四枚带有红色环纹的 sleek 导弹，液压机构迸出火花，深黑色金属配深红点缀，写实军事科幻，体积雾，紧张氛围，电影级构图，8K，无音乐，无配乐，无背景音乐 写实军事科幻风格，Unreal Engine 5电影级光照，8K，大气雾效，缓慢而沉重的节奏",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 10,
    "resolution": "720p"
   },
   {
    "id": 78,
    "name": "视频节点 5",
    "type": "video",
    "prompt": "环境参照 {{Mixed 5}}  \n第一人称pov视角,只采用 {{Mixed 1}} 的hud界面,HUD上\"Target Destroyed\"（目标摧毁）绿色确认，pov视角看向地面爆炸的敌机 {{Mixed 3}} ,。POV固定，HUD元素稳定下来,音效;系统确认音，爆炸低频轰鸣\n切到外部，第一台敌机残骸还在燃烧，另外两台黑红色敌机 {{Mixed 3}} {{Mixed 4}} ，一台举起武器瞄准，另一台开始冲锋。 写实军事科幻，电影级动作光照，体积火焰和烟雾，8K，无音乐，无配乐，无背景音乐",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 10,
    "resolution": "720p"
   },
   {
    "id": 79,
    "name": "豆包_002",
    "type": "video"
   }
  ],
  "edges": [
   [
    28,
    63
   ],
   [
    48,
    42
   ],
   [
    5,
    57
   ],
   [
    35,
    57
   ],
   [
    34,
    73
   ],
   [
    68,
    1
   ],
   [
    39,
    58
   ],
   [
    52,
    50
   ],
   [
    35,
    69
   ],
   [
    35,
    78
   ],
   [
    32,
    75
   ],
   [
    5,
    54
   ],
   [
    48,
    21
   ],
   [
    34,
    46
   ],
   [
    24,
    46
   ],
   [
    35,
    77
   ],
   [
    57,
    9
   ],
   [
    34,
    75
   ],
   [
    16,
    46
   ],
   [
    34,
    77
   ],
   [
    73,
    24
   ],
   [
    6,
    48
   ],
   [
    71,
    61
   ],
   [
    14,
    48
   ],
   [
    35,
    46
   ],
   [
    28,
    75
   ],
   [
    43,
    16
   ],
   [
    35,
    75
   ],
   [
    48,
    10
   ],
   [
    48,
    76
   ],
   [
    26,
    73
   ],
   [
    65,
    2
   ],
   [
    35,
    54
   ],
   [
    60,
    70
   ],
   [
    48,
    3
   ],
   [
    57,
    22
   ],
   [
    67,
    64
   ],
   [
    11,
    54
   ],
   [
    32,
    46
   ],
   [
    34,
    63
   ],
   [
    21,
    69
   ],
   [
    28,
    57
   ],
   [
    16,
    54
   ],
   [
    32,
    78
   ],
   [
    28,
    46
   ],
   [
    34,
    78
   ],
   [
    57,
    51
   ],
   [
    68,
    66
   ],
   [
    78,
    76
   ],
   [
    28,
    48
   ],
   [
    46,
    4
   ],
   [
    77,
    76
   ],
   [
    36,
    57
   ],
   [
    79,
    31
   ],
   [
    28,
    77
   ],
   [
    46,
    47
   ],
   [
    45,
    19
   ],
   [
    59,
    39
   ],
   [
    46,
    27
   ],
   [
    34,
    58
   ],
   [
    28,
    78
   ],
   [
    17,
    78
   ],
   [
    34,
    57
   ],
   [
    77,
    14
   ],
   [
    19,
    63
   ],
   [
    77,
    6
   ],
   [
    28,
    73
   ],
   [
    79,
    76
   ],
   [
    77,
    17
   ],
   [
    32,
    48
   ],
   [
    79,
    11
   ],
   [
    58,
    76
   ],
   [
    59,
    76
   ],
   [
    42,
    75
   ],
   [
    32,
    77
   ],
   [
    33,
    73
   ],
   [
    54,
    33
   ],
   [
    28,
    54
   ],
   [
    54,
    26
   ],
   [
    38,
    74
   ],
   [
    32,
    54
   ],
   [
    78,
    38
   ],
   [
    34,
    54
   ],
   [
    57,
    40
   ],
   [
    34,
    48
   ],
   [
    51,
    45
   ],
   [
    26,
    57
   ],
   [
    65,
    76
   ],
   [
    31,
    74
   ]
  ]
 },
 "sword1": {
  "nodes": [
   {
    "id": 1,
    "name": "天罚之剑资产组",
    "type": "group"
   },
   {
    "id": 2,
    "name": "悬剑劫：问天宗之劫资产组",
    "type": "group"
   },
   {
    "id": 3,
    "name": "视频组 · 天罚之剑-视频组",
    "type": "group"
   },
   {
    "id": 4,
    "name": "视频组 · 悬剑劫-视频组",
    "type": "group"
   },
   {
    "id": 5,
    "name": "视频节点 7_人声",
    "type": "audio"
   },
   {
    "id": 6,
    "name": "分镜视频-#4_人声",
    "type": "audio"
   },
   {
    "id": 7,
    "name": "分镜视频-#1_人声",
    "type": "audio"
   },
   {
    "id": 8,
    "name": "视频节点 2_人声",
    "type": "audio"
   },
   {
    "id": 9,
    "name": "视频节点 8_背景音",
    "type": "audio"
   },
   {
    "id": 10,
    "name": "分镜视频-#3_背景音",
    "type": "audio"
   },
   {
    "id": 11,
    "name": "脚本 V2 3",
    "type": "script-v2"
   },
   {
    "id": 12,
    "name": "脚本 V2 16",
    "type": "script-v2"
   },
   {
    "id": 13,
    "name": "download",
    "type": "image"
   },
   {
    "id": 14,
    "name": "截图",
    "type": "image"
   },
   {
    "id": 15,
    "name": "分镜参考图",
    "type": "image"
   },
   {
    "id": 16,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 17,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 18,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 19,
    "name": "QQ20260706-181701",
    "type": "image"
   },
   {
    "id": 20,
    "name": "分镜参考图",
    "type": "image"
   },
   {
    "id": 21,
    "name": "师尊",
    "type": "image",
    "prompt": "身份修仙宗门长老，男，70岁，苍老而清瘦。披散着凌乱的白发。刀刻般皱纹的脸庞，深邃灰瞳，肤色极其苍白虚弱。上衣穿着胸口被鲜血大面积染红的纯白道袍，下装白色长裤，白色布鞋，无帽。无配饰。神态极其虚弱但眼神透露出决绝与悲壮。高质量专业角色设定图，横向构图，纯白色纯净背景，中性摄影棚灯光，平光布光；布局结构：正面半身特写 + 全身正面居中 + 左侧面视图 + 背面视图，无任何道具或背景物体。光影：中性摄影棚灯光，柔和的前侧光，清晰的轮廓定义，自然的肤色，面部清晰服装可辨识，平视镜头，完整全身，无裁剪。不得出现任何道具 / 武器 / 食物 / 饮料 / 手持物（角色空手）；不得出现复杂动作、夸张表情、面部遮挡；不得出现环境背景（仅白色）；不得出现其他角色；确保所有视图中的面部特征、发型、体型和服装保持一致；不得出现文字、水印、标签、UI元素；无背景场景，无过度风格化。[视觉风格：古代东方神话·电影级写实 | 炽红战火与幽蓝法阵强对比冷暖调 | 沉浸式体积光与烈火硬阴影 | 8K高清电影摄影质感 [真人]]",
    "model": "lib-image-2",
    "mode": "text2image",
    "ratio": "2:1",
    "resolution": "2K"
   },
   {
    "id": 22,
    "name": "首帧",
    "type": "image"
   },
   {
    "id": 23,
    "name": "符文巨剑",
    "type": "image",
    "prompt": "巨型天罚降维打击武器。六视图详细描述：庞大遮天的粗糙石制宽阔剑刃，剑身表面雕刻并密布着闪烁不祥微光的古老金色符文，剑刃边缘有风化与物理裂痕。材质细节描述为极具物理厚重感的玄武岩质地，金色符文呈自发光状态。高质量写实道具多角度展示图，横向构图，以 2 行 3 列的干净网格整齐排版，展示道具的六个极正视角。纯白色纯净背景，专业产品影棚摄影，标准六视图参考。六视图包括：绝对正前方视图、绝对正后方视图、绝对左侧视图、绝对右侧视图、绝对正上方俯拍视图、绝对正下方仰拍视图。所有视图必须是同一件道具，材质、颜色、比例、结构完全一致。使用超长焦镜头或移轴镜头效果，将透视变形降到最低，物体所有本该平行的边缘在画面中保持平行，接近正交投影。每个视图都像在专业产品影棚中用三脚架精密校准拍摄，构图绝对端正，物体在每个格子中居中，无任何倾斜、旋转或透视畸变。画面出不得出现任何人物、角色、人群、人影等；不得出现手、脚、人脸、场景、建筑、自然景观；无其他道具；无文字、无水印、无 logo、无 UI 元素，不要任何剧情事件，保持道具本体清晰、保持完整轮廓、保持所有角度的材质和结构一致。[视觉风格：古代东方神话·电影级写实 | 炽红战火与幽蓝法阵强对比冷暖调 | 沉浸式体积光与烈火硬阴影 | 8K高清电影摄影质感 [真人]]",
    "model": "lib-image-2",
    "mode": "text2image",
    "ratio": "2:1",
    "resolution": "2K"
   },
   {
    "id": 24,
    "name": "分镜参考图",
    "type": "image"
   },
   {
    "id": 25,
    "name": "截图",
    "type": "image"
   },
   {
    "id": 26,
    "name": "少年林轩",
    "type": "image",
    "prompt": "身份古代修仙宗门弟子，男，15岁，中等偏瘦体型。凌乱的黑色长发。瓜子脸，黑瞳，白皙肤色上沾满鲜血与黑色的灰烬。上衣穿着严重破损的素白交领长袍，下装同色长裤，黑色布鞋，无帽。无配饰。神态充满极度的惊恐与无法掩饰的悲愤。高质量专业角色设定图，横向构图，纯白色纯净背景，中性摄影棚灯光，平光布光；布局结构：正面半身特写 + 全身正面居中 + 左侧面视图 + 背面视图，无任何道具或背景物体。光影：中性摄影棚灯光，柔和的前侧光，清晰的轮廓定义，自然的肤色，面部清晰服装可辨识，平视镜头，完整全身，无裁剪。不得出现任何道具 / 武器 / 食物 / 饮料 / 手持物（角色空手）；不得出现复杂动作、夸张表情、面部遮挡；不得出现环境背景（仅白色）；不得出现其他角色；确保所有视图中的面部特征、发型、体型和服装保持一致；不得出现文字、水印、标签、UI元素；无背景场景，无过度风格化。[视觉风格：古代东方神话·电影级写实 | 炽红战火与幽蓝法阵强对比冷暖调 | 沉浸式体积光与烈火硬阴影 | 8K高清电影摄影质感 [真人]]",
    "model": "lib-image-2",
    "mode": "text2image",
    "ratio": "2:1",
    "resolution": "2K"
   },
   {
    "id": 27,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 28,
    "name": "首帧",
    "type": "image"
   },
   {
    "id": 29,
    "name": "首帧",
    "type": "image"
   },
   {
    "id": 30,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 31,
    "name": "天罚巨剑",
    "type": "image",
    "prompt": "庞大古老的巨型石剑，剑身粗犷，表面布满风化纹理与岁月痕迹，材质为深灰色古老岩石。高质量写实道具多角度展示图，横向构图，以 2 行 3 列的干净网格整齐排版，展示道具的六个极正视角。纯白色纯净背景，专业产品影棚摄影，标准六视图参考。六视图包括：绝对正前方视图、绝对正后方视图、绝对左侧视图、绝对右侧视图、绝对正上方俯拍视图、绝对正下方仰拍视图。所有视图必须是同一件道具，材质、颜色、比例、结构完全一致。使用超长焦镜头或移轴镜头效果，将透视变形降到最低，物体所有本该平行的边缘在画面中保持平行，接近正交投影。每个视图都像在专业产品影棚中用三脚架精密校准拍摄，构图绝对端正，物体在每个格子中居中，无任何倾斜、旋转或透视畸变。画面出不得出现任何人物、角色、人群、人影等；不得出现手、脚、人脸、场景、建筑、自然景观；无其他道具；无文字、无水印、无 logo、无 UI 元素，不要任何剧情事件，保持道具本体清晰、保持完整轮廓、保持所有角度的材质和结构一致。[视觉风格：东方玄幻·电影级写实[冷峻灰暗调与土黄色风沙 + 强对比光影与压抑感 + 物理粒子高清电影质感 + 真人]]",
    "model": "lib-image-2",
    "mode": "text2image",
    "ratio": "2:1",
    "resolution": "2K"
   },
   {
    "id": 32,
    "name": "首帧",
    "type": "image"
   },
   {
    "id": 33,
    "name": "首帧",
    "type": "image"
   },
   {
    "id": 34,
    "name": "生锈断剑",
    "type": "image",
    "prompt": "古代修仙兵器道具，一柄从中间折断的青铜残剑。六视图详细描述：剑刃满是残破的缺口与厚重的红褐色铁锈，剑柄为古朴的青铜材质，缠绕着陈旧发黑的破布条，剑身暗淡无光，充满历史沧桑感。材质细节描述为粗糙的氧化金属与腐朽的棉麻织物。高质量写实道具多角度展示图，横向构图，以 2 行 3 列的干净网格整齐排版，展示道具的六个极正视角。纯白色纯净背景，专业产品影棚摄影，标准六视图参考。六视图包括：绝对正前方视图、绝对正后方视图、绝对左侧视图、绝对右侧视图、绝对正上方俯拍视图、绝对正下方仰拍视图。所有视图必须是同一件道具，材质、颜色、比例、结构完全一致。使用超长焦镜头或移轴镜头效果，将透视变形降到最低，物体所有本该平行的边缘在画面中保持平行，接近正交投影。每个视图都像在专业产品影棚中用三脚架精密校准拍摄，构图绝对端正，物体在每个格子中居中，无任何倾斜、旋转或透视畸变。画面出不得出现任何人物、角色、人群、人影等；不得出现手、脚、人脸、场景、建筑、自然景观；无其他道具；无文字、无水印、无 logo、无 UI 元素，不要任何剧情事件，保持道具本体清晰、保持完整轮廓、保持所有角度的材质和结构一致。[视觉风格：古代东方神话·电影级写实 | 炽红战火与幽蓝法阵强对比冷暖调 | 沉浸式体积光与烈火硬阴影 | 8K高清电影摄影质感 [真人]]",
    "model": "lib-image-2",
    "mode": "text2image",
    "ratio": "2:1",
    "resolution": "2K"
   },
   {
    "id": 35,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 36,
    "name": "白衣青年",
    "type": "image",
    "prompt": "东方暗黑玄幻设定，二十五岁男性，身形挺拔如剑。一头漆黑长发，身披素白长袍，无复杂配饰。眼神深邃冰冷，气质孤绝，右手掌心有一道深可见骨的陈年旧疤痕。高质量专业角色设定图，横向构图，纯白色纯净背景，中性摄影棚灯光，平光布光；布局结构：正面半身特写 + 全身正面居中 + 左侧面视图 + 背面视图，无任何道具或背景物体。光影：中性摄影棚灯光，柔和的前侧光，清晰的轮廓定义，自然的肤色，面部清晰服装可辨识，平视镜头，完整全身，无裁剪。不得出现任何道具 / 武器 / 食物 / 饮料 / 手持物（角色空手）；不得出现复杂动作、夸张表情、面部遮挡；不得出现环境背景（仅白色）；不得出现其他角色；确保所有视图中的面部特征、发型、体型和服装保持一致；不得出现文字、水印、标签、UI元素；无背景场景，无过度风格化。[视觉风格：东方玄幻·电影级写实[冷峻灰暗调与土黄色风沙 + 强对比光影与压抑感 + 物理粒子高清电影质感 + 真人]]",
    "model": "lib-image-2",
    "mode": "text2image",
    "ratio": "2:1",
    "resolution": "2K"
   },
   {
    "id": 37,
    "name": "首帧",
    "type": "image"
   },
   {
    "id": 38,
    "name": "分镜参考图",
    "type": "image"
   },
   {
    "id": 39,
    "name": "少年林轩",
    "type": "image",
    "prompt": "身份古代修仙宗门弟子，男，15岁，中等偏瘦体型。凌乱的黑色长发。瓜子脸，黑瞳，白皙肤色上沾满鲜血与黑色的灰烬。上衣穿着严重破损的素白交领长袍，下装同色长裤，黑色布鞋，无帽。无配饰。神态充满极度的惊恐与无法掩饰的悲愤。高质量专业角色设定图，横向构图，纯白色纯净背景，中性摄影棚灯光，平光布光；布局结构：正面半身特写 + 全身正面居中 + 左侧面视图 + 背面视图，无任何道具或背景物体。光影：中性摄影棚灯光，柔和的前侧光，清晰的轮廓定义，自然的肤色，面部清晰服装可辨识，平视镜头，完整全身，无裁剪。不得出现任何道具 / 武器 / 食物 / 饮料 / 手持物（角色空手）；不得出现复杂动作、夸张表情、面部遮挡；不得出现环境背景（仅白色）；不得出现其他角色；确保所有视图中的面部特征、发型、体型和服装保持一致；不得出现文字、水印、标签、UI元素；无背景场景，无过度风格化。[视觉风格：古代东方神话·电影级写实 | 炽红战火与幽蓝法阵强对比冷暖调 | 沉浸式体积光与烈火硬阴影 | 8K高清电影摄影质感 [真人]]",
    "model": "lib-image-2",
    "mode": "text2image",
    "ratio": "2:1",
    "resolution": "2K"
   },
   {
    "id": 40,
    "name": "问天宗废墟",
    "type": "image",
    "prompt": "室外宏观建筑废墟，夜间，天空雷暴积雨云密布并带有紫色闪电，主要光源为冲天烈火的暖红色光。空间主体为被毁的古代东方修仙宗门，背景层是燃烧的连绵大殿废墟与雷暴夜空，前景层满是断裂的青石板、折断的兵器与熊熊烈火。整体氛围极度压抑、惨烈且充满史诗悲壮感。高质量专业场景设定图，横向构图，以 2 行 2 列的干净网格四等分整齐排版，每个格子都是独立的 16:9 横向画面，展示同一场景的四个大全景视角（1为正面中心线大全景视图，镜头正对场景中心轴，构图严格居中，画面同时包含顶面与底面，尽量展示完整空间层次、更多环境细节和深景深；2以1的中心线为参考，摄像机移动到场景左前方45度位置的大全景视图，镜头仍对准场景核心区域；3为以1的中心线为参考，摄像机移动到场景右前方45度位置的大全景视图；4为镜头在室内最深处向外拍摄的正中心全景图。四个视角必须表现同一地点、同一时间、同一天气、同一光源、同一空间结构和同一美术风格。环境清晰，细节丰富，景深较深，光影自然，专业摄影，超清画质。不得出现任何人物（这是空场景参考图），也不得出现人群、背影、剪影、人脸、手脚、人物倒影、人物影子、照片人物、屏幕人物、镜中人物、剧情事件、人物活动；不得让四个视角表现成四个不同场景；不得改变建筑结构、空间比例、主体位置、材质、色彩、天气、时间段或光源方向；画面构图不得倾斜、透视畸变、广角畸变、变形、扭曲；不得出现鱼眼视角、斜角、极端俯视、极端仰视；正面视图必须居中、对称、中心线构图；左前方 45 度、右前方 45 度和背后视角必须保持镜头稳定、空间连贯、比例一致；禁止模糊、低画质；禁止景深太浅；不得出现文字、水印、签名、边框、标签、UI元素、杂乱元素。[视觉风格：古代东方神话·电影级写实 | 炽红战火与幽蓝法阵强对比冷暖调 | 沉浸式体积光与烈火硬阴影 | 8K高清电影摄影质感 [真人]]",
    "model": "lib-image-2",
    "mode": "text2image",
    "ratio": "2:1",
    "resolution": "2K"
   },
   {
    "id": 41,
    "name": "首帧",
    "type": "image"
   },
   {
    "id": 42,
    "name": "素材-风格-东方玄幻武侠修仙世界",
    "type": "material-style"
   },
   {
    "id": 43,
    "name": "文本节点 2",
    "type": "text"
   },
   {
    "id": 44,
    "name": "文本节点 15",
    "type": "text"
   },
   {
    "id": 45,
    "name": "文本节点 4",
    "type": "text"
   },
   {
    "id": 46,
    "name": "文本节点 3",
    "type": "text"
   },
   {
    "id": 47,
    "name": "文本节点 2",
    "type": "text"
   },
   {
    "id": 48,
    "name": "文本节点 14",
    "type": "text"
   },
   {
    "id": 49,
    "name": "文本节点 4",
    "type": "text"
   },
   {
    "id": 50,
    "name": "文本节点 2",
    "type": "text"
   },
   {
    "id": 51,
    "name": "文本节点 7",
    "type": "text"
   },
   {
    "id": 52,
    "name": "文本节点 5",
    "type": "text"
   },
   {
    "id": 53,
    "name": "剪辑",
    "type": "video"
   },
   {
    "id": 54,
    "name": "视频节点 8_无声",
    "type": "video"
   },
   {
    "id": 55,
    "name": "视频节点 13",
    "type": "video",
    "prompt": "{{Mixed 1}}大全景,音效是大火燃烧的声音,俯视镜头一个镜头,固定镜头不生成任何背景音乐",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 5,
    "resolution": "720p"
   },
   {
    "id": 56,
    "name": "分镜视频-#3",
    "type": "video",
    "prompt": "起始为仰拍镜头。随后镜头缓慢向前推进，并伴随轻微的晃动以增强威压感。约第2秒，巨物仿佛苏醒。天穹传出带有混响的傲慢沉稳声音：“竟敢直视天威?问天宗余孽，还不跪下领死？!”结束状态为巨剑微微震颤，音效为震耳欲聋的雷鸣与空灵的对白回响。[视觉风格：仙侠史诗·真人写实电影。冷峻灰蓝天空与极高饱和度暗红剑气形成极致对比，强逆光与丁达尔效应，沉重体积雾，8K电影级画质，真人。]不能生成背景音乐,不能有字幕",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 11,
    "resolution": "720p"
   },
   {
    "id": 57,
    "name": "分镜视频-#1_无声",
    "type": "video"
   },
   {
    "id": 58,
    "name": "视频节点 7",
    "type": "video",
    "prompt": "首帧 {{Mixed 4}} 把 {{Mixed 1}} 中身着白衣、面容沉稳冷峻、掌心带有陈年旧疤痕的年轻男性作为主体1，把 {{Mixed 3}} 中悬浮于苍穹之上、散发压迫感的巨型金属长剑作为主体2。\n\n参考 {{Mixed 1}} 中的主体1与 {{Mixed 3}} 中的主体2，生成一段主体1在漫天黄沙中仰望主体2并展示手心疤痕的东方玄幻电影感视频。\n\n镜头1：近景，机位从主体1（白衣青年）侧后方起始，平滑向右侧环绕移动至正正面特写。主体1缓缓仰头，视线由平视转为凝视苍穹中的主体2（天罚巨剑），眼神闪过一丝冰冷寒芒，背景中黄沙高速流动，伴随狂风呼啸声与史诗感的大提琴背景音。主体1内心独白：“这柄‘ {{Mixed 3}} ’，在我的故乡上空……”。\n\n镜头2：特写，主体1保持仰头姿态，缓慢抬起右手至镜头前方并摊开掌心。镜头焦点从面部平滑虚化并转移至右手。\n\n镜头3：极特写，焦点完全锁死在主体1掌心上的很多陈年旧疤痕上，随着指尖的细微颤动，强对比光影放大疤痕的凹凸质感，颗粒感极强的黄沙从指缝间掠过，主体1语气沉重地说：“悬了整整三千六百五十个日夜。”，末尾伴随一声震颤心神的太鼓重击声与风声回荡。\n\n东方玄幻电影级写实画风，冷峻灰暗调与土黄色风沙，强对比体积光、压抑感与高精物理粒子质感。\n保持镜头,不要任何的背景音乐",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 15,
    "resolution": "720p"
   },
   {
    "id": 59,
    "name": "视频节点 2",
    "type": "video",
    "prompt": "{{Mixed 1}} 只作为参考, ,固定镜头,俯视地面镜头,粗糙的沙粒和灰尘在地面上猛烈飞卷。持续5秒。黄金时刻光照，戏剧性的阴影，照片级真实，8K分辨率，史诗奇幻氛围，超高细节纹理，慢动作,然后一只脚 {{Mixed 2}} 慢慢走入这个地面,电影镜头,只有音效,没有音乐生成",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 10,
    "resolution": "720p"
   },
   {
    "id": 60,
    "name": "分镜视频-#5",
    "type": "video",
    "prompt": "\n仙侠史诗真人电影画风，冷峻灰蓝天空与极高饱和度暗红剑气形成极致对比，强逆光与丁达尔效应，沉重体积雾，8K电影级画质。不能生成背景音乐,不能有字幕",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 9,
    "resolution": "720p"
   },
   {
    "id": 61,
    "name": "视频节点 5",
    "type": "video",
    "prompt": "{{Mixed 1}} 只作为地面参考.固定机位，超近景低角度镜头，画面只拍摄一片干燥的黄沙地面，细腻沙粒和风吹出的浅浅纹路清晰可见，空气中有少量漂浮尘埃。午后强烈阳光从侧后方斜照，暖黄色电影色调，荒漠、寂静、压迫的氛围。前半段画面几乎静止，只有微风轻轻吹动沙粒。随后一只脚 {{Mixed 2}} 从画面边缘缓慢踏入，鞋底压进松软黄沙，沙粒塌陷，细小尘土被踩起并缓慢散开。脚停稳后有轻微重心下沉。镜头始终固定不移动，真实物理细节，浅景深，写实电影质感，氛围感强。只有音效,没有音乐.",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 10,
    "resolution": "720p"
   },
   {
    "id": 62,
    "name": "分镜视频-#3",
    "type": "video",
    "prompt": "起始状态：@白衣青年({{Mixed 1}} )[char-1]保持仰头凝望的姿态。动作过程：约第1秒，@白衣青年({{Mixed 1}} )[char-1]缓慢抬起右手至镜头前方，慢慢摊开掌心。镜头焦点从人物面部平滑地虚化并转移至右手。约第3秒，镜头焦点完全锁定在掌心那道陈年旧疤痕上，随着指尖的细微颤动，疤痕的凹凸感在强对比光影下被放大，黄沙在指缝间掠过。结束状态：镜头静止在大特写位，焦点死死锁死在手心的疤痕上。对白：@白衣青年({{Mixed 1}} )（语气沉重）：“悬了整整三千六百五十个日夜。” 音效：一声沉重、震颤心神的太鼓声在第3秒重击，伴随风声回荡收尾。 [视觉风格：东方玄幻·电影级写实[冷峻灰暗调与土黄色风沙 + 强对比光影与压抑感 + 物理粒子高清电影质感 + 真人]]",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 6,
    "resolution": "720p"
   },
   {
    "id": 63,
    "name": "分镜视频-#7",
    "type": "video",
    "prompt": "起始状态为@断魂崖( {{Mixed 2}} )全面崩塌，烟尘漫天。约第1秒，@林轩( {{Mixed 1}} )化作的红色流星猛然冲出云雾。动作过程为红光以极快的速度划破天际，拖曳着如彗星般的暗红尾焰，笔直飞向画面中心那柄静止的巨大石剑。随后，红光与巨剑剑尖即将在视觉上重合。在第6秒左右，画面在极致的对抗中猛然产生一次剧烈的白光闪烁并定格。**砰**！林轩脚下的山崖轰然碎裂。 他化作一道刺目的暗红色流星，拖拽着长长的血色尾焰，不仅没有逃避，反而笔直地、悍不畏死地朝着天空中那柄庞大无比的“天罚巨剑”的剑尖撞去！\n\n**画面定格**：浩瀚的云层下，渺小的白衣身影与倒悬的擎天巨剑即将相撞，犹如尘埃向神明挥出了致命一击。\n\n**【片名浮现：《悬剑劫》】**音效为惊天动地的爆炸重音（BOOM），随后转入悠长而苍凉的史诗管弦乐余音。[视觉风格：仙侠史诗·真人写实电影。冷峻灰蓝天空与极高饱和度暗红剑气形成极致对比，强逆光与丁达尔效应，沉重体积雾，8K电影级画质，真人。]不能生成背景音乐,不能有字幕",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 15,
    "resolution": "720p"
   },
   {
    "id": 64,
    "name": "视频节点 11",
    "type": "video",
    "prompt": "{{Mixed 1}} 的大全景,音效是大火燃烧的声音,一个镜头,不生成任何背景音乐",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 5,
    "resolution": "720p"
   },
   {
    "id": 65,
    "name": "分镜视频-#3_无声",
    "type": "video"
   },
   {
    "id": 66,
    "name": "分镜视频-#6",
    "type": "video",
    "prompt": "起始为@林轩( {{Mixed 1}} )面部特写，双眼死死盯着上方。动作过程为@林轩( {{Mixed 1}} )嘴唇张开，吐出最后的字句。约第2秒，他咬牙一字一顿地说出：“什么叫，逆天而行！”此时背景音瞬间静默，只留下他清晰而充满杀意的呼吸与咬字声。随后，他瞳孔深处的红光剧烈闪烁。赋予画面极强的节奏感。[视觉风格：仙侠史诗·真人写实电影。冷峻灰蓝天空与极高饱和度暗红剑气形成极致对比，强逆光与丁达尔效应，沉重体积雾，8K电影级画质，真人。]不能生成背景音乐,不能有字幕",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 5,
    "resolution": "720p"
   },
   {
    "id": 67,
    "name": "视频节点 8",
    "type": "video"
   },
   {
    "id": 68,
    "name": "分镜视频-#1",
    "type": "video",
    "prompt": "起始状态：镜头处于极低角度，地面黄沙走石，@白衣青年( {{Mixed 1}} )[char-1]背对镜头，素白长袍的下摆在烈风中狂乱摆动。身上和手上没有任何武器.动作过程：镜头从低机位缓慢向上平滑摇移，随后越过@白衣青年( {{Mixed 1}} )[char-1]的左肩稳步向前推进。约第3秒，随着镜头越过肩膀，云层深处透出的@天罚巨剑( {{Mixed 3}} )[prop-1]完全展露在画面上方，构成巨大的视觉压迫。@白衣青年( {{Mixed 1}} )[char-1]始终保持静止。结束状态：镜头停留在越肩视角，注视着远方云层下的@天罚巨剑( {{Mixed 3}} )[prop-1]。对白：@白衣青年( {{Mixed 1}} )（沧桑低语）：“十年了……” 音效：呼啸的狂风环境音。 [视觉风格：东方玄幻·电影级写实[冷峻灰暗调与土黄色风沙 + 强对比光影与压抑感 + 物理粒子高清电影质感 + 真人]]不要任何的背景音乐",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 9,
    "resolution": "720p"
   },
   {
    "id": 69,
    "name": "视频节点 2_无声",
    "type": "video"
   },
   {
    "id": 70,
    "name": "视频节点 2",
    "type": "video",
    "prompt": "巨剑 {{Mixed 1}} 发射雷电咒法",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 5,
    "resolution": "720p"
   },
   {
    "id": 71,
    "name": "视频节点 7_无声",
    "type": "video"
   },
   {
    "id": 72,
    "name": "分镜视频-#4",
    "type": "video",
    "prompt": "起始为@林轩( {{Mixed 1}} )微低着头的姿态。动作开始，他缓缓抬起头，视线直冲云霄。约第3秒，他脸上浮现出一抹笑容，眼神锁定天上的巨剑。 {{Mixed 1}} 要始终面对巨剑 {{Mixed 2}} ( {{Mixed 1}} 背面绝对不能出现巨剑 {{Mixed 2}} )镜头采用手持摄影的微晃感，并围绕@林轩( {{Mixed 1}} )进行半环绕运镜。他在雷鸣声中冷静开口说道：“天威？当年你们降下这柄破剑，压断了我宗的脊梁，杀了我三千同门。”台词语速是低语说完话要有一秒的剩余时间。音效中风声与雷声交织到顶点。[视觉风格：仙侠史诗·真人写实电影。冷峻灰蓝天空与极高饱和度暗红剑气形成极致对比，强逆光与丁达尔效应，沉重体积雾，8K电影级画质，真人。]不能生成背景音乐,不能有字幕",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 15,
    "resolution": "720p"
   },
   {
    "id": 73,
    "name": "视频节点 10",
    "type": "video",
    "prompt": "这把巨剑一直悬浮 {{Mixed 1}} ,并不断生出雷电攻击四周,一秒钟开始,男主旁白音色参考 {{Mixed 2}} ,台词: :\"那九霄之上，那群自诩为神明的老贼，贪图我宗至宝，落下的屠刀。:语气沧桑而愤怒,但不能激动.不要任何字幕,只有旁白,并且不要任何的背景音乐",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 11,
    "resolution": "720p"
   },
   {
    "id": 74,
    "name": "视频节点 12",
    "type": "video",
    "prompt": "{{Mixed 1}}大全景,音效是大火燃烧的声音,一个镜头,固定镜头不生成任何背景音乐",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 5,
    "resolution": "720p"
   },
   {
    "id": 75,
    "name": "分镜视频-#1",
    "type": "video",
    "prompt": "回忆的白光后起始状态为@林轩( {{Mixed 1}} )看着手里的伤痕 {{Mixed 4}} ，眼神低垂带着哀恸。动作开始，约第1秒，他猛然抬眼，眼神瞬间转为冰冷，直视斜前方。随后在第2秒至第5秒，他右手发力，缓缓将@生锈断剑( {{Mixed 3}} )从剑鞘中拔出。剑身与护手摩擦产生刺耳的金属擦痕。结束状态为断剑残刃 {{Mixed 3}} ，@林轩( {{Mixed 1}} )面部表情凝固在一种绝对的冷酷中，长剑{{Mixed 2}}始终在 {{Mixed 1}} 面前,背景始终是 {{Mixed 2}} 这种构图背景中的长发随狂风疯狂向后飞舞。环境音中伴随风声的怒吼与铁器摩擦声。[视觉风格：仙侠史诗·真人写实电影。冷峻灰蓝天空与极高饱和度暗红剑气形成极致对比，强逆光与丁达尔效应，沉重体积雾，8K电影级画质，真人。]\n不能生成任何背景音乐",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 8,
    "resolution": "720p"
   },
   {
    "id": 76,
    "name": "分镜视频-#2",
    "type": "video",
    "prompt": "起始状态为首帧 {{Mixed 5}} , {{Mixed 1}} 拔出{{Mixed 3}}断剑来,转头面向巨剑{{Mixed 4}} 静立在悬崖边。约第3秒，暗红色剑意如粘稠的血液般从他脚下爆发并向四周蔓延。接着，镜头开始缓慢后拉并切换为轻微俯视视角，展示脚下的岩石被红光触碰后瞬间碎裂并风化成齑粉的过程。第4秒，@林轩( {{Mixed 1}} )嘴唇开合，声音低哑冷冽：“10年了……师尊，我终于修成了。”结束状态为漫天沙尘伴随暗红光晕升腾，@林轩( {{Mixed 1}} )在光影中心显得杀气腾腾，音效充斥着重低音的轰鸣与岩石沙化声。[视觉风格：仙侠史诗·真人写实电影。冷峻灰蓝天空与极高饱和度暗红剑气形成极致对比，强逆光与丁达尔效应，沉重体积雾，8K电影级画质，真人。]不能生成背景音乐,不能有字幕",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 9,
    "resolution": "720p"
   },
   {
    "id": 77,
    "name": "分镜视频-#2",
    "type": "video",
    "prompt": "起始状态：接续上镜，镜头处于侧后方，捕捉@白衣青年({{Mixed 1}} )[char-1]的侧脸轮廓。动作过程：机位开始平滑地向右侧环绕移动，推至人物的正正面特写。约第2秒，@白衣青年({{Mixed 1}} )[char-1]缓缓仰起头，视线由平视转为凝死苍穹中的@天罚巨剑({{Mixed 3}} )[prop-1]，眼神中闪过一丝冰冷的寒芒。空气中的黄沙持续高速流动。结束状态：镜头定格在@白衣青年({{Mixed 1}} )[char-1]仰头凝望的面部特写，表情沉稳而冰冷。对白：@白衣青年({{Mixed 1}} )（内心独白）：“这柄‘@天罚巨剑({{Mixed 3}} )’，在我的故乡上空……” 音效：狂风持续呼啸，大提琴音色加重，营造强烈的史诗宿命感。 [视觉风格：东方玄幻·电影级写实[冷峻灰暗调与土黄色风沙 + 强对比光影与压抑感 + 物理粒子高清电影质感 + 真人]]",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 7,
    "resolution": "720p"
   },
   {
    "id": 78,
    "name": "视频节点 3",
    "type": "video",
    "prompt": "```json\n{\n \"action\": \"text_to_video\",\n \"action_input\": \"夜色深沉，画面呈现出极度写实的黑暗东方奇幻电影质感。镜头贴着满是残破青石板、折断兵器与大片血迹的地面缓慢向前平移推进。远处，宏伟的古典修仙大殿废墟正在熊熊烈火中疯狂燃烧，炽热的火光将夜空映得通红，空气中漂浮着滚滚黑烟与燃烧的余烬。紧接着，镜头以极具压迫感的大仰角缓慢向上摇起，直视夜空。天穹之上，厚重如墨的积雨云被一股恐怖的物理力量生生撕裂，一截庞大到遮天蔽日的巨型石制剑刃阴影带着毁灭性的力量悬浮在天上 参考 {{Mixed 3}} 的高度。巨剑表面布满古老的金色符文，闪烁着不祥的微光，四周环绕着狂暴交织的紫色雷电。强烈的冷色调体积光穿透翻滚的云层，与地面的赤红火光形成极致的色彩碰撞。视频呈现全高清4K画质，60帧的高流畅度，光影对比极其浓烈，充满史诗般的视觉冲击力和令人窒息的巨物恐惧感。\",\n \"supplementary\": {\n \"duration\": \"5-8秒\",\n \"copy\": \"十年前，问天宗的劫难，是从那一刻开始……\",男主音色参考 {{Mixed 2}} ,说完话后保留一秒的间隙\n \"soundtrack_suggestion\": \"低沉呼啸的风声伴随着火焰燃烧的劈啪声开场，随后紧接震耳欲聋的沉闷雷鸣与极其强烈的空间撕裂巨响，营造出令人窒息的史诗级灾难压迫感。\"\n }\n}\n```全程不能使用背景音乐",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 10,
    "resolution": "720p"
   },
   {
    "id": 79,
    "name": "视频节点 2",
    "type": "video",
    "prompt": "{{Mixed 1}} 相同音色和语气,台词:\"我那时才知道,我三千同宗惨遭灭门,竟然只是那天道贪图我宗至宝,寂灭剑骨.\"台词从第一秒就开始说话",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 15,
    "resolution": "480p"
   },
   {
    "id": 80,
    "name": "视频节点 4",
    "type": "video"
   },
   {
    "id": 81,
    "name": "分镜视频-#4_无声",
    "type": "video"
   },
   {
    "id": 82,
    "name": "视频23",
    "type": "video"
   }
  ],
  "edges": [
   [
    32,
    79
   ],
   [
    56,
    32
   ],
   [
    22,
    76
   ],
   [
    20,
    60
   ],
   [
    68,
    77
   ],
   [
    68,
    57
   ],
   [
    64,
    35
   ],
   [
    15,
    78
   ],
   [
    6,
    79
   ],
   [
    24,
    75
   ],
   [
    72,
    6
   ],
   [
    58,
    5
   ],
   [
    71,
    18
   ],
   [
    38,
    62
   ],
   [
    36,
    12
   ],
   [
    36,
    11
   ],
   [
    53,
    37
   ],
   [
    36,
    63
   ],
   [
    22,
    56
   ],
   [
    36,
    60
   ],
   [
    38,
    68
   ],
   [
    79,
    8
   ],
   [
    38,
    52
   ],
   [
    30,
    58
   ],
   [
    62,
    22
   ],
   [
    15,
    68
   ],
   [
    64,
    17
   ],
   [
    53,
    16
   ],
   [
    56,
    65
   ],
   [
    52,
    50
   ],
   [
    11,
    3
   ],
   [
    18,
    75
   ],
   [
    43,
    78
   ],
   [
    36,
    44
   ],
   [
    22,
    75
   ],
   [
    79,
    69
   ],
   [
    22,
    12
   ],
   [
    24,
    44
   ],
   [
    37,
    64
   ],
   [
    5,
    78
   ],
   [
    72,
    27
   ],
   [
    68,
    28
   ],
   [
    82,
    41
   ],
   [
    36,
    66
   ],
   [
    28,
    61
   ],
   [
    38,
    58
   ],
   [
    38,
    70
   ],
   [
    49,
    51
   ],
   [
    38,
    11
   ],
   [
    36,
    75
   ],
   [
    68,
    7
   ],
   [
    36,
    80
   ],
   [
    52,
    49
   ],
   [
    15,
    11
   ],
   [
    36,
    76
   ],
   [
    68,
    30
   ],
   [
    75,
    14
   ],
   [
    38,
    48
   ],
   [
    56,
    10
   ],
   [
    36,
    68
   ],
   [
    35,
    74
   ],
   [
    72,
    81
   ],
   [
    38,
    77
   ],
   [
    52,
    48
   ],
   [
    19,
    80
   ],
   [
    50,
    11
   ],
   [
    78,
    25
   ],
   [
    24,
    12
   ],
   [
    49,
    43
   ],
   [
    22,
    78
   ],
   [
    32,
    59
   ],
   [
    15,
    58
   ],
   [
    58,
    33
   ],
   [
    36,
    58
   ],
   [
    48,
    44
   ],
   [
    24,
    76
   ],
   [
    24,
    60
   ],
   [
    22,
    66
   ],
   [
    22,
    72
   ],
   [
    22,
    60
   ],
   [
    36,
    61
   ],
   [
    44,
    12
   ],
   [
    67,
    9
   ],
   [
    36,
    62
   ],
   [
    25,
    73
   ],
   [
    38,
    76
   ],
   [
    35,
    55
   ],
   [
    15,
    77
   ],
   [
    14,
    76
   ],
   [
    67,
    54
   ],
   [
    52,
    47
   ],
   [
    22,
    63
   ],
   [
    5,
    73
   ],
   [
    49,
    45
   ],
   [
    12,
    4
   ],
   [
    68,
    46
   ],
   [
    36,
    77
   ],
   [
    36,
    59
   ],
   [
    36,
    72
   ],
   [
    58,
    71
   ]
  ]
 },
 "sword2": {
  "nodes": [
   {
    "id": 1,
    "name": "shot_06_pov_push_up_from_rubble",
    "type": "image"
   },
   {
    "id": 2,
    "name": "xuanjianjie_60s_prompt_storyboard_part1",
    "type": "image"
   },
   {
    "id": 3,
    "name": "shot_04_pov_side_tribulation",
    "type": "image"
   },
   {
    "id": 4,
    "name": "shot_05_pov_blasted_into_ruins",
    "type": "image"
   },
   {
    "id": 5,
    "name": "xuanjianjie_60s_prompt_storyboard_part2",
    "type": "image"
   },
   {
    "id": 6,
    "name": "截图",
    "type": "image"
   },
   {
    "id": 7,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 8,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 9,
    "name": "shot_02_pov_left_fire_escape",
    "type": "image"
   },
   {
    "id": 10,
    "name": "尾帧",
    "type": "image"
   },
   {
    "id": 11,
    "name": "shot_01_pov_white_flash",
    "type": "image"
   },
   {
    "id": 12,
    "name": "shot_03_pov_right_escape",
    "type": "image"
   },
   {
    "id": 13,
    "name": "shot_11a_pov_master_back_splits_lightning",
    "type": "image"
   },
   {
    "id": 14,
    "name": "截图",
    "type": "image"
   },
   {
    "id": 15,
    "name": "shot_01_pov_white_flash",
    "type": "image"
   },
   {
    "id": 16,
    "name": "shot_11b_pov_master_turns_grabs_wrist",
    "type": "image"
   },
   {
    "id": 17,
    "name": "shot_07_pov_tilt_up_giant_sword",
    "type": "image"
   },
   {
    "id": 18,
    "name": "师尊",
    "type": "image"
   },
   {
    "id": 19,
    "name": "首帧",
    "type": "image"
   },
   {
    "id": 20,
    "name": "白衣青年 (1)",
    "type": "image"
   },
   {
    "id": 21,
    "name": "截图",
    "type": "image"
   },
   {
    "id": 22,
    "name": "shot_09_pov_giant_sword_casts_lightning",
    "type": "image"
   },
   {
    "id": 23,
    "name": "shot_08_pov_megalophobia_sword",
    "type": "image"
   },
   {
    "id": 24,
    "name": "shot_10_pov_lightning_impact",
    "type": "image"
   },
   {
    "id": 25,
    "name": "shot_12_pov_master_collapses",
    "type": "image"
   },
   {
    "id": 26,
    "name": "文本节点 2",
    "type": "text"
   },
   {
    "id": 27,
    "name": "文本节点 2",
    "type": "text"
   },
   {
    "id": 28,
    "name": "基础准则",
    "type": "text"
   },
   {
    "id": 29,
    "name": "基本生成准则",
    "type": "text"
   },
   {
    "id": 30,
    "name": "视频节点 8",
    "type": "video",
    "prompt": "提供文本为基础准则,生成一段 15 秒连续电影镜头，使用上传图片作为剧情和构图参考，按 Image 1 到 Image 2 {{Mixed 1}} {{Mixed 2}} 的顺序连续过渡。重点表现巨物恐惧和神罚压迫，不要做成单独分镜。全程林轩第一视角仰望，4K 纯写实电影感，真实云层、雷光、火场和镜头光学。\n\n0-9 秒：巨剑边缘开始生成新的蓝白雷劫，雷纹从剑身向下延伸，逐渐转向林轩所在废墟。一镜到底,，\n9-15 秒：林轩第一视角看到巨大的蓝白雷劫从 天罚巨剑方向扑面而来，几乎填满整个镜头。前景是在雷光吞没林轩前,林轩抬起手遮住自己的眼睛黑场.一镜到底,\n\n\n声音设计：低频神压持续压住火声，巨大金属长鸣贯穿整段；耳鸣与雷云滚动叠加；无音乐，无字幕。\n\n负向约束：天罚巨剑只能有一柄，必须是东方竖直剑柱，长而窄、庄严、非西方巨剑。不要十字护手，不要剑雨，不要多柄剑，不要断剑出现，不要人物正脸特写。不要 3D/CG/插画/动漫/游戏引擎感，不要噪点、胶片颗粒、数字噪声、文字、水印。",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 15,
    "resolution": "720p"
   },
   {
    "id": 31,
    "name": "7月1日(7)-6",
    "type": "video"
   },
   {
    "id": 32,
    "name": "视频节点 4",
    "type": "video",
    "prompt": "参数：3 秒，16:9，Image 1{{Mixed 1}} 作为首帧和构图参考。\n\nSeedance 2.0 提示词：使用 Image 1 {{Mixed 1}}作为首帧。15 岁林轩第一视角，白光闪回刚刚结束，镜头贴近焦黑石地，能看到他发抖的白袍袖口和手掌撑在地上。前方是燃烧的问天宗废墟，远处同门身影模糊逃窜。镜头轻微呼吸式晃动，焦点从过曝白边慢慢拉回到地面碎石和火场。冷白残光逐渐褪去，橙色火光和烟尘显现。纯写实电影剧照质感，真实镜头光学，真实火焰、烟尘、石地和布料。声音设计：短促白光爆鸣后进入低频耳鸣，只剩心跳、远处火焰和风声。最后 1 秒保持低位 POV，动作放缓，留出剪辑空余。不要字幕，不要音乐，不要巨剑，不要断剑。\n\n* * *",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 4,
    "resolution": "720p"
   },
   {
    "id": 33,
    "name": "视频节点 6",
    "type": "video",
    "prompt": "提供文本为基础准则,生成一段 15 秒连续电影镜头，使用上传图片作为剧情和构图参考，按 Image 1 到 Image 4 {{Mixed 1}} {{Mixed 2}} {{Mixed 3}} {{Mixed 4}} 顺序连续过渡，不要做成单独分镜拼接,除了画风不能变外,可以自由发挥。全程是 15 岁林轩第一视角 POV，回忆片段，4K 纯写实电影感，真实摄影机手持，真实火焰、烟尘、布料、石地、木梁和雷光。\n\n0-3 秒：从白光闪回进入，画面过曝白边慢慢褪去，镜头贴近焦黑石地，林轩发抖的白袍袖口和手掌完全撑在地上，远处是燃烧的问天宗废墟和模糊逃窜的人影。镜头轻微呼吸式晃动，焦点从白光拉回碎石和火场。\n\n3-8 秒：林轩 POV 虚弱地向左看，火海吞没东方宗门廊柱和楼阁，白袍师兄师姐在火光中慢镜头逃命，一个师姐伸手似乎要拉林轩，一个师兄回头大喊“小师弟快走”。人物动作有回忆式拖影，边缘微模糊，主体仍然写实。\n\n8-13 秒：镜头从左侧急促甩到右侧，看到练剑场废墟、断梁、火墙和逃窜同门。有人踉跄后继续爬起，有人回头惊恐求救。镜头短暂失焦再找回焦点，林轩前景白袍袖口轻微晃动。\n\n13-14 秒：旁侧蓝白雷光突然增强，林轩 POV 被雷光吸住，镜头猛地偏向侧方，雷劫开始从天而降，照亮逃窜同门所在的废墟通道。\n\n14-15 秒：动作放缓留剪辑空余，停在雷劫即将落下、画面被白蓝强光吞没前一刻。\n\n声音设计：开头短促白光爆鸣后进入低频耳鸣，火焰轰鸣被耳鸣压扁；远处幻境版人声“小师弟快走！”“救命啊！”忽远忽近，像隔着水传来；段尾雷声开始压过人声。无音乐，无字幕。\n\n负向约束：不要巨剑出现，不要断剑出现，不要血腥特写，不要尸体特写，不要 3D/CG/插画/动漫/游戏引擎感，不要噪点、胶片颗粒、数字噪声、文字、水印。",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 15,
    "resolution": "720p"
   },
   {
    "id": 34,
    "name": "开始回忆",
    "type": "video"
   },
   {
    "id": 35,
    "name": "7月1日(7)-5",
    "type": "video"
   },
   {
    "id": 36,
    "name": "7月1日(7)-7",
    "type": "video"
   },
   {
    "id": 37,
    "name": "视频节点 7",
    "type": "video",
    "prompt": "提供文本为基础准则,生成一段 15 秒连续电影镜头，使用上传图片作为剧情和构图参考，按 Image 1 到 Image 5 {{Mixed 1}} {{Mixed 2}} 的顺序连续过渡。不要拆成多个独立镜头，要像同一段记忆中的连续 POV 经历。除了画风不能变外,可以自由发挥.全程林轩第一视角，4K 纯写实电影感，真实摄影机运动和真实物理惯性。\n\n0-7 秒：白光结束后，林轩倒在废墟中，双手撑住碎石和焦黑木梁，艰难把上身撑起来。镜头从侧倒低位缓慢抬起，先聚焦前景手掌和碎石，再拉到远处燃烧的问天宗庭院。呼吸急促，焦点不稳，画面倾斜。\n\n7-14秒：林轩继续抬头，视线越过焦黑屋檐、断梁和火场，天上的云层开始被撕开，隐约露出唯一一柄天罚巨剑的巨大垂直轮廓。林轩 POV 从废墟低位继续抬头，云层被撕开，唯一一柄天罚巨剑完整显现，倒悬在天穹中央，巨大到压住整座山门。地面废墟和火光只在画面底部显得极小，形成巨构恐惧.前景可见白袍袖口边缘。\n\n\n14-15 秒：动作放缓留剪辑空余，停在林轩即将完全看清天罚巨剑的仰视角度。\n\n声音设计：开头雷劫巨响后瞬间抽空成刺耳耳鸣；中段只剩沉闷心跳、碎石滚落、火焰噼啪和木梁倒塌；抬头时耳鸣逐渐变成低频神压。并且伴随巨物带来的底层嗡鸣声音.无音乐，无字幕。\n\n负向约束：不要血腥画面，不要尸体特写，不要断剑，不要多柄巨剑。巨剑只在段尾以唯一东方竖直剑柱轮廓初现，不要西方巨剑，不要十字护手，不要剑雨。不要 3D/CG/插画/动漫/游戏引擎感，不要噪点、胶片颗粒、数字噪声、文字、水印。",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 15,
    "resolution": "720p"
   },
   {
    "id": 38,
    "name": "7月1日(7)-4",
    "type": "video"
   },
   {
    "id": 39,
    "name": "7月1日(7)-8",
    "type": "video"
   },
   {
    "id": 40,
    "name": "视频节点 10",
    "type": "video",
    "prompt": "提供文本为基础准则,生成一段 15 秒连续电影镜头，使用上传图片作为剧情和构图参考，按 Image 1 到 Image 4{{Mixed 4}} {{Mixed 1}} {{Mixed 2}} 的顺序连续过渡。这一段必须从林轩 POV 濒死雷劫，连续过渡到师尊 {{Mixed 3}} 站立救场、抓手腕带走、最后跪倒。不要拆成多个独立镜头。4K 纯写实电影感，真实摄影机、真实火焰、烟尘、雷光、布料和人物皮肤质感。\n\n0-11 秒：黑场结束,主角pov视角把手放下, {{Mixed 3}} 出现,背对林轩站稳，双脚扎地，硬抗雷劫的场景。雷光分裂到两侧。随后,师尊伸手抓住林轩手腕或前臂，不抓衣领，不拉胸口衣料，立刻把他往安全方向拖走。镜头被师尊的力道拉动，火场、余雷和废墟向后快速滑动，运动有真实拖拽惯性。断剑只在这里出现，必须是东方生锈断剑，短小残破，圆环剑首、黑布缠柄、青铜云纹护手、锯齿状断刃，不是完整剑，不是西方剑。一镜到底\n\n11-14 秒：两人到达火场废墟落点后镜头停下，林轩 POV 低位摇晃。师尊撑不住，双膝跪地，一手按住腹部伤口，另一手垂在身侧，疲惫却仍保护性地看向林轩。背景是巨大火墙、坍塌木梁、焦黑石地和翻滚烟尘，情绪从神罚压迫转为近距离诀别。\n\n14-15 秒：动作放缓留剪辑空余，停在师尊跪倒看向林轩的情绪定格。\n\n声音设计：师尊劈雷时断剑嗡鸣、雷劫撕裂和金属爆响同时炸开；抓手腕带走时加入衣料摩擦、急促风声、余雷噼啪和两人喘息；最后耳鸣退去，只剩火焰、远雷、木梁余响和喘息。无音乐，无字幕。\n\n负向约束：11B 抓走阶段不要拉衣领，不要拉胸口布料；11B 不能露出断剑或任何武器。不要血腥特写，不要天罚巨剑再占满画面，不要多柄剑，不要剑雨。不要 3D/CG/插画/动漫/游戏引擎感，不要噪点、胶片颗粒、数字噪声、文字、水印。",
    "model": "star-video2",
    "mode": "mixed2video",
    "ratio": "16:9",
    "duration": 15,
    "resolution": "720p"
   },
   {
    "id": 41,
    "name": "7月1日(7)-9",
    "type": "video"
   }
  ],
  "edges": [
   [
    7,
    37
   ],
   [
    32,
    6
   ],
   [
    8,
    40
   ],
   [
    34,
    27
   ],
   [
    30,
    8
   ],
   [
    9,
    33
   ],
   [
    1,
    37
   ],
   [
    28,
    40
   ],
   [
    35,
    21
   ],
   [
    28,
    30
   ],
   [
    28,
    33
   ],
   [
    38,
    19
   ],
   [
    28,
    37
   ],
   [
    2,
    32
   ],
   [
    37,
    10
   ],
   [
    11,
    32
   ],
   [
    23,
    30
   ],
   [
    12,
    33
   ],
   [
    17,
    37
   ],
   [
    3,
    33
   ],
   [
    33,
    7
   ],
   [
    29,
    32
   ],
   [
    10,
    30
   ],
   [
    13,
    40
   ],
   [
    15,
    33
   ],
   [
    26,
    27
   ],
   [
    18,
    40
   ],
   [
    25,
    40
   ]
  ]
 }
}

