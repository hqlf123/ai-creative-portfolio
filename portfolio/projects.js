const recent = [
  {
    "id": "tide",
    "title": "潮隙",
    "subtitle": "酒店品牌全案",
    "type": "design",
    "desc": "住在两次潮水之间。一间设想在福建海岸的十二间房小酒店，从海堤上的一件红雨衣，到凌晨伸手能碰到的床头灯。",
    "process": "品牌识别与旅宿体验",
    "tools": [
      "ImageGen",
      "矢量排版",
      "交互设计"
    ],
    "threeD": false,
    "cover": "plates/tide-01.webp",
    "book": {
      "name": "tide",
      "pages": 26,
      "chapters": {
        "1": "潮隙",
        "2": "目录",
        "3": "品牌定位",
        "4": "中英文字标",
        "5": "识别图形",
        "6": "字体与色彩",
        "7": "影像风格",
        "8": "到店",
        "9": "沿廊导视",
        "10": "客房门牌",
        "11": "入住纸品",
        "12": "房卡与欢迎笺",
        "13": "听潮大床房",
        "14": "睡眠与照明",
        "15": "望屿双床房",
        "16": "玄关与收纳",
        "17": "私密卫浴",
        "18": "洗护用品",
        "19": "早餐厅",
        "20": "早餐与早行",
        "21": "预订体验",
        "22": "客房服务",
        "23": "开业海报",
        "24": "十五秒影像脚本",
        "25": "设计与制作",
        "26": "潮隙 · 清晨"
      }
    },
    "steps": [
      {
        "title": "从入住顺序开始",
        "text": "想象两位客人冒雨抵达。第一件事是放下湿外套，第二件事是坐着换鞋。先按抵达、入睡、起夜和早餐列出需求，再确定每个机位要拍到什么。"
      },
      {
        "title": "让室内接得上封面",
        "text": "用封面的低檐和窗灯确定房间高度与光向。把同一段海岸作为 ImageGen 的视野参考，先确定大床房，再延伸到双床房、玄关、卫浴和早餐厅。"
      },
      {
        "title": "把两张床拉开",
        "text": "初稿的两床几乎贴在一起。将机位移到床尾，增加床间通道，保留各自的阅读灯。再检查行李箱打开时有没有挡住过道，窗帘是否能合拢。"
      },
      {
        "title": "把红雨衣画成一笔",
        "text": "海堤简化成一条横线，红色竖笔落在四分之三处。用相同的比例排房卡、欢迎笺和门牌。房卡上不写房号，房号单独放在欢迎笺上。"
      },
      {
        "title": "从印刷尺寸回到屏幕",
        "text": "把房卡、门挂和菜单排成实尺寸 PDF。预订原型可以切换房型、选择枕头和早餐，最后生成行程卡。核对纸品和屏幕上的房型、早餐时段、退房时间。"
      }
    ],
    "images": [
      {
        "src": "plates/tide-arrival.webp",
        "caption": "檐下的长凳和伞架，把湿鞋和雨具留在门边。",
        "width": 1672,
        "height": 941
      },
      {
        "src": "plates/tide-doorclean.webp",
        "caption": "108 听潮，廊灯引向房门，房号落在视线高度。",
        "width": 1672,
        "height": 941
      },
      {
        "src": "plates/tide-room.webp",
        "caption": "听潮大床房。窗边留两个人的位置，床头灯分别控制。",
        "width": 1672,
        "height": 941
      },
      {
        "src": "plates/tide-twinwide.webp",
        "caption": "望屿双床房。床侧留一条通道，阅读灯各自照向枕边。",
        "width": 1672,
        "height": 941
      },
      {
        "src": "plates/tide-luggage.webp",
        "caption": "玄关分出挂雨衣、放行李和坐下换鞋的位置。",
        "width": 1672,
        "height": 941
      },
      {
        "src": "plates/tide-night.webp",
        "caption": "窗帘合上以后，只留正在使用的一盏灯。",
        "width": 1672,
        "height": 941
      },
      {
        "src": "plates/tide-bath.webp",
        "caption": "高窗取光。坐凳、扶手和洗护壁龛都留在淋浴区。",
        "width": 1672,
        "height": 941
      },
      {
        "src": "plates/tide-care.webp",
        "caption": "洗发露、护发素、沐浴露，按使用顺序摆放。",
        "width": 1672,
        "height": 941
      },
      {
        "src": "plates/tide-morning.webp",
        "caption": "早餐厅。晨光从海面进来，落在桌边。",
        "width": 1672,
        "height": 941
      },
      {
        "src": "plates/tide-suite.webp",
        "caption": "纸质手册、房卡套和退房时带走的明信片。",
        "width": 1672,
        "height": 941
      }
    ],
    "promptFile": "plates/tide.txt",
    "related": [
      "weather",
      "library"
    ]
  },
  {
    "id": "lito",
    "title": "砾光 S6",
    "subtitle": "汽车发布视觉",
    "type": "design",
    "desc": "同一段红砂岩公路，先从车外看，再从后视镜里看。",
    "steps": [
      {
        "title": "建立主视觉",
        "text": "车漆保留岩壁的暖色反射。侧后方跟拍的构图交代车身长度，停车后的水面倒影收住速度感。"
      },
      {
        "title": "AI 驱动三维建模与渲染",
        "text": "通过 AI 编写脚本，在 Blender 里建模、布光和渲染。在发布空间搭建横向屏幕，用细窄的红色灯带呼应尾灯。汽车画面作为屏幕图像置入。"
      },
      {
        "title": "延展到纸面",
        "text": "把夜色里的车灯轨迹留在试驾邀请函上，席卡提取出双条形尾灯。"
      }
    ],
    "tools": [
      "ImageGen",
      "Blender",
      "Python"
    ],
    "cover": "plates/lito-main.webp",
    "images": [
      {
        "src": "plates/lito-space.webp",
        "caption": "AI 驱动 Blender 建模与渲染 · 展示空间",
        "width": 1850,
        "height": 1041
      },
      {
        "src": "plates/lito-paper.webp",
        "caption": "AI 驱动 Blender 建模与渲染 · 纸品应用",
        "width": 1850,
        "height": 1041
      },
      {
        "src": "plates/lito-fold.webp",
        "caption": "六面折本 · 展台模拟",
        "width": 1850,
        "height": 1041
      }
    ],
    "prompt": "Use case: ads-marketing. Create an original high-end cinematic CAR LAUNCH print ad photograph without type, 16:9 wide landscape full bleed. HERO: one elegant original Chinese electric shooting brake grand tourer, pale liquid brushed silver grey metallic paint, extra long graceful fastback wagon silhouette, black panoramic roof, trimless side glass, flush door handles, thin red horizontal taillight with TWO short vertical red cuts per side, aero wheels with 5 thick flat machined petals and dark recesses. No branding, zero letters, no license text. Seen in a low rear three-quarter view, racing towards the right, unmistakable rear and left flank. Car is crisp, occupies about 48% of frame width, centered just to the right at x60% y64%. Wheels show real rotation. The location is an empty strip of unmarked pale tarmac slicing through vast ancient wind-eroded rusty vermilion sandstone mesas of northwestern China. Hard side light at sunset catches silver edge and rock. Background is dominated by an immense single sculptural diagonal red-orange striated sandstone slope, with a narrow wedge of cool pale dusty sky. Deep burnt umber shadows left. A blur of sunlit russet grit on the near road shoulder along the bottom from side tracking camera. An almost abstract field of glowing sienna rock behind a cool silver object. Realistic terrain, clean optics, exquisite contact shadows, no magic. A confident art directed international campaign shot on 75mm film, unapologetically photographic; controlled saturation, restrained contrast, tactile grain. No added lettering, watermarks, overlays, no lane markings or signage, no extra cars or people, no cyberpunk, no stock CGI look.",
    "promptLabel": "ImageGen · 砾光 S6的生成记录",
    "threeD": true,
    "process": "AI 建模与渲染 · 展陈与纸品",
    "related": [
      "weather"
    ],
    "book": {
      "name": "lito",
      "pages": 12,
      "chapters": {
        "1": "封面",
        "3": "空间",
        "4": "纸品",
        "6": "艺术篇"
      }
    },
    "promptFile": "plates/lito.txt"
  },
  {
    "id": "mossen",
    "title": "桂时",
    "subtitle": "香氛品牌设计",
    "type": "design",
    "desc": "桂花季很短。我把树下的斑驳日影留在瓶身和试香纸上。",
    "steps": [
      {
        "title": "建立主视觉",
        "text": "用深色木盖对比浅金色香液，让玻璃底部的折射把亮光投到石台上。再用 ImageGen 生成一组叶片、花序与皮肤的近景意象。"
      },
      {
        "title": "AI 驱动三维建模与渲染",
        "text": "通过 AI 编写脚本，在 Blender 里建模、布光和渲染。用木格栅和浅色台座安排高低陈列，把树影移到品牌墙上，复核木盖弧度与瓶身受光。"
      },
      {
        "title": "延展到纸面",
        "text": "将四瓣花形延伸到香卡和试香卡，暖白与墨绿两种纸色区分用途。"
      }
    ],
    "tools": [
      "ImageGen",
      "Blender",
      "Python"
    ],
    "cover": "plates/mossen-main.webp",
    "images": [
      {
        "src": "plates/mossen-space.webp",
        "caption": "AI 驱动 Blender 建模与渲染 · 展示空间",
        "width": 1850,
        "height": 1041
      },
      {
        "src": "plates/mossen-paper.webp",
        "caption": "AI 驱动 Blender 建模与渲染 · 纸品应用",
        "width": 1850,
        "height": 1041
      },
      {
        "src": "plates/mossen-fold.webp",
        "caption": "六面折本 · 展台模拟",
        "width": 1850,
        "height": 1041
      }
    ],
    "prompt": "Re-photograph exactly this MOSSEN perfume in a new WIDE HORIZONTAL 16:9 landscape photograph. A very quiet tactile Chinese fragrance campaign art directed for a prestigious art journal. Same exact flat asymmetric wood stopper and transparent perfume glass shape, amber-tinted straw, preserve the actual tiny black lettering MOSSEN on the glass. The bottle stands upright nearly whole at x=63% in this very pared-back composition, fills 57% of height. Quiet still life with only a couple of real 4 petal golden osmanthus blossoms nestled beside the bottle on rough, pitted pale grey travertine. A tilted plane of dark wall behind with the projected sunlit shadow of an unseen osmanthus branch leaking into left edge. Late autumn sun low and grazing through the perfume creates one tangible luminous pool of syrupy optical caustics and angular reflected fragments projected toward the camera, clearly readable bottle. Hazy pearlescent cool gray in the shadows, rich gold in the speculars. Architectural in the manner of a gallery installation, subtle analogue grain and optical realism, humble imperfections, strange beauty. Absolutely no graphic, text, lettering or branding other than on the actual physical bottle. Single seamless WIDE photo, no frame, no collage.",
    "promptLabel": "ImageGen · 桂时的生成记录",
    "threeD": true,
    "process": "AI 建模与渲染 · 展陈与纸品",
    "related": [
      "weather"
    ],
    "book": {
      "name": "mossen",
      "pages": 12,
      "chapters": {
        "1": "封面",
        "3": "空间",
        "4": "纸品",
        "6": "艺术篇"
      }
    },
    "promptFile": "plates/mossen.txt"
  },
  {
    "id": "ridge",
    "title": "折径",
    "subtitle": "山地跑装备视觉",
    "type": "design",
    "desc": "红衣跑者掠过草坡，近处的芒草拖成一片，远处的山脊还藏在雾里。",
    "steps": [
      {
        "title": "建立主视觉",
        "text": "用一件橙色轻壳贯穿远景、近景和水面倒影。把动作最紧的一刻留给人物近景，让远景显出风雨的尺度。"
      },
      {
        "title": "AI 驱动三维建模与渲染",
        "text": "通过 AI 编写脚本，在 Blender 里建模、布光和渲染。把坡道的斜率转成展厅台阶与扶手的走向，沿扶手的橙线把视线引向主画面。"
      },
      {
        "title": "延展到纸面",
        "text": "用领口水珠说明面料质感，把产品卡和吊牌排成一组，保留同一条上坡斜线。"
      }
    ],
    "tools": [
      "ImageGen",
      "Blender",
      "Python"
    ],
    "cover": "plates/ridge-run.webp",
    "images": [
      {
        "src": "plates/ridge-space.webp",
        "caption": "AI 驱动 Blender 建模与渲染 · 展示空间",
        "width": 1850,
        "height": 1041
      },
      {
        "src": "plates/ridge-paper.webp",
        "caption": "AI 驱动 Blender 建模与渲染 · 纸品应用",
        "width": 1850,
        "height": 1041
      },
      {
        "src": "plates/ridge-fold.webp",
        "caption": "六面折本 · 展台模拟",
        "width": 1850,
        "height": 1041
      }
    ],
    "prompt": "Use case: photorealistic-natural. One full-bleed wide 16:9 landscape photograph for an art monograph. An almost expressionist long exposure landscape photograph of gusts of wind racing through shoulder high ochre and deep jade silver grass on a green mountain ridge of Sichuan. A single athletic adult East Asian woman in a vivid vermilion orange hooded shell jacket and black trousers passing right to LEFT low in frame left of centre, a tiny orange stroke in the landscape, half hidden like a memory. A visceral pan creating horizontal motion trails across grass and the runner. Jagged wet slate mountains loom in rolling mists above in pale silver luminous grey. Bold and subtle analog sports art photograph, no other people. A new original composition. Quiet precision, rich photochemical print tones, impeccable detail. No text, no graphic overlays, no logos or border.",
    "promptLabel": "ImageGen · 疾行的生成记录",
    "threeD": true,
    "process": "AI 建模与渲染 · 展陈与纸品",
    "related": [
      "weather"
    ],
    "book": {
      "name": "ridge",
      "pages": 12,
      "chapters": {
        "1": "疾行",
        "2": "折径",
        "3": "图形",
        "4": "空间",
        "5": "纸品",
        "6": "面料",
        "7": "迎风面",
        "8": "路标",
        "9": "水声",
        "10": "换气",
        "11": "倒影",
        "12": "题记"
      }
    },
    "promptFile": "plates/ridge.txt"
  },
  {
    "id": "gift",
    "title": "山月帖 · 茶礼",
    "subtitle": "包装与品牌设计",
    "type": "design",
    "desc": "月亮从纸山后升起来。打开盒子，肉桂、水仙各分到一轮。",
    "steps": [
      {
        "title": "建立主视觉",
        "text": "把山形逐层叠在圆盒上。盒盖、罐盖和月亮共享圆形轮廓，让外包装和打开后的双罐相互照应。"
      },
      {
        "title": "AI 驱动三维建模与渲染",
        "text": "通过 AI 编写脚本，在 Blender 里建模、布光和渲染。以侧光检查纸层厚度和金色月纹，制作盒盖、内罐、陈列台与纸品的独立渲染。"
      },
      {
        "title": "延展到纸面",
        "text": "艺术篇用 ImageGen 串联山场、焙火、茶汤和窗外的月亮。画册保留静物研究，影片另见 23 秒定稿。"
      }
    ],
    "tools": [
      "ImageGen",
      "Blender",
      "Python"
    ],
    "cover": "plates/gift-main.webp",
    "images": [
      {
        "src": "plates/gift-space.webp",
        "caption": "AI 驱动 Blender 建模与渲染 · 展示空间",
        "width": 1850,
        "height": 1041
      },
      {
        "src": "plates/gift-paper.webp",
        "caption": "AI 驱动 Blender 建模与渲染 · 纸品应用",
        "width": 1850,
        "height": 1041
      },
      {
        "src": "plates/gift-fold.webp",
        "caption": "六面折本 · 展台模拟",
        "width": 1850,
        "height": 1041
      }
    ],
    "prompt": "Use case: photorealistic-natural. One full-bleed wide 16:9 landscape photograph for an art monograph. An early autumn dawn mountain photograph in Wuyishan, Fujian. Extremely long telephoto compression of a sea of jagged dark red layered ridgelines of tea-covered mountain, reaching upward in three sharp peaks like a bas-relief, ancient pines just discernible at the edges. A single small extremely sharp circle of gold sun suspended just above mountain on the right of center in the muted copper-red dawn sky. Wet mist dissolving between the ridges creates delicate gradients from nearly black brown to rich dark cinnabar, pine silhouettes lower left. Real not illustrated. Sublime, majestic as if a Chinese landscape woodblock came to life. No temples, roofs, people or packaging. A new original composition. Quiet precision, rich photochemical print tones, impeccable detail. No text, no graphic overlays, no logos or border.",
    "promptLabel": "ImageGen · 武夷的生成记录",
    "threeD": true,
    "process": "AI 建模与渲染 · 展陈与纸品",
    "related": [
      "tea",
      "same-moon"
    ],
    "book": {
      "name": "gift",
      "pages": 16,
      "chapters": {
        "1": "封面",
        "3": "空间",
        "4": "纸品",
        "10": "艺术篇"
      }
    },
    "promptFile": "plates/gift.txt"
  },
  {
    "id": "air",
    "title": "风有形",
    "subtitle": "大地艺术季视觉",
    "type": "design",
    "desc": "让一幅白绢横过河西的荒漠。风小了，沙上只剩一行脚印。",
    "steps": [
      {
        "title": "建立主视觉",
        "text": "用白绢把看不见的风变成一道起伏的边。再换到绢幕后面，逆光中的人影给布幅提供尺度。"
      },
      {
        "title": "AI 驱动三维建模与渲染",
        "text": "通过 AI 编写脚本，在 Blender 里建模、布光和渲染。在室内重建悬挂的织物、支撑和展墙，用侧面进来的日光检验投影和褶皱。"
      },
      {
        "title": "延展到纸面",
        "text": "请柬用沙地的暖色，观展券取夜幕的深蓝。折本把风、绢与足迹接成一条长线。"
      }
    ],
    "tools": [
      "ImageGen",
      "Blender",
      "Python"
    ],
    "cover": "plates/air-main.webp",
    "images": [
      {
        "src": "plates/air-space.webp",
        "caption": "AI 驱动 Blender 建模与渲染 · 展示空间",
        "width": 1850,
        "height": 1041
      },
      {
        "src": "plates/air-paper.webp",
        "caption": "AI 驱动 Blender 建模与渲染 · 纸品应用",
        "width": 1850,
        "height": 1041
      },
      {
        "src": "plates/air-fold.webp",
        "caption": "六面折本 · 展台模拟",
        "width": 1850,
        "height": 1041
      }
    ],
    "prompt": "Use case: ads-marketing. Large format 16:9 wide horizontal art photograph documenting an original monumental temporary land art installation in a wind-scoured pale buff gravel plain between dunes in the Gobi, documentary architectural realism. The artwork is ONE long undulating line of translucently thin off-white woven silk banners, each eight metres tall, hanging from a continuous, delicate curved cable on a row of very slender masts, like a rippling curtain of light tracing an S in the landscape from the near right to the upper left. Air lifts and separates the separate long panels of silk into a beautiful billowing rhythmic wave; the translucency and overlaps of the individual giant panels are visible, the bottom edges glide just above gravel. Strongly graphic rippling cast shadows, long, cool and rhythmic. Only one tiny visitor in dark indigo clothes underneath for scale. Camera from an elevated dune, looking slightly down across this breathtaking gesture. Off-white linen in raking golden light just after sunrise, creamy lunar sand, dark steel-blue mountains on the horizon; high pale almost white sky. Weather, silence and scale. Minimal audacious architectural editorial photograph, meticulous fabric and geological details, balanced soft desaturated print tones, subtle film grain. A real physical installation with believable gravity and supports in the wind. No artistic marks, no lettering, no border, no logo or type. No festival tents or vehicles, no buildings, no CGI gloss, no surreal floating objects.",
    "promptLabel": "ImageGen · 风有形的生成记录",
    "threeD": true,
    "process": "AI 建模与渲染 · 展陈与纸品",
    "related": [
      "weather"
    ],
    "book": {
      "name": "air",
      "pages": 12,
      "chapters": {
        "1": "封面",
        "3": "空间",
        "4": "纸品",
        "6": "艺术篇"
      }
    },
    "promptFile": "plates/air.txt"
  },
  {
    "id": "same-moon",
    "title": "同月",
    "subtitle": "三维静物与展陈",
    "type": "3d",
    "desc": "同一轮圆月，在纸山后是光，在盒盖上是金，在茶汤里只停留了一瞬。",
    "steps": [
      {
        "title": "拆开材质",
        "text": "把纸山、金箔和露珠各自放进独立场景，用三张横幅试着讲完月亮从山顶落到茶杯里的过程。"
      },
      {
        "title": "AI 建模与渲染",
        "text": "用 AI 编写 Blender 脚本，搭建层叠纸山、压印、双罐与水冠，按材质分别调整灯位和采样，单独渲染六幅静物。"
      },
      {
        "title": "展墙预演",
        "text": "另建一间展厅，利用长凳与顶灯确定观看距离。将三张原作并排挂起，比较金色圆形在画面中的相对高度。"
      }
    ],
    "tools": [
      "Blender",
      "Python"
    ],
    "threeD": true,
    "process": "AI 驱动三维建模与渲染",
    "cover": "plates/same-02.webp",
    "related": [
      "gift",
      "tea"
    ],
    "images": [
      {
        "src": "plates/same-01.webp",
        "caption": "展厅模拟 · 三幅并置",
        "width": 1850,
        "height": 976
      },
      {
        "src": "plates/same-02.webp",
        "caption": "纸山",
        "width": 1850,
        "height": 775
      },
      {
        "src": "plates/same-03.webp",
        "caption": "烫金",
        "width": 1850,
        "height": 775
      },
      {
        "src": "plates/same-04.webp",
        "caption": "露珠",
        "width": 1850,
        "height": 775
      },
      {
        "src": "plates/same-05.webp",
        "caption": "双罐",
        "width": 1850,
        "height": 1041
      },
      {
        "src": "plates/same-06.webp",
        "caption": "月下",
        "width": 1850,
        "height": 1041
      },
      {
        "src": "plates/same-07.webp",
        "caption": "落水",
        "width": 1850,
        "height": 775
      }
    ]
  },
  {
    "id": "weather",
    "title": "人间气候",
    "subtitle": "艺术集 · 第一期",
    "type": "design",
    "desc": "六辑，五十幅图。沙丘上的白绢、山路上的车灯和雨夜窗后的微光，都是人留在风景里的痕迹。",
    "steps": [
      {
        "title": "按感官编排",
        "text": "从风、窗子、晴朗、淡梦、触觉和香味六个主题选图。用白绢在空中的弧线开场，最后落到双人共饮的一盏茶。"
      },
      {
        "title": "把图与文字分开处理",
        "text": "用 ImageGen 制作风景、人物和静物图版，将 AI 驱动 Blender 建模与渲染的茶礼静物编入第六辑。按页核对引文，给短句单独留出纸面。"
      },
      {
        "title": "做成可以跳读的书",
        "text": "在 52 页里穿插跨页大图和图文对页，目录按主题跳转，卷末附图版索引。"
      }
    ],
    "tools": [
      "ImageGen",
      "Blender",
      "Python"
    ],
    "cover": "plates/air-alt1.webp",
    "related": [
      "air",
      "tide",
      "gift"
    ],
    "references": "plates/citations.html",
    "book": {
      "name": "weather",
      "pages": 52,
      "chapters": {
        "1": "封面",
        "5": "目录",
        "6": "风",
        "18": "窗子",
        "24": "晴朗",
        "30": "淡梦",
        "36": "触觉",
        "42": "香味",
        "49": "图版索引"
      }
    }
  },
  {
    "id": "library",
    "title": "潮汐图书馆",
    "subtitle": "建筑空间概念",
    "type": "design",
    "desc": "下过雨的峡湾边，从石阶到门廊，来访者在推开玻璃门之前已经看见了海。",
    "steps": [
      {
        "title": "重新安排入口",
        "text": "错开低侧翼和挑高阅览厅。前庭连接台阶与坡道，柱廊留出一条通向远海的视线。"
      },
      {
        "title": "检查材料交接",
        "text": "以近景作图像参考，分别检查梁柱交接、门槛、石墙和玻璃后的桌椅。再生成远景比较建筑与岸线的比例。"
      },
      {
        "title": "清理水线",
        "text": "只重绘岸墙脚下的杂物和碎浪，保留台阶倒影。远近景为分别生成的概念图，柱距和栏杆有局部差异。"
      }
    ],
    "tools": [
      "ImageGen"
    ],
    "promptLabel": "水线局部修订指令",
    "related": [
      "tide"
    ],
    "images": [
      {
        "src": "plates/library-01.webp",
        "caption": "阅览厅入口 · 减少水面杂物",
        "width": 1536,
        "height": 1024
      },
      {
        "src": "plates/library-02.webp",
        "caption": "临岸远景 · 概念视角",
        "width": 1536,
        "height": 1024
      },
      {
        "src": "plates/library-03.webp",
        "caption": "修订前的岸墙与水面",
        "width": 1536,
        "height": 1024
      }
    ],
    "prompt": "Local object removal in a finished architectural photograph. Image 1 is the master image to edit, 1536×1024 landscape. Image 2 is a cropped screenshot pointing out only the area to fix at the bottom right. Return ONE complete image matching image 1, edge to edge, exact framing. Do not include image 2 or any interface.\n\nRemove ALL the clumps, lines, floating bits and individual specks of brown seaweed, algae, sea wrack, bits of dirt and exposed debris in the water in the LOWER RIGHT corner. Clear the water all the way to the granite wall on the left of this area, down to the bottom of the frame, along the foot of the steps, and all the way out to the right edge of the image, including the seaweed just beyond those steps. There should be no weed or little rocks on this water at all. Replace only the water patch with a single clean and still, steel-blue-grey fjord water surface meeting the bottom of the granite seawall and the lowest step. Make this an extremely calm, restrained area of negative space. Soft, darker reflected wall at left gently giving way to silvery, sky-reflecting water on the right, a few soft broad horizontal ripples, broken reflection of the stair, delicate realistic contact shadow at the wall. No new distractions, sparkles, particles or sharp highlights. Maintain original water level, exact shape of the wall, steps and railing.\n\nEverything else must stay untouched. Especially preserve the granite cap and stone seams, the small tidal stairs and handrail, wet paving, all architecture, people, lighting, framing, fjord and background. No redesign, no changes to the architecture, no crop, no insets, no text.",
    "cover": "plates/library-01.webp"
  },
  {
    "id": "senvo",
    "title": "SENVO · 一口入山",
    "subtitle": "饮品海报",
    "type": "design",
    "desc": "瓶子迎着日出，远山在玻璃里折了一次。亮边说明瓶子的形状，两处过强的星芒却会分散视线。",
    "steps": [
      {
        "title": "确立逆光",
        "text": "让远山在瓶身中折射，金属盖保持冷色，石面只接一条低亮的反光。"
      },
      {
        "title": "限制改动范围",
        "text": "保留原来的日出和雾层。以局部截图引导 ImageGen 修补瓶盖与右肩，再沿两处椭圆选区柔化接缝。"
      },
      {
        "title": "像素对照",
        "text": "对比修订前后文件，选区外像素保持不变。放大检查字标、瓶颈和玻璃底部。"
      }
    ],
    "tools": [
      "ImageGen",
      "局部修图"
    ],
    "promptLabel": "瓶盖和右肩修订指令",
    "portrait": true,
    "images": [
      {
        "src": "plates/senvo-01.webp",
        "caption": "局部修订 · 保留清晨直射光",
        "width": 1024,
        "height": 1536
      },
      {
        "src": "plates/senvo-02.webp",
        "caption": "原稿 · 瓶盖和右肩有两处星芒",
        "width": 1024,
        "height": 1536
      }
    ],
    "prompt": "Use case: precise object removal and local photo retouch. First image is the final original poster 1024x1536. Second and third images are closeup location indicators from it, never placed as insets. Edit only the two indicated tiny points on the ORIGINAL. Remove the intense white-hot sparkle AND its orange glow on the upper RIGHT corner of the ribbed silver metal cap (center x762 y220) by continuing the neutral ridged brushed silver cap, its round top edge and soft peach sky seamlessly, with the same perspective. Remove the pinpoint white and gold star flare AND halo at the RIGHT glass shoulder of the bottle (x829 y406), restoring the ordinary continuous fine curved outline and the natural gentle gray transparent glass like on the opposite shoulder, no bright spot there. No starbursts or glaring bright highlights at these two spots. Keep cap and shoulder contours in exact positions. Everything else should remain pixel-identical to image 1. In particular keep the SUN SHINING BRIGHTLY at the right mountain ridge with its light rays, the warm little rim on the neck, the sunlit glass BASE, curved GOLD light on the wet stone, mountain, sky, sunlight warmth, clouds, fog and reflections, ALL TEXT and exact geometry. Do not change the weather, diffuse the sun, dim any other part, reframe or relight the scene. Return only one finished full-bleed original 2:3 poster.",
    "cover": "plates/senvo-01.webp"
  },
  {
    "id": "vayro",
    "title": "VAYRO · 跑过夜色",
    "subtitle": "运动装备海报",
    "type": "design",
    "desc": "鞋底刚刚触地，橙色倒影被前掌顶开。用这一小片水花交代速度。",
    "steps": [
      {
        "title": "并行试稿",
        "text": "同一份夜跑鞋简报，分别尝试低机位触水和大比例侧面。选用侧面的字标与城市夜景。"
      },
      {
        "title": "合成触水细节",
        "text": "用另一稿的前掌作动作参考。用 ImageGen 生成局部素材，沿鞋底外缘合入水花。"
      },
      {
        "title": "核对差异",
        "text": "逐像素比较 1024 × 1536 的前后稿，改动约占画面 5.2%，接触区之外保留原图。"
      }
    ],
    "tools": [
      "ImageGen",
      "局部修图"
    ],
    "promptLabel": "海报初稿 · 共同简报",
    "portrait": true,
    "images": [
      {
        "src": "plates/vayro-01.webp",
        "caption": "触水修订 · 前掌水花",
        "width": 1024,
        "height": 1536
      },
      {
        "src": "plates/vayro-02.webp",
        "caption": "初稿 B · 字标与城市夜景",
        "width": 1024,
        "height": 1536
      },
      {
        "src": "plates/vayro-03.webp",
        "caption": "初稿 A · 跑鞋触水的动作参考",
        "width": 1024,
        "height": 1536
      }
    ],
    "prompt": "Use case: ads-marketing.\n为虚构运动品牌 VAYRO 的城市夜跑鞋设计一张竖版 2:3 的新品上市商业海报。面向下班后跑步的城市青年。只有一只完整的左脚轻量跑鞋，鞋尖向右，露出外侧。鞋面为朱橙色透气织物，同色细鞋带，厚实的象牙白弧形中底，薄黑橡胶外底，鞋身外侧清晰印有黑色大写字标“VAYRO”。只出现主标题“跑过夜色”、副标题“城市夜跑鞋”和鞋上的“VAYRO”，各一次，不要引号和其他文字。质感可信的高端商业摄影，专业中文平面设计，满版成品，无边框、无样机、无人物、无第二只鞋、无其他品牌标志。",
    "cover": "plates/vayro-01.webp"
  },
  {
    "id": "far",
    "title": "远景",
    "subtitle": "品牌影像与游戏概念",
    "type": "design",
    "desc": "从山谷的早班车到海上的风机，十组品牌影像之后，以游戏概念《砚海》收尾。",
    "steps": [
      {
        "title": "选择尺度",
        "text": "先把一列车、一艘引航船或一座栈桥放进远景，让桥梁、海港和蓄水厅的尺度一眼可辨。"
      },
      {
        "title": "组织分镜",
        "text": "以场地和天气约束 ImageGen 原画。把列车与桥梁交给 AI 驱动的 Blender 建模和渲染，从不同视点检查相对比例。"
      },
      {
        "title": "编排样片与提案",
        "text": "先用横幅交代场景，再并排展示动作与材质细节。末篇《砚海》用水墨山势组织游戏场景，把前景人物留在山门下。"
      }
    ],
    "tools": [
      "ImageGen",
      "Blender",
      "分镜"
    ],
    "cover": "plates/far-09.webp",
    "related": [
      "valley",
      "wind",
      "level"
    ],
    "book": {
      "name": "far",
      "pages": 27,
      "chapters": {
        "1": "封面",
        "2": "目录",
        "3": "早班车",
        "6": "风来之前",
        "9": "引航",
        "11": "风洞",
        "13": "夜班",
        "15": "水位线",
        "18": "先有这棵树",
        "20": "头一筐",
        "22": "客人还没到",
        "24": "最后一只碗",
        "26": "砚海",
        "27": "制作说明"
      }
    },
    "promptFile": "plates/far.txt"
  },
  {
    "id": "near",
    "title": "近景",
    "subtitle": "产品视觉提案集",
    "type": "design",
    "desc": "七个产品故事。先看一枚空格键怎样弹起，再看一束光怎样沿戒指内侧滑过。翻到末尾，街边的热气从一碗面升到夜班车窗前。",
    "steps": [
      {
        "title": "从动作切入",
        "text": "按键、开香水瓶、转动戒指，把目光放到手指会触到的地方。家庭用车换成远景，让人和车尾的相对位置交代后备厢的尺度。"
      },
      {
        "title": "建模与布光",
        "text": "用 AI 编写 Blender 脚本，完成键盘和戒指的建模与渲染。用 ImageGen 制作香水、沙发、家庭用车和两组食品主视觉。"
      },
      {
        "title": "编排七个项目",
        "text": "先用全貌和拆件图讲清键盘结构，再从小件静物过渡到家具与汽车。收尾时，把一碗冒着热气的面和一辆亮着灯的饺子夜班车排在一起。"
      }
    ],
    "tools": [
      "ImageGen",
      "Blender",
      "分镜"
    ],
    "cover": "plates/near-06.webp",
    "related": [
      "space",
      "ebb"
    ],
    "book": {
      "name": "near",
      "pages": 11,
      "chapters": {
        "1": "封面",
        "2": "目录",
        "3": "空一格",
        "4": "键盘细节",
        "5": "去年十月",
        "6": "退潮",
        "7": "潮汐",
        "8": "坐后面吧",
        "9": "头碗面",
        "10": "饺子夜班车",
        "11": "制作说明"
      }
    },
    "promptFile": "plates/near.txt"
  },
  {
    "id": "treatments",
    "title": "再等一会儿",
    "subtitle": "四则影像提案",
    "type": "design",
    "desc": "等一艘船、掰开一只包子、收好一份礼物、挪动一张凳子。四段故事各用三个镜头写出人物关系。",
    "steps": [
      {
        "title": "写动作",
        "text": "给每个故事留下一个等待的间隙，把情绪藏在手上正在做的事里。"
      },
      {
        "title": "绘制关键帧",
        "text": "先确定四幅主图，再用 ImageGen 补齐前后动作。以服装、环境光和物件的位置检查连贯性。"
      },
      {
        "title": "标注拟拍时码",
        "text": "把十二幅图排入九页分镜册，另附四则文字提案。时码表示拍摄计划。"
      }
    ],
    "tools": [
      "ImageGen",
      "分镜",
      "脚本"
    ],
    "cover": "plates/treatments-05.webp",
    "moreBook": "ideas",
    "book": {
      "name": "treatments",
      "pages": 9,
      "chapters": {}
    },
    "promptFile": "plates/treatments.txt"
  },
  {
    "id": "reel",
    "title": "导演选辑",
    "subtitle": "六部作品选段",
    "type": "film",
    "threeD": false,
    "process": "AI 影像与剪辑",
    "desc": "跟着列车越过桥面，沿桥墩向下看，混凝土柱脚边漾起一圈水纹。镜头从海上风场走到一盏纸灯前，最后回到清晨的山谷。",
    "steps": [
      {
        "title": "用建筑衔接两个空间",
        "text": "从六部作品中选出 23 个镜头。先俯拍穿过山谷的列车，再仰望桥墩。顺着相近的混凝土轮廓，切进蓄水厅的梁柱。"
      },
      {
        "title": "从海面切进产品特写",
        "text": "让柱脚的水纹接上海浪。风机叶片掠过画面，从高处俯看海面，再贴近黑沙。浪边的一道白线，顺着戒指内缘变成金色。"
      },
      {
        "title": "把声音接在动作上",
        "text": "沿用每秒 24 帧的原速，按音乐节拍剪出 41 秒。轮轨声渐远，近处响起水滴和键轴回弹。台灯旋钮轻响之后，纸灯与窗外的月亮先后入画。"
      }
    ],
    "tools": [
      "剪辑",
      "Python",
      "FFmpeg"
    ],
    "videos": [
      {
        "src": "media/reel-cut.mp4",
        "poster": "media/reel-cut.webp",
        "title": "导演选辑",
        "duration": "00:41",
        "seconds": 41,
        "width": 1920,
        "height": 1080
      }
    ],
    "credits": [
      {
        "text": "Vastness · Andrew Ev / Mixkit",
        "url": "https://mixkit.co/free-stock-music/ambient/"
      },
      {
        "text": "Mixkit Stock Music Free License",
        "url": "https://mixkit.co/license/modal/musicFree/"
      },
      {
        "text": "部分音效 · Mixkit",
        "url": "https://mixkit.co/license/modal/sfxFree/"
      },
      {
        "text": "部分三维素材 · Poly Haven / CC0",
        "url": "https://polyhaven.com/"
      }
    ],
    "moreBook": "directors",
    "related": [
      "valley",
      "level",
      "wind",
      "ebb",
      "space",
      "moon"
    ],
    "cover": "media/reel-cut.webp"
  },
  {
    "id": "valley",
    "title": "山谷的早班车",
    "subtitle": "轨道交通概念片",
    "type": "film",
    "threeD": true,
    "process": "AI 生成远景与 AI 编程建模渲染",
    "desc": "白鹭先过江。等了两个镜头，第一班车才从树影里开出来。片中车辆、桥梁与线路均为虚构设计。",
    "steps": [
      {
        "title": "山谷与桥",
        "text": "用 AI 生成清晨山谷的远景和车窗反射。再用 AI 编写 Python 脚本，在 Blender 中搭建桥墩、轨道与八节列车，交给 Cycles 逐帧渲染。"
      },
      {
        "title": "跟车",
        "text": "列车以每秒 24 米沿轨道行驶。第四镜用 53 毫米镜头贴近驾驶室，让树影从挡风玻璃上掠过。竖版另设相机跟车。"
      },
      {
        "title": "列车拆解",
        "text": "在 15 秒拆解片中依次展示受电弓、轮对和驾驶室。把第四镜的线框与成片叠在同一机位，看清模型怎样进入山谷。"
      }
    ],
    "tools": [
      "ImageGen",
      "Blender",
      "Python",
      "Cycles",
      "FFmpeg"
    ],
    "videos": [
      {
        "src": "media/valley.mp4",
        "poster": "media/valley.webp",
        "title": "横版",
        "duration": "00:30",
        "seconds": 30,
        "width": 1920,
        "height": 1080
      },
      {
        "src": "media/valley-v.mp4",
        "poster": "media/valley-v.webp",
        "title": "竖版",
        "duration": "00:06",
        "seconds": 6,
        "width": 1080,
        "height": 1920
      },
      {
        "src": "media/train.mp4",
        "poster": "media/train.webp",
        "title": "列车拆解",
        "duration": "00:15",
        "seconds": 15,
        "width": 1920,
        "height": 1080
      }
    ],
    "credits": [
      {
        "text": "Luminance by Scott Buckley – released under CC-BY 4.0. www.scottbuckley.com.au",
        "url": "https://www.scottbuckley.com.au/library/luminance/"
      },
      {
        "text": "CC BY 4.0 · 音乐经节选、淡入淡出及混音",
        "url": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "text": "部分音效 · Mixkit",
        "url": "https://mixkit.co/license/modal/sfxFree/"
      },
      {
        "text": "部分三维素材 · Poly Haven / CC0",
        "url": "https://polyhaven.com/"
      }
    ],
    "images": [
      {
        "src": "plates/valley-01.webp",
        "caption": "分镜原画 · 01",
        "width": 1850,
        "height": 1041
      },
      {
        "src": "plates/valley-02.webp",
        "caption": "分镜原画 · 02",
        "width": 1850,
        "height": 1041
      },
      {
        "src": "plates/valley-03.webp",
        "caption": "分镜原画 · 03",
        "width": 1850,
        "height": 1041
      },
      {
        "src": "plates/valley-04.webp",
        "caption": "分镜原画 · 04",
        "width": 1041,
        "height": 1850
      }
    ],
    "promptFile": "plates/valley.txt",
    "cover": "media/valley.webp"
  },
  {
    "id": "wind",
    "title": "风来之前",
    "subtitle": "海上风电概念片",
    "type": "film",
    "threeD": true,
    "process": "AI 生成远景与 AI 编程建模渲染",
    "desc": "天刚亮，两名工人提着一只橙色工具箱走向泊位。镜头越过船头的浪，抬到风机叶片下方。",
    "steps": [
      {
        "title": "从岸边到海上",
        "text": "用 AI 生成远处的云层，以 AI 编写的 Blender 脚本搭建码头、风机与工作船，设置湿地反射和七个机位，再用 Cycles 渲染。"
      },
      {
        "title": "让船随浪走",
        "text": "逐帧采样三维海面的高度，驱动船身起伏。飞沫按抛物线落回水面，雨棚下的水滴从檐口落下。"
      },
      {
        "title": "出发的声音",
        "text": "用箱扣、铁皮雨棚和拍岸声串起三个场景。船头越过浪峰时放大水声，仰拍风机时才引入机械低鸣。"
      }
    ],
    "tools": [
      "ImageGen",
      "Blender",
      "Python",
      "Cycles",
      "FFmpeg"
    ],
    "videos": [
      {
        "src": "media/wind.mp4",
        "poster": "media/wind.webp",
        "title": "横版",
        "duration": "00:30",
        "seconds": 30,
        "width": 1920,
        "height": 1080
      },
      {
        "src": "media/wind-v.mp4",
        "poster": "media/wind-v.webp",
        "title": "竖版",
        "duration": "00:06",
        "seconds": 6,
        "width": 1080,
        "height": 1920
      }
    ],
    "credits": [
      {
        "text": "Emergent by Scott Buckley – released under CC-BY 4.0. www.scottbuckley.com.au",
        "url": "https://www.scottbuckley.com.au/library/emergent/"
      },
      {
        "text": "CC BY 4.0 · 音乐经节选、淡入淡出及混音",
        "url": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "text": "部分音效 · Mixkit",
        "url": "https://mixkit.co/license/modal/sfxFree/"
      },
      {
        "text": "部分三维素材 · Poly Haven / CC0",
        "url": "https://polyhaven.com/"
      }
    ],
    "images": [
      {
        "src": "plates/wind-01.webp",
        "caption": "分镜原画 · 01",
        "width": 1672,
        "height": 941
      },
      {
        "src": "plates/wind-02.webp",
        "caption": "分镜原画 · 02",
        "width": 1672,
        "height": 941
      },
      {
        "src": "plates/wind-03.webp",
        "caption": "分镜原画 · 03",
        "width": 1672,
        "height": 941
      },
      {
        "src": "plates/wind-04.webp",
        "caption": "分镜原画 · 04",
        "width": 941,
        "height": 1672
      }
    ],
    "promptFile": "plates/wind.txt",
    "cover": "media/wind.webp"
  },
  {
    "id": "level",
    "title": "水位线",
    "subtitle": "地下蓄水厅概念片",
    "type": "film",
    "threeD": true,
    "process": "AI 编程驱动三维建模与渲染",
    "desc": "一滴水落在柱脚，涟漪经过墙上的旧水痕。直到穿黄雨衣的人走过栈桥，才看清蓄水厅有多大。",
    "steps": [
      {
        "title": "建造蓄水厅",
        "text": "通过 AI 编写 Python 脚本，在 Blender 中建立整排混凝土柱、格栅栈桥和浅水面。沿柱脚做出干湿分界和水退后留下的沉积痕。"
      },
      {
        "title": "校对步态",
        "text": "给巡检员绑定骨骼，逐帧核对两个步态周期内靴底与栈桥的接触。俯拍时，黄色雨衣在深色池面上交代行走方向。"
      },
      {
        "title": "水面与回声",
        "text": "让落滴产生逐渐衰减的环形波纹。用 Cycles 渲染倒影，在柱列远景里留下两滴水声和有回响的脚步。"
      }
    ],
    "tools": [
      "Blender",
      "Python",
      "Cycles",
      "FFmpeg"
    ],
    "videos": [
      {
        "src": "media/level.mp4",
        "poster": "plates/level-hall.webp",
        "title": "横版",
        "duration": "00:24",
        "seconds": 24,
        "width": 1920,
        "height": 1080
      },
      {
        "src": "media/level-v.mp4",
        "poster": "plates/level-drop.webp",
        "title": "竖版",
        "duration": "00:06",
        "seconds": 6,
        "width": 1080,
        "height": 1920
      }
    ],
    "credits": [
      {
        "text": "Opalescent · Eugenio Mininni / Mixkit",
        "url": "https://mixkit.co/free-stock-music/ambient/"
      },
      {
        "text": "Mixkit Stock Music Free License",
        "url": "https://mixkit.co/license/modal/musicFree/"
      },
      {
        "text": "部分音效 · Mixkit",
        "url": "https://mixkit.co/license/modal/sfxFree/"
      },
      {
        "text": "部分三维素材 · Poly Haven / CC0",
        "url": "https://polyhaven.com/"
      }
    ],
    "images": [
      {
        "src": "plates/level-01.webp",
        "caption": "分镜原画 · 01",
        "width": 1672,
        "height": 941
      },
      {
        "src": "plates/level-02.webp",
        "caption": "分镜原画 · 02",
        "width": 1672,
        "height": 941
      },
      {
        "src": "plates/level-03.webp",
        "caption": "分镜原画 · 03",
        "width": 1672,
        "height": 941
      },
      {
        "src": "plates/level-04.webp",
        "caption": "分镜原画 · 04",
        "width": 941,
        "height": 1672
      }
    ],
    "promptFile": "plates/level.txt",
    "cover": "plates/level-hall.webp"
  },
  {
    "id": "tea",
    "title": "山月帖",
    "subtitle": "茶礼包装与品牌影像",
    "type": "ad",
    "threeD": true,
    "process": "AI 编程驱动三维建模与渲染",
    "desc": "红色山脊托起一轮月，镜头移近，山脊成了盒盖上压出的纹路。打开礼盒，两只茶罐分居月下。",
    "steps": [
      {
        "title": "从山到包装",
        "text": "用 AI 编写 Blender 建模脚本，把山的轮廓做成层叠浮雕。匹配开场与盒盖特写的摄影机，让远山和压纹在切镜时对齐。"
      },
      {
        "title": "茶叶与茶汤",
        "text": "用 Cycles 分镜渲染茶叶、茶汤和杯口的蒸汽。第 11 秒扬茶，第 13 秒直接切到注茶，保留液面翻动的反光。"
      },
      {
        "title": "收尾",
        "text": "按新的 23 秒剪辑重排琴声，在注茶处压低音乐并叠入倒茶录音。最后让书法片名、茶杯和整盒包装一起入画。"
      }
    ],
    "tools": [
      "Blender",
      "Python",
      "Cycles",
      "FFmpeg"
    ],
    "videos": [
      {
        "src": "media/tea.mp4",
        "poster": "media/tea.webp",
        "title": "正片",
        "duration": "00:23",
        "seconds": 23,
        "width": 2048,
        "height": 858
      }
    ],
    "credits": [
      {
        "text": "环境与拟音 · damarlo / Freesound / CC0",
        "url": "https://freesound.org/people/damarlo/sounds/736528/"
      },
      {
        "text": "扬茶拟音 · klinkenstecker / Freesound / CC0",
        "url": "https://freesound.org/people/klinkenstecker/sounds/850001/"
      },
      {
        "text": "注茶录音 · rocuma / Freesound / CC0",
        "url": "https://freesound.org/people/rocuma/sounds/565755/"
      },
      {
        "text": "环境与拟音 · brokenmachinery / Freesound / CC0",
        "url": "https://freesound.org/people/brokenmachinery/sounds/730078/"
      },
      {
        "text": "环境与拟音 · BenjaminNelan / Freesound / CC0",
        "url": "https://freesound.org/people/BenjaminNelan/sounds/353125/"
      }
    ],
    "related": [
      "gift",
      "same-moon"
    ],
    "cover": "media/tea.webp"
  },
  {
    "id": "fell",
    "title": "山行",
    "subtitle": "FELL 随行杯广告",
    "type": "ad",
    "threeD": true,
    "process": "AI 生成远景与 AI 编程建模渲染",
    "desc": "露珠挂在草叶尖，焦点越过它，落到深绿色杯盖的细纹上。最后才看见杯子所处的整片山谷。",
    "steps": [
      {
        "title": "山谷与杯身",
        "text": "AI 生成晨光中的山谷远景，再由 AI 编写 Blender 脚本建立杯身、旋盖和金属环。在岩石与蕨类之间布置产品机位。"
      },
      {
        "title": "微距转全景",
        "text": "跟随露珠离开叶尖，把焦点移到杯盖。旋紧时同步控制杯盖转角和高度，用 Cycles 逐帧渲染金属亮边。"
      },
      {
        "title": "横版剪辑",
        "text": "单独对齐横版的旋盖拟音。将林间鸟鸣放在弦乐后方，让《晨景》的渐强落在俯拍全景上。"
      }
    ],
    "tools": [
      "AI 图像生成",
      "Blender",
      "Python",
      "Cycles",
      "FFmpeg"
    ],
    "videos": [
      {
        "src": "media/fell.mp4",
        "poster": "media/fell.webp",
        "title": "Amazon 横版",
        "duration": "00:15",
        "seconds": 15,
        "width": 1920,
        "height": 1080
      }
    ],
    "credits": [
      {
        "text": "格里格《晨景》 · Musopen Symphony / 公有领域",
        "url": "https://commons.wikimedia.org/wiki/File:Grieg_-_Peer_Gynt_Suite_No._1,_Op._46_-_I._Morning_Mood_(Musopen_Symphony).flac"
      },
      {
        "text": "旋盖拟音 · maryamseraji / Freesound / CC0",
        "url": "https://freesound.org/people/maryamseraji/sounds/216434/"
      },
      {
        "text": "林间风声 · ZHRØ / Freesound / CC0",
        "url": "https://freesound.org/people/ZHR%C3%98/sounds/753418/"
      },
      {
        "text": "鸟鸣 · felix.blume / Freesound / CC0",
        "url": "https://freesound.org/people/felix.blume/sounds/414109/"
      },
      {
        "text": "部分三维素材 · Poly Haven / CC0",
        "url": "https://polyhaven.com/"
      }
    ],
    "images": [
      {
        "src": "plates/fell-01.webp",
        "caption": "山行 · 主视觉",
        "width": 1850,
        "height": 1041
      },
      {
        "src": "plates/fell-02.webp",
        "caption": "镜头与材质",
        "width": 1850,
        "height": 647
      }
    ],
    "cover": "media/fell.webp"
  },
  {
    "id": "ebb",
    "title": "退潮",
    "subtitle": "波形金戒广告",
    "type": "ad",
    "threeD": true,
    "process": "AI 编程驱动三维建模与渲染",
    "desc": "黑沙上，白沫退成一条细线。同一道弧线又出现在戒面上，这一次是金色的。",
    "steps": [
      {
        "title": "戒身曲线",
        "text": "用 AI 编写 Python 脚本，在 Blender 里沿闭合曲线生成戒身。逐段改变截面，让外缘起伏，内圈保持平顺。"
      },
      {
        "title": "黑沙与反光",
        "text": "在三维场景中安排沙粒、浅水和退去的泡沫。调整灯面宽度，让戒面上的亮带从一侧滑到另一侧，用 Cycles 逐帧渲染。"
      },
      {
        "title": "四镜剪辑",
        "text": "先看浪边，再切戒面和内圈，最后退到整枚戒指。保留开场独立的海浪声，第二阵浪一直延续到片名出现。"
      }
    ],
    "tools": [
      "Blender",
      "Python",
      "Cycles",
      "FFmpeg"
    ],
    "videos": [
      {
        "src": "media/ebb.mp4",
        "poster": "media/ebb.webp",
        "title": "正片",
        "duration": "00:12",
        "seconds": 12,
        "width": 1920,
        "height": 1080
      }
    ],
    "credits": [
      {
        "text": "Aphelion by Scott Buckley – released under CC-BY 4.0. www.scottbuckley.com.au",
        "url": "https://www.scottbuckley.com.au/library/aphelion/"
      },
      {
        "text": "CC BY 4.0 · 音乐经节选、淡入淡出及混音",
        "url": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "text": "部分音效 · Mixkit",
        "url": "https://mixkit.co/license/modal/sfxFree/"
      }
    ],
    "images": [
      {
        "src": "plates/ebb-poster.webp",
        "caption": "产品海报",
        "width": 1041,
        "height": 1850
      }
    ],
    "cover": "media/ebb.webp"
  },
  {
    "id": "moon",
    "title": "今晚月亮住我家",
    "subtitle": "候月纸灯广告",
    "type": "ad",
    "threeD": true,
    "process": "AI 编程驱动三维建模与渲染",
    "desc": "窗外一轮月，桌上一轮月。旋钮响过，飞蛾选了桌上的那一轮。",
    "steps": [
      {
        "title": "窗外",
        "text": "用 AI 编写 Blender 脚本，搭起有窗户、空调架和屋顶设备的街区。月面使用真实月球照片作纹理。"
      },
      {
        "title": "窗内",
        "text": "分开建模纸灯罩、骨架和木质底座。用 Cycles 渲染开灯前后的光线，让灯亮起来时仍看得见纸纹和骨架。"
      },
      {
        "title": "飞蛾落下",
        "text": "从旋钮的近景切到窗前双月，跟着飞蛾靠近灯罩。为六秒竖版重新安排构图，留出飞蛾停落的时间。"
      }
    ],
    "tools": [
      "Blender",
      "Python",
      "Cycles",
      "FFmpeg"
    ],
    "videos": [
      {
        "src": "media/moon.mp4",
        "poster": "media/moon.webp",
        "title": "横版",
        "duration": "00:18",
        "seconds": 18,
        "width": 1920,
        "height": 1080
      },
      {
        "src": "media/moon-v.mp4",
        "poster": "media/moon-v.webp",
        "title": "竖版",
        "duration": "00:06",
        "seconds": 6,
        "width": 1080,
        "height": 1920
      }
    ],
    "credits": [
      {
        "text": "Silent Descent · Eugenio Mininni / Mixkit",
        "url": "https://mixkit.co/free-stock-music/instrument/piano/"
      },
      {
        "text": "Mixkit Stock Music Free License",
        "url": "https://mixkit.co/license/modal/musicFree/"
      },
      {
        "text": "部分音效 · Mixkit",
        "url": "https://mixkit.co/license/modal/sfxFree/"
      },
      {
        "text": "月面 · Cezar Popescu / Wikimedia Commons / CC0",
        "url": "https://commons.wikimedia.org/wiki/File:Blue_moon_of_31.08.2012.jpg"
      }
    ],
    "images": [
      {
        "src": "plates/moon-poster.webp",
        "caption": "产品海报",
        "width": 1041,
        "height": 1850
      }
    ],
    "cover": "media/moon.webp"
  },
  {
    "id": "space",
    "title": "空一格",
    "subtitle": "间白 K68 机械键盘广告",
    "type": "ad",
    "threeD": true,
    "process": "AI 编程驱动三维建模与渲染",
    "desc": "一次敲击停在半空。橙色键帽升起，下面是轴心和弹簧。回到整把键盘时，音乐给空格键让出了半拍。",
    "steps": [
      {
        "title": "整机与按键",
        "text": "按键位表生成字符贴图，用 AI 编写 Blender 脚本，分别搭建整把键盘与单颗轴体的三维模型。"
      },
      {
        "title": "轴体拆解",
        "text": "把键帽、透明外壳、轴心和弹簧沿按压方向拉开，再依次归位。用 Cycles 渲染透过外壳可见的下压与回弹。"
      },
      {
        "title": "停一拍",
        "text": "将一连串敲击剪到空格键前，收掉音乐，让按下和弹起的两声单独出现。片中使用示意结构与参考录音。"
      }
    ],
    "tools": [
      "Blender",
      "Python",
      "Cycles",
      "FFmpeg"
    ],
    "videos": [
      {
        "src": "media/space.mp4",
        "poster": "media/space.webp",
        "title": "横版",
        "duration": "00:15",
        "seconds": 15,
        "width": 1920,
        "height": 1080
      },
      {
        "src": "media/space-v.mp4",
        "poster": "media/space-v.webp",
        "title": "竖版",
        "duration": "00:06",
        "seconds": 6,
        "width": 1080,
        "height": 1920
      }
    ],
    "credits": [
      {
        "text": "Kraft Twerk · Alejandro Magaña (A. M.) / Mixkit",
        "url": "https://mixkit.co/free-stock-music/electronic/"
      },
      {
        "text": "Mixkit Stock Music Free License",
        "url": "https://mixkit.co/license/modal/musicFree/"
      },
      {
        "text": "部分音效 · Mixkit",
        "url": "https://mixkit.co/license/modal/sfxFree/"
      }
    ],
    "images": [
      {
        "src": "plates/space-poster.webp",
        "caption": "产品海报",
        "width": 1041,
        "height": 1850
      }
    ],
    "cover": "media/space.webp"
  },
  {
    "id": "m07-rally",
    "title": "M07 · 巡逻",
    "subtitle": "AI 三维建模与动画渲染",
    "type": "3d",
    "desc": "机甲偏过头，身体的重心随即移向一侧。镜头降到地面，跟着脚掌从抬起到落地。",
    "steps": [
      {
        "title": "机体与关节",
        "text": "以 Tripo 生成的机甲为基础，用 Codex 编写 Python 脚本，驱动 Blender 建模和渲染。分开肩甲、胯部和脚踝，检查转动时装甲之间的间隙。"
      },
      {
        "title": "让支撑腿先承重",
        "text": "给手腕和脚踝设置反向运动学控制器。迈步前先把骨盆移向支撑腿，再抬起另一只脚。脚掌着地后，胸甲和头盔依次停稳。"
      },
      {
        "title": "低机位看落脚",
        "text": "先用近景交代转头方向，再退到全身看重心转移，最后切到脚边。用 Cycles 以每秒 24 帧渲染，保留这段动作的前 216 帧和同期音轨。"
      }
    ],
    "tools": [
      "Tripo",
      "Codex",
      "Python",
      "Blender",
      "Cycles",
      "FFmpeg"
    ],
    "images": [
      {
        "src": "media/model-rally-visor.webp",
        "caption": "青色目镜藏在头盔下缘，转头时仍留出一道亮线。",
        "width": 1600,
        "height": 1320
      },
      {
        "src": "media/model-rally-hero.webp",
        "caption": "第二代机体全身造型，白色外甲与深色连接件。",
        "width": 1600,
        "height": 2000
      },
      {
        "src": "media/model-rally-head.webp",
        "caption": "头部正面、侧面和背面，检查天线角度与颈环高度。",
        "width": 2484,
        "height": 1050
      },
      {
        "src": "media/model-rally-structure.webp",
        "caption": "沿关节拆开机体，显示肩甲、背包与四肢的连接位置。",
        "width": 2048,
        "height": 1792
      },
      {
        "src": "media/model-rally-mechanics.webp",
        "caption": "腰胯结构近景，观察装甲开口与两侧连杆。",
        "width": 1600,
        "height": 1152
      },
      {
        "src": "media/model-rally-grip.webp",
        "caption": "两种持握姿态下的腕环与手掌朝向。",
        "width": 1440,
        "height": 304
      }
    ],
    "videos": [
      {
        "src": "media/model-patrol-9s.mp4",
        "poster": "media/model-patrol-9s.webp",
        "title": "巡逻",
        "duration": "00:09",
        "seconds": 9,
        "width": 1280,
        "height": 540
      }
    ],
    "threeD": true,
    "process": "AI 驱动建模与渲染",
    "cover": "media/model-patrol-9s.webp"
  }
];
