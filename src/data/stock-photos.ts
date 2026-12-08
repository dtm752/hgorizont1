export interface StockPhotoAsset {
  key: string;
  src: string;
  source?: string;
  photographer?: string;
  credit?: string;
  alt: string;
  caption: string;
}

export const STOCK_PHOTOS = {
  familyConversation: {
    key: "family-conversation",
    src: "assets/img/stock/family-conversation.jpg",
    source: "https://www.pexels.com/photo/a-man-face-to-face-with-his-son-8550830/",
    photographer: "Kindel Media",
    alt: "Родитель и подросток разговаривают друг с другом на природе",
    caption: "Разговор и внимание друг к другу",
  },
  routePlanning: {
    key: "route-planning",
    src: "assets/img/stock/family-autumn-forest.jpg",
    source: "https://www.pexels.com/photo/a-family-walking-in-the-forest-5533872/",
    photographer: "Bulat Khamitov",
    alt: "Мама с двумя детьми идут по осенней лесной тропе",
    caption: "Идти вместе и находить общий путь",
  },
  forestHike: {
    key: "forest-hike",
    src: "assets/img/stock/forest-hike.jpg",
    source: "https://www.pexels.com/photo/group-hiking-through-lush-forest-trail-33720066/",
    photographer: "Golden Jojo",
    alt: "Группа путешественников идёт по лесной тропе",
    caption: "Идти рядом и поддерживать общий темп",
  },
  teamActivity: {
    key: "team-activity",
    src: "assets/img/stock/team-forest-activity.jpg",
    source: "https://www.pexels.com/photo/a-woman-standing-on-a-rope-while-touching-her-teammates-hand-10855491/",
    photographer: "Danny Sanz",
    alt: "Участники помогают друг другу пройти командное упражнение на лесной поляне",
    caption: "Действовать сообща и поддерживать друг друга",
  },
 } satisfies Record<string, StockPhotoAsset>;

export const TEAM_PHOTOS = {
  teamActivity: {
    key: "team-activity",
    src: "assets/img/quad-passengers.jpg",
    credit: "Фото из архива проекта",
    alt: "Группа взрослых путешественников собралась у квадроцикла перед совместным маршрутом",
    caption: "Начать путь одной командой",
  },
  routePlanning: {
    key: "team-route",
    src: "assets/img/aigir-real.jpg",
    credit: "Фото из архива проекта",
    alt: "Группа туристов поднялась на скальные останцы Айгира",
    caption: "Идти вместе и находить общий путь",
  },
  forestHike: {
    key: "team-hike",
    src: "assets/img/gallery-6.jpg",
    credit: "Фото из архива проекта",
    alt: "Два туриста идут по заснеженному горному склону Южного Урала",
    caption: "Поддерживать общий темп на маршруте",
  },
} satisfies Record<string, StockPhotoAsset>;

// Корпоративная страница использует фотографии из уже существующего архива проекта,
// а не стоковые изображения с зарубежными моделями и неподтверждённой географией.
