import { motion } from 'framer-motion';
import { Dumbbell, Scale, Sparkles, Shield, Target } from 'lucide-react';

export default function Features() {
  const values = [
    { icon: Dumbbell, title: 'قوة' },
    { icon: Scale, title: 'توازن' },
    { icon: Sparkles, title: 'مرونة' },
    { icon: Shield, title: 'ثقة' },
    { icon: Target, title: 'انضباط' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="programs" className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-onyx-900 border-y border-gold-500/10" style={{ direction: 'rtl' }}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
            القيم اللي <span className="text-gold-gradient">بنبنيها في طفلك</span>
          </h2>
          <p className="text-onyx-100/60">
            5 قيم بنركّز عليهم في كل حصة تدريب
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-wrap justify-center gap-6 md:gap-10"
        >
          {values.map((value, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -6, scale: 1.05 }}
              className="flex flex-col items-center gap-3 w-28"
            >
              <div className="w-16 h-16 rounded-full border border-gold-500/40 flex items-center justify-center text-gold-500 glass">
                <value.icon className="w-7 h-7" />
              </div>
              <span className="text-onyx-100 font-semibold text-sm">{value.title}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
