import React, { createContext, useContext, useEffect, useState } from 'react';

// Монгол текст нь өөрөө түлхүүр болно. Шинэ текст нэмэхдээ энд англи орчуулгыг нь бичнэ:
// орчуулгагүй текстийг t() рүү өгвөл TypeScript алдаа заана.
const en = {
  'Firebase тохируулаагүй байна. .env.example-ийг .env нэрээр хуулж бөглөөд npm start-ийг дахин ажиллуулна уу.': 'Firebase is not configured. Copy .env.example to .env, fill it in and restart npm start.',
  '🍔 Бүргер AI': '🍔 Burger AI',
  'Нүүр': 'Home',
  'Цэс': 'Menu',
  'Захиалга': 'Orders',
  'Админ': 'Admin',
  'Сагс': 'Cart',
  'Хэрэглэгч': 'User',
  'Гарах': 'Log out',
  'Нэвтрэх': 'Log in',
  'Бүртгүүлэх': 'Sign up',
  'Ачаалж байна...': 'Loading...',
  'Танд админ эрх байхгүй байна.': 'You do not have admin access.',
  'Захиалгууд татахад алдаа гарлаа. Дахин оролдоно уу.': 'Could not load the orders. Please try again.',
  'Алдаа гарлаа. Дахин оролдоно уу.': 'Something went wrong. Please try again.',
  'Хүлээгдэж байна': 'Pending',
  'Баталгаажсан': 'Confirmed',
  'Бэлтгэж байна': 'Preparing',
  'Бэлэн болсон': 'Ready',
  'Хүргэгдсэн': 'Delivered',
  'Захиалгууд ачааллаж байна...': 'Loading orders...',
  '⚙️ Захиалгын удирдлага': '⚙️ Order management',
  'Нийт захиалга: {count}': 'Total orders: {count}',
  'Захиалга байхгүй байна': 'No orders yet',
  'Захиалга #': 'Order #',
  'Дэлгэрэнгүй үзэх': 'View details',
  '{count} бүргер': 'Burgers: {count}',
  'Шинэчилж байна...': 'Updating...',
  '{status} болгох': 'Mark as {status}',
  'Захиалгын дэлгэрэнгүй': 'Order details',
  'Захиалгын мэдээлэл:': 'Order information:',
  'Огноо:': 'Date:',
  'Захиалагч:': 'Customer:',
  'Тэмдэглэл:': 'Notes:',
  'Захиалсан бүргерүүд:': 'Burgers ordered:',
  'Нийт үнэ:': 'Total:',
  'Захиалгыг сонгоод дэлгэрэнгүй мэдээлэл үзнэ үү': 'Select an order to see its details',
  'Классик талх': 'Classic bun',
  'Сезамтай талх': 'Sesame bun',
  'Бүхэл үртэй талх': 'Whole grain bun',
  'Үхрийн мах': 'Beef',
  'Тахианы мах': 'Chicken',
  'Ургамлын мах': 'Plant-based patty',
  'Чеддар бяслаг': 'Cheddar',
  'Моззарелла': 'Mozzarella',
  'Швейцарь бяслаг': 'Swiss cheese',
  'Салат навч': 'Lettuce',
  'Томоо': 'Tomato',
  'Пияз': 'Onion',
  'Авокадо': 'Avocado',
  'Өгөөс': 'Pickles',
  'Кетчуп': 'Ketchup',
  'Майонез': 'Mayonnaise',
  'Барбекю соус': 'Barbecue sauce',
  'Халуун соус': 'Hot sauce',
  'Талх': 'Bread',
  'Мах': 'Meat',
  'Бяслаг': 'Cheese',
  'Ногоо': 'Vegetables',
  'Соус': 'Sauce',
  'Орц сонгоно уу!': 'Please choose some ingredients!',
  'Миний бүргер': 'My burger',
  'Бүргер сагсанд нэмэгдлээ!': 'Burger added to the cart!',
  '🍔 Өөрийн бүргерээ бүтээ': '🍔 Build your own burger',
  'Дуртай орцуудаа сонгоод амттай бүргерээ бүтээгээрэй!': 'Pick your favorite ingredients and create a delicious burger!',
  'Таны бүргер': 'Your burger',
  'Бүргерийн нэр': 'Burger name',
  'Сонгосон орцууд:': 'Selected ingredients:',
  'Орц сонгоогүй байна': 'No ingredients selected',
  'Сагсанд нэмэх': 'Add to cart',
  'Сагсыг хоослох уу?': 'Empty the cart?',
  'Таны сагс хоосон байна': 'Your cart is empty',
  'Амттай бүргерүүдээ сонгож захиалгаа эхлүүлээрэй!': 'Pick some delicious burgers to start your order!',
  'Цэс үзэх': 'View menu',
  '🛒 Таны сагс': '🛒 Your cart',
  'Сагс хоослох': 'Empty cart',
  'Орцууд: {count} ширхэг': 'Ingredients: {count}',
  'Хасах': 'Decrease',
  'Нэмэх': 'Increase',
  'Сагсаас хасах': 'Remove from cart',
  'Нийт:': 'Subtotal:',
  'Захиалгын тойм': 'Order summary',
  'Цэс рүү буцах': 'Back to menu',
  'Нэвтэрч захиалах': 'Log in to order',
  'Захиалах': 'Order',
  'Захиалга өгөхийн тулд нэвтрэх шаардлагатай': 'You need to log in to place an order',
  'Нэр оруулна уу': 'Please enter your name',
  'Утасны дугаар оруулна уу': 'Please enter your phone number',
  'Утасны дугаар 8 оронтой байх ёстой': 'The phone number must have 8 digits',
  'Хаяг оруулна уу': 'Please enter your address',
  'Захиалга илгээхэд алдаа гарлаа. Дахин оролдоно уу.': 'Could not send the order. Please try again.',
  '📋 Захиалга баталгаажуулах': '📋 Confirm your order',
  'Хүргэлтийн мэдээлэл': 'Delivery details',
  'Таны нэр *': 'Your name *',
  'Өөрийн нэрээ оруулна уу': 'Enter your name',
  'Утасны дугаар *': 'Phone number *',
  'Хүргэх хаяг *': 'Delivery address *',
  'Байр, гудамж, хороо, дүүрэг': 'Building, street, khoroo, district',
  'Нэмэлт мэдээлэл': 'Additional information',
  'Хүргэлтийн тухай нэмэлт заавар (давхар, орц гэх мэт)': 'Extra delivery instructions (floor, entrance, etc.)',
  'Хүргэлтийн төлбөр: Үнэгүй': 'Delivery fee: Free',
  'Сагс руу буцах': 'Back to cart',
  'Захиалж байна...': 'Placing order...',
  'Захиалга өгөх': 'Place order',
  'Амттай Бүргерүүд': 'Delicious Burgers',
  '🍔 Шинэхэн орцуудаас өөрийн дуртай бүргерээ бүтээж, хурдан захиалаарай!': '🍔 Build your favorite burger from fresh ingredients and order in no time!',
  'Монгол хэлний хамгийн орчин үеийн захиалгын систем.': 'Mongolia\'s most modern ordering system.',
  'Захиалах эхлэх': 'Start ordering',
  'Миний захиалга': 'My orders',
  '✨ Захиалга өгөхийн тулд эхлээд бүртгүүлэх эсвэл нэвтрэх хэрэгтэй': '✨ Sign up or log in first to place an order',
  '🍔 Өөрийн дуртай бүргер бүтээх': '🍔 Build your favorite burger',
  '📱 Захиалгын төлөв хянах': '📱 Track your order status',
  '🚚 Хүргэлт авах': '🚚 Get it delivered',
  'Яагаад биднийг сонгох вэ?': 'Why choose us?',
  'Монголын хамгийн орчин үеийн бүргер захиалгын платформ': 'Mongolia\'s most modern burger ordering platform',
  'Чанартай орц': 'Quality ingredients',
  'Шинэхэн, органик орцуудаас бэлтгэсэн амттай бүргерүүд. Бид чанарыг эрхэмлэдэг.': 'Delicious burgers made from fresh, organic ingredients. We care about quality.',
  'Хурдан үйлчилгээ': 'Fast service',
  '15-20 минутын дотор таны захиалгыг бэлтгэнэ. Цаг хугацааг хэмнэнэ.': 'Your order is ready within 15-20 minutes. Save your time.',
  'Хүргэлтийн үйлчилгээ': 'Delivery service',
  'Улаанбаатар хотын хэмжээнд хурдан хүргэлт. Гэрт суугаад захиалаарай.': 'Fast delivery across Ulaanbaatar. Order from the comfort of your home.',
  'Онцлох бүргерүүд': 'Featured burgers',
  'Классик бүргер': 'Classic burger',
  'Үхрийн мах, салат, томоо, пияз, соус': 'Beef, lettuce, tomato, onion, sauce',
  'Чиз бүргер': 'Cheeseburger',
  'Үхрийн мах, хоёр давхар бяслаг, салат, соус': 'Beef, double cheese, lettuce, sauce',
  'Ногоон бүргер': 'Green burger',
  'Ургамлын мах, салат, авокадо, томоо': 'Plant-based patty, lettuce, avocado, tomato',
  'Өнөөдөр захиалаарай!': 'Order today!',
  'Өөрийн дуртай орцуудаас бүргерээ бүтээж, амттай хоолоороо зугаацаарай.': 'Build a burger from your favorite ingredients and enjoy a delicious meal.',
  'Одоо захиалах': 'Order now',
  'Имэйл эсвэл нууц үг буруу байна': 'Incorrect email or password',
  'Буруу имэйл хаяг': 'Invalid email address',
  'Хэт олон оролдлого. Түр хүлээнэ үү.': 'Too many attempts. Please wait a moment.',
  'Таны дуртай бүргерүүд хүлээж байна!': 'Your favorite burgers are waiting!',
  'Имэйл хаяг': 'Email address',
  'Нууц үг': 'Password',
  'Нууц үг харуулах': 'Show password',
  'Нэвтэрч байна...': 'Logging in...',
  'Шинэ хэрэглэгч үү?': 'New here?',
  '← Нүүр хуудас руу буцах': '← Back to home',
  'Амттай бүргер': 'Tasty burgers',
  'Хурдан хүргэлт': 'Fast delivery',
  'Чанартай үйлчилгээ': 'Quality service',
  'Та одоогоор ямар нэгэн захиалга өгөөгүй байна.': 'You have not placed any orders yet.',
  '📦 Миний захиалгууд': '📦 My orders',
  'Хүргэлтийн мэдээлэл:': 'Delivery details:',
  'Нэр:': 'Name:',
  'Утас:': 'Phone:',
  'Хаяг:': 'Address:',
  'Захиалга амжилттай!': 'Order placed!',
  'Таны захиалгыг хүлээн авлаа. Удахгүй холбогдох болно.': 'We have received your order and will contact you soon.',
  'Захиалгын дугаар:': 'Order number:',
  'Миний захиалгууд': 'My orders',
  'Нүүр хуудас': 'Home page',
  'Захиалгын талаар асуулт байвал 99-11-22-33 утсаар холбогдоно уу.': 'Questions about your order? Call 99-11-22-33.',
  'Нууц үг таарахгүй байна': 'The passwords do not match',
  'Нууц үг хамгийн багадаа 6 тэмдэгт байх ёстой': 'The password must be at least 6 characters',
  'Энэ имэйл хаяг аль хэдийн бүртгэгдсэн байна': 'This email address is already registered',
  'Нууц үг хэтэрхий энгийн байна': 'The password is too weak',
  'Амттай бүргерүүдийн ертөнцөд тавтай морилно уу!': 'Welcome to the world of delicious burgers!',
  'Нэр': 'Name',
  'Таны нэр': 'Your name',
  'Нууц үг баталгаажуулах': 'Confirm password',
  'Бүртгүүлж байна...': 'Signing up...',
  'Аль хэдийн бүртгэлтэй юу?': 'Already have an account?',
} as const;

export type TextKey = keyof typeof en;
type Params = Record<string, string | number>;

export const LANGUAGES = [
  { code: 'mn', label: 'MN', name: 'Монгол' },
  { code: 'en', label: 'EN', name: 'English' },
] as const;
export type Lang = (typeof LANGUAGES)[number]['code'];

// Бүх үнэ төгрөгөөр хадгалагдана. Англи хэл дээр тогтмол ханшаар доллараар харуулна.
export const USD_RATE = 3450; // 1$ = 3,450₮ (шаардлагатай бол шинэчилнэ)

export const formatMoney = (amount: number, lang: Lang) =>
  lang === 'en'
    ? `$${(amount / USD_RATE).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : `${amount.toLocaleString('en-US')}₮`;

// Хөтчийн хэлнээс үл хамааран нэг хэлбэрээр: 2026.12.25 13:04
export const formatDate = (date: Date) => {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

export const translate = (lang: Lang, key: TextKey | '', params: Params = {}) => {
  const text: string = key && lang === 'en' ? en[key] : key;
  return text.replace(/\{(\w+)\}/g, (match, name) => String(params[name] ?? match));
};

const STORAGE_KEY = 'burger-ai-lang';

const loadLang = (): Lang => (localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'mn');

const LanguageContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({
  lang: 'mn',
  setLang: () => {},
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>(loadLang);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    document.title = lang === 'en' ? 'Burger AI' : 'Бүргер AI';
  }, [lang]);

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
};

export const useLang = () => {
  const { lang, setLang } = useContext(LanguageContext);
  return {
    lang,
    setLang,
    t: (key: TextKey | '', params?: Params) => translate(lang, key, params),
    money: (amount: number) => formatMoney(amount, lang),
  };
};
