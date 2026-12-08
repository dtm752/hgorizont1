export interface StockPhotoAsset {
  key: string;
  src: string;
  source: string;
  photographer: string;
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
    src: "assets/img/stock/route-planning.jpg",
    source: "https://www.pexels.com/photo/friends-looking-at-the-map-9630187/",
    photographer: "Ivan S",
    alt: "Небольшая группа путешественников вместе рассматривает карту в лесу",
    caption: "Обсудить путь и принять общее решение",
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
    src: "assets/img/stock/team-activity.jpg",
    source: "https://www.pexels.com/photo/group-of-friends-participating-in-a-team-building-7551264/",
    photographer: "RDNE Stock project",
    alt: "Участники выполняют совместное командное упражнение на открытом воздухе",
    caption: "Командные активности без экстремальных испытаний",
  },
} satisfies Record<string, StockPhotoAsset>;
