import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Check, Home, Loader2, ShieldCheck, Zap, Sparkles } from 'lucide-react';
import { submitRequest, isValidPhone, normalizePhone } from '../lib/content';
import { getWhatsAppNumber } from '../utils/whatsapp';

const GIFT_NAME = 'كتاب 10 تمارين مرونة للأطفال في المنزل';
const SUBMITTED_KEY = 'sara_gift_submitted';

const benefits = [
  {
    icon: Zap,
    title: '10 تمارين جاهزة',
    desc: 'تمارين بسيطة تعمليها مع طفلك في البيت من غير أي أدوات، كل تمرين بصورة وشرح واضح.',
  },
  {
    icon: ShieldCheck,
    title: 'آمنة ومجرّبة',
    desc: 'كل التمارين متصممة من كوتش معتمدة، مناسبة للأطفال من 4 سنين وآمنة تماماً عليهم.',
  },
  {
    icon: Sparkles,
    title: 'نتيجة من أول أسبوعين',
    desc: 'لو التزمتي بالجدول اللي جوه الكتاب هتلاحظي فرق حقيقي في مرونة طفلك وثقته بنفسه.',
  },
];

export default function LeadMagnet() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [isReturning, setIsReturning] = useState(false);

  const validate = () => {
    const e: { name?: string; phone?: string } = {};
    if (name.trim().length < 2) e.name = 'اكتبي اسمك من فضلك';
    if (!isValidPhone(phone)) e.phone = 'اكتبي رقم واتساب صحيح';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const cleanPhone = normalizePhone(phone);

      // هل الرقم اتسجل قبل كده؟
      let previous: string[] = [];
      try {
        previous = JSON.parse(localStorage.getItem(SUBMITTED_KEY) || '[]');
      } catch {
        previous = [];
      }
      const alreadySent = previous.includes(cleanPhone);
      setIsReturning(alreadySent);

      // تسجيل الطلب في جدول project_requests
      if (!alreadySent) {
        await submitRequest({
          name: name.trim(),
          phone: cleanPhone,
          message: `طلب الهدية المجانية: ${GIFT_NAME}`,
          type: 'gift',
        });

        try {
          localStorage.setItem(SUBMITTED_KEY, JSON.stringify([...previous, cleanPhone]));
        } catch {
          /* ignore */
        }
      }

      // فتح واتساب برسالة جاهزة
      const msg = encodeURIComponent(
        `السلام عليكم كوتش سارة 🌸\n` +
          `أنا ${name.trim()}\n` +
          `عايزة أستلم الهدية المجانية: ${GIFT_NAME}\n` +
          `رقمي: ${cleanPhone}`
      );
      window.open(`https://wa.me/${getWhatsAppNumber()}?text=${msg}`, '_blank');

      setDone(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-onyx-900 text-white" style={{ direction: 'rtl' }}>
      {/* Top bar */}
      <div className="border-b border-gold-500/10 bg-onyx-900/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="أكاديمية سارة العيسوي"
              className="w-10 h-10 rounded-full object-cover border border-gold-500/40"
            />
            <div>
              <div className="font-display font-bold text-gold-gradient text-sm">أكاديمية سارة العيسوي</div>
              <div className="text-[10px] text-onyx-100/50 tracking-widest uppercase">Sara Al-Essawy</div>
            </div>
          </div>
          <a
            href="#/"
            className="flex items-center gap-1.5 text-xs text-onyx-100/60 hover:text-gold-500 transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            الرئيسية
          </a>
        </div>
      </div>

      {/* Ambient glow */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(203,186,43,0.12),_transparent_60%)] pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* ==================== الشمال: المحتوى ==================== */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-gold-500/30 mb-6">
                <Gift className="w-4 h-4 text-gold-500" />
                <span className="text-sm font-semibold text-gold-400">هدية مجانية 100%</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-5">
                حمّلي دليل{' '}
                <span className="text-gold-gradient">10 تمارين مرونة</span>{' '}
                لطفلك في البيت — مجاناً
              </h1>

              <p className="text-onyx-100/75 text-base md:text-lg leading-relaxed mb-8">
                دليل عملي مختصر من كوتش سارة، تقدري تبدأي بيه مع طفلك النهاردة في البيت
                من غير أدوات ومن غير خبرة سابقة.
              </p>

              {/* 3 فوائد */}
              <div className="space-y-4 mb-10">
                {benefits.map((b, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.12, duration: 0.5 }}
                    className="flex gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                      <b.icon className="w-5 h-5 text-gold-500" />
                    </div>
                    <div>
                      <div className="font-bold text-white mb-0.5">{b.title}</div>
                      <p className="text-onyx-100/65 text-sm leading-relaxed">{b.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* صورة الهدية */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.7 }}
                className="rounded-2xl overflow-hidden border border-gold-500/25 shadow-2xl shadow-gold-500/5 lg:hidden"
              >
                <img src="/products/free-gift.jpg" alt={GIFT_NAME} className="w-full h-56 object-cover" />
              </motion.div>
            </motion.div>

            {/* ==================== اليمين: الصورة + الفورم ==================== */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="lg:sticky lg:top-24"
            >
              {/* صورة الهدية — ديسكتوب */}
              <div className="hidden lg:block rounded-2xl overflow-hidden border border-gold-500/25 shadow-2xl shadow-gold-500/10 mb-6">
                <img src="/products/free-gift.jpg" alt={GIFT_NAME} className="w-full h-60 object-cover" />
              </div>

              <div className="glass rounded-3xl p-7 md:p-8 border-gold-500/35 shadow-2xl shadow-black/40">
                <AnimatePresence mode="wait">
                  {!done ? (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, y: -10 }}
                      onSubmit={handleSubmit}
                      noValidate
                    >
                      <h2 className="font-display text-2xl font-bold text-white mb-2">
                        استلمي الهدية دلوقتي
                      </h2>
                      <p className="text-onyx-100/60 text-sm mb-6">
                        اكتبي بياناتك والدليل هيوصلك على الواتساب فوراً
                      </p>

                      {/* الاسم */}
                      <div className="mb-4">
                        <label htmlFor="lead-name" className="block text-sm font-medium text-onyx-100/80 mb-2">
                          الاسم
                        </label>
                        <input
                          id="lead-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="اكتبي اسمك"
                          aria-invalid={!!errors.name}
                          className={`w-full px-4 py-3 rounded-xl bg-onyx-900/70 border text-white placeholder-onyx-100/35 focus:outline-none focus:ring-2 focus:ring-gold-500/60 transition ${
                            errors.name ? 'border-red-500/60' : 'border-gold-500/25'
                          }`}
                        />
                        {errors.name && <p className="text-red-400 text-xs mt-1.5">{errors.name}</p>}
                      </div>

                      {/* الرقم */}
                      <div className="mb-6">
                        <label htmlFor="lead-phone" className="block text-sm font-medium text-onyx-100/80 mb-2">
                          رقم الواتساب
                        </label>
                        <input
                          id="lead-phone"
                          type="tel"
                          inputMode="tel"
                          dir="ltr"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="01xxxxxxxxx"
                          aria-invalid={!!errors.phone}
                          className={`w-full px-4 py-3 rounded-xl bg-onyx-900/70 border text-white placeholder-onyx-100/35 text-left focus:outline-none focus:ring-2 focus:ring-gold-500/60 transition ${
                            errors.phone ? 'border-red-500/60' : 'border-gold-500/25'
                          }`}
                        />
                        {errors.phone && <p className="text-red-400 text-xs mt-1.5">{errors.phone}</p>}
                      </div>

                      <motion.button
                        type="submit"
                        disabled={loading}
                        whileHover={{ scale: loading ? 1 : 1.03 }}
                        whileTap={{ scale: loading ? 1 : 0.98 }}
                        className="w-full py-4 rounded-full font-bold text-onyx-900 bg-gradient-to-r from-gold-300 via-gold-500 to-gold-600 shadow-lg shadow-gold-500/25 disabled:opacity-60 flex items-center justify-center gap-2 transition-all"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            جاري الإرسال...
                          </>
                        ) : (
                          'احصل عليها الآن'
                        )}
                      </motion.button>

                      <p className="text-center text-[11px] text-onyx-100/40 mt-4 leading-relaxed">
                        🔒 بياناتك في أمان ومش هتتشارك مع حد. مفيش رسايل مزعجة.
                      </p>
                    </motion.form>
                  ) : (
                    /* ============ شاشة النجاح ============ */
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-4"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', delay: 0.1 }}
                        className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-300 to-gold-600 flex items-center justify-center mx-auto mb-5"
                      >
                        <Check className="w-8 h-8 text-onyx-900" strokeWidth={3} />
                      </motion.div>

                      <h2 className="font-display text-2xl font-bold text-white mb-3">
                        {isReturning
                          ? `أهلاً بيكي تاني يا ${name.trim().split(' ')[0]} 👋`
                          : `تمام يا ${name.trim().split(' ')[0]} 🎉`}
                      </h2>
                      <p className="text-onyx-100/70 text-sm leading-relaxed mb-7">
                        {isReturning
                          ? 'رقمك مسجل عندنا بالفعل — فتحنالك الواتساب عشان تكلمي كوتش سارة على طول.'
                          : 'فتحنالك محادثة واتساب مع كوتش سارة — ابعتي الرسالة الجاهزة والدليل هيوصلك على طول.'}
                      </p>

                      <a
                        href={`https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(
                          `السلام عليكم كوتش سارة 🌸\nأنا ${name.trim()}\nعايزة أستلم الهدية المجانية: ${GIFT_NAME}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full py-3.5 rounded-full font-bold text-onyx-900 bg-gradient-to-r from-gold-300 to-gold-600 shadow-lg mb-3"
                      >
                        فتح الواتساب تاني
                      </a>

                      <a
                        href="#/"
                        className="block w-full py-3 rounded-full font-semibold text-gold-400 border border-gold-500/40 hover:bg-gold-500/10 transition"
                      >
                        ارجعي للموقع
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Trust strip */}
              <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[11px] text-onyx-100/45">
                <span>✅ مجاني تماماً</span>
                <span>✅ يوصلك فوراً</span>
                <span>✅ من كوتش معتمدة</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
