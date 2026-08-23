export interface CafeReview {
  atmosphere: string;
  seating: string;
  personalThoughts: string;
}

export interface RecommendedCoffee {
  name: string;
  roastLevel: string;
  brewMethod: string;
  tastingNotes: string;
  commentary: string;
}

export interface CoffeeShop {
  id: number;
  name: string;
  neighborhood: string;
  lat: number;
  lng: number;
  cafeReview: CafeReview;
  recommendedCoffee?: RecommendedCoffee;
}

export const shanghaiCoffeeShops: CoffeeShop[] = [
  {
    id: 1,
    name: "Aftertaste Coffee",
    neighborhood: "浦东新区江泳路86号",
    lat: 31.1535833,
    lng: 121.4726944,
    cafeReview: {
      atmosphere: "在前滩太古里步行街里的一家，门头比较低调，但进去之后空间意外地宽敞。整体以暖色调为主，氛围安静而专注，是一家认真做精品咖啡的咖啡店",
      seating: "座位主要围绕吧台一圈设置，能够近距离看到咖啡师制作咖啡的全过程",
      personalThoughts:
        "店里的豆子选择很多，偏向精品咖啡路线，虽然价位稍高，但咖啡师会很认真地介绍每支豆子的风味特点和适合的品尝方式。坐在吧台边一边看制作过程、一边听介绍，会让整杯咖啡的体验感更完整。",
    },
    recommendedCoffee: {
      name: "巴拿马阿黛拉GW12同批次“AURA”鲜果",
      roastLevel: "浅烘",
      brewMethod: "热美式",
      tastingNotes: "茉莉、柑橘、白桃、香槟",
      commentary: "是一杯层次感很丰富的咖啡。高温时以细腻的茉莉花香为主，伴随着轻微柑橘调；随着温度下降，柑橘与白桃般的果酸逐渐变得更加立体，风味重心也慢慢转向明亮清晰的果调。整杯咖啡随着温度变化展现出截然不同的层次感，很适合慢慢品饮。",
    },
  },
  {
    id: 2,
    name: "Blacksheep Espresso",
    neighborhood: "黄浦区茂名南路124号",
    lat: 31.21562255891565,
    lng: 121.46186841118792,
    cafeReview: {
      atmosphere: "空间小巧安静，整体氛围轻松随意，靠窗位置采光不错，适合慢慢喝一杯。",
      seating: "店内座位不多，以靠窗座位和一张共享桌为主，后方还有一个小花园区域提供户外座位",
      personalThoughts: "他们家的冷萃 combo 很值得尝试，一次可以喝到四种不同风味的冷萃。整体都偏明亮酸质，但每一杯的水果调性和层次都很不一样，很适合慢慢对比着喝，也能更直接感受到不同豆子的个性。",
    },
    recommendedCoffee: {
      name: "黑羊05-2 肯尼亚日晒",
      roastLevel: "浅烘",
      brewMethod: "冷萃",
      tastingNotes: "紫葡萄、菠萝、复合莓果",
      commentary:
        "入口是很明亮的酸质，紫葡萄的香气非常突出，后段带有菠萝与莓果的甜感。整体层次感很丰富，风味奔放但不会过于尖锐，是一支辨识度很高的肯尼亚日晒。",
    },
  },
  {
    id: 3,
    name: "Horiguchi Coffee",
    neighborhood: "pending",
    lat: 31.2304,
    lng: 121.5005,
    cafeReview: {
      atmosphere: "Modern roastery with floor-to-ceiling windows and bright light",
      seating: "Open tables and communal space ideal for work",
      personalThoughts:
        "Their filter coffee is crisp and bright—excellent for focused work sessions.",
    },
    recommendedCoffee: {
      name: "No. 2 Hand Brew",
      roastLevel: "Medium",
      brewMethod: "Hand brew",
      tastingNotes: "Citrus, sweet berry, and a crisp acidity",
      commentary:
        "A refreshing cup that shows why their brewing is so consistently good.",
    },
  },
  {
    id: 4,
    name: "三顿半空间",
    neighborhood: "Xujiahui",
    lat: 31.1857,
    lng: 121.4367,
    cafeReview: {
      atmosphere: "Minimal experimental lab style with clean industrial touches",
      seating: "A few stools and intimate counter spots",
      personalThoughts:
        "This space is energizing, and the coffee always feels thoughtfully curated.",
    },
    recommendedCoffee: {
      name: "Costa Rican SHB",
      roastLevel: "Medium",
      brewMethod: "Filter",
      tastingNotes: "Honey, nuts, and subtle fruit notes",
      commentary:
        "Smooth and balanced, a great reflection of the cafe's experimental side.",
    },
  },
  {
    id: 5,
    name: "Artisan Roasters",
    neighborhood: "Huangpu",
    lat: 31.2354,
    lng: 121.4871,
    cafeReview: {
      atmosphere: "Warm and vintage with wooden beams and a roastery feel",
      seating: "Comfortable couches and wood tables for lingering",
      personalThoughts:
        "The aroma of fresh roast makes the room feel inviting and cozy.",
    },
    recommendedCoffee: {
      name: "Brazilian Natural",
      roastLevel: "Medium",
      brewMethod: "Espresso or filter",
      tastingNotes: "Nutty chocolate with red fruit brightness",
      commentary:
        "A well-rounded cup that's easy to enjoy alongside a pastry.",
    },
  },
];

export const baltimoreCoffeeShops: CoffeeShop[] = [
  {
    id: 5,
    name: "Starbucks",
    neighborhood: "Homewood",
    lat: 39.32735616266021,
    lng: -76.6157474397123,
    cafeReview: {
      atmosphere: "A familiar, easygoing chain stop with a bright and social atmosphere.",
      seating: "Comfortable indoor seating that works well for both quick breaks and longer study sessions.",
      personalThoughts: "It is the nearest Starbucks from campus and a great place to study and chat, with a relaxed pace that makes it easy to settle in for a while. The environment is convenient and dependable, which is why it is such a popular choice for both work and conversation.",
    },
    recommendedCoffee: {
      name: "Flat White",
      roastLevel: "Medium",
      brewMethod: "Espresso",
      tastingNotes: "Creamy texture, gentle sweetness, and balanced espresso notes",
      commentary: "Since Starbucks is a big company, its productions are standard everywhere, so you can expect a consistent experience no matter which location you visit.",
    },
  },
  {
    id: 6,
    name: "Hopkins Cafe",
    neighborhood: "Homewood",
    lat: 39.33152978445879,
    lng: -76.61950902658208,
    cafeReview: {
      atmosphere: "A busy campus cafeteria with a practical, social energy and a strong student presence.",
      seating: "Open seating with plenty of room for casual meals, quick study sessions, and group conversations.",
      personalThoughts: "It is another campus cafeteria that feels familiar and easy to rely on during a busy day, with a straightforward setting that keeps the focus on convenience and community.",
    },
    recommendedCoffee: {
      name: "Lunch Bowl",
      roastLevel: "Balanced",
      brewMethod: "Made-to-order",
      tastingNotes: "Savory grains, roasted vegetables, and fresh toppings",
      commentary: "A hearty campus meal that keeps you fueled for afternoon classes.",
    },
  },
  {
    id: 7,
    name: "Levering Cafe",
    neighborhood: "Homewood",
    lat: 39.32809024326775,
    lng: -76.62171144031286,
    cafeReview: {
      atmosphere: "A relaxed campus spot with a comfortable, welcoming feel.",
      seating: "A casual setting that works well for sitting down with a drink or grabbing something quickly on the move.",
      personalThoughts: "Located on the first floor of Levering Hall, the Levering Café has partnered with local favorite Thread Coffee Roasters to offer fair trade coffees and teas as well as a host of delicious grab-and-go meal options and a wide selection of freshly baked bagels and pastries. Enjoy a relaxing atmosphere to sip your coffee or grab it to go for the best coffee in the heart of campus.",
    },

  },
  {
    id: 8,
    name: "Nolan's on 33rd",
    neighborhood: "Homewood",
    lat: 39.32834883190215,
    lng: -76.61727391583602,
    cafeReview: {
      atmosphere: "A high-traffic campus dining spot with a practical, social feel.",
      seating: "Wide open seating that suits quick meals and longer study sessions alike.",
      personalThoughts: "It is one of the three cafeterias on campus located inside Scott-Bates Commons, and that makes it feel like a true campus gathering point rather than just a quick stop. The setting is practical and social, with a steady flow of students and a familiar, lived-in energy that makes it easy to connect with the surrounding campus life.",
    },
    recommendedCoffee: {
      name: "Pasta Bowl",
      roastLevel: "Comforting",
      brewMethod: "Made-to-order",
      tastingNotes: "Warm pasta, savory sauce, and fresh toppings",
      commentary: "A comforting meal for anyone looking for a hearty campus dinner option.",
    },
  },
];
