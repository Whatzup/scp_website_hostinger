import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Hero from './Hero';
import WhyChooseUs from './WhyChooseUs';
import ServicesBento from './ServicesBento';
import HowItWorks from './HowItWorks';
import BuiltOnTrust from './BuiltOnTrust';
import LatestTips from './LatestTips';
import CallbackForm from './CallbackForm';
import ContactPage from './ContactPage';
import FAQReviews from './FAQReviews';
import CapacityCalculator, { type SurveyPrefill } from './CapacityCalculator';
import ProjectPortfolioGallery from './ProjectPortfolioGallery';
import HomeSpecsStrip from './HomeSpecsStrip';
import AwardsAndShowcase from './AwardsAndShowcase';
import IndustriesServed from './IndustriesServed';
import InteractiveProjectMap from './InteractiveProjectMap';
import DealerShowcase from './DealerShowcase';
import CareersSection from './CareersSection';
import ClientLogos from './ClientLogos';
import ServiceDetailPage from './ServiceDetailPage';
import CompanyProfileDeck from './CompanyProfileDeck';

interface AppRoutesProps {
  activePage: string;
  servicesTab: 'overview' | 'details';
  onServicesTabChange: (tab: 'overview' | 'details') => void;
  onNavigate: (page: string) => void;
  onOpenBooking: (prefill?: SurveyPrefill, sourceLabel?: string) => void;
  onOpenBookingWithCategory: (category: string, sourcePrefix?: string) => void;
}

export default function AppRoutes({
  activePage,
  servicesTab,
  onServicesTabChange,
  onNavigate,
  onOpenBooking,
  onOpenBookingWithCategory,
}: AppRoutesProps) {
  return (
    <>
      {activePage === 'home' && (
        <div className="space-y-0">
          <Hero onOpenBooking={() => onOpenBooking(undefined, 'Hero — Free Site Survey')} />
          <DealerShowcase />

          <HomeSpecsStrip
            onBrowseServices={() => {
              onServicesTabChange('overview');
              onNavigate('services');
            }}
            onReviewSpecs={() => {
              onServicesTabChange('details');
              onNavigate('services');
            }}
            onExploreProjects={() => onNavigate('projects')}
          />

          <WhyChooseUs />
          <CapacityCalculator onTriggerSurvey={onOpenBooking} />

          <div className="py-12 bg-white">
            <CallbackForm />
          </div>

          <div className="py-16 bg-slate-50 border-t border-b border-slate-200">
            <div className="max-w-6xl mx-auto px-6">
              <CompanyProfileDeck />
            </div>
          </div>
        </div>
      )}

      {activePage === 'services' && (
        <div className="space-y-0 bg-slate-50">
          <div className="bg-white border-b border-slate-200 py-3 sticky top-[110px] z-30">
            <div className="max-w-7xl mx-auto px-6 flex justify-center sm:justify-start gap-4">
              <button
                onClick={() => onServicesTabChange('overview')}
                className={`px-5 py-2.5 rounded-xl font-bold font-sans text-xs transition-all cursor-pointer ${
                  servicesTab === 'overview'
                    ? 'bg-[#002045] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#002045]'
                }`}
                id="tab-btn-overview"
              >
                📋 General Solutions Catalog
              </button>
              <button
                onClick={() => onServicesTabChange('details')}
                className={`px-5 py-2.5 rounded-xl font-bold font-sans text-xs transition-all cursor-pointer ${
                  servicesTab === 'details'
                    ? 'bg-[#002045] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#002045]'
                }`}
                id="tab-btn-details"
              >
                📐 Engineering &amp; SEO Detailed Specs
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={servicesTab}
              initial={{ opacity: 0, x: servicesTab === 'overview' ? -15 : 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: servicesTab === 'overview' ? 15 : -15 }}
              transition={{ duration: 0.25 }}
            >
              {servicesTab === 'overview' ? (
                <ServicesBento onOpenBookingWithCategory={onOpenBookingWithCategory} />
              ) : (
                <ServiceDetailPage onOpenBookingWithCategory={onOpenBookingWithCategory} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {activePage === 'industries' && (
        <div className="space-y-0">
          <IndustriesServed
            onTriggerSurveyWithIndustry={(industry) =>
              onOpenBookingWithCategory(industry, 'Industry Scope')
            }
          />

          <div className="bg-slate-900 py-16 text-white text-center border-t border-slate-800">
            <div className="max-w-4xl mx-auto px-6 space-y-6">
              <span className="text-xs font-mono font-bold tracking-widest text-amber-400 uppercase">
                CRITICAL THERMAL INTENSITIES
              </span>
              <h3 className="text-2xl sm:text-3xl font-black font-sans leading-tight">
                Supporting continuous 100% cooling runtime across heavy thermal structures
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Datacenters demanding rigid 21°C thresholds, pharmaceutical production labs requiring
                HEPA-filtered laminar fresh-air intake loops, and double-insulated multi-volume
                warehouses trust our certified engineering crew.
              </p>
              <div className="pt-4 flex justify-center gap-4">
                <button
                  onClick={() => onNavigate('contact')}
                  className="bg-white text-[#002045] font-extrabold text-xs px-6 py-3 rounded-xl hover:bg-slate-100 transition-all cursor-pointer uppercase tracking-wider shadow-md"
                >
                  Request Industrial Audit
                </button>
                <button
                  onClick={() => onOpenBooking(undefined, 'Industries Page — Site Survey')}
                  className="border border-white/30 text-white font-extrabold text-xs px-6 py-3 rounded-xl hover:bg-white/10 transition-all cursor-pointer uppercase tracking-wide"
                >
                  Instant TR Sizing Calculator
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activePage === 'projects' && (
        <div className="space-y-0">
          <ProjectPortfolioGallery />
          <InteractiveProjectMap
            onRequestEstimate={(zoneName) =>
              onOpenBooking(undefined, `Project Map — ${zoneName}`)
            }
          />
          <AwardsAndShowcase
            onTriggerSurvey={() =>
              onOpenBooking(undefined, 'Projects — Drone Survey Verification')
            }
          />
          <HowItWorks />
          <ClientLogos />
          <BuiltOnTrust />
        </div>
      )}

      {activePage === 'careers' && (
        <div className="py-4 bg-white">
          <CareersSection />
        </div>
      )}

      {activePage === 'faq' && (
        <div className="space-y-0 bg-slate-50">
          <LatestTips />
          <FAQReviews />
        </div>
      )}

      {activePage === 'contact' && <ContactPage />}
    </>
  );
}
