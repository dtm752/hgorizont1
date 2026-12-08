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

// The team-activity image is a Pexels stock illustration; its geographic origin is not verified.
