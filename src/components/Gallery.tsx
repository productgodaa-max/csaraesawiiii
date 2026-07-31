import { motion } from 'framer-motion';

const images = [
  {
    src: 'https://images.pexels.com/photos/6572607/pexels-photo-6572607.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600',
    caption: 'التوازن على العارضة',
    span: 'md:row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/5063278/pexels-photo-5063278.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800',
    caption: 'تمارين المرونة',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/7186287/pexels-photo-7186287.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800',
    caption: 'الجمباز الإيقاعي',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/7201562/pexels-photo-7201562.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800',
    caption: 'تدريب القوة',
    span: 'md:col-span-2',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.7 } },
};

export default function Gallery() {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-onyx-800" style={{ direction: 'rtl' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
            من داخل <span className="text-gold-gradient">حصصنا</span>
          </h2>
          <p className="text-onyx-100/70 max-w-xl mx-auto">
            شوفي بنفسك... أطفال بيتعلموا، بيلعبوا، وبيبنوا ثقتهم بنفسهم
          </p>
          <div className="divider-gold w-20 mx-auto mt-5" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 md:gap-5 md:h-[520px]"
        >
          {images.map((img, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className={`relative h-64 sm:h-72 md:h-auto rounded-2xl overflow-hidden group border border-gold-500/20 shadow-lg ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.caption}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-onyx-900/95 via-onyx-900/30 to-transparent" />
              {/* Gold accent overlay */}
              <div className="absolute inset-0 bg-gold-500/0 group-hover:bg-gold-500/10 transition-colors duration-500" />
              {/* Caption */}
              <div className="absolute bottom-0 right-0 left-0 p-5">
                <div className="text-gold-400 text-xs font-semibold tracking-widest uppercase mb-1 opacity-80">Sara Academy</div>
                <div className="text-white font-bold text-lg drop-shadow-lg">{img.caption}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
