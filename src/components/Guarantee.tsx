import { motion } from 'framer-motion';
import { ShieldCheck, Undo2, HeartHandshake } from 'lucide-react';

export default function Guarantee() {
  const points = [
    {
      icon: ShieldCheck,
      title: 'ضمان الأمان 100%',
      description: 'كل حصة تحت إشراف كوتش سارة شخصياً، ومعدات آمنة تماماً لكل الأعمار',
    },
    {
      icon: Undo2,
      title: 'ضمان استرجاع الفلوس',
      description: 'مش عاجبك المنتج الرقمي؟ استرجعي فلوسك من غير أي أسئلة',
    },
    {
      icon: HeartHandshake,
      title: 'التزام حقيقي بطفلك',
      description: 'متابعة شخصية وتواصل مستمر معاكِ لحد ما تشوفي نتيجة فعلية',
    },
  ];

  return (
    <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-onyx-800 border-y border-gold-500/10" style={{ direction: 'rtl' }}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="flex flex-col items-center text-center gap-3"
            >
              <div className="w-14 h-14 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center">
                <point.icon className="w-6 h-6 text-gold-500" />
              </div>
              <h3 className="text-white font-bold">{point.title}</h3>
              <p className="text-onyx-100/60 text-sm leading-relaxed max-w-xs">{point.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
