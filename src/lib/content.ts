import { useEffect, useState } from 'react';
import { safeSelect, safeInsert, pick, toList, toBool, type Row } from './supabase';

/* ============================================================
 *  الأنواع
 * ============================================================ */

export interface Plan {
  id: string;
  emoji: string;
  name: string;
  nameAr: string;
  price: string;
  period: string;
  schedule: string;
  forWho: string;
  featuresIntro?: string;
  features: string[];
  result: string;
  cta: string;
  checkoutUrl: string;
  highlighted: boolean;
}

export interface DigitalProduct {
  id: string;
  name: string;
  image: string;
  duration: string;
  lessons: string;
  description: string;
  includes: string[];
  popular: boolean;
  checkoutUrl: string | null;
}

export interface AcademySettings {
  whatsapp: string;
  phone: string;
  email: string;
  facebook: string;
  instagram: string;
  academyName: string;
  location: string;
}

/* ============================================================
 *  المحتوى الاحتياطي (نفس محتوى الموقع الحالي بالظبط)
 * ============================================================ */

export const FALLBACK_PLANS: Plan[] = [
  {
    id: 'basic',
    emoji: '🟢',
    name: 'Basic',
    nameAr: 'الباقة الأساسية',
    price: '650',
    period: 'الشهر',
    schedule: '8 حصص شهريًا (مرتين أسبوعيًا) - السبت + الثلاثاء',
    forWho: 'للأطفال الذين يبدأون رحلتهم في الجمباز ويرغبون في تعلم الأساسيات بطريقة صحيحة.',
    features: [
      '8 حصص أونلاين مباشرة',
      'متابعة وتصحيح الأداء أثناء الحصة',
      'واجب تدريبي بعد كل حصة',
      'إرشادات غذائية عامة للأطفال الرياضيين',
      'نصائح قبل وبعد التمرين',
      'إرشادات لشرب المياه',
      'أمثلة لوجبات صحية مناسبة للأطفال',
    ],
    result: 'بناء أساس قوي في المرونة والتوازن والحركات الأساسية مع اكتساب الثقة والانضباط',
    cta: 'ابدأي بالأساسية',
    checkoutUrl: 'https://csaraesawi.nzmly.com/l/WNHnyrQNZo',
    highlighted: false,
  },
  {
    id: 'standard',
    emoji: '🟡',
    name: 'Standard',
    nameAr: 'الباقة المتوسطة',
    price: '850',
    period: 'الشهر',
    schedule: '8 حصص شهريًا (مرتين أسبوعيًا) - الأحد + الأربعاء',
    forWho: 'للأطفال الذين يريدون تطوير مستواهم بشكل أسرع من خلال متابعة مستمرة بين الحصص.',
    featuresIntro: 'تشمل جميع مميزات الباقة الأساسية بالإضافة إلى:',
    features: [
      'تقييم شامل لمستوى الطفل كل شهر',
      'مراجعة فيديو أسبوعي يرسله الطفل مع تصحيح الأخطاء',
      'خطة تدريب منزلية بين الحصص',
      'دليل تغذية PDF للأطفال الرياضيين',
      'أفكار فطور وسناك مناسب قبل التمرين',
      'أكلات تساعد على زيادة النشاط والطاقة',
      'قائمة بالأطعمة التي يُفضل تجنبها للأطفال الرياضيين',
    ],
    result: 'تحسن ملحوظ في الأداء والمرونة مع متابعة مستمرة تساعد الطفل على التطور بشكل أسرع',
    cta: 'اختاري المتوسطة',
    checkoutUrl: 'https://csaraesawi.nzmly.com/l/yOHWDoXokg',
    highlighted: false,
  },
  {
    id: 'premium',
    emoji: '🏆',
    name: 'Premium',
    nameAr: 'الباقة الاحترافية',
    price: '1,150',
    period: 'الشهر',
    schedule: '8 حصص شهريًا (مرتين أسبوعيًا) - الإثنين + الخميس',
    forWho:
      'للأهالي الذين يريدون أعلى مستوى من المتابعة الشخصية، وتسريع تقدم الطفل والاستعداد للمستويات المتقدمة.',
    featuresIntro: 'تشمل جميع مميزات الباقة المتوسطة بالإضافة إلى:',
    features: [
      'متابعة أسبوعية مع ولي الأمر (رسالة أو مكالمة)',
      'تقرير شهري شامل: المستوى الحالي، نقاط القوة، نقاط تحتاج تطوير، خطة الشهر القادم',
      'فيديوهات قصيرة لتمارين إضافية بين الحصص',
      'شهادة إنجاز عند إتمام كل مستوى',
      'ملف إنجاز خاص بالطفل يوثّق مهاراته وتقدمه',
      'أولوية في الرد على الاستفسارات والمتابعة',
    ],
    result: 'أفضل مستوى من المتابعة والتطوير، مع خطة واضحة تساعد الطفل على تحقيق أقصى تقدم ممكن',
    cta: 'ادخلي الاحترافية',
    checkoutUrl: 'https://csaraesawi.nzmly.com/l/oOdYjgPhFC',
    highlighted: true,
  },
];

export const FALLBACK_PRODUCTS: DigitalProduct[] = [
  {
    id: 'flexibility-guide',
    name: 'دليل تمارين المرونة في البيت',
    image: '/products/flexibility-guide.jpg',
    duration: 'تحميل فوري',
    lessons: '120 صفحة',
    description: 'كل التمارين اللي محتاجاها في كتاب واحد، سهل تنفذيه مع طفلك في البيت',
    includes: ['صور وشرح لكل تمرين', 'جدول أسبوعي منظّم', 'نصايح لتفادي الإصابات', 'مناسب للطباعة'],
    popular: false,
    checkoutUrl: 'https://csaraesawi.nzmly.com/l/SefzDNJsfs',
  },
  {
    id: 'nutrition-book',
    name: 'كتاب تغذية الطفل الرياضي',
    image: '/products/nutrition-book.jpg',
    duration: 'تحميل فوري',
    lessons: '80 صفحة',
    description: 'أكل صحي بيدي طفلك طاقة، ينمو صح، ويطلع بطل من غير تعب',
    includes: ['وصفات سهلة ولذيذة', 'جدول وجبات جاهز', 'نصايح من خبراء التغذية', 'PDF جاهز للطباعة'],
    popular: false,
    checkoutUrl: 'https://csaraesawi.nzmly.com/l/lFgWdSzFCs',
  },
  {
    id: 'challenge-30',
    name: 'تحدي الـ 30 يوم',
    image: '/products/challenge-30days.jpg',
    duration: '30 يوم',
    lessons: '30 فيديو',
    description: 'شهر واحد بس والفرق هيبان في مرونة وقوة طفلك - تحدي ممتع وسهل',
    includes: ['خطة يومية واضحة', 'شهادة إنجاز في الآخر', 'مكافآت خلال الرحلة', 'دعم مباشر معايا'],
    popular: true,
    checkoutUrl: null,
  },
  {
    id: 'weekly-program',
    name: 'برنامج تمارين البيت الأسبوعي',
    image: '/products/weekly-program.jpg',
    duration: '8 أسابيع',
    lessons: '24 تمرين',
    description: 'برنامج متدرج تعمليه مع طفلك في البيت من غير أي أدوات - نتيجة مضمونة',
    includes: ['فيديوهات شرح مفصّلة', 'جدول أسبوعي منظّم', 'متابعة التقدم', 'تحديثات مجانية'],
    popular: false,
    checkoutUrl: 'https://csaraesawi.nzmly.com/l/jFTfTIFFfr',
  },
  {
    id: 'personal-consultation',
    name: 'استشارة فردية مع كوتش سارة',
    image: '/products/personal-consultation.jpg',
    duration: '45 دقيقة',
    lessons: 'جلسة واحدة',
    description: 'جلسة فيديو معايا شخصياً، بشوف طفلك وبعملّه خطة مخصوصة ليه لوحده',
    includes: [
      'تقييم شامل لحالة طفلك',
      'خطة تدريب مخصوصة',
      'رد على كل أسئلتك',
      'ملخص كتابي بعد الجلسة',
    ],
    popular: true,
    checkoutUrl: 'https://csaraesawi.nzmly.com/l/dAKOeOXykV',
  },
  {
    id: 'monthly-consultation',
    name: 'استشارة شهرية',
    image: '/products/monthly-consultation.jpg',
    duration: 'شهر كامل',
    lessons: '4 جلسات',
    description: 'متابعة كاملة على مدار الشهر - جلسات أسبوعية معايا لضمان تطور طفلك',
    includes: [
      'جلسة أسبوعية أونلاين',
      'خطة مخصوصة تتحدث كل أسبوع',
      'رد على استفساراتك في أي وقت',
      'متابعة تقدم دورية',
    ],
    popular: false,
    checkoutUrl: 'https://csaraesawi.nzmly.com/l/WNHnyrQNZo',
  },
];

export const FALLBACK_SETTINGS: AcademySettings = {
  whatsapp: '201095937515',
  phone: '+201095937515',
  email: 'info@saraessawy.com',
  facebook: 'https://www.facebook.com/csaraesawi',
  instagram: 'https://www.instagram.com/csara_esawii',
  academyName: 'أكاديمية سارة العيسوي',
  location: 'مصر',
};

/* ============================================================
 *  تحويل صفوف Supabase لنماذج الموقع
 * ============================================================ */

function mapPlan(row: Row, index: number): Plan {
  const fb = FALLBACK_PLANS[index] || FALLBACK_PLANS[0];

  return {
    id: String(pick(row, ['id', 'slug'], fb.id)),
    emoji: String(pick(row, ['emoji', 'icon'], fb.emoji)),
    name: String(pick(row, ['name_en', 'code', 'slug', 'name'], fb.name)),
    nameAr: String(pick(row, ['name_ar', 'title_ar', 'title', 'name'], fb.nameAr)),
    price: String(pick(row, ['price', 'amount', 'monthly_price'], fb.price)),
    period: String(pick(row, ['period', 'billing_period', 'duration'], fb.period)),
    schedule: String(pick(row, ['schedule', 'sessions', 'days', 'timing'], fb.schedule)),
    forWho: String(pick(row, ['for_who', 'target', 'audience', 'subtitle', 'tagline'], fb.forWho)),
    featuresIntro: pick(row, ['features_intro', 'intro'], fb.featuresIntro) as string | undefined,
    features: toList(pick(row, ['features', 'includes', 'benefits', 'items'])).length
      ? toList(pick(row, ['features', 'includes', 'benefits', 'items']))
      : fb.features,
    result: String(pick(row, ['result', 'outcome', 'expected_result'], fb.result)),
    cta: String(pick(row, ['cta', 'cta_text', 'button_text'], fb.cta)),
    checkoutUrl: String(
      pick(row, ['checkout_url', 'payment_url', 'link', 'url', 'purchase_url'], fb.checkoutUrl)
    ),
    highlighted: toBool(
      pick(row, ['highlighted', 'is_featured', 'featured', 'is_popular', 'popular'], fb.highlighted)
    ),
  };
}

function mapProduct(row: Row, index: number): DigitalProduct {
  const fb = FALLBACK_PRODUCTS[index] || FALLBACK_PRODUCTS[0];
  const url = pick(row, ['checkout_url', 'payment_url', 'link', 'url', 'purchase_url']);

  return {
    id: String(pick(row, ['id', 'slug'], fb.id)),
    name: String(pick(row, ['name_ar', 'title_ar', 'name', 'title'], fb.name)),
    image: String(pick(row, ['image', 'image_url', 'cover', 'thumbnail', 'photo'], fb.image)),
    duration: String(pick(row, ['duration', 'delivery', 'period'], fb.duration)),
    lessons: String(pick(row, ['lessons', 'pages', 'size', 'content'], fb.lessons)),
    description: String(pick(row, ['description', 'description_ar', 'summary'], fb.description)),
    includes: toList(pick(row, ['includes', 'features', 'items', 'benefits'])).length
      ? toList(pick(row, ['includes', 'features', 'items', 'benefits']))
      : fb.includes,
    popular: toBool(pick(row, ['popular', 'is_popular', 'featured', 'is_featured'], fb.popular)),
    checkoutUrl: url ? String(url) : null,
  };
}

function mapSettings(rows: Row[]): AcademySettings {
  if (!rows.length) return FALLBACK_SETTINGS;

  // شكل 1: جدول key / value
  const first = rows[0];
  const hasKeyValue =
    'key' in first || 'setting_key' in first || 'name' in first || 'slug' in first;
  const hasValue = 'value' in first || 'setting_value' in first || 'content' in first;

  let map: Record<string, string> = {};

  if (hasKeyValue && hasValue) {
    for (const r of rows) {
      const k = String(pick(r, ['key', 'setting_key', 'name', 'slug'], '') || '').toLowerCase();
      const v = pick(r, ['value', 'setting_value', 'content']);
      if (k && v !== undefined) map[k] = String(v);
    }
  } else {
    // شكل 2: صف واحد فيه كل الأعمدة
    map = Object.fromEntries(
      Object.entries(first).map(([k, v]) => [k.toLowerCase(), String(v ?? '')])
    );
  }

  const get = (keys: string[], fb: string) => {
    for (const k of keys) {
      const v = map[k];
      if (v) return v;
    }
    return fb;
  };

  const rawWhatsapp = get(
    ['whatsapp', 'whatsapp_number', 'whats_app', 'wa_number', 'phone_whatsapp'],
    FALLBACK_SETTINGS.whatsapp
  );

  return {
    whatsapp: rawWhatsapp.replace(/[^\d]/g, '') || FALLBACK_SETTINGS.whatsapp,
    phone: get(['phone', 'phone_number', 'mobile', 'tel'], FALLBACK_SETTINGS.phone),
    email: get(['email', 'contact_email', 'mail'], FALLBACK_SETTINGS.email),
    facebook: get(['facebook', 'facebook_url', 'fb', 'fb_url'], FALLBACK_SETTINGS.facebook),
    instagram: get(
      ['instagram', 'instagram_url', 'ig', 'ig_url'],
      FALLBACK_SETTINGS.instagram
    ),
    academyName: get(
      ['academy_name', 'name_ar', 'site_name', 'title', 'brand'],
      FALLBACK_SETTINGS.academyName
    ),
    location: get(['location', 'address', 'city', 'country'], FALLBACK_SETTINGS.location),
  };
}

/* ============================================================
 *  Hooks — تجيب من Supabase وترجع الاحتياطي لحد ما توصل
 * ============================================================ */

export function usePlans(): Plan[] {
  const [plans, setPlans] = useState<Plan[]>(FALLBACK_PLANS);

  useEffect(() => {
    let alive = true;
    safeSelect('services', {
      orderBy: ['sort_order', 'order', 'position', 'price'],
      onlyActive: true,
    }).then((rows) => {
      if (alive && rows.length) setPlans(rows.map(mapPlan));
    });
    return () => {
      alive = false;
    };
  }, []);

  return plans;
}

export function useDigitalProducts(): DigitalProduct[] {
  const [products, setProducts] = useState<DigitalProduct[]>(FALLBACK_PRODUCTS);

  useEffect(() => {
    let alive = true;
    safeSelect('products', {
      orderBy: ['sort_order', 'order', 'position'],
      onlyActive: true,
    }).then((rows) => {
      if (alive && rows.length) setProducts(rows.map(mapProduct));
    });
    return () => {
      alive = false;
    };
  }, []);

  return products;
}

let cachedSettings: AcademySettings | null = null;
let settingsPromise: Promise<AcademySettings> | null = null;
const settingsListeners = new Set<(s: AcademySettings) => void>();

/** يجيب الإعدادات مرة واحدة بس مهما اتنادت من كام كومبوننت */
export async function loadSettingsOnce(): Promise<AcademySettings> {
  if (cachedSettings) return cachedSettings;

  if (!settingsPromise) {
    settingsPromise = safeSelect('settings').then((rows) => {
      const mapped = rows.length ? mapSettings(rows) : FALLBACK_SETTINGS;
      cachedSettings = mapped;
      settingsListeners.forEach((fn) => fn(mapped));
      return mapped;
    });
  }

  return settingsPromise;
}

export function useAcademySettings(): AcademySettings {
  const [settings, setSettings] = useState<AcademySettings>(
    cachedSettings || FALLBACK_SETTINGS
  );

  useEffect(() => {
    let alive = true;

    if (cachedSettings) {
      setSettings(cachedSettings);
      return;
    }

    settingsListeners.add(setSettings);
    void loadSettingsOnce().then((s) => {
      if (alive) setSettings(s);
    });

    return () => {
      alive = false;
      settingsListeners.delete(setSettings);
    };
  }, []);

  return settings;
}

/* ============================================================
 *  إرسال الطلبات لجدول project_requests
 * ============================================================ */

export type RequestType = 'contact' | 'booking' | 'gift' | 'purchase';

export interface ProjectRequestInput {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
  type: RequestType;
  source?: string;
}

const TYPE_LABEL: Record<RequestType, string> = {
  contact: 'تواصل',
  booking: 'حجز حصة',
  gift: 'هدية مجانية',
  purchase: 'طلب شراء',
};

/** يكتشف مصدر الزائر (فيسبوك / إنستجرام / ...) */
export function detectSource(): string {
  if (typeof window === 'undefined') return 'مباشر';

  const hash = window.location.hash || '';
  const hashQuery = hash.includes('?') ? hash.slice(hash.indexOf('?')) : '';
  const params = new URLSearchParams(window.location.search || hashQuery);
  const utm = params.get('utm_source') || params.get('source');

  const map: Record<string, string> = {
    facebook: 'فيسبوك',
    fb: 'فيسبوك',
    instagram: 'إنستجرام',
    ig: 'إنستجرام',
    whatsapp: 'واتساب',
    tiktok: 'تيك توك',
    google: 'جوجل',
    youtube: 'يوتيوب',
  };

  if (utm) return map[utm.toLowerCase()] || utm;

  const ref = document.referrer || '';
  if (ref.includes('facebook')) return 'فيسبوك';
  if (ref.includes('instagram')) return 'إنستجرام';
  if (ref.includes('tiktok')) return 'تيك توك';
  if (ref.includes('google')) return 'جوجل';
  if (ref.includes('youtube')) return 'يوتيوب';
  if (ref.includes('wa.me') || ref.includes('whatsapp')) return 'واتساب';

  return 'الموقع مباشرة';
}

/** يحوّل الرقم لصيغة دولية */
export function normalizePhone(raw: string): string {
  let p = (raw || '').replace(/[^\d+]/g, '');
  if (p.startsWith('+')) p = p.slice(1);
  if (p.startsWith('00')) p = p.slice(2);
  if (p.startsWith('0')) p = `20${p.slice(1)}`;
  return p;
}

export function isValidPhone(raw: string): boolean {
  const p = normalizePhone(raw);
  return p.length >= 10 && p.length <= 15;
}

/**
 * يسجّل طلب جديد في جدول project_requests.
 * بيبعت أكبر عدد من الأعمدة، والدالة بتتكيّف تلقائياً
 * مع الأعمدة الموجودة فعلاً في جدولك.
 */
export async function submitRequest(input: ProjectRequestInput): Promise<boolean> {
  const now = new Date().toISOString();
  const label = TYPE_LABEL[input.type];

  return safeInsert('project_requests', {
    name: input.name?.trim(),
    full_name: input.name?.trim(),
    client_name: input.name?.trim(),

    phone: input.phone ? normalizePhone(input.phone) : undefined,
    phone_number: input.phone ? normalizePhone(input.phone) : undefined,
    whatsapp: input.phone ? normalizePhone(input.phone) : undefined,

    email: input.email,
    message: input.message,
    description: input.message,
    notes: input.message,

    request_type: label,
    type: label,
    category: label,
    service: label,

    source: input.source || detectSource(),
    status: 'جديد',
    created_at: now,
  });
}
