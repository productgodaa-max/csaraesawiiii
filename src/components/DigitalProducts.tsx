import { motion } from 'framer-motion';
import { Download, Award } from 'lucide-react';
import { useWhatsAppUrl, openWhatsApp } from '../utils/whatsapp';
import { useDigitalProducts, submitRequest } from '../lib/content';

export default function DigitalProducts() {
  // البيانات بتيجي من جدول products في Supabase
  const digitalProducts = useDigitalProducts();
  const whatsappUrl = useWhatsAppUrl();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

  return (
    <section id="products" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-onyx-900" style={{ direction: 'rtl' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Download className="w-4 h-4 text-gold-500" />
            <span className="text-sm font-semibold text-gold-400">
              تحميل فوري بعد الدفع
            </span>
          </div>

          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
            المكتبة <span className="text-gold-gradient">الرقمية</span>
          </h2>
          <p className="text-lg text-onyx-100/70 max-w-xl mx-auto">
            كتب وبرامج تمارين واستشارات - جاهزين تبدأي مع طفلك في البيت دلوقتي
          </p>
          <div className="divider-gold w-20 mx-auto mt-5" />
        </motion.div>

        {/* Products Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {digitalProducts.map((product, index) => (
            <motion.div
              key={product.id || index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className={`relative rounded-2xl overflow-hidden transition-all duration-300 group glass flex flex-col ${
                product.popular ? 'border-gold-500/60 shadow-xl shadow-gold-500/10' : ''
              }`}
            >
              {/* Popular Badge */}
              {product.popular && (
                <div className="absolute top-4 right-4 z-10">
                  <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-gold-300 to-gold-600 text-onyx-900 font-bold text-xs shadow-lg">
                    ⭐ الأكثر طلباً
                  </div>
                </div>
              )}

              {/* Product Image */}
              <div className="relative w-full h-48 overflow-hidden bg-onyx-800">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-onyx-900 via-transparent to-transparent" />
              </div>

              <div className="p-6 flex flex-col flex-1">
                {/* Product Name */}
                <h3 className="text-lg font-bold text-white mb-2">{product.name}</h3>

                {/* Description */}
                <p className="text-onyx-100/70 text-sm mb-4 leading-relaxed">{product.description}</p>

                {/* Info Row */}
                <div className="mb-4 flex gap-4 text-xs text-onyx-100/50">
                  <span>⏱ {product.duration}</span>
                  <span>📦 {product.lessons}</span>
                </div>

                {/* Features */}
                <div className="mb-6 pb-6 border-b border-gold-500/10 space-y-2 flex-1">
                  {product.includes.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-center gap-2 text-xs text-onyx-100/70">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Buy Button */}
                {product.checkoutUrl ? (
                  <motion.a
                    href={product.checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      void submitRequest({
                        message: `طلب شراء منتج رقمي: ${product.name}`,
                        type: 'purchase',
                      });
                    }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 rounded-lg font-bold text-center block transition-all duration-300 bg-gradient-to-r from-gold-300 to-gold-600 text-onyx-900 hover:shadow-lg hover:shadow-gold-500/30"
                  >
                    اشتريه دلوقتي
                  </motion.a>
                ) : (
                  <motion.a
                    href={whatsappUrl}
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.preventDefault();
                      openWhatsApp(`عايزة اشترك في: ${product.name}`, { type: 'purchase' });
                    }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 rounded-lg font-bold text-center block transition-all duration-300 border border-gold-500/50 text-gold-400 hover:bg-gold-500/10"
                  >
                    اشتريه دلوقتي
                  </motion.a>
                )}

                {/* Info */}
                <div className="mt-4 pt-4 border-t border-gold-500/10 flex items-center justify-center gap-4 text-xs text-onyx-100/50">
                  <div className="flex items-center gap-1">
                    <Download className="w-3 h-3" />
                    تحميل فوري
                  </div>
                  <div className="flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    ضمان استرجاع
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
