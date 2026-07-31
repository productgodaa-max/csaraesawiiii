import { motion } from 'framer-motion';
import { Zap, Heart, Sparkles } from 'lucide-react';
import { useWhatsAppUrl, openWhatsApp } from '../utils/whatsapp';
import { useAcademySettings } from '../lib/content';

export default function CTA() {
  const settings = useAcademySettings();
  const whatsappUrl = useWhatsAppUrl();

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-onyx-900 relative overflow-hidden" style={{ direction: 'rtl' }}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(203,186,43,0.08),_transparent_65%)]" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, 50, 0], rotate: [0, 360] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-20 -right-20 w-64 h-64 bg-gold-500 rounded-full opacity-10 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -100, 0], y: [0, -50, 0], rotate: [0, -360] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-20 -left-20 w-64 h-64 bg-gold-600 rounded-full opacity-10 blur-3xl"
        />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          >
            <Zap className="w-4 h-4 text-gold-500" />
            <span className="text-sm font-semibold text-gold-400">
              فرصتك دلوقتي - حصة تجريبية مجانية
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight"
          >
            طفلك يستاهل يبقى <span className="text-gold-gradient">بطل</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl text-onyx-100/80 mb-10 leading-relaxed"
          >
            احجزي حصته المجانية دلوقتي - من غير أي التزام، وشوفي الفرق بنفسك من أول حصة
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12"
          >
            {[
              { icon: Sparkles, text: 'حصة كاملة 60 دقيقة' },
              { icon: Heart, text: 'كوتش معتمدة دولياً' },
              { icon: Zap, text: 'مكان آمن وممتع' },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                className="flex items-center justify-center gap-3 text-onyx-100"
              >
                <feature.icon className="w-6 h-6 text-gold-500 flex-shrink-0" />
                <span className="font-medium">{feature.text}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.a
              href={whatsappUrl}
              rel="noopener noreferrer"
              onClick={(e) => {
                e.preventDefault();
                openWhatsApp('عايزة أحجز حصة تجريبية مجانية لطفلي', { type: 'booking' });
              }}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-gold-300 via-gold-500 to-gold-600 text-onyx-900 font-bold shadow-xl shadow-gold-500/20 hover:shadow-2xl hover:shadow-gold-500/30 transition-all duration-300 text-lg w-full sm:w-auto"
            >
              احجزي الحصة المجانية
            </motion.a>

            <motion.a
              href={`tel:${settings.phone}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-onyx-300/30 text-onyx-100 font-bold hover:border-gold-500 hover:text-gold-400 transition-all duration-300 text-lg w-full sm:w-auto"
            >
              📞 اتصلي بينا
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
