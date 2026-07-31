import { motion } from 'framer-motion';
import { Star, Award, Users } from 'lucide-react';

export default function SocialProof() {
  const stats = [
    { icon: Users, number: '500+', label: 'طفل تدرّبوا معانا' },
    { icon: Award, number: '8 سنين', label: 'خبرة معتمدة' },
    { icon: Star, number: '5.0/5', label: 'تقييم الأمهات' },
  ];

  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8 bg-onyx-900" style={{ direction: 'rtl' }}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center items-center gap-x-10 gap-y-6"
        >
          {stats.map((stat, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-300 to-gold-600 text-onyx-900 flex items-center justify-center flex-shrink-0">
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-lg font-display font-bold text-white leading-none">{stat.number}</div>
                <div className="text-xs text-onyx-100/60">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
