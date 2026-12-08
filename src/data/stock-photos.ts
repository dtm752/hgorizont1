export interface StockPhotoAsset {
  src: string;
  source: string;
  photographer: string;
  alt: string;
  caption: string;
}

export const STOCK_PHOTOS = {
  familyConversation: {
    src: "https://images.pexels.com/photos/8550830/pexels-photo-8550830.jpeg?auto=compress&dpr=1&h=750&w=1260",
    source: "https://www.pexels.com/photo/a-man-face-to-face-with-his-son-8550830/",
    photographer: "Kindel Media",
    alt: "Родитель и подросток разговаривают друг с другом на природе",
    caption: "Разговор и внимание друг к другу",
  },
  routePlanning: {
    src: "https://images.pexels.com/photos/9630187/pexels-photo-9630187.jpeg?auto=compress&dpr=1&h=750&w=1260",
    source: "https://www.pexels.com/photo/friends-looking-at-the-map-9630187/",
    photographer: "Ivan S",
    alt: "Небольшая группа путешественников вместе рассматривает карту в лесу",
    caption: "Обсудить путь и принять общее решение",
  },
  forestHike: {
    src: "https://images.pexels.com/photos/33720066/pexels-photo-33720066/free-photo-of-group-hiking-through-lush-forest-trail.jpeg?auto=compress&dpr=1&h=750&w=1260",
    source: "https://www.pexels.com/photo/group-hiking-through-lush-forest-trail-33720066/",
    photographer: "Golden Jojo",
    alt: "Группа путешественников идёт по лесной тропе",
    caption: "Идти рядом и поддерживать общий темп",
  },
  teamActivity: {
    src: "https://images.pexels.com/photos/7551264/pexels-photo-7551264.jpeg?cs=srgb&dl=pexels-rdne-7551264.jpg&fm=jpg",
    source: "https://www.pexels.com/photo/group-of-friends-participating-in-a-team-building-7551264/",
    photographer: "RDNE Stock project",
    alt: "Участники выполняют совместное командное упражнение на открытом воздухе",
    caption: "Командные активности без экстремальных испытаний",
  },
} satisfies Record<string, StockPhotoAsset>;
