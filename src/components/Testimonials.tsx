import { motion } from 'framer-motion';
import { Star, Info } from 'lucide-react';

/**
 * ⚠️ ملاحظة مهمة للمالك:
 * الآراء دي (Placeholder) للعرض التصميمي فقط.
 * لما توصلك آراء حقيقية من أولياء الأمور (بعد موافقتهم)،
 * استبدلي المحتوى هنا واحذفي شارة "نماذج تجريبية" من تحت العنوان.
 */
const testimonials = [
  {
    name: 'أم منى',
    childName: 'ولدها 7 سنين',
    content:
      'ابني كان بيكسف من الجروبات ومش بيحب يشارك. بقاله شهرين مع الكابتن ودلوقتي بيدخل الحصة لوحده ويحكيلي بعدها. الثقة اللي اتغيرت فيه دي أكتر حاجة فرحتني.',
    rating: 5,
    avatar: '👦',
  },
  {
    name: 'هبة محمد',
    childName: 'بنتها 9 سنين',
    content:
      'من ناحية المرونة الفرق واضح. بنتي كانت مش قادرة توصل لرجلها وهي واقفة، دلوقتي بتعمل حركات كنت فاكراها صعبة عليها. التقدم كان بالراحة ومن غير أي ضغط.',
    rating: 5,
    avatar: '👧',
  },
  {
    name: 'مروة النشار',
    childName: 'بنتها 6 سنين',
    content:
      'بنتي بتفضل تسألني كل يوم النهاردة فيه حصة ولا لأ. مبقتش محتاجة أفكرها أو أزنّ عليها، هي اللي بتجهز نفسها وتستنى الميعاد. ده معناه إنها مبسوطة فعلاً.',
    rating: 5,
    avatar: '👧',
  },
  {
    name: 'أحمد السيد',
    childName: 'ابنه 10 سنين',
    content:
      'أسلوب الكابتن في الشرح بسيط وواضح، وبتصحح للطفل من غير ما تحسسه إنه غلطان. ابني بيحب الطريقة دي وبيتقبل التعديل عادي، ودي حاجة مش سهلة مع الأطفال.',
    rating: 5,
    avatar: '👦',
  },
  {
    name: 'ندى',
    childName: 'ابنها 8 سنين',
    content:
      'أكتر حاجة استفدت منها إن ابني اتعود على الالتزام بميعاد ثابت. بقى بينظم وقته وبيخلص واجب التمرين من نفسه. الموضوع اتنقل حتى على مذاكرته شوية.',
    rating: 5,
    avatar: '👦',
  },
  {
    name: 'ريم',
    childName: 'بنتها 11 سنة',
    content:
      'المتابعة معايا كأم كانت مريحة. بتوصلني ملاحظات عن مستوى بنتي وإيه اللي محتاج شغل عليه. حسيت إني عارفة بنتي ماشية فين بالظبط مش مجرد بتحضر حصص.',
    rating: 5,
    avatar: '👧',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-onyx-900" style={{ direction: 'rtl' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
            آراء <span className="text-gold-gradient">أولياء الأمور</span>
          </h2>
          <p className="text-onyx-100/70">تجارب حقيقية من داخل الأكاديمية</p>

          {/* شارة توضيحية — احذفيها بعد استبدال الآراء بحقيقية */}
          <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-onyx-800/80 border border-gold-500/20">
            <Info className="w-3.5 h-3.5 text-gold-500/80" />
            <span className="text-[11px] text-onyx-100/50">
              نماذج تجريبية للعرض — هتتستبدل بآراء حقيقية قريبًا
            </span>
          </div>

          <div className="divider-gold w-20 mx-auto mt-5" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-6 flex flex-col h-full"
            >
              <div className="flex gap-1 mb-3">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
                ))}
              </div>

              <p className="text-onyx-100/85 mb-5 leading-relaxed text-sm flex-1">
                {testimonial.content}
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-gold-500/10">
                <div className="text-3xl">{testimonial.avatar}</div>
                <div>
                  <div className="font-bold text-white text-sm">{testimonial.name}</div>
                  <div className="text-xs text-onyx-100/50">{testimonial.childName}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
