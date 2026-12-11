/* data.js — اتولّد من لوحة التحكم (admin.html).
   تقدر برضه تعدّله بإيدك، الشرح في README.md.
   hidden: true على الصنف = مخفي من الموقع (خلص). */

const CONFIG = {
  "whatsapp": "201013865175",
  "name": "الشيف",
  "owner": "إدارة الشيف فتحي شبايك",
  "subtitle": "كريبات · مشويات · استعداد لإقامة الأفراح والمناسبات — قويسنا / المنوفية",
  "tagline": "طازج .. سخن .. وطعم .. يحيك",
  "logo": "images/chef.jpg",
  "phones": [
    "01013865175",
    "01558807107"
  ],
  "currency": "ج.م",
  "quickNotes": [
    "بدون كاتشب",
    "بدون مايونيز",
    "بدون مخلل",
    "بدون ثوم",
    "زيادة صوص"
  ]
};

const OPTION_GROUPS = {
  "spice": {
    "label": "الحرارة",
    "choices": [
      "عادي",
      "اسبايسي"
    ]
  }
};

const MENU = [
  {
    "category": "الجديد",
    "emoji": "🔥",
    "options": [
      "spice"
    ],
    "items": [
      {
        "name": "كريب استربس مدخن",
        "price": 100,
        "image": "images/item-mxj56xq6au4.jpg"
      },
      {
        "name": "كريب زنجر مدخن",
        "price": 100,
        "image": "images/item-mxj56xq6au4.jpg"
      },
      {
        "name": "كريب صدور مشوي",
        "price": 100,
        "image": "images/food-kebab.jpg"
      },
      {
        "name": "كريب كوردن بلو",
        "price": 80,
        "image": "images/food-fried-chicken.jpg"
      },
      {
        "name": "كريب لسوعة",
        "price": 100,
        "image": "images/item-mxj58pzgga7.jpg"
      },
      {
        "name": "زنجر على برجر",
        "price": 100,
        "image": "images/food-chicken-sandwich.jpg"
      },
      {
        "name": "كريب ولعة",
        "price": 100,
        "image": "images/item-mxj56xq6au4.jpg"
      },
      {
        "name": "زنجر على هوت دوج",
        "price": 100,
        "image": "images/item-mxj56xq6au4.jpg"
      }
    ]
  },
  {
    "category": "كريبات الفراخ",
    "emoji": "🌯",
    "options": [
      "spice"
    ],
    "items": [
      {
        "name": "شاورما فراخ",
        "price": 80,
        "image": "images/item-mxj59p45vsv.jpg"
      },
      {
        "name": "فاهيتا فراخ",
        "price": 85,
        "image": "images/food-shawarma.jpg",
        "emoji": "🌮"
      },
      {
        "name": "شيش",
        "price": 80,
        "image": "images/item-mxj5a6ty8mc.jpg",
        "emoji": "🍗"
      },
      {
        "name": "بانيه (حجم صغير)",
        "price": 65,
        "image": "images/food-fried-chicken.jpg"
      },
      {
        "name": "بانيه (حجم كبير)",
        "price": 75,
        "image": "images/food-fried-chicken.jpg"
      },
      {
        "name": "كريسبي",
        "price": 65,
        "image": "images/food-fried-chicken.jpg",
        "emoji": "🍗"
      },
      {
        "name": "زنجر",
        "price": 75,
        "image": "images/item-mxj58pzgga7.jpg",
        "emoji": "🍗"
      },
      {
        "name": "استربس",
        "price": 75,
        "image": "images/item-mxj567pp9u2.jpg",
        "emoji": "🍗"
      },
      {
        "name": "ميكس فراخ",
        "price": 120,
        "image": "images/food-grill-platter.jpg"
      }
    ]
  },
  {
    "category": "كريبات اللحوم",
    "emoji": "🥩",
    "options": [
      "spice"
    ],
    "items": [
      {
        "name": "شاورما لحم",
        "price": 100,
        "image": "images/food-shawarma.jpg"
      },
      {
        "name": "فاهيتا لحم",
        "price": 105,
        "image": "images/food-grilled-meat.jpg",
        "emoji": "🌮"
      },
      {
        "name": "سجق",
        "price": 65,
        "image": "images/food-grill-platter.jpg",
        "emoji": "🌯"
      },
      {
        "name": "كفتة",
        "price": 65,
        "image": "images/food-kebab.jpg",
        "emoji": "🥙"
      },
      {
        "name": "هوت دوج",
        "price": 65,
        "image": "images/item-mxj56xq6au4.jpg",
        "emoji": "🌭"
      },
      {
        "name": "ميكس لحوم",
        "price": 130,
        "image": "images/food-grill-platter.jpg"
      }
    ]
  },
  {
    "category": "كريبات البطاطس",
    "emoji": "🍟",
    "options": [
      "spice"
    ],
    "items": [
      {
        "name": "بطاطس",
        "price": 40,
        "image": "images/item-mxj57oikt0y.jpg"
      },
      {
        "name": "بطاطس جبنة",
        "price": 50,
        "image": "images/food-fries.jpg",
        "emoji": "🧀"
      },
      {
        "name": "بطاطس بانيه",
        "price": 50,
        "image": "images/food-fries.jpg",
        "emoji": "🍗"
      },
      {
        "name": "بطاطس استربس",
        "price": 55,
        "image": "images/food-fries.jpg",
        "emoji": "🍗"
      },
      {
        "name": "بطاطس هوت دوج",
        "price": 50,
        "image": "images/food-fries.jpg",
        "emoji": "🌭"
      },
      {
        "name": "بطاطس سجق",
        "price": 50,
        "image": "images/food-fries.jpg"
      },
      {
        "name": "بطاطس برجر",
        "price": 50,
        "image": "images/food-fries.jpg",
        "emoji": "🍔"
      },
      {
        "name": "بطاطس كفتة",
        "price": 50,
        "image": "images/food-fries.jpg",
        "emoji": "🥙"
      }
    ]
  },
  {
    "category": "الصوصات",
    "emoji": "🥫",
    "items": [
      {
        "name": "باربيكو",
        "price": 10
      },
      {
        "name": "رانش",
        "price": 10,
        "emoji": "🥣"
      },
      {
        "name": "جبنة",
        "price": 10,
        "emoji": "🧀"
      },
      {
        "name": "تكساس",
        "price": 10,
        "emoji": "🌶️"
      }
    ]
  },
  {
    "category": "المشويات",
    "emoji": "🍗",
    "items": [
      {
        "name": "فرخة مشوية",
        "price": null,
        "image": "images/food-grill-platter.jpg"
      },
      {
        "name": "كيلو كفتة",
        "price": null,
        "image": "images/food-grilled-meat.jpg",
        "emoji": "🥩"
      },
      {
        "name": "كيلو كبدة",
        "price": null,
        "image": "images/food-grill-platter.jpg",
        "emoji": "🥩"
      },
      {
        "name": "سندوتش كفتة",
        "price": null,
        "image": "images/food-shawarma.jpg",
        "emoji": "🥙"
      },
      {
        "name": "سندوتش كبدة",
        "price": null,
        "image": "images/food-shawarma.jpg",
        "emoji": "🥙"
      },
      {
        "name": "سندوتش حواوشي",
        "price": null,
        "image": "images/food-grilled-meat.jpg",
        "emoji": "🥙"
      }
    ]
  }
];
