import { motion } from 'framer-motion';
import { MessageCircle, CalendarCheck, Sparkles, TrendingUp } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: MessageCircle,
      title: 'كلمينا على الواتس',
      description: 'ابعتيلنا رسالة وقوليلنا عمر طفلك واهتمامه',
    },
    {
      icon: CalendarCheck,
      title: 'احجزي حصة مجانية',
      description: 'هنحدد ميعاد يناسبك وطفلك يجرّب من غير أي التزام',
    },
    {
      icon: Sparkles,
      title: 'ابدأي رحلة التدريب',
      description: 'اختاري الباقة المناسبة وابدأي مع كوتش سارة',
    },
    {
      icon: TrendingUp,
      title: 'شوفي النتيجة بنفسك',
      description: 'متابعة مستمرة وتقدّم واضح كل أسبوع',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-onyx-900" style={{ direction: 'rtl' }}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
            إزاي <span className="text-gold-gradient">تبدئي؟</span>
          </h2>
          <p className="text-onyx-100/70">4 خطوات بسيطة وطفلك يبدأ رحلته</p>
          <div className="divider-gold w-20 mx-auto mt-4" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 relative"
        >
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-8 right-[12%] left-[12%] h-px bg-gradient-to-l from-gold-500/40 via-gold-500/20 to-gold-500/40" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="relative z-10 w-16 h-16 rounded-full bg-onyx-800 border-2 border-gold-500/50 flex items-center justify-center mb-4 shadow-lg shadow-gold-500/5">
                <step.icon className="w-7 h-7 text-gold-500" />
                <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-r from-gold-300 to-gold-600 text-onyx-900 text-xs font-bold flex items-center justify-center">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-white font-bold mb-2">{step.title}</h3>
              <p className="text-onyx-100/60 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
