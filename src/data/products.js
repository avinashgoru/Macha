import matchaLatte from '../assets/images/products/matcha-latte.jpg';
import hojichaLatte from '../assets/images/products/hojicha-latte.jpg';
import yuzuMatcha from '../assets/images/products/yuzu-matcha.jpg';

const COMMON_MILK_OPTIONS = {
  id: "milk",
  name: "Milk",
  type: "single",
  choices: [
    { id: "oat", label: "Oat Milk", priceAdjustment: 0 },
    { id: "almond", label: "Almond Milk", priceAdjustment: 0 },
    { id: "whole", label: "Whole Milk", priceAdjustment: 0 },
    { id: "soy", label: "Soy Milk", priceAdjustment: 0 }
  ],
  defaultChoice: "oat"
};

const COMMON_SWEETNESS_OPTIONS = {
  id: "sweetness",
  name: "Sweetness",
  type: "single",
  choices: [
    { id: "100", label: "100%", priceAdjustment: 0 },
    { id: "50", label: "50%", priceAdjustment: 0 },
    { id: "0", label: "Unsweetened", priceAdjustment: 0 }
  ],
  defaultChoice: "100"
};

const COMMON_SIZE_OPTIONS = {
  id: "size",
  name: "Size",
  type: "single",
  choices: [
    { id: "regular", label: "Regular", priceAdjustment: 0 },
    { id: "large", label: "Large", priceAdjustment: 100 }
  ],
  defaultChoice: "regular"
};

export const products = [
  {
    id: "signature-matcha-latte",
    name: "Signature Matcha Latte",
    category: "Matcha",
    description: "Ceremonial grade Uji matcha, lightly sweetened, served over organic oat milk.",
    price: 650,
    image: matchaLatte,
    badge: "Most Loved",
    availability: true,
    options: [COMMON_SIZE_OPTIONS, COMMON_MILK_OPTIONS, COMMON_SWEETNESS_OPTIONS]
  },
  {
    id: "ceremonial-matcha-usucha",
    name: "Ceremonial Usucha",
    category: "Matcha",
    description: "Pure, thin ceremonial matcha whisked to perfection. Notes of sweet grass and umami.",
    price: 550,
    image: null, // Relies on SafeImage fallback
    badge: null,
    availability: true,
    options: [
      {
        id: "temperature",
        name: "Temperature",
        type: "single",
        choices: [
          { id: "hot", label: "Hot", priceAdjustment: 0 },
          { id: "iced", label: "Iced", priceAdjustment: 0 }
        ],
        defaultChoice: "hot"
      }
    ]
  },
  {
    id: "matcha-americano",
    name: "Matcha Americano",
    category: "Matcha",
    description: "Ceremonial matcha poured over filtered water and ice for a crisp, refreshing lift.",
    price: 500,
    image: null,
    badge: null,
    availability: true,
    options: [COMMON_SIZE_OPTIONS]
  },
  {
    id: "roasted-hojicha-latte",
    name: "Roasted Hojicha Latte",
    category: "Hojicha",
    description: "Deeply roasted green tea with rich caramel notes, steamed perfectly.",
    price: 600,
    image: hojichaLatte,
    badge: null,
    availability: true,
    options: [COMMON_SIZE_OPTIONS, COMMON_MILK_OPTIONS, COMMON_SWEETNESS_OPTIONS]
  },
  {
    id: "hojicha-cold-brew",
    name: "Hojicha Cold Brew",
    category: "Hojicha",
    description: "Slow-steeped roasted green tea. Earthy, naturally sweet, and extremely refreshing.",
    price: 550,
    image: null,
    badge: null,
    availability: false, // Testing unavailable state
    options: [COMMON_SIZE_OPTIONS]
  },
  {
    id: "sencha-green-tea",
    name: "Sencha Green Tea",
    category: "Tea",
    description: "First harvest Sencha with a delicate, oceanic profile and bright green liquor.",
    price: 450,
    image: null,
    badge: null,
    availability: true,
    options: [
      {
        id: "temperature",
        name: "Temperature",
        type: "single",
        choices: [
          { id: "hot", label: "Hot", priceAdjustment: 0 }
        ],
        defaultChoice: "hot"
      }
    ]
  },
  {
    id: "genmaicha",
    name: "Genmaicha",
    category: "Tea",
    description: "Green tea blended with toasted brown rice for a comforting, nutty flavor.",
    price: 450,
    image: null,
    badge: null,
    availability: true,
    options: []
  },
  {
    id: "yuzu-matcha-tonic",
    name: "Yuzu Matcha Tonic",
    category: "Seasonal",
    description: "Refreshing sparkling tonic layered with tart Japanese yuzu and pure matcha.",
    price: 700,
    image: yuzuMatcha,
    badge: "Seasonal",
    availability: true,
    options: [COMMON_SIZE_OPTIONS]
  },
  {
    id: "matcha-soft-serve",
    name: "Matcha Soft Serve",
    category: "Seasonal",
    description: "Creamy, rich soft serve infused with our ceremonial grade matcha.",
    price: 550,
    image: null,
    badge: "Summer Only",
    availability: true,
    options: [
      {
        id: "serving",
        name: "Serving",
        type: "single",
        choices: [
          { id: "cup", label: "Cup", priceAdjustment: 0 },
          { id: "cone", label: "Cone", priceAdjustment: 50 }
        ],
        defaultChoice: "cup"
      }
    ]
  }
];
