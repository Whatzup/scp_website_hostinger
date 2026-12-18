import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import WhatsAppWidget from './components/WhatsAppWidget';
import AppRoutes from './components/AppRoutes';
import type { SurveyPrefill } from './components/CapacityCalculator';

const VALID_PAGES = ['home', 'services', 'industries', 'projects', 'careers', 'faq', 'contact'];

function resolveHashPage(): string {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '');
  return hash && VALID_PAGES.includes(hash) ? hash : 'home';
}

const PAGE_VARIANTS = {
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
  exit: { opacity: 0, y: -15, transition: { duration: 0.25, ease: 'easeIn' } },
};

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('residential');
  const [bookingPrefill, setBookingPrefill] = useState<SurveyPrefill | null>(null);
  const [bookingLeadFor, setBookingLeadFor] = useState<string>('General Site Survey');
  const [activePage, setActivePage] = useState<string>(resolveHashPage);
  const [servicesTab, setServicesTab] = useState<'overview' | 'details'>('overview');

  useEffect(() => {
    const handleHashChange = () => setActivePage(resolveHashPage());
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const currentHash = window.location.hash.replace('#', '');
    if (activePage === 'home') {
      if (currentHash && currentHash !== 'home') {
        window.history.pushState(null, '', window.location.pathname + window.location.search);
      }
    } else if (currentHash !== activePage) {
      window.location.hash = activePage;
    }
  }, [activePage]);

  const handleOpenBooking = (prefill?: SurveyPrefill, sourceLabel?: string) => {
    setBookingPrefill(prefill ?? null);
    setSelectedCategory(prefill?.buildingType ?? 'residential');
    if (prefill) {
      setBookingLeadFor(
        `TR Sizing Calculator (${prefill.estimatedTR.toFixed(1)} TR • ${prefill.areaSqFt.toLocaleString()} sq ft)`
      );
    } else {
      setBookingLeadFor(sourceLabel || 'General Site Survey');
    }
    setBookingModalOpen(true);
  };

  const handleOpenBookingWithCategory = (category: string, sourcePrefix?: string) => {
    setBookingPrefill(null);
    setSelectedCategory(category);
    setBookingLeadFor(sourcePrefix ? `${sourcePrefix}: ${category}` : category);
    setBookingModalOpen(true);
  };

  const handleNavigate = (page: string) => {
    setActivePage(page);
    if (page === 'home') {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    } else {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="min-h-screen bg-background-custom text-on-background selection:bg-ice-blue selection:text-primary overflow-x-hidden antialiased">
      <Header
        onOpenBooking={() => handleOpenBooking(undefined, 'Header — Get Estimate')}
        activePage={activePage}
        onPageChange={handleNavigate}
      />

      <main className="pt-28 min-h-[70vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            variants={PAGE_VARIANTS}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full"
          >
            <AppRoutes
              activePage={activePage}
              servicesTab={servicesTab}
              onServicesTabChange={setServicesTab}
              onNavigate={handleNavigate}
              onOpenBooking={handleOpenBooking}
              onOpenBookingWithCategory={handleOpenBookingWithCategory}
            />
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={handleNavigate} />
      <WhatsAppWidget />

      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => {
          setBookingModalOpen(false);
          setBookingPrefill(null);
        }}
        selectedCategory={selectedCategory}
        prefill={bookingPrefill}
        leadFor={bookingLeadFor}
      />
    </div>
  );
}
