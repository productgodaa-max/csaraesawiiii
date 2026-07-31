import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useWhatsAppUrl, openWhatsApp } from '../utils/whatsapp';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const whatsappUrl = useWhatsAppUrl();

  const faqs = [
    {
      question: 'كوتش سارة معتمدة بجد؟',
      answer: 'أيوه، معتمدة دولياً في تدريب الجمباز واليوجا والمرونة للأطفال، وعندها أكتر من 8 سنين خبرة، وبتشرف بنفسها على كل الحصص.',
    },
    {
      question: 'الحصص آمنة على طفلي؟',
      answer: 'طبعاً، الأمان أهم حاجة عندنا. بنستخدم أدوات عالية الجودة، وكل الحصص متصممة تطوّر المرونة بطريقة آمنة من غير إصابات.',
    },
    {
      question: 'لازم طفلي يبقى مرن قبل ما يبدأ؟',
      answer: 'أبداً! بنستقبل كل المستويات. بنبدأ من الصفر وبنطوّر طفلك بالتدريج بأسلوب آمن ومناسب لعمره.',
    },
    {
      question: 'هستلم المنتج الرقمي إزاي بعد الشراء؟',
      answer: 'بمجرد ما تدفعي، هتوصلك روابط التحميل أو موعد الاستشارة على الواتس أو الإيميل خلال دقايق.',
    },
    {
      question: 'أبدأ إزاي؟',
      answer: 'سهلة جداً - كلميني على الواتس وأنا هحجزلك حصة تجريبية مجانية على طول.',
    },
  ];

  return (
    <section id="faq" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-onyx-900" style={{ direction: 'rtl' }}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
            أسئلة <span className="text-gold-gradient">بتيجي في بالك</span>
          </h2>
          <p className="text-onyx-100/70">جاوبنا على أكتر الأسئلة اللي بتسألها الأمهات</p>
          <div className="divider-gold w-20 mx-auto mt-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="space-y-3"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
            >
              <button onClick={() => setOpenIndex(openIndex === index ? null : index)} className="w-full text-right">
                <div className="glass rounded-xl p-5 hover:border-gold-500/40 transition-all duration-300 flex items-center justify-between">
                  <motion.div animate={{ rotate: openIndex === index ? 180 : 0 }} transition={{ duration: 0.3 }}>
                    <ChevronDown className="w-5 h-5 text-gold-500" />
                  </motion.div>
                  <h3 className="text-base font-semibold text-white">{faq.question}</h3>
                </div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-5 bg-onyx-800/60 border border-t-0 border-gold-500/10 rounded-b-xl">
                      <p className="text-onyx-100/75 leading-relaxed text-sm">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-10 text-center"
        >
          <p className="text-onyx-100/60 text-sm mb-5">لسه عندك سؤال تاني؟ كلميني على الواتس</p>
          <motion.a
            href={whatsappUrl}
            rel="noopener noreferrer"
            onClick={(e) => {
              e.preventDefault();
              openWhatsApp('عندي سؤال عن الحصص', { type: 'contact' });
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-gold-300 to-gold-600 text-onyx-900 font-semibold shadow-lg transition-all duration-300"
          >
            كلميني دلوقتي
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
