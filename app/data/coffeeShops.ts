export interface CafeReview {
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
    name: "堀口咖啡",
    neighborhood: "黄浦区圆明园路133号",
    lat: 31.2418,
    lng: 121.483,
    cafeReview: {
      personalThoughts: "环境氛围安静雅致，日式简约风格搭配复古皮椅、深木桌和满有田烧瓷杯，营造出静谧文艺的格调。老建筑落地窗采光柔和，室内外座位都舒适宜人，适合放空或闺蜜小聚",
    },
    recommendedCoffee: {
      name: "手冲 No.2",
      roastLevel: "中烘",
      brewMethod: "手冲",
      tastingNotes: "柑橘、甜莓、清爽酸质",
      commentary: "一杯清爽的咖啡，展现了他们稳定的冲煮水准。",
    },
  },
  {
    id: 4,
    name: "三顿半空间",
    neighborhood: "长宁区愚园路1107号A106",
    lat: 31.217887,
    lng: 121.428008,
    cafeReview: {
      personalThoughts: "店内整体简约而有质感，工业风的红砖、水泥与木质元素相互结合，空间宽敞明亮，也很适合拍照。一楼是咖啡零售区，可以试饮并购买周边；二楼靠窗座位视野开阔，绿植与自然光影让空间更加舒适，适合办公或闲聊。座位较为简洁，但回收材料的运用也很好地体现了店铺的环保理念。",
    },
    recommendedCoffee: {
      name: "A-Z字母咖啡",
      roastLevel: "浅烘/中烘/深烘",
      brewMethod: "美式",
      tastingNotes: "N/A",
      commentary: "A-Z字母咖啡共有26款，涵盖从浅烘到深烘的不同风格，每一款都有鲜明而独特的风味特点。店内提供免费试喝，可以根据自己的口味逐一尝试，是一次很有趣的风味探索，也适合想尝试不同风格咖啡的人。",
    },
  },
  // Added shops (placeholders for neighborhood and coords)
  {
    id: 9,
    name: "Radar Coffee",
    neighborhood: "黄浦区思南路27号",
    lat: 31.218552,
    lng: 121.466362,
    cafeReview: {
      personalThoughts:
        "店面不大，却能感受到店主对咖啡持续钻研的投入。从外豆为主转向全部自烘焙后，豆单和出品都更加成熟稳定。店主话不多，但交流几乎总围绕咖啡展开，能感受到一种很纯粹的热爱。这里更适合专程来喝一杯认真制作的手冲。",
    },
    recommendedCoffee: {
      name: "圣塔玛丽亚庄园日晒瑰夏",
      roastLevel: "浅烘",
      brewMethod: "手冲",
      tastingNotes: "草莓、白桃、伯爵茶",
      commentary:
        "风味随着温度变化展现出很丰富的层次。高温时像浓郁的草莓果汁，酸甜明亮；温度下降后，风味逐渐转向细腻的白桃与伯爵茶。果香饱满而清晰，每个阶段都有不同的表现，很适合放慢速度品饮，感受咖啡从热到冷的变化。",
    },
  },
  {
    id: 10,
    name: "有容乃大 LuckyDraw",
    neighborhood: "静安区北京西路1622号",
    lat: 31.226408,
    lng: 121.445070,
    cafeReview: {
      personalThoughts:
        "一家很适合当作日常咖啡选择的店。豆单非常丰富，从不同产区到各种处理法都有涉猎，同时拥有多台意式咖啡机，能够针对不同豆子进行出品。即使店内一直很忙，咖啡师依然保持稳定的出品节奏。价格也相对亲民，是很容易让人反复光顾的咖啡馆。",
    },
    recommendedCoffee: {
      name: "巴拿马翡翠庄园绿标水洗瑰夏",
      roastLevel: "浅烘",
      brewMethod: "手冲",
      tastingNotes: "柠檬、橘子、花香",
      commentary:
        "风味柔和清爽，整体很像一杯带有柑橘香气的柠檬橘子水。水洗处理带来的干净感很突出，酸质明亮但并不尖锐，入口轻盈，尾段也保留着细腻的甜感。整体风味细致而平衡，很适合想尝试瑰夏、又偏好清爽风味的人。",
    },
  },
  {
    id: 11,
    name: "井字棋 Tic-Tac-Toe Coffee",
    neighborhood: "松江区谷阳北路138-1号",
    lat: 31.015261,
    lng: 121.23635,
    cafeReview: {
      personalThoughts:
        "很有社区感的一家小店，整体氛围轻松自在，和咖啡师聊天也没有距离感。店主有多年海外咖啡行业经验，对浅烘豆的萃取尤其有自己的理解。除了稳定的日常出品，偶尔还能遇到小批量的稀缺豆子。工作日早上六点半开门，也让它成为附近很可靠的咖啡选择。",
    },
    recommendedCoffee: {
      name: "哥斯达黎加希望庄园",
      roastLevel: "浅烘",
      brewMethod: "浓缩",
      tastingNotes: "黄杏、菠萝、黄色水果",
      commentary:
        "一杯黄色水果调性非常突出的浓缩，黄杏和菠萝的香气十分明显，酸甜感也很鲜活。整体触感干净明亮，没有过重的苦味，入口很容易联想到新鲜水果。果香与酸质都十分突出，很能体现浅烘豆在意式萃取下鲜明而活泼的风味表现。",
    },
  },
  {
    id: 12,
    name: "D.ORINO COFFEE",
    neighborhood: "静安区康定路833号",
    lat: 31.231201,
    lng: 121.441328,
    cafeReview: {
      personalThoughts:
        "店里的意式豆单更新频率很高，能感受到店主对烘焙和萃取都有很强的掌控力。最让人印象深刻的是澳白，在高出杯量下依然能保持咖啡风味的饱满度，同时牛奶处理得细腻顺滑。整体出品偏向明亮、果味丰富的风格，是一家很值得专程来喝的店。",
    },
    recommendedCoffee: {
      name: "四拼冷萃",
      roastLevel: "浅烘",
      brewMethod: "冷萃",
      tastingNotes: "菠萝、葡萄、酒香",
      commentary:
        "很有辨识度的一杯冷萃，将几支个性鲜明的豆子组合在一起，酸甜感饱满而明亮。入口有非常明显的菠萝和葡萄风味，同时带着轻微的酒香感，整体清爽而富有层次。冰凉的温度进一步放大了水果调性，很适合喜欢高风味表现、想一次体验多种风味的人。",
    },
  },
  {
    id: 13,
    name: "Haw Side Coffee",
    neighborhood: "徐汇区中山南二路2031-4号",
    lat: 31.177787,
    lng: 121.441679,
    cafeReview: {
      personalThoughts:
        "空间不大，却有一种安静而舒适的城市绿洲感。店主选豆有非常明确的审美，大多以浅烘和极浅烘为主，并会根据豆子的特点调整萃取方式，而不是一套参数套用到底。无论是手冲还是意式，都能感受到对细节的认真处理，是一家很有个人风格的精品咖啡店。",
    },
    recommendedCoffee: {
      name: "詹森庄园48h厌氧日晒瑰夏",
      roastLevel: "浅烘",
      brewMethod: "手冲",
      tastingNotes: "草莓、车厘子、红色水果",
      commentary:
        "一杯处理感明显却控制得很好的瑰夏。草莓与车厘子的红色水果风味非常突出，酸甜感鲜明，但酵感并没有喧宾夺主。整体触感柔软，果味和甜感之间保持着很好的平衡。风味鲜明却不失细腻，很适合喜欢日晒和厌氧处理、又希望感受丰富层次的人。",
    },
  },
];

// Placeholder for Baltimore / JHU Homewood campus dining map.
// Populate with real entries as needed.
export const baltimoreCoffeeShops: CoffeeShop[] = [];