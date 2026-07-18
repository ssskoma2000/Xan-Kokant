export type MenuCategory =
  | "Qo'qon oshxonasi"
  | "Shashliklar"
  | "Salatlar va Gazaklar"
  | "Sho'rvalar va Garnirlar"
  | "Desertlar va Ichimliklar";

export type MenuItem = {
  id: string;
  name: string;
  price: string;
  category: MenuCategory;
  description?: string;
  image: string; // /images/menu/<id>.webp
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "shurpa",
    name: "Sho'rva",
    price: "47 200 so'm",
    category: "Qo'qon oshxonasi",
    image: "/images/menu/shurpa.webp",
  },
  {
    id: "somsa",
    name: "Somsa",
    price: "22 200 so'm",
    category: "Qo'qon oshxonasi",
    image: "/images/menu/somsa.webp",
  },
  {
    id: "manti",
    name: "Manti",
    price: "53 200 so'm",
    category: "Qo'qon oshxonasi",
    image: "/images/menu/manti.webp",
  },
  {
    id: "qozon-kabob",
    name: "Qozon kabob",
    price: "132 200 so'm",
    category: "Qo'qon oshxonasi",
    image: "/images/menu/qozon-kabob.webp",
  },
  {
    id: "qoqoncha-palov",
    name: "Qo'qoncha palov",
    price: "55 200 so'm",
    category: "Qo'qon oshxonasi",
    image: "/images/menu/qoqoncha-palov.webp",
  },

  {
    id: "barra-shashlik",
    name: "Barra go'shti shashlik",
    price: "33 200 so'm",
    category: "Shashliklar",
    image: "/images/menu/barra-shashlik.webp",
  },
  {
    id: "mol-shashlik",
    name: "Mol go'shti shashlik",
    price: "34 200 so'm",
    category: "Shashliklar",
    image: "/images/menu/mol-shashlik.webp",
  },
  {
    id: "qiyma-shashlik",
    name: "Qiymali shashlik",
    price: "34 500 so'm",
    category: "Shashliklar",
    image: "/images/menu/qiyma-shashlik.webp",
  },
  {
    id: "tovuq-shashlik",
    name: "Tovuq shashlik",
    price: "25 200 so'm",
    category: "Shashliklar",
    image: "/images/menu/tovuq-shashlik.webp",
  },

  {
    id: "yevroqacha-salat",
    name: "Yevropacha salat",
    price: "47 200 so'm",
    category: "Salatlar va Gazaklar",
    image: "/images/menu/yevroqacha-salat.webp",
  },
  {
    id: "bahor-salati",
    name: "Bahor salati",
    price: "33 200 so'm",
    category: "Salatlar va Gazaklar",
    image: "/images/menu/bahor-salati.webp",
  },
  {
    id: "issiq-gazaklar",
    name: "Issiq gazaklar",
    price: "33 200 so'm dan",
    category: "Salatlar va Gazaklar",
    image: "/images/menu/issiq-gazaklar.webp",
  },

  {
    id: "chuchvara",
    name: "Chuchvara",
    price: "42 200 so'm",
    category: "Sho'rvalar va Garnirlar",
    image: "/images/menu/chuchvara.webp",
  },
  {
    id: "fransuzcha-kartoshka",
    name: "Fransuzcha kartoshka",
    price: "25 000 so'm",
    category: "Sho'rvalar va Garnirlar",
    image: "/images/menu/fransuzcha-kartoshka.webp",
  },
  {
    id: "qaynatilgan-guruch",
    name: "Qaynatilgan guruch",
    price: "15 000 so'm",
    category: "Sho'rvalar va Garnirlar",
    image: "/images/menu/qaynatilgan-guruch.webp",
  },

  {
    id: "meva-assortisi",
    name: "Meva assortisi",
    price: "132 200 so'm",
    category: "Desertlar va Ichimliklar",
    image: "/images/menu/meva-assortisi.webp",
  },
  {
    id: "qoqon-patir",
    name: "Qo'qon patiri",
    price: "18 000 so'm",
    category: "Desertlar va Ichimliklar",
    image: "/images/menu/qoqon-patir.webp",
  },
  {
    id: "choy",
    name: "Choy",
    price: "17 500 so'm dan",
    category: "Desertlar va Ichimliklar",
    image: "/images/menu/choy.webp",
  },
];

