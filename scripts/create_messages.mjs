import fs from 'fs';
import path from 'path';

const baseDict = {
  Nav: { menu: "Menu", story: "Story", gallery: "Gallery", reservation: "Reservation" },
  Hero: { title: "XAN KOKAND", subtitle: "A Michelin-Star Culinary Journey", book: "Book a Table", scroll: "Scroll to discover" },
  Menu: {
    title: "Culinary Masterpieces",
    all: "All", qoqon: "Qo'qon oshxonasi", shashlik: "Shashliklar", salatlar: "Salatlar va Gazaklar", shorvalar: "Sho'rvalar va Garnirlar", desertlar: "Desertlar va Ichimliklar"
  },
  Story: {
    title: "Our Heritage",
    quote: "We don't just serve food. We serve history, art, and passion on every plate.",
    p1: "Located in the prestigious C1 district of Tashkent, Xan Kokand brings the rich, authentic flavors of the ancient Kokand Khanate to the modern era.",
    p2: "Our Michelin-level chefs use traditional techniques blended with contemporary culinary artistry to create an unforgettable dining experience. Every ingredient is carefully sourced, and every dish tells a story.",
    stat1: "Years Experience",
    stat2: "Authentic Taste"
  },
  Gallery: {
    title: "Culinary Art"
  },
  Testimonials: {
    title: "Guest Experiences",
    verified: "Verified Guest"
  },
  Reservation: {
    title: "Reserve Your Experience",
    subtitle: "Join us for an unforgettable culinary journey",
    date: "Date", time: "Time", guests: "Guests", name: "Name", phone: "Phone", email: "Email (Optional)", requests: "Special Requests",
    button: "Confirm Reservation", processing: "Processing...",
    successTitle: "Request Received", successText: "Our concierge will contact you shortly to confirm your reservation details."
  }
};

const messages = {
  en: baseDict,
  ru: {
    ...baseDict,
    Nav: { menu: "Меню", story: "История", gallery: "Галерея", reservation: "Бронь" },
    Hero: { title: "XAN KOKAND", subtitle: "Кулинарное путешествие со звездой Мишлен", book: "Забронировать", scroll: "Листайте вниз" },
    Menu: { ...baseDict.Menu, title: "Кулинарные шедевры", all: "Все" },
    Story: { ...baseDict.Story, title: "Наше Наследие", quote: "Мы не просто подаем еду. Мы подаем историю, искусство и страсть на каждой тарелке." },
    Reservation: { ...baseDict.Reservation, title: "Забронировать", subtitle: "Присоединяйтесь к незабываемому кулинарному путешествию", button: "Подтвердить Бронь" }
  },
  uz: {
    ...baseDict,
    Nav: { menu: "Menyu", story: "Tarix", gallery: "Galereya", reservation: "Band qilish" },
    Hero: { title: "XAN KOKAND", subtitle: "Mishel yulduzli pazandachilik sayohati", book: "Joy band qilish", scroll: "Kashf etish uchun pastga" },
    Menu: { ...baseDict.Menu, title: "Pazandachilik durdonalari", all: "Barchasi" },
    Story: { ...baseDict.Story, title: "Bizning Meros", quote: "Biz shunchaki ovqat tortmaymiz. Biz har bir idishda tarix, san'at va ehtirosni tortiq qilamiz." },
    Reservation: { ...baseDict.Reservation, title: "Joy Band Qilish", subtitle: "Unutilmas pazandachilik sayohatiga qo'shiling", date: "Sana", time: "Vaqt", guests: "Mehmonlar", name: "Ism", phone: "Telefon", button: "Tasdiqlash" }
  },
  tr: { ...baseDict, Nav: { menu: "Menü", story: "Hikaye", gallery: "Galeri", reservation: "Rezervasyon" } },
  ar: { ...baseDict, Nav: { menu: "القائمة", story: "القصة", gallery: "المعرض", reservation: "حجز" } },
  fr: { ...baseDict, Nav: { menu: "Menu", story: "Histoire", gallery: "Galerie", reservation: "Réservation" } },
  zh: { ...baseDict, Nav: { menu: "菜单", story: "故事", gallery: "画廊", reservation: "预订" } }
};

const dir = path.join(process.cwd(), 'messages');
Object.entries(messages).forEach(([locale, dict]) => {
  fs.writeFileSync(path.join(dir, `${locale}.json`), JSON.stringify(dict, null, 2));
});
