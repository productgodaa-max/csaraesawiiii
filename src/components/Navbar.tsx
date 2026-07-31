import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { useWhatsAppUrl, openWhatsApp } from '../utils/whatsapp';
import { useAcademySettings } from '../lib/content';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const settings = useAcademySettings();
  const whatsappUrl = useWhatsAppUrl();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'قيمنا', href: '#programs' },
    { label: 'الفوائد', href: '#benefits' },
    { label: 'المكتبة الرقمية', href: '#products' },
    { label: 'الأسعار', href: '#pricing' },
    { label: '🎁 هدية مجانية', href: '#/gift' },
  ];

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'glass shadow-lg shadow-black/40' : 'bg-transparent'
      }`}
      style={{ direction: 'rtl' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3"
          >
            <div className="w-11 h-11 md:w-14 md:h-14 flex items-center justify-center rounded-full overflow-hidden border border-gold-500/40">
              <img src="/logo.png" alt="أكاديمية سارة العيسوي" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="text-base md:text-lg font-display font-bold text-gold-gradient leading-tight">
                أكاديمية سارة العيسوي
              </span>
              <span className="text-[10px] md:text-xs text-gold-500 font-medium tracking-[0.2em] uppercase">
                Sara Al-Essawy Academy
              </span>
            </div>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-onyx-100 hover:text-gold-500 font-medium transition-colors duration-300 text-sm lg:text-base"
              >
                {item.label}
              </motion.a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden sm:flex items-center gap-2">
            <motion.a
              href={`tel:${settings.phone}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-full border border-gold-500/50 text-gold-500 hover:bg-gold-500/10 transition-colors duration-300"
              aria-label="اتصلي بنا"
            >
              <Phone className="w-4 h-4 md:w-5 md:h-5" />
            </motion.a>
            <motion.a
              href={whatsappUrl}
              rel="noopener noreferrer"
              onClick={(e) => {
                e.preventDefault();
                openWhatsApp('عايزة أحجز حصة لطفلي', { type: 'booking' });
              }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 md:px-6 py-2.5 md:py-3 rounded-full bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 text-onyx-900 font-bold shadow-lg shadow-gold-500/20 hover:shadow-xl hover:shadow-gold-500/30 transition-shadow duration-300 text-sm md:text-base"
            >
              احجزي الآن
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden p-2 text-gold-500"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.95 }}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{
          opacity: isOpen ? 1 : 0,
          height: isOpen ? 'auto' : 0,
        }}
        transition={{ duration: 0.3 }}
        className="md:hidden overflow-hidden glass border-t border-gold-500/10"
        style={{ direction: 'rtl' }}
      >
        <div className="px-4 py-4 space-y-3">
          {navItems.map((item, index) => (
            <motion.a
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="block text-onyx-100 hover:text-gold-500 font-medium py-2 transition-colors duration-300"
            >
              {item.label}
            </motion.a>
          ))}
          <motion.a
            href={whatsappUrl}
            rel="noopener noreferrer"
            onClick={(e) => {
              e.preventDefault();
              openWhatsApp('عايزة أحجز حصة لطفلي', { type: 'booking' });
            }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-full bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 text-onyx-900 font-bold mt-4"
          >
            احجزي فصل الآن
          </motion.a>
          <motion.a
            href={`tel:${settings.phone}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.6 }}
            className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-full border border-gold-500/50 text-gold-500 font-semibold mt-2"
          >
            <Phone className="w-4 h-4" />
            اتصلي بنا: {settings.phone}
          </motion.a>
        </div>
      </motion.div>
    </motion.nav>
  );
}
