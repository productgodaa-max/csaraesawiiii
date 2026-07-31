import { motion } from 'framer-motion';
import { Award, Medal, Users, Star } from 'lucide-react';
import { useWhatsAppUrl, openWhatsApp } from '../utils/whatsapp';

export default function AboutCoach() {
  const whatsappUrl = useWhatsAppUrl();

  const credentials = [
    { icon: Medal, text: 'شهادات دولية معتمدة في الجمباز واليوجا' },
    { icon: Award, text: '8 سنين خبرة في تدريب الأطفال' },
    { icon: Users, text: 'أكتر من 500 طفل اتدرّبوا على إيدها' },
    { icon: Star, text: 'تقييم 5.0 من كل الأمهات' },
  ];

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-onyx-800" style={{ direction: 'rtl' }}>
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center order-1 md:order-2"
          >
            <div className="relative">
              <img
                src="/logo.png"
                alt="كوتش سارة العيسوي"
                className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-2 border-gold-500/40 shadow-2xl shadow-gold-500/10"
              />
              <div className="absolute -bottom-3 -right-3 bg-gradient-to-r from-gold-300 to-gold-600 text-onyx-900 rounded-full px-5 py-2 font-bold text-sm shadow-lg">
                8+ سنين خبرة
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-5">
              <span className="text-sm font-semibold text-gold-400">مين كوتش سارة؟</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-5 leading-tight">
              مش بس مدربة... <span className="text-gold-gradient">دي شريكة نجاح طفلك</span>
            </h2>
            <p className="text-onyx-100/75 leading-relaxed mb-8">
              كوتش سارة العيسوي متخصصة في تدريب الجمباز والمرونة للأطفال من سن 4 سنين، معتمدة دولياً، وشغّالة بشغف حقيقي مع كل طفل وكأنه ابنها. هدفها مش بس تعلّم طفلك حركات، هدفها تبني فيه ثقة وقوة هتفرق معاه طول عمره.
            </p>

            <div className="space-y-4 mb-8">
              {credentials.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-4 h-4 text-gold-500" />
                  </div>
                  <span className="text-onyx-100/85 text-sm">{item.text}</span>
                </motion.div>
              ))}
            </div>

            <motion.a
              href={whatsappUrl}
              rel="noopener noreferrer"
              onClick={(e) => {
                e.preventDefault();
                openWhatsApp('عايزة أعرف أكتر عن الكوتش سارة', { type: 'contact' });
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-gold-300 to-gold-600 text-onyx-900 font-bold shadow-lg shadow-gold-500/20 transition-all duration-300"
            >
              اتكلمي معايا مباشرة
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
