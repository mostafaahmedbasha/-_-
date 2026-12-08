/* ============================================================
   data.js — ده الملف الوحيد اللي هتعدّل فيه (الأكل / الأسعار / الصور / الرقم)
   ============================================================ */

const CONFIG = {
  whatsapp: '201013865175',            // رقم الواتس اللي بتتحول عليه الطلبات (بدون + وبدون صفر في الأول، وبكود مصر 20)
  name: 'الشيف',
  owner: 'إدارة الشيف فتحي شبايك',
  subtitle: 'كريبات · مشويات · استعداد لإقامة الأفراح والمناسبات — قويسنا / المنوفية',
  tagline: 'طازج .. سخن .. وطعم .. يحيك',
  logo: 'images/chef.jpg',             // صورة الشيف (حطها في فولدر images)
  phones: ['01013865175', '01558807107'], // أرقام الاتصال اللي بتظهر في آخر الصفحة
  currency: 'ج.م',
  // جمل سريعة بتظهر كأزرار تحت خانة الملحوظة (العميل بيدوس عليها بدل ما يكتب)
  quickNotes: ['بدون كاتشب', 'بدون مايونيز', 'بدون مخلل', 'بدون ثوم', 'زيادة صوص']
};

/* مجموعات الاختيارات (بتظهر في نافذة قبل ما الصنف يتضاف للسلة).
   label = عنوان المجموعة — choices = الاختيارات (أول واحد هو الافتراضي).
   تقدر تضيف مجموعة جديدة، مثلا:
   size: { label: 'الحجم', choices: ['صغير', 'كبير'] } */
const OPTION_GROUPS = {
  spice: { label: 'الحرارة', choices: ['عادي', 'اسبايسي'] }
};

/* كل قسم فيه: اسم القسم + الأيقونة الافتراضية + الأصناف.
   كل صنف: name (الاسم) — price (السعر، أو null لو "اسأل عن السعر")
           desc (وصف، اختياري) — image (مسار الصورة، اختياري) — emoji (اختياري)
   لو الصورة مش موجودة أو مكتوبة فاضية، بيظهر الإيموجي بدالها تلقائي.
   options: ['spice'] على القسم = كل أصنافه فيها اختيار (عادي / اسبايسي).
   لو صنف معين مش عاوز له اختيار اكتب عليه options: []  — ولو عاوز اختيارات مختلفة اكتبها على الصنف. */
const MENU = [
  { category: 'الجديد', emoji: '🔥', options: ['spice'], items: [
    { name: 'كريب استربس مدخن',  price: 100, image: 'images/new-strips-smoked.jpg' },
    { name: 'كريب زنجر مدخن',    price: 100, image: 'images/new-zinger-smoked.jpg' },
    { name: 'كريب صدور مشوي',    price: 100, image: 'images/new-grilled-breast.jpg' },
    { name: 'كريب كوردن بلو',    price: 80,  image: 'images/new-cordon-bleu.jpg' },
    { name: 'كريب لسوعة',        price: 100, image: 'images/new-lasoaa.jpg' },
    { name: 'زنجر على برجر',     price: 100, image: 'images/new-zinger-burger.jpg' },
    { name: 'كريب ولعة',         price: 100, image: 'images/new-wala.jpg' },
    { name: 'زنجر على هوت دوج',  price: 100, image: 'images/new-zinger-hotdog.jpg' }
  ]},

  { category: 'كريبات الفراخ', emoji: '🌯', options: ['spice'], items: [
    { name: 'شاورما فراخ',        price: 80,  image: 'images/chicken-shawarma.jpg' },
    { name: 'فاهيتا فراخ',        price: 85,  image: 'images/chicken-fajita.jpg',  emoji: '🌮' },
    { name: 'شيش',                price: 80,  image: 'images/chicken-shish.jpg',   emoji: '🍗' },
    { name: 'بانيه (حجم صغير)',   price: 65,  image: 'images/chicken-pane.jpg' },
    { name: 'بانيه (حجم كبير)',   price: 75,  image: 'images/chicken-pane.jpg' },
    { name: 'كريسبي',             price: 65,  image: 'images/chicken-crispy.jpg',  emoji: '🍗' },
    { name: 'زنجر',               price: 75,  image: 'images/chicken-zinger.jpg',  emoji: '🍗' },
    { name: 'استربس',             price: 75,  image: 'images/chicken-strips.jpg',  emoji: '🍗' },
    { name: 'ميكس فراخ',          price: 120, image: 'images/chicken-mix.jpg' }
  ]},

  { category: 'كريبات اللحوم', emoji: '🥩', options: ['spice'], items: [
    { name: 'شاورما لحم',  price: 100, image: 'images/meat-shawarma.jpg' },
    { name: 'فاهيتا لحم',  price: 105, image: 'images/meat-fajita.jpg', emoji: '🌮' },
    { name: 'سجق',         price: 65,  image: 'images/meat-sausage.jpg', emoji: '🌯' },
    { name: 'كفتة',        price: 65,  image: 'images/meat-kofta.jpg',   emoji: '🥙' },
    { name: 'هوت دوج',     price: 65,  image: 'images/meat-hotdog.jpg',  emoji: '🌭' },
    { name: 'ميكس لحوم',   price: 130, image: 'images/meat-mix.jpg' }
  ]},

  { category: 'كريبات البطاطس', emoji: '🍟', options: ['spice'], items: [
    { name: 'بطاطس',          price: 40, image: 'images/fries.jpg' },
    { name: 'بطاطس جبنة',     price: 50, image: 'images/fries-cheese.jpg',  emoji: '🧀' },
    { name: 'بطاطس بانيه',    price: 50, image: 'images/fries-pane.jpg',    emoji: '🍗' },
    { name: 'بطاطس استربس',   price: 55, image: 'images/fries-strips.jpg',  emoji: '🍗' },
    { name: 'بطاطس هوت دوج',  price: 50, image: 'images/fries-hotdog.jpg',  emoji: '🌭' },
    { name: 'بطاطس سجق',      price: 50, image: 'images/fries-sausage.jpg' },
    { name: 'بطاطس برجر',     price: 50, image: 'images/fries-burger.jpg',  emoji: '🍔' },
    { name: 'بطاطس كفتة',     price: 50, image: 'images/fries-kofta.jpg',   emoji: '🥙' }
  ]},

  { category: 'الصوصات', emoji: '🥫', items: [
    { name: 'باربيكو', price: 10, image: '' },
    { name: 'رانش',    price: 10, image: '', emoji: '🥣' },
    { name: 'جبنة',    price: 10, image: '', emoji: '🧀' },
    { name: 'تكساس',   price: 10, image: '', emoji: '🌶️' }
  ]},

  { category: 'المشويات', emoji: '🍗', items: [
    { name: 'فرخة مشوية',     price: null, image: 'images/grill-chicken.jpg' },
    { name: 'كيلو كفتة',      price: null, image: 'images/grill-kofta-kilo.jpg',  emoji: '🥩' },
    { name: 'كيلو كبدة',      price: null, image: 'images/grill-liver-kilo.jpg',  emoji: '🥩' },
    { name: 'سندوتش كفتة',    price: null, image: 'images/grill-kofta-sand.jpg',  emoji: '🥙' },
    { name: 'سندوتش كبدة',    price: null, image: 'images/grill-liver-sand.jpg',  emoji: '🥙' },
    { name: 'سندوتش حواوشي',  price: null, image: 'images/grill-hawawshi.jpg',    emoji: '🥙' }
  ]}
];
