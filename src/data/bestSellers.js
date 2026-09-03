import matchaLatte from '../assets/images/products/matcha-latte.jpg';
import hojichaLatte from '../assets/images/products/hojicha-latte.jpg';
import yuzuMatcha from '../assets/images/products/yuzu-matcha.jpg';

export const bestSellers = [
  {
    id: "signature-matcha-latte",
    name: "Signature Matcha Latte",
    description: "Ceremonial grade Uji matcha, lightly sweetened, served over organic oat milk.",
    price: 650,
    image: matchaLatte,
    badge: "Most Loved",
    href: "/menu/signature-matcha-latte"
  },
  {
    id: "roasted-hojicha-latte",
    name: "Roasted Hojicha Latte",
    description: "Deeply roasted green tea with rich caramel notes, steamed perfectly.",
    price: 600,
    image: hojichaLatte,
    badge: null,
    href: "/menu/roasted-hojicha-latte"
  },
  {
    id: "yuzu-matcha-tonic",
    name: "Yuzu Matcha Tonic",
    description: "Refreshing sparkling tonic layered with tart Japanese yuzu and pure matcha.",
    price: 700,
    image: yuzuMatcha,
    badge: "Seasonal",
    href: "/menu/yuzu-matcha-tonic"
  }
];
