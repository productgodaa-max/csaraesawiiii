import { motion } from 'framer-motion';
import { Check, Zap, Gift, Sparkles } from 'lucide-react';
import { usePlans, submitRequest } from '../lib/content';

export default function Pricing() {
  // البيانات بتيجي من جدول services في Supabase
  const plans = usePlans();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

  return (
    <section id="pricing" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-onyx-800" style={{ direction: 'rtl' }}>
      <div className="max-w-6xl mx-auto">
        {/* Mission statement - sells the whole idea */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <div className="relative glass rounded-2xl p-8 md:p-10 border-gold-500/30">
            <div className="text-5xl text-gold-500/20 font-display absolute top-3 right-6 select-none">"</div>
            <p className="text-lg md:text-xl text-onyx-100/90 leading-relaxed relative z-10">
              في <span className="text-gold-gradient font-bold">أكاديمية سارة</span>، هدفنا ليس فقط تعليم الطفل الجمباز، بل بناء الثقة بالنفس، وتحسين المرونة والتوازن، وتنمية الانضباط واللياقة في بيئة آمنة وممتعة تناسب كل مستوى.
            </p>
          </div>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
            اختاري الباقة <span className="text-gold-gradient">اللي تناسبك</span>
          </h2>
          <p className="text-onyx-100/70">3 باقات مرنة تناسب كل احتياج وميزانية</p>
          <div className="divider-gold w-20 mx-auto mt-4" />
        </motion.div>

        {/* Pricing cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-start"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id || index}
              variants={itemVariants}
              whileHover={plan.highlighted ? { y: -10, scale: 1.02 } : { y: -6 }}
              className={`relative rounded-3xl p-7 md:p-8 transition-all duration-300 glass flex flex-col h-full ${
                plan.highlighted ? 'border-2 border-gold-500/60 shadow-2xl shadow-gold-500/10' : ''
              }`}
            >
              {plan.highlighted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="absolute -top-4 left-0 right-0 flex justify-center"
                >
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-gold-300 to-gold-600 text-onyx-900 font-bold text-sm shadow-lg">
                    <Zap className="w-4 h-4" />
                    الأفضل قيمة
                  </div>
                </motion.div>
              )}

              {/* Header */}
              <div className="text-center mb-5">
                <div className="text-3xl mb-2">{plan.emoji}</div>
                <h3 className="text-xl font-bold text-white mb-1">{plan.nameAr}</h3>
                <div className="flex items-baseline justify-center gap-1 mt-3">
                  <span className="text-4xl font-display font-bold text-gold-gradient">{plan.price}</span>
                  <span className="text-onyx-100/60 font-medium text-sm">ج.م / {plan.period}</span>
                </div>
              </div>

              {/* Schedule */}
              <div className="text-center mb-5 pb-5 border-b border-gold-500/10">
                <span className="inline-block text-xs text-gold-400 bg-gold-500/10 border border-gold-500/20 rounded-full px-3 py-1.5">
                  📅 {plan.schedule}
                </span>
              </div>

              {/* For who */}
              <div className="mb-5">
                <div className="text-gold-500 text-xs font-bold mb-1.5 tracking-wide">مناسبة لمين؟</div>
                <p className="text-onyx-100/70 text-sm leading-relaxed">{plan.forWho}</p>
              </div>

              {/* Features */}
              <div className="mb-6 flex-1">
                {plan.featuresIntro && (
                  <div className="text-onyx-100/60 text-xs font-semibold mb-3">{plan.featuresIntro}</div>
                )}
                <div className="space-y-2.5">
                  {plan.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-gold-500 flex-shrink-0 mt-0.5" />
                      <span className="text-onyx-100/80 text-sm leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Expected result */}
              <div className="mb-6 rounded-xl bg-gold-500/5 border border-gold-500/20 p-4">
                <div className="text-gold-400 text-xs font-bold mb-1.5 flex items-center gap-1.5">
                  🎯 النتيجة المتوقعة
                </div>
                <p className="text-onyx-100/75 text-xs leading-relaxed">{plan.result}</p>
              </div>

              {/* CTA */}
              <motion.a
                href={plan.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  // تسجيل نية الاشتراك في project_requests
                  void submitRequest({
                    message: `طلب اشتراك في ${plan.nameAr} — ${plan.price} ج.م / ${plan.period}`,
                    type: 'purchase',
                  });
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3 rounded-full font-bold text-center block transition-all duration-300 ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-gold-300 to-gold-600 text-onyx-900 shadow-lg shadow-gold-500/25'
                    : 'border border-gold-500/40 text-gold-400 hover:bg-gold-500/10'
                }`}
              >
                {plan.cta}
              </motion.a>
            </motion.div>
          ))}
        </motion.div>

        {/* Gift for new subscribers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-14 max-w-3xl mx-auto"
        >
          <div className="relative rounded-2xl p-7 md:p-8 glass border-gold-500/40 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(203,186,43,0.1),_transparent_60%)]" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <Gift className="w-5 h-5 text-gold-500" />
                <h3 className="text-lg md:text-xl font-bold text-white">هدية لكل مشترك جديد</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-gold-500 flex-shrink-0 mt-0.5" />
                  <span className="text-onyx-100/80 text-sm leading-relaxed">
                    تقييم مجاني لمستوى الطفل قبل بدء الاشتراك لتحديد المجموعة المناسبة
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-gold-500 flex-shrink-0 mt-0.5" />
                  <span className="text-onyx-100/80 text-sm leading-relaxed">
                    إمكانية نقل الطفل إلى المستوى الأنسب خلال أول أسبوع إذا احتاج لذلك
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Help note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-10 text-center"
        >
          <p className="text-onyx-100/60 text-sm">
            💡 مش متأكدة أي باقة تختاري؟ كلميني على الواتس وأنا هساعدك تختاري الأنسب لطفلك
          </p>
        </motion.div>
      </div>
    </section>
  );
}
