import { MotionConfig } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection, type ContactSelection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { CaseStudyModal, ServiceDetailModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { PricingSection } from './components/PricingSection';
import { ServicesSection } from './components/ServicesSection';
import {
  PORTFOLIO_CASE_STUDIES,
  SERVICES,
  type CaseStudyItem,
  type PricingTier,
  type ServiceItem,
} from './data/agencyData';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudyItem | null>(null);
  const [contactSelection, setContactSelection] = useState<ContactSelection | null>(null);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#service-')) {
        const serviceId = hash.replace('#service-', '');
        setSelectedService(SERVICES.find((item) => item.id === serviceId) ?? null);
        setSelectedCaseStudy(null);
      } else if (hash.startsWith('#work-')) {
        const studyId = hash.replace('#work-', '');
        setSelectedCaseStudy(
          PORTFOLIO_CASE_STUDIES.find((item) => item.id === studyId) ?? null,
        );
        setSelectedService(null);
      } else {
        setSelectedService(null);
        setSelectedCaseStudy(null);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    window.history.replaceState(null, '', `#${sectionId}`);
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenService = useCallback(
    (service: ServiceItem) => {
      const isSwitching = selectedService !== null;
      setSelectedService(service);
      if (isSwitching) {
        window.history.replaceState(null, '', `#service-${service.id}`);
      } else {
        window.history.pushState(null, '', `#service-${service.id}`);
      }
    },
    [selectedService],
  );

  const handleCloseService = useCallback(() => {
    setSelectedService(null);
    if (window.location.hash.startsWith('#service-')) {
      window.history.replaceState(null, '', '#services');
    }
  }, []);

  const handleOpenCaseStudy = useCallback(
    (study: CaseStudyItem) => {
      const isSwitching = selectedCaseStudy !== null;
      setSelectedCaseStudy(study);
      if (isSwitching) {
        window.history.replaceState(null, '', `#work-${study.id}`);
      } else {
        window.history.pushState(null, '', `#work-${study.id}`);
      }
    },
    [selectedCaseStudy],
  );

  const handleCloseCaseStudy = useCallback(() => {
    setSelectedCaseStudy(null);
    if (window.location.hash.startsWith('#work-')) {
      window.history.replaceState(null, '', '#work');
    }
  }, []);

  const handleInquireService = useCallback(
    (serviceTitle: string) => {
      setSelectedService(null);
      setContactSelection({ interest: serviceTitle, nonce: Date.now() });
      window.requestAnimationFrame(() => {
        scrollToSection('contact');
      });
    },
    [scrollToSection],
  );

  const handleSelectPackage = useCallback(
    (tier: PricingTier) => {
      setContactSelection({
        interest: `${tier.name} Package (Illustrative)`,
        nonce: Date.now(),
      });
      scrollToSection('contact');
    },
    [scrollToSection],
  );

  const handleRequestSimilarCampaign = useCallback(() => {
    setSelectedCaseStudy(null);
    setContactSelection({
      interest: 'General Digital Marketing Inquiry',
      nonce: Date.now(),
    });
    window.requestAnimationFrame(() => {
      scrollToSection('contact');
    });
  }, [scrollToSection]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-white text-[#172554]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#172554] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar onNavigate={scrollToSection} />

        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          <Hero
            onGetStarted={() => scrollToSection('contact')}
            onExploreServices={() => scrollToSection('services')}
          />
          <AboutSection />
          <ServicesSection onLearnMore={handleOpenService} />
          <PortfolioSection onSelectCaseStudy={handleOpenCaseStudy} />
          <PricingSection onSelectPackage={handleSelectPackage} />
          <ContactSection
            preselected={contactSelection}
            onExploreServices={() => scrollToSection('services')}
          />
        </main>

        <Footer onNavigate={scrollToSection} />

        <ServiceDetailModal
          service={selectedService}
          onClose={handleCloseService}
          onSelectService={handleOpenService}
          onInquire={handleInquireService}
        />

        <CaseStudyModal
          study={selectedCaseStudy}
          onClose={handleCloseCaseStudy}
          onSelectCaseStudy={handleOpenCaseStudy}
          onRequestSimilar={handleRequestSimilarCampaign}
        />
      </div>
    </MotionConfig>
  );
}
