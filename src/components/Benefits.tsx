import { motion } from 'framer-motion';
import { useWhatsAppUrl, openWhatsApp } from '../utils/whatsapp';

export default function Benefits() {
  const whatsappUrl = useWhatsAppUrl();

  const benefits = [
    {
      title: 'قوة ومرونة حقيقية',
      description: 'طفلك هيبقى أقوى وأمرن في وقت قصير - وهتلاحظي الفرق من أول شهر',
      icon: '💪',
    },
    {
      title: 'ثقة في نفسه تفرق',
      description: 'هتلاقيه بيقولك بفخر: "أنا قدرت!" - وده اللي كل أم بتحلم بيه',
      icon: '🌟',
    },
    {
      title: 'هدوء وتركيز أكتر',
      description: 'طاقته هتتصرف صح، وهيبقى أهدى في البيت ومركّز أكتر في مذاكرته',
      icon: '🧠',
    },
  ];

  return (
    <section id="benefits" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-onyx-800" style={{ direction: 'rtl' }}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
            طفلك <span className="text-gold-gradient">هيكسب إيه؟</span>
          </h2>
          <p className="text-onyx-100/70 max-w-xl mx-auto">
            مش مجرد حصص رياضة... ده استثمار في مستقبل طفلك
          </p>
          <div className="divider-gold w-20 mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-8 text-center"
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
              <p className="text-onyx-100/70 text-sm leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-12 text-center"
        >
          <motion.a
            href={whatsappUrl}
            rel="noopener noreferrer"
            onClick={(e) => {
              e.preventDefault();
              openWhatsApp('عايزة أبدأ رحلة طفلي مع كوتش سارة', { type: 'booking' });
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-gold-300 via-gold-500 to-gold-600 text-onyx-900 font-bold shadow-lg shadow-gold-500/20 hover:shadow-xl transition-all duration-300 text-lg"
          >
            ابدأي رحلة طفلك دلوقتي
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
