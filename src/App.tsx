import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import Features from './components/Features';
import AboutCoach from './components/AboutCoach';
import Gallery from './components/Gallery';
import Benefits from './components/Benefits';
import Guarantee from './components/Guarantee';
import Testimonials from './components/Testimonials';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import DigitalProducts from './components/DigitalProducts';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import LeadMagnet from './components/LeadMagnet';
import { syncWhatsAppNumber } from './utils/whatsapp';
import { verifySupabase } from './lib/testConnection';

/** يقرأ المسار الحالي من الهاش */
function useHashRoute() {
  const [route, setRoute] = useState(() =>
    typeof window !== 'undefined' ? window.location.hash : ''
  );

  useEffect(() => {
    const onChange = () => {
      setRoute(window.location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const route = useHashRoute();

  useEffect(() => {
    setIsLoaded(true);
    // يجيب رقم الواتساب الرسمي من جدول settings
    void syncWhatsAppNumber();
    // اختبار الاتصال وعرض الجداول في Console
    void verifySupabase();
  }, []);

  // صفحة الهدية المجانية
  const isGiftPage = route.startsWith('#/gift') || route.startsWith('#/hadya');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isLoaded ? 1 : 0 }}
      transition={{ duration: 0.5 }}
      className="w-full overflow-hidden bg-onyx-900"
    >
      {isGiftPage ? (
        <LeadMagnet />
      ) : (
        <>
          <Navbar />
          <Hero />
          <SocialProof />
          <Features />
          <AboutCoach />
          <Gallery />
          <Benefits />
          <Guarantee />
          <Testimonials />
          <HowItWorks />
          <Pricing />
          <DigitalProducts />
          <FAQ />
          <CTA />
          <Footer />
        </>
      )}
    </motion.div>
  );
}
