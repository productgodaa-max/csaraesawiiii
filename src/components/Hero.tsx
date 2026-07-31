import { motion } from 'framer-motion';
import { ArrowLeft, Medal } from 'lucide-react';
import { useWhatsAppUrl, openWhatsApp } from '../utils/whatsapp';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function Hero() {
  const whatsappUrl = useWhatsAppUrl();

  return (
    <section className="min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden relative bg-onyx-800" style={{ direction: 'rtl' }}>
      {/* Background texture */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(203,186,43,0.1),_transparent_60%)]" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, -100, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-gold-500 rounded-full opacity-10 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -100, 0], y: [0, 100, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gold-600 rounded-full opacity-10 blur-3xl"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-3xl mx-auto relative z-10 text-center"
      >
        {/* Logo */}
        <motion.div variants={itemVariants} className="flex justify-center mb-8">
          <img
            src="/logo.png"
            alt="أكاديمية سارة العيسوي للجمباز"
            className="w-36 h-36 md:w-44 md:h-44 object-cover rounded-full border border-gold-500/30 shadow-lg shadow-gold-500/10 animate-float"
          />
        </motion.div>

        {/* Badge */}
        <motion.div variants={itemVariants} className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-gold-500/30">
            <Medal className="w-4 h-4 text-gold-500" />
            <span className="text-sm font-semibold text-gold-400">
              أكاديمية الجمباز الاحترافية للأطفال
            </span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          variants={itemVariants}
          className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
        >
          <span className="text-white">احنا مش بس بنعلّم حركات...</span>
          <br />
          <span className="text-gold-gradient">احنا بنبني أبطال المستقبل</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl text-onyx-100/80 mb-10 leading-relaxed max-w-xl mx-auto"
        >
          حصص جمباز ومرونة لبنتك وابنك، مع كوتش سارة معتمدة دولياً - جرّبي أول حصة مجاناً وشوفي الفرق بنفسك
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <motion.a
            href={whatsappUrl}
            rel="noopener noreferrer"
            onClick={(e) => {
              e.preventDefault();
              openWhatsApp('عايزة أحجز حصة تجريبية مجانية', { type: 'booking' });
            }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-gold-300 via-gold-500 to-gold-600 text-onyx-900 font-bold shadow-xl shadow-gold-500/20 hover:shadow-2xl hover:shadow-gold-500/30 transition-all duration-300 text-lg"
          >
            احجزي حصتك المجانية
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
          </motion.a>

          <motion.a
            href="#/gift"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 rounded-full border-2 border-gold-500/50 text-gold-400 font-bold hover:bg-gold-500/10 transition-colors duration-300 text-lg"
          >
            🎁 حمّلي الهدية المجانية
          </motion.a>
        </motion.div>

        {/* Trust strip */}
        <motion.div
          variants={itemVariants}
          className="mt-14 flex flex-wrap justify-center items-center gap-x-8 gap-y-3 text-sm text-onyx-100/60"
        >
          <span>⭐ كوتش معتمدة دولياً</span>
          <span className="hidden sm:inline">•</span>
          <span>🛡️ مكان آمن 100%</span>
          <span className="hidden sm:inline">•</span>
          <span>🏆 8 سنين خبرة</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
