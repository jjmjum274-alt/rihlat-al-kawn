export type SlideId =
  | "cover"
  | "origin"
  | "expansion"
  | "hubble"
  | "lifecycle"
  | "remnants"
  | "galaxies"
  | "milky-way";

export interface SlideDefinition {
  id: SlideId;
  title: string;
  englishTitle: string;
  kicker: string;
  description: string;
  notes: string;
}

export const slides: SlideDefinition[] = [
  {
    id: "cover",
    title: "رحلة الكون",
    englishTitle: "A Journey Through the Cosmos",
    kicker: "عرض علمي بصري تفاعلي",
    description: "من الانفجار العظيم إلى النجوم والمجرات",
    notes: "ابدأ بسؤال مفتوح: كيف عرفنا أن للكون بداية؟ ثم انتقل إلى المشهد الأول.",
  },
  {
    id: "origin",
    title: "نشأة الكون",
    englishTitle: "The Origin of the Universe",
    kicker: "01 — البداية",
    description: "محاكاة زمنية من الانفجار العظيم إلى تشكل المجرات",
    notes: "تحكم في المراحل واحدةً واحدة. وضّح أن الانفجار العظيم تمدد للفضاء نفسه، لا انفجار داخل فراغ موجود مسبقًا.",
  },
  {
    id: "expansion",
    title: "تمدد الكون",
    englishTitle: "Expansion of the Universe",
    kicker: "02 — الفضاء يتسع",
    description: "المجرات تتباعد لأن الفضاء بينها يتمدد",
    notes: "أوقف الحركة عند المجرات ولفت الانتباه إلى أن اتجاهات الأسهم تشع من كل موضع، وليس من مركز واحد في الفضاء.",
  },
  {
    id: "hubble",
    title: "قانون هابل",
    englishTitle: "Hubble's Law",
    kicker: "03 — المسافة والسرعة",
    description: "كلما ابتعدت المجرة زادت سرعة ابتعادها عنا",
    notes: "حرّك ثابت هابل والمسافة، ثم اربط ميل الخط البياني بالعلاقة v = H₀ × d.",
  },
  {
    id: "lifecycle",
    title: "دورة حياة النجوم",
    englishTitle: "Stellar Life Cycle",
    kicker: "04 — من سديم إلى بقايا",
    description: "المسار النهائي يعتمد على الكتلة الابتدائية للنجم",
    notes: "ابدأ بالمسار الشمسي ثم أعد المشهد بالمسار عالي الكتلة. قارن النهايتين عند العملاق الأحمر والعملاق الأعظم.",
  },
  {
    id: "remnants",
    title: "بقايا النجوم",
    englishTitle: "Stellar Remnants",
    kicker: "05 — ما الذي يبقى؟",
    description: "أجسام كثيفة وسدم تحفظ قصة نجوم انتهت",
    notes: "اضغط كل جسم لإظهاره بحجم كبير. ميّز بين السديم الكوكبي وبقايا المستعر الأعظم.",
  },
  {
    id: "galaxies",
    title: "أنواع المجرات",
    englishTitle: "Types of Galaxies",
    kicker: "06 — أشكال الكون",
    description: "حلزونية، إهليلجية، وغير منتظمة",
    notes: "اسحب المجرة لتدويرها واستخدم عجلة الفأرة للتقريب. قارن الأذرع والانتفاخ المركزي وتوزع النجوم.",
  },
  {
    id: "milky-way",
    title: "مجرة درب التبانة",
    englishTitle: "The Milky Way",
    kicker: "07 — مجرتنا",
    description: "القرص والانتفاخ المركزي والهالة المجرية",
    notes: "بدّل بين المنظور العلوي والجانبي. موقع الشمس تقريبي داخل أحد الأذرع، بعيدًا عن المركز.",
  },
];
