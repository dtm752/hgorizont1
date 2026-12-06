
const BASE = import.meta.env.BASE_URL;

/**
 * Реальные ширины исходников в `public/assets/img`. Используются, чтобы не
 * предлагать браузеру кандидата шире оригинала.
 */
const IMAGE_WIDTHS: Record<string, number> = {
  "hero-ridge-light": 1672,
  "malinovaya": 1200,
  "quad-passengers": 1280,
  "zuby-shurale": 1280,
  "zuby-shurale-valley": 1280,
  "gastro": 1000,
  "guide-andrey": 960,
  "yandyk": 1536,
  "yalangas-ridge": 1543,
  "zubchatki": 1000,
  "aigir-real": 1280,
  "rafting": 1200,
  "gallery-1": 1280,
  "gallery-2": 1080,
  "gallery-3": 1080,
  "gallery-4": 1080,
  "gallery-5": 1080,
  "gallery-6": 1080,
  "gallery-7": 1280,
  "gallery-8": 1280,
  "gallery-9": 1280,
  "gallery-10": 1280,
  "gallery-11": 1280,
  "gallery-12": 1280,
};

/** Набор WebP-кандидатов (400w / 800w / 1200w / оригинал) для `<picture>`. */
export function webpSrcSet(name: string): string {
  const width = IMAGE_WIDTHS[name] ?? 1200;
  const base = `${BASE}assets/img/webp/${name}`;
  const candidates: string[] = [];
  for (const w of [400, 800, 1200]) {
    if (w < width) candidates.push(`${base}-${w}w.webp ${w}w`);
  }
  candidates.push(`${base}.webp ${width}w`);
  return candidates.join(", ");
}

/** JPEG-фолбэк для браузеров без поддержки WebP. */
export function jpgFallback(name: string): string {
  return `${BASE}assets/img/${name}.jpg`;
}

/** Канонический адрес сайта: используется в canonical, og:url, JSON-LD и sitemap. */
export const SITE_URL = "https://hgorizont.ru";

/** Обложка для превью в соцсетях и мессенджерах (1200x630). */
export const OG_IMAGE = `${SITE_URL}/assets/og-image.jpg`;

/**
 * Approved original logo artwork, exported from design/logo-master.png.
 * Composition and lettering are preserved; only resolution/format variants
 * are generated for different display sizes and production uses.
 */
export const LOGO = {
  /** Original landscape + wordmark, cropped only before the tagline. */
  header: `${BASE}assets/logo-header.webp`,
  headerWidth: 1405,
  headerHeight: 442,
  headerSrcSet: `${BASE}assets/logo-header-640.webp 640w, ${BASE}assets/logo-header-1280.webp 1280w, ${BASE}assets/logo-header.webp 1405w`,
  /** Complete original lockup, including “Горы. Реки. Люди.” */
  full: `${BASE}assets/logo-approved.webp`,
  fullWidth: 1405,
  fullHeight: 505,
  fullSrcSet: `${BASE}assets/logo-approved-640.webp 640w, ${BASE}assets/logo-approved-1280.webp 1280w, ${BASE}assets/logo-approved.webp 1405w`,
  /** Original mountain/crystal/river artwork without the wordmark. */
  mark: `${BASE}assets/logo-mark.webp`,
  markWidth: 1405,
  markHeight: 330,
  markSrcSet: `${BASE}assets/logo-mark-640.webp 640w, ${BASE}assets/logo-mark-1280.webp 1280w, ${BASE}assets/logo-mark.webp 1405w`,
  /** Same original artwork in graphite monochrome, retaining facet shading. */
  mono: `${BASE}assets/logo-mono.webp`,
  monoWidth: 1405,
  monoHeight: 505,
  /** Lossless full-size PNG for print and further professional production. */
  originalPng: `${BASE}assets/logo-approved.png`,
} as const;

export const ASSETS = {
  logo: LOGO.full,
  logoOriginal: LOGO.originalPng,
  heroRidge: import.meta.env.BASE_URL + "assets/img/hero-ridge-light.jpg",
  yalangas: import.meta.env.BASE_URL + "assets/img/yalangas-ridge.jpg",
  aigir: import.meta.env.BASE_URL + "assets/img/aigir-real.jpg",
  yandyk: import.meta.env.BASE_URL + "assets/img/yandyk.jpg",
  rafting: import.meta.env.BASE_URL + "assets/img/rafting.jpg",
  guideAndrey: import.meta.env.BASE_URL + "assets/img/guide-andrey.jpg",
  zubchatki: import.meta.env.BASE_URL + "assets/img/zubchatki.jpg",
  malinovaya: import.meta.env.BASE_URL + "assets/img/malinovaya.jpg",
  quadPassengers: import.meta.env.BASE_URL + "assets/img/quad-passengers.jpg",
  zubyShurale: import.meta.env.BASE_URL + "assets/img/zuby-shurale.jpg",
  zubyShuraleValley: import.meta.env.BASE_URL + "assets/img/zuby-shurale-valley.jpg",
  gastro: import.meta.env.BASE_URL + "assets/img/gastro.jpg",
} as const;

export const CONTACTS = {
  phonePrimary: "+7 (917) 793-61-80",
  phonePrimaryHref: "tel:+79177936180",
  phoneSecondary: "+7 (918) 893-61-80",
  phoneSecondaryHref: "tel:+79188936180",
  vkUrl: "https://vk.ru/ivaniutaandrei",
  orgsUrl: "https://cryst-horizon.orgs.biz/",
  regionRu: "Белорецк · Республика Башкортостан · Южный Урал",
  regionEn: "Beloretsk · Republic of Bashkortostan · Southern Urals",
} as const;

export const HEADER_QUOTE =
  "«Мир имеет свойство раздвигаться» — Райнхольд Месснер, «Хрустальный горизонт»";

export interface DayRouteInfo {
  slug: "/marshrut-yalangas" | "/marshrut-aigir" | "/marshrut-yandyk";
  indexLabel: string;
  tagRu: string;
  titleRu: string;
  elevationRu: string;
  summaryRu: string;
  detailLeadRu: string;
  image: string;
  /** Базовое имя файла для `webpSrcSet` (без расширения). */
  imageName: string;
  imageAltRu: string;
  timelineRu: Array<{ step: string; title: string; text: string }>;
  bringRu: string[];
  notesRu: string;
  tagEn: string;
  titleEn: string;
  elevationEn: string;
  summaryEn: string;
}

export const DAY_ROUTES: DayRouteInfo[] = [
  {
    slug: "/marshrut-yalangas",
    indexLabel: "01 / ВЫСОТА",
    tagRu: "Горный маршрут",
    titleRu: "Ялангас",
    elevationRu: "1 297 м · хребет Ялангас",
    summaryRu:
      "Высшая точка — 1 297 метров. Открытый гребень с круговой панорамой уральских хребтов; пеший подъём или формат с квадро-заброской к началу тропы.",
    detailLeadRu:
      "Подъём на высшую точку хребта Ялангас (1 297 м): лес постепенно расступается, под ногами остаётся камень и горная трава, а вокруг открываются волны хребтов Южного Урала.",
    image: ASSETS.yalangas,
    imageName: "yalangas-ridge",
    imageAltRu: "Открытый горный гребень хребта Ялангас на Южном Урале",
    timelineRu: [
      {
        step: "01",
        title: "Сбор в Белорецке",
        text: "Точное место, время выезда и трансфер к началу тропы согласовываются перед каждым выходом.",
      },
      {
        step: "02",
        title: "Горно-лесная тропа и гребень",
        text: "Спокойный подъём по лесу с выходом на открытый каменный гребень. Возможен вариант с квадро-заброской к старту пешей части.",
      },
      {
        step: "03",
        title: "Вершина 1 297 м и привал",
        text: "Панорама хребтов и долин на все стороны, отдых с горячим чаем из термосов и перекусом.",
      },
      {
        step: "04",
        title: "Спуск и возвращение",
        text: "Возвращение в Белорецк в тот же день. Продолжительность зависит от погоды и темпа группы.",
      },
    ],
    bringRu: [
      "Разношенная треккинговая или удобная спортивная обувь",
      "Ветрозащитная куртка и одежда слоями по погоде",
      "Термос с горячим чаем и лёгкий перекус",
      "Треккинговые палки и туристическая сидушка (хоба)",
    ],
    notesRu:
      "Даты ближайших выходов, формат заброски, стоимость и состав включённых услуг уточняются лично с организатором до подтверждения участия.",
    tagEn: "Mountain ridge",
    titleEn: "Yalangas",
    elevationEn: "1,297 m · Yalangas Ridge",
    summaryEn:
      "High open ridge at 1,297 m with sweeping panoramas of the Southern Urals. Available on foot or with ATV transfer to the trailhead.",
  },
  {
    slug: "/marshrut-aigir",
    indexLabel: "02 / СКАЛЫ",
    tagRu: "Пеший маршрут",
    titleRu: "Айгир",
    elevationRu: "689 м · Зубы Шурале",
    summaryRu:
      "Зубчатые скалы Зубы Шурале на хребте Караташ, лесные тропы, каменные россыпи, открытые виды на долину Малого Инзера и пик Уфа (919 м) в округе.",
    detailLeadRu:
      "Маршрут к отвесным скалам-зубцам Зубы Шурале на хребте Караташ. Отсюда открывается вид на долину реки Малый Инзер и заповедные хребты Башкирии. В окрестностях — пик Уфа (919 м), ещё одна точка Южного Урала с открытыми видами.",
    image: ASSETS.aigir,
    imageName: "aigir-real",
    imageAltRu: "Скалы у станции Айгир на рассвете: туман в долине и хребет Караташ",
    timelineRu: [
      {
        step: "01",
        title: "Выезд из Белорецка",
        text: "Переезд в сторону станции Айгир вдоль долины Инзера. Время сбора подтверждается заранее.",
      },
      {
        step: "02",
        title: "Подъём по лесу и курумнику",
        text: "Маркированная тропа ведёт через лес и каменистый участок к скальному гребню. Инструктор держит темп по группе.",
      },
      {
        step: "03",
        title: "Зубы Шурале (689 м)",
        text: "Видовые площадки над долиной Малого Инзера, время на фотографии и спокойный привал с чаем.",
      },
      {
        step: "04",
        title: "Возвращение к вечеру",
        text: "Спуск к подножию и обратный переезд в Белорецк.",
      },
    ],
    bringRu: [
      "Обувь с надёжным протектором для курумника",
      "Перчатки и ветровка для открытого гребня",
      "Термос с чаем, вода и перекус",
      "Небольшой рюкзак, чтобы руки оставались свободными",
    ],
    notesRu:
      "Подъём короткий, но местами крутой и каменистый. Перед выездом обсуждаем подготовку участников и погодные условия.",
    tagEn: "Rocky cliffs",
    titleEn: "Aigir (Shurale's Teeth)",
    elevationEn: "689 m · Karatash Ridge",
    summaryEn:
      "Jagged limestone cliffs overlooking the Maly Inzer valley, reached by a forest trail and short boulder ascent.",
  },
  {
    slug: "/marshrut-yandyk",
    indexLabel: "03 / ТИШИНА",
    tagRu: "Пеший маршрут",
    titleRu: "Яндык",
    elevationRu: "929 м · хребет Маярдак",
    summaryRu:
      "Тихий горный день среди лесов, травянистых склонов и кварцитовых останцев хребта Маярдак — мягкий маршрут для знакомства с Уралом.",
    detailLeadRu:
      "Яндык (929 м) — высшая точка хребта Маярдак. Мягкий подъём без резких участков, открытые травянистые горбы и белые кварцитовые останцы.",
    image: ASSETS.yandyk,
    imageName: "yandyk",
    imageAltRu: "Травянистый гребень горы Яндык в вечернем свете",
    timelineRu: [
      {
        step: "01",
        title: "Короткий выезд из Белорецка",
        text: "Дорога в сторону Серменево — один из самых близких выездов к горам из Белорецка.",
      },
      {
        step: "02",
        title: "Спокойный подъём по лесу",
        text: "Плавная тропа через лес выводит на открытые склоны хребта Маярдак и кварцитовые останцы.",
      },
      {
        step: "03",
        title: "Вершина 929 м",
        text: "Просторная вершина с видами на окрестные хребты, привал с термосами и неспешный отдых.",
      },
      {
        step: "04",
        title: "Возвращение в город",
        text: "Мягкий спуск и возвращение в Белорецк. Формат удобен для первого знакомства с горами и семейных прогулок.",
      },
    ],
    bringRu: [
      "Удобная закрытая обувь для лесной и каменной тропы",
      "Одежда по сезону и защита от ветра на вершине",
      "Термос, вода и перекус",
      "Треккинговые палки по желанию",
    ],
    notesRu:
      "Точный график, условия участия и трансфер согласовываются перед выездом с учётом состава группы и сезона.",
    tagEn: "Gentle ridge",
    titleEn: "Yandyk",
    elevationEn: "929 m · Mayardak Ridge",
    summaryEn:
      "Quiet mountain day along forest trails, open grassy slopes, and white quartzite outcrops — well suited for a first Ural hike.",
  },
];

export const MULTIDAY_TRIPS_RU = [
  {
    duration: "По согласованию",
    title: "Первые горы Урала",
    description:
      "Знакомство с регионом: лесные тропы, кварцитовые останцы и Каменная река. Маршрут, продолжительность, размещение и нагрузка согласуются под группу.",
  },
  {
    duration: "По согласованию",
    title: "Два лица Урала",
    description:
      "Горный маршрут и водный этап в одной поездке. Последовательность, продолжительность и возможность сплава согласуются с партнёром.",
  },
  {
    duration: "По согласованию",
    title: "Большой Урал",
    description:
      "Возможное сочетание маршрутов Ялангас, Инзерские Зубчатки и Айгир. Состав путешествия, продолжительность и логистика согласуются под группу.",
  },
  {
    duration: "По согласованию",
    title: "Горная неделя",
    description:
      "Несколько радиальных выходов из Белорецка. Конкретные маршруты, продолжительность, размещение, трансферы и нагрузка согласуются под группу.",
  },
  {
    duration: "По согласованию",
    title: "Маршрут № 59 по Белой",
    description:
      "Возможность обсудить водное путешествие по следам исторического маршрута № 59. Участок, продолжительность, даты и условия подтверждаются водной командой-партнёром.",
  },
];

export const MULTIDAY_TRIPS_EN = [
  {
    duration: "By arrangement",
    title: "First Mountains of the Urals",
    description:
      "An introduction to the region: forest trails, quartzite outcrops, and the Stone River. Route, duration, accommodation, and activity level are agreed for each group."
  },
  {
    duration: "By arrangement",
    title: "Two Faces of the Urals",
    description:
      "A mountain route and a river stage in one trip. The sequence, duration, and rafting availability are confirmed with the partner team."
  },
  {
    duration: "By arrangement",
    title: "Grand Urals",
    description:
      "A possible combination of Yalangas, Inzer Zubchatki, and Aigir. The itinerary, duration, and logistics are agreed for each group."
  },
  {
    duration: "By arrangement",
    title: "Mountain Week",
    description:
      "A series of day hikes from a Beloretsk base. Routes, duration, accommodation, transfers, and activity level are agreed for each group."
  },
  {
    duration: "By arrangement",
    title: "Route No. 59 on the Belaya",
    description:
      "A possible river journey following historic Route No. 59. The section, duration, dates, and conditions are confirmed with the rafting partner team."
  },
];

export const GALLERY_ITEMS = [
  {
    src: ASSETS.yalangas,
    imageName: "yalangas-ridge",
    altRu: "Хребет Ялангас в золотом вечернем свете",
    altEn: "Yalangas Ridge in warm evening light",
    captionRu: "Хребет Ялангас · 1 297 м",
    captionEn: "Yalangas Ridge · 1,297 m",
    featured: true,
  },
  {
    src: ASSETS.zubchatki,
    imageName: "zubchatki",
    altRu: "Скальный хребет Инзерские Зубчатки в тумане",
    altEn: "Inzer Zubchatki cliffs rising through mist",
    captionRu: "Инзерские Зубчатки",
    captionEn: "Inzer Zubchatki",
    featured: false,
  },
  {
    src: ASSETS.rafting,
    imageName: "rafting",
    altRu: "Сплав по реке Белой вдоль известняковых скал",
    altEn: "Rafting along limestone cliffs on the Belaya River",
    captionRu: "Сплав по реке Белой",
    captionEn: "Belaya River rafting",
    featured: false,
  },
  {
    src: ASSETS.aigir,
    imageName: "aigir-real",
    altRu: "Группа с флагом на скалах Зубы Шурале у Айгира, за спиной хребет Караташ",
    altEn: "The group with a flag on the Zuby Shurale rocks near Aigir, Karatash ridge behind",
    captionRu: "Айгир · скалы Зубы Шурале",
    captionEn: "Aigir · Zuby Shurale rocks",
    featured: false,
  },
  {
    src: ASSETS.zubyShurale,
    imageName: "zuby-shurale",
    altRu: "Каменные зубья скал Зубы Шурале на фоне перистых облаков",
    altEn: "Stone teeth of the Zuby Shurale rocks against a mackerel sky",
    captionRu: "Зубы Шурале · каменные зубья",
    captionEn: "Zuby Shurale · stone teeth",
    featured: false,
  },
  {
    src: ASSETS.zubyShuraleValley,
    imageName: "zuby-shurale-valley",
    altRu: "Скальная стена над долиной Малого Инзера, ель на краю обрыва",
    altEn: "Cliff wall above the Maly Inzer valley with a spruce at the edge",
    captionRu: "Скалы над долиной Малого Инзера",
    captionEn: "Cliffs above the Maly Inzer valley",
    featured: false,
  },
  {
    src: ASSETS.malinovaya,
    imageName: "malinovaya",
    altRu: "Сосны и скальные выходы на горе Малиновой",
    altEn: "Pine trees and granite outcrops on Mount Malinovaya",
    captionRu: "Гора Малиновая",
    captionEn: "Mount Malinovaya",
    featured: false,
  },
  {
    src: ASSETS.yandyk,
    imageName: "yandyk",
    altRu: "Открытый травянистый склон горы Яндык",
    altEn: "Open grassy ridge of Mount Yandyk",
    captionRu: "Яндык · хребет Маярдак",
    captionEn: "Yandyk · Mayardak Ridge",
    featured: false,
  },
  {
    src: ASSETS.quadPassengers,
    imageName: "quad-passengers",
    // Собственное фото из VK: группа у квадроцикла перед выходом на Ялангас.
    altRu: "Группа с флагом Башкортостана у квадроцикла перед выходом на Ялангас",
    altEn: "The group with a Bashkortostan flag by the quad bike before the Yalangas hike",
    captionRu: "Квадро-заброска к началу тропы",
    captionEn: "Quad transfer to the trailhead",
    featured: false,
  },
  // Реальные фотографии из архива походов (источник — страница организации).
  {
    src: `${BASE}assets/img/gallery-1.jpg`,
    imageName: "gallery-1",
    altRu: "Вид с обзорной точки на долину реки Белой",
    altEn: "View over the Belaya river valley from a ridge",
    captionRu: "Долина Белой · с обзорной точки",
    captionEn: "The Belaya valley from the ridge",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-2.jpg`,
    imageName: "gallery-2",
    altRu: "Фотография из похода по Южному Уралу",
    altEn: "Photo from a Southern Urals hike",
    captionRu: "Из архива походов",
    captionEn: "From the trip archive",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-3.jpg`,
    imageName: "gallery-3",
    altRu: "Фотография из похода по Южному Уралу",
    altEn: "Photo from a Southern Urals hike",
    captionRu: "Из архива походов",
    captionEn: "From the trip archive",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-4.jpg`,
    imageName: "gallery-4",
    altRu: "Фотография из похода по Южному Уралу",
    altEn: "Photo from a Southern Urals hike",
    captionRu: "Из архива походов",
    captionEn: "From the trip archive",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-5.jpg`,
    imageName: "gallery-5",
    altRu: "Фотография из похода по Южному Уралу",
    altEn: "Photo from a Southern Urals hike",
    captionRu: "Из архива походов",
    captionEn: "From the trip archive",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-6.jpg`,
    imageName: "gallery-6",
    altRu: "Фотография из похода по Южному Уралу",
    altEn: "Photo from a Southern Urals hike",
    captionRu: "Из архива походов",
    captionEn: "From the trip archive",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-7.jpg`,
    imageName: "gallery-7",
    altRu: "Скалы у воды в Белорецком районе",
    altEn: "Cliffs by the water near Beloretsk",
    captionRu: "Скалы у воды",
    captionEn: "Cliffs by the water",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-8.jpg`,
    imageName: "gallery-8",
    altRu: "Берег реки Белой",
    altEn: "The bank of the Belaya River",
    captionRu: "Берег Белой",
    captionEn: "Belaya riverbank",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-9.jpg`,
    imageName: "gallery-9",
    altRu: "Долина реки с видом на лагерь",
    altEn: "River valley with a camp",
    captionRu: "Долина · вид на лагерь",
    captionEn: "The valley and the camp",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-10.jpg`,
    imageName: "gallery-10",
    altRu: "Лёд на ветвях деревьев зимой",
    altEn: "Ice on tree branches in winter",
    captionRu: "Лёд на деревьях",
    captionEn: "Ice on the trees",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-11.jpg`,
    imageName: "gallery-11",
    altRu: "Заснеженный хребет Южного Урала",
    altEn: "Snow-covered ridge in the Southern Urals",
    captionRu: "Зимний хребет",
    captionEn: "Winter ridge",
    featured: false,
  },
  {
    src: `${BASE}assets/img/gallery-12.jpg`,
    imageName: "gallery-12",
    altRu: "Вид с обзорной точки на долину реки",
    altEn: "View from a viewpoint over the river valley",
    captionRu: "На обзорной точке",
    captionEn: "At the viewpoint",
    featured: false,
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ_RU: FaqItem[] = [
  {
    q: "Где начинаются маршруты и как уточнить ближайшие даты?",
    a: "Выезды организуются из Белорецка. Ближайшие даты, наличие мест, точка сбора и условия участия согласовываются напрямую с организатором до подтверждения записи.",
  },
  {
    q: "Подойдут ли маршруты новичкам и семьям с детьми?",
    a: "Да, маршруты Башкирии доступны для семейного отдыха и походов выходного дня. Перед выездом мы обсуждаем физическую нагрузку, протяжённость пешей части и подбираем подходящий темп и маршрут (например, мягкий подъём на Яндык).",
  },
  {
    q: "Когда проходит сезон сплавов по реке Белой?",
    a: "Сезон сплавов — с мая по август. Сплавы организуем вместе с надёжными партнёрами — опытными специалистами по водному туризму. Возможность конкретного участка, программу, условия и стоимость согласуем до подтверждения участия. Пешие маршруты по Южному Уралу проводятся круглый год.",
  },
  {
    q: "Что происходит, если погода перед выходом ухудшится?",
    a: "Перед каждым выездом организатор оценивает прогноз и состояние тропы или реки. Если условия небезопасны, заранее обсуждаются перенос даты или корректировка маршрута.",
  },
  {
    q: "Можно ли собрать индивидуальную или многодневную программу?",
    a: "Да. Можно обсудить многодневную программу для семьи, компании друзей или корпоративной группы. Продолжительность, трансфер, размещение и наполнение подтверждаются отдельно для каждого предложения.",
  },
  {
    q: "Ходите ли вы в горы зимой?",
    a: "Да, пешие маршруты идут круглый год, включая зиму: заснеженные хребты и лёд на деревьях. Зимой день короче, снаряжение тяжелее, поэтому маршрут строим с запасом времени, а при сильном морозе или ветре выход переносится. Снегоступы и тёплые слои обсуждаем до выезда.",
  },
  {
    q: "Мы приезжаем из другого города — как всё устроено?",
    a: "Выезды начинаются в Белорецке: сюда приходят поезда и автобусы, и на машине из Уфы или Магнитогорска ехать несколько часов. Мы заранее подсказываем, как добраться и где остановиться; для группы из другого города можно отдельно обсудить программу на несколько дней.",
  },
];

export const FAQ_EN: FaqItem[] = [
  {
    q: "Where do trips start and how are dates confirmed?",
    a: "Trips depart from Beloretsk in the Republic of Bashkortostan. Exact dates, meeting points, group size, and participation terms are confirmed directly with the organizer before booking.",
  },
  {
    q: "Are the trails suitable for beginners or families?",
    a: "Yes. We discuss route difficulty, distance, and terrain in advance and match the pace to the group — including gentler ridges such as Yandyk for first-time mountain hikers.",
  },
  {
    q: "When is the Belaya River rafting season?",
    a: "River rafting runs from May through August, while mountain hikes operate year-round. Options range from day floats to multi-day river expeditions.",
  },
  {
    q: "What if the weather changes before departure?",
    a: "Trail and river conditions are reviewed ahead of every trip. If weather makes a route unsafe, rescheduling or an alternative itinerary is agreed with participants in advance.",
  },
];

/** Проверяемые факты, на которых держится доверие (см. docs/company-brief.md). */
export interface TrustFact {
  title: string;
  detail: string;
}

export const TRUST_FACTS: TrustFact[] = [
  {
    title: "Аттестованный инструктор-проводник",
    detail:
      "Сведения о действующей аттестации внесены в единый федеральный реестр. Андрей лично ведёт пешие маршруты и отвечает за организацию выездов.",
  },
  {
    title: "Работаем как ИП",
    detail:
      "Официальный статус: условия поездки, оплата и договорённости — в правовом поле, а не «на словах».",
  },
  {
    title: "Около 30 лет в горах",
    detail:
      "Альпинизм с юности: 2-й разряд, участие в походах категории А6, восхождение на пик Ленина (7 134 м, Памир).",
  },
  {
    title: "Конфигурация группы",
    detail:
      "Вместимость зависит от маршрута, транспорта, техники и состава сопровождения. Параметры подтверждаются для каждого выезда.",
  },
];

/** Продуктовые направления: полный портфель, а не только то, что уже продаётся. */
export interface DirectionInfo {
  slug: string;
  eyebrow: string;
  title: string;
  summary: string;
  forWhom: string;
  format: string;
  status: string;
}

export const DIRECTIONS: DirectionInfo[] = [
  {
    slug: "day",
    eyebrow: "Круглый год",
    title: "Однодневные походы",
    summary:
      "Ялангас, Айгир, Яндык: выезд из Белорецка утром, возвращение вечером. Подъём по силам группы, без гонки.",
    forWhom: "Семьи, новички, гости города",
    format: "1 день · вместимость по конфигурации выезда",
    status: "Круглогодично",
  },
  {
    slug: "rafting",
    eyebrow: "Май — август",
    title: "Сплавы по рекам",
    summary:
      "Белая, Инзер, Зилим, Ай, Агидель: сплавы организуем вместе с надёжными партнёрами — опытными специалистами по водному туризму. Возможность конкретного маршрута, состав программы, условия и стоимость согласуем до подтверждения участия.",
    forWhom: "Компании друзей, семьи",
    format: "Продолжительность согласуется с водной командой-партнёром",
    status: "Сезон май — август",
  },
  {
    slug: "multiday",
    eyebrow: "Многодневные путешествия",
    title: "Многодневные программы",
    summary:
      "База в Белорецке и радиальные выходы или многодневный водный маршрут по следам исторического маршрута № 59. Состав и продолжительность подтверждаются отдельно.",
    forWhom: "Те, кому мало одного дня; приезжие группы",
    format: "Продолжительность согласуется под группу",
    status: "По запросу",
  },
  {
    slug: "kyrgyzstan",
    eyebrow: "Международные путешествия · партнёрский формат",
    title: "Киргизия · с партнёрами на месте",
    summary:
      "Помощь в организации путешествий в Киргизию с партнёрами на месте. Маршрут, продолжительность, даты и условия согласуются с принимающей стороной.",
    forWhom: "Тем, кто рассматривает горное путешествие в Киргизии",
    format: "Продолжительность и условия согласуются с партнёрами",
    status: "По запросу",
  },
  {
    slug: "taganay",
    eyebrow: "Спортивная подготовка",
    title: "Таганай",
    summary:
      "Учебный формат для обсуждения: снаряжение, движение по рельефу и основы безопасности. Место, продолжительность и состав сопровождения уточняются до подтверждения программы.",
    forWhom: "Тем, кто хочет развивать туристские навыки и готовится к более сложным маршрутам",
    format: "Продолжительность и состав группы согласуются",
    status: "По запросу",
  },
  {
    slug: "solnechnaya-dolina",
    eyebrow: "Поездки",
    title: "Солнечная Долина",
    summary:
      "Семейная поездка на природу: прогулки по окрестностям, видовые точки и неспешный отдых. Маршрут и продолжительность согласуются отдельно.",
    forWhom: "Тем, кто хочет новое место, а не только знакомые тропы",
    format: "Продолжительность согласуется",
    status: "По запросу",
  },
  {
    slug: "teambuilding",
    eyebrow: "Семейные и командные выезды",
    title: "Командные и семейные программы",
    summary:
      "Совместная программа для команды или семьи: маршрут на природе, задачи на взаимодействие, работа с психологом и общий разбор опыта. Сценарий адаптируется под цели, возраст и состав группы.",
    forWhom: "Рабочие команды и семьи",
    format: "Продолжительность и состав группы согласуются",
    status: "Для корпоративных групп",
  },
  {
    slug: "social",
    eyebrow: "Социальный туризм",
    title: "Походы для детей",
    summary:
      "Образовательные и познавательные выезды для школьных групп: ориентирование, знакомство с природой, основы туристских навыков и безопасное движение по тропе.",
    forWhom: "Партнёры, фонды, школы",
    format: "Формат и состав группы согласуются с партнёром",
    status: "Партнёрская программа",
  },
  {
    slug: "winter",
    eyebrow: "Круглый год",
    title: "Зимние выходы",
    summary:
      "Зимой идём тот же хребет: снег на камнях, короткий день, снегоступы. Даты ставим по погоде, снаряжение и аренду обсуждаем до выезда.",
    forWhom: "Тем, кто не хочет ждать мая",
    format: "1 день · состав группы зависит от маршрута и условий",
    status: "Зимний сезон",
  },
];

/** Авторские маршруты (основание: docs/new-routes.md). */
export interface AuthorRoute {
  slug: string;
  category: string;
  title: string;
  duration: string;
  level: string;
  pitch: string;
  forWhom: string;
}

export const AUTHOR_ROUTE_CATEGORIES = [
  "Горные маршруты",
  "Комбинированные путешествия",
  "Спортивный туризм",
  "Гастрономические путешествия",
  "Корпоративные программы",
  "Семейные программы",
] as const;

export const AUTHOR_ROUTES: AuthorRoute[] = [
  {
    slug: "medvezhiy-hrebet",
    category: "Горные маршруты",
    title: "Медвежий хребет",
    duration: "По согласованию",
    level: "Сложный",
    pitch:
      "Инзерские Зубчатки и гора Малиновая в одном путешествии. Возможность ночёвки, продолжительность и логистика согласуются под группу.",
    forWhom: "Тем, кто уже ходил на день и хочет попробовать ночёвку",
  },
  {
    slug: "kamennyy-labirint",
    category: "Горные маршруты",
    title: "Каменный лабиринт",
    duration: "1 день",
    level: "Средний",
    pitch:
      "Каменная река и хребет Маярдак: километры камня, который течёт как вода, и тихие травянистые вершины над ним.",
    forWhom: "Тем, кто хочет не только виды, но и рельеф под ногами",
  },
  {
    slug: "siniye-skaly",
    category: "Горные маршруты",
    title: "Синие скалы и Арский камень",
    duration: "1 день",
    level: "Средний",
    pitch:
      "Скальный маршрут над Белой: отвесные стены, смотровые площадки и широкая петля реки внизу — тот вид, за которым сюда едут.",
    forWhom: "Тем, кто любит скалы и воду в одном кадре",
  },
  {
    slug: "dva-lica-urala",
    category: "Комбинированные путешествия",
    title: "Два лица Урала",
    duration: "По согласованию",
    level: "Средний",
    pitch:
      "Горный маршрут и водный этап в одной поездке. Последовательность, продолжительность и возможность сплава согласуются с партнёром.",
    forWhom: "Тем, кто не хочет выбирать между горами и сплавом",
  },
  {
    slug: "gory-i-reka",
    category: "Комбинированные путешествия",
    title: "Горы + река",
    duration: "По согласованию",
    level: "Средний",
    pitch:
      "Возможное сочетание горного маршрута и сплава по реке. Конкретные участки, последовательность и продолжительность согласуются с водной командой-партнёром.",
    forWhom: "Компаниям друзей и семьям с подростками",
  },
  {
    slug: "vkus-urala",
    category: "Гастрономические путешествия",
    title: "Вкус Урала",
    duration: "1 день",
    level: "Новичкам",
    pitch:
      "Гастрономический выход: короткая тропа, костёр, башкирские продукты и разговор о том, что растёт и живёт в этих горах.",
    forWhom: "Тем, кому важен не километраж, а атмосфера",
  },
  {
    slug: "sportivnyy-ural",
    category: "Спортивный туризм",
    title: "Спортивный Урал",
    duration: "По согласованию",
    level: "Подбирается под участников",
    pitch:
      "Тренировочный формат на Южном Урале для развития туристских навыков и движения по маршруту. Конкретный маршрут, нагрузка и состав сопровождения согласуются под участников.",
    forWhom: "Тем, кто хочет обсудить спортивную подготовку на природе",
  },
  {
    slug: "gorizont-komandy",
    category: "Корпоративные программы",
    title: "Горизонт команды",
    duration: "По согласованию",
    level: "Средний",
    pitch:
      "Командный выезд с маршрутом, ориентированием, распределением ролей и совместными задачами. Природная среда помогает увидеть, как группа договаривается, принимает решения и действует вместе.",
    forWhom: "Рабочим командам и семьям",
  },
  {
    slug: "pervye-gory",
    category: "Семейные программы",
    title: "Первые горы",
    duration: "По согласованию",
    level: "Для первого знакомства",
    pitch:
      "Первый поход для ребёнка: знакомство с тропой, природой и простыми туристскими навыками. Маршрут и нагрузка подбираются под участников.",
    forWhom: "Семьям с детьми; возраст и формат участия согласуются заранее",
  },
  {
    slug: "shkola-sledopyta",
    category: "Семейные программы",
    title: "Школа следопыта",
    duration: "По согласованию",
    level: "Новичкам",
    pitch:
      "Образовательный выход: читать следы, определять деревья, ставить палатку и понимать, куда идти, если телефон сел.",
    forWhom: "Школьным группам и любознательным детям",
  },
  {
    slug: "taganay-podgotovka",
    category: "Спортивный туризм",
    title: "Таганай · подготовка",
    duration: "По согласованию",
    level: "Подбирается под программу",
    pitch:
      "Учебный формат для обсуждения: работа со снаряжением, движение по рельефу, организация лагеря и основы безопасности. Место, продолжительность и состав сопровождения уточняются до подтверждения.",
    forWhom: "Тем, кто хочет отдельно обсудить развитие туристских навыков и подготовку к более сложным маршрутам",
  },
  {
    slug: "kirgiziya-podgotovka",
    category: "Спортивный туризм",
    title: "Тренировочный выход на Южном Урале",
    duration: "По желанию · условия согласуются отдельно",
    level: "Подбирается под участников",
    pitch:
      "Возможность отдельно обсудить тренировочный выход на Южном Урале для тех, кто хочет заранее познакомиться с нагрузкой и походным бытом. Это не обязательное условие поездки в Киргизию.",
    forWhom: "Тем, кто самостоятельно хочет добавить подготовительный выход к своему путешествию",
  },
];

/**
 * Четыре продуктовых формата путешествий для главной страницы:
 * горы, реки, комбинированные туры и спортивный туризм.
 * Сезонные форматы вроде зимних выходов раскрываются внутри каталога.
 */
export interface TravelFormat {
  id: "mountains" | "rafting" | "combined" | "sport";
  number: string;
  title: string;
  duration: string;
  season: string;
  summary: string;
  fits: string[];
  to: "/marshruty";
  linkLabel: string;
}

export const TRAVEL_FORMATS: TravelFormat[] = [
  {
    id: "mountains",
    number: "01",
    title: "Горные маршруты",
    duration: "Однодневные и многодневные форматы",
    season: "По сезону и условиям маршрута",
    summary:
      "Ялангас, Айгир, Яндык, Инзерские Зубчатки и другие хребты Южного Урала: походы выходного дня, многодневные маршруты и горные путешествия.",
    fits: [
      "Для первого знакомства с горами и опытных туристов",
      "Для однодневных выходов и путешествий с ночёвкой",
      "Когда хочется пройти тропу и увидеть горизонт с высоты",
    ],
    to: "/marshruty",
    linkLabel: "Выбрать горный маршрут",
  },
  {
    id: "rafting",
    number: "02",
    title: "Сплавы",
    duration: "Продолжительность согласуется с водной командой-партнёром",
    season: "Май — август",
    summary:
      "Водные маршруты по Белой, Инзеру и другим рекам Южного Урала. Участок, формат и продолжительность согласуются с водной командой-партнёром.",
    fits: [
      "Для семей, друзей и корпоративных групп",
      "Для первого знакомства с водным туризмом",
      "Когда хочется увидеть Урал с воды",
    ],
    to: "/marshruty",
    linkLabel: "Выбрать сплав",
  },
  {
    id: "combined",
    number: "03",
    title: "Комбинированные туры",
    duration: "Продолжительность согласуется с партнёрами",
    season: "По сезону и условиям партнёрской программы",
    summary:
      "Возможное сочетание горного перехода и сплава. Состав, последовательность, продолжительность и доступность водного этапа согласуются с партнёрами.",
    fits: [
      "Для тех, кто хочет получить разные впечатления за одну поездку",
      "Для компаний друзей и семей с подростками",
      "Для насыщенных путешествий с общей логикой маршрута",
    ],
    to: "/marshruty",
    linkLabel: "Найти комбинированный тур",
  },
  {
    id: "sport",
    number: "04",
    title: "Спортивный туризм",
    duration: "От тренировочного выхода до экспедиции",
    season: "По сезону и программе",
    summary:
      "Спортивные походы, развитие туристских навыков, подготовка к сложным маршрутам и экспедициям на Южном Урале и за его пределами.",
    fits: [
      "Для тех, кто хочет расти в туристской подготовке",
      "Для участников с разным уровнем опыта",
      "Для маршрутов, где важны навыки, дисциплина и командная работа",
    ],
    to: "/marshruty",
    linkLabel: "Открыть спортивный туризм",
  },
];