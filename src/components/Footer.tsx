import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useAcademySettings } from '../lib/content';

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.412c0-3.026 1.792-4.697 4.533-4.697 1.313 0 2.686.236 2.686.236v2.971H15.83c-1.491 0-1.956.931-1.956 1.886v2.265h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();
  // بيانات التواصل بتيجي من جدول settings في Supabase
  const settings = useAcademySettings();

  const links = [
    { label: 'قيمنا', href: '#programs' },
    { label: 'الفوائد', href: '#benefits' },
    { label: 'المكتبة الرقمية', href: '#products' },
    { label: 'الأسعار', href: '#pricing' },
    { label: 'الأسئلة', href: '#faq' },
  ];

  const socials = [
    {
      label: 'تابعنا على Facebook',
      href: settings.facebook,
      icon: FacebookIcon,
    },
    {
      label: 'تابعنا على Instagram',
      href: settings.instagram,
      icon: InstagramIcon,
    },
  ];

  return (
    <footer className="bg-onyx-900 text-onyx-100 border-t border-gold-500/10" style={{ direction: 'rtl' }}>
      <div className="px-4 sm:px-6 lg:px-8 py-14">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center text-center gap-6 pb-10 mb-10 border-b border-gold-500/10"
          >
            <img
              src="/logo.png"
              alt="أكاديمية سارة العيسوي"
              className="w-16 h-16 object-cover rounded-full border border-gold-500/40"
            />
            <div>
              <div className="font-display font-bold text-gold-gradient text-lg mb-1">
                {settings.academyName}
              </div>
              <p className="text-onyx-100/50 text-sm max-w-md">
                مدربة معتمدة دولياً متخصصة في الجمباز والمرونة للأطفال
              </p>
            </div>

            {/* Nav links */}
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-onyx-100/60 hover:text-gold-500 transition-colors duration-300 text-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Social buttons */}
            <div className="w-full max-w-md flex flex-col sm:flex-row gap-3 pt-2">
              {socials.map((social) => (
                <motion.a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full border border-gold-500/40 text-gold-400 font-semibold text-sm hover:bg-gradient-to-r hover:from-gold-300 hover:to-gold-600 hover:text-onyx-900 hover:border-transparent transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                  {social.label}
                </motion.a>
              ))}
            </div>

            {/* Contact */}
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm pt-2">
              <a
                href={`tel:${settings.phone}`}
                className="flex items-center gap-2 text-onyx-100/60 hover:text-gold-500 transition-colors duration-300"
              >
                <Phone className="w-4 h-4" />
                {settings.phone}
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-2 text-onyx-100/60 hover:text-gold-500 transition-colors duration-300"
              >
                <Mail className="w-4 h-4" />
                {settings.email}
              </a>
              <span className="flex items-center gap-2 text-onyx-100/60">
                <MapPin className="w-4 h-4" />
                {settings.location}
              </span>
            </div>
          </motion.div>

          <div className="text-center text-onyx-100/40 text-xs">
            © {currentYear} Sara Al-Essawy Academy. جميع الحقوق محفوظة.
          </div>
        </div>
      </div>
    </footer>
  );
}
