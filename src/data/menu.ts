// Pavana Fried Chicken — قائمة كاملة (مستخرجة من صور المنيو الرسمية).
// عدّل الأسعار/الأصناف من هنا لتحديث الموقع.

export type MenuItem = {
  name: string;
  description?: string;
  price: number; // جنيه
  badge?: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  emoji: string;
  /** يُستخدم لاختيار لون البطاقة من تصميم النظام (cat-1 .. cat-9) */
  colorKey: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
  items: MenuItem[];
};

export const PHONE_PRIMARY = "01102776125";
export const PHONE_LANDLINE = "033565188";
export const WHATSAPP_NUMBER = "201102776125"; // intl format for wa.me
export const ADDRESS_AR = "الإسكندرية - سيدي بشر - شارع محمد نجيب مع تقاطع شارع عبد الهادي الجزار";

export const formatPrice = (n: number) => `${n} ج.م`;

export const buildWhatsAppLink = (text?: string) => {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
};

export const menu: MenuCategory[] = [
  {
    id: "family-meals",
    title: "وجبات عائلية",
    emoji: "🍗",
    colorKey: 1,
    items: [
      {
        name: "وجبة عائلية 8",
        description:
          "8 قطع كرسبي أو 12 ستربس أو ميكس + 4 خبز + رز عائلي + بطاطس عائلي + كولسلو + 2 ثوم + صوص بافانا + كولا لتر",
        price: 475,
        badge: "أوفر صفقة",
      },
      {
        name: "وجبة عائلية 12",
        description:
          "12 قطعة كرسبي أو 18 ستربس أو ميكس + 6 خبز + رز عائلي + بطاطس عائلي + 2 كولسلو + 2 ثوم + صوص بافانا + كولا لتر",
        price: 699,
        badge: "الأكثر طلبًا",
      },
      {
        name: "وجبة عائلية 16",
        description:
          "16 قطعة كرسبي أو 24 ستربس أو ميكس + 8 خبز + 2 رز عائلي + بطاطس عائلي + 3 كولسلو + 3 ثوم + صوص بافانا + كولا لتر",
        price: 899,
      },
    ],
  },
  {
    id: "sandwiches",
    title: "ساندويتشات",
    emoji: "🥪",
    colorKey: 2,
    items: [
      {
        name: "زنجر مطفّع",
        description: "ستربس دجاج كرسبي مع مايونيز وخس وجبنة شيدر في خبز باجيت.",
        price: 110,
      },
      {
        name: "زنجر راوند سنجل",
        description: "كرسبي مع حلقات بصل ومايونيز وصوص باربكيو في خبز ريتش رول.",
        price: 125,
      },
      {
        name: "زنجر راوند دابل",
        description: "دابل كرسبي مع حلقات بصل ومايونيز وباربكيو في ريتش رول.",
        price: 175,
        badge: "حار",
      },
      {
        name: "برجر سنجل (لحم أو دجاج)",
        description: "مايونيز، خس، مخلل، شيدر، بصل، طماطم وبطاطس.",
        price: 90,
      },
      {
        name: "برجر دابل (لحم أو دجاج)",
        description: "قرصين برجر مع مايونيز، خس، مخلل، شيدر وخضار طازجة.",
        price: 125,
      },
      {
        name: "برجر تريبل (لحم أو دجاج)",
        description: "ثلاث أقراص برجر مع مايونيز، خس، مخلل، شيدر وخضار.",
        price: 175,
        badge: "ميجا",
      },
      {
        name: "تويستر",
        description: "ستربس كرسبي مع مايونيز وخس في تورتيلا مع صوص شيدر.",
        price: 125,
      },
      {
        name: "راب",
        description: "برجر دجاج كرسبي مع مايونيز وخس في تورتيلا مع صوص شيدر.",
        price: 90,
      },
      {
        name: "ساندويتش بطاطس",
        description: "بطاطس كرسبي مع مايونيز وخس وصوص شيدر.",
        price: 45,
      },
      {
        name: "كومبو",
        description: "بطاطس + علبة مشروب.",
        price: 45,
      },
    ],
  },
  {
    id: "individual-meals",
    title: "وجبات فردية",
    emoji: "🍽️",
    colorKey: 3,
    items: [
      {
        name: "وجبة كرسبي قطعتين",
        description: "2 قطعة كرسبي + خبز + بطاطس + صوص ثوم.",
        price: 130,
      },
      {
        name: "وجبة كرسبي 4 قطع",
        description: "4 قطع كرسبي + رز + خبزتين + بطاطس + ثوم + كولسلو.",
        price: 230,
        badge: "مشبعة",
      },
    ],
  },
  {
    id: "strips-meals",
    title: "وجبات استربس",
    emoji: "🍟",
    colorKey: 4,
    items: [
      {
        name: "وجبة ستربس 3 قطع",
        description: "3 ستربس كرسبي + خبز + بطاطس + صوص ثوم.",
        price: 135,
      },
      {
        name: "وجبة ستربس 5 قطع",
        description: "5 ستربس كرسبي + رز + خبزتين + بطاطس + ثوم + كولسلو.",
        price: 195,
      },
    ],
  },
  {
    id: "chicken-rizo",
    title: "تشيكن ريزو",
    emoji: "🍚",
    colorKey: 5,
    items: [
      {
        name: "تشيكن ريزو وسط",
        description: "أرز بسمتي + ستربس كرسبي + الصوص اللي تختاره.",
        price: 100,
      },
      {
        name: "تشيكن ريزو لارج",
        description: "أرز بسمتي + ستربس كرسبي + الصوص اللي تختاره.",
        price: 120,
      },
      {
        name: "تشيكن ريزو إكسترا لارج",
        description: "أرز بسمتي + ستربس كرسبي + الصوص اللي تختاره.",
        price: 150,
        badge: "كبير",
      },
    ],
  },
  {
    id: "appetizers",
    title: "مقبلات",
    emoji: "🧅",
    colorKey: 6,
    items: [
      { name: "حلقات بصل", price: 45 },
      { name: "أصابع موتزاريلا", price: 45 },
      { name: "كرات دجاج", price: 45 },
      { name: "بطاطس بالجبنة - وسط", price: 45 },
      { name: "بطاطس بالجبنة - لارج", price: 55 },
      { name: "بطاطس بالجبنة - إكسترا", price: 65 },
    ],
  },
  {
    id: "kids",
    title: "وجبات أطفال",
    emoji: "🧒",
    colorKey: 7,
    items: [
      {
        name: "وجبة برجر أطفال",
        description: "ساندويتش برجر + عصير + لعبة.",
        price: 99,
      },
      {
        name: "وجبة ستربس أطفال",
        description: "2 ستربس أو قطعة بروست + بطاطس + عصير + لعبة.",
        price: 99,
      },
    ],
  },
  {
    id: "extras",
    title: "إضافات ومشروبات",
    emoji: "🥤",
    colorKey: 8,
    items: [
      { name: "بطاطس - وسط", price: 25 },
      { name: "بطاطس - لارج", price: 35 },
      { name: "بطاطس - إكسترا", price: 50 },
      { name: "أرز - وسط", price: 35 },
      { name: "أرز - لارج", price: 45 },
      { name: "أرز - إكسترا", price: 55 },
      { name: "خبز", price: 5 },
      { name: "كولسلو", price: 20 },
      { name: "ستربس (قطعة إضافية)", price: 45 },
      { name: "كرسبي (قطعة إضافية)", price: 70 },
      { name: "مياه - صغير", price: 10 },
      { name: "مياه - كبير", price: 15 },
      { name: "كولا - صغير", price: 15 },
      { name: "كولا - وسط", price: 25 },
      { name: "كولا - كبير", price: 35 },
    ],
  },
  {
    id: "sauces",
    title: "صوصات",
    emoji: "🥫",
    colorKey: 9,
    items: [
      { name: "صوص مايونيز", price: 20 },
      { name: "صوص ثوم", price: 20 },
      { name: "صوص باربكيو", price: 25 },
      { name: "صوص بيج تيستي", price: 25 },
      { name: "صوص سويت تشيلي", price: 25 },
      { name: "صوص بافانا", price: 25 },
      { name: "صوص رانش", price: 25 },
      { name: "صوص شيدر", price: 35 },
    ],
  },
];
