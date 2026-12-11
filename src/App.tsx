import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { HomeGallery } from './components/HomeGallery';
import { PortfolioGrid } from './components/PortfolioGrid';
import { VideoGrid } from './components/VideoGrid';
import { DigitalShowcase } from './components/DigitalShowcase';
import { AboutGear } from './components/AboutGear';
import { ContactDock } from './components/ContactDock';
import { BriefingModal } from './components/BriefingModal';
import { LegalModal } from './components/LegalModal';
import type { LegalTab } from './components/LegalModal';
import { CookieBanner } from './components/CookieBanner';
import { useConsent } from './context/ConsentContext';

type AppTab = 'HOME' | 'PORTFOLIO' | 'VÍDEOS' | 'DIGITAL' | '+INFO';

const TAB_TO_PATH: Record<AppTab, string> = {
  HOME: '/',
  PORTFOLIO: '/portfolio',
  'VÍDEOS': '/videos',
  DIGITAL: '/digital',
  '+INFO': '/about',
};

function resolveInitialRoute(): { tab: AppTab; legalTab?: LegalTab; scrollToContact?: boolean } {
  if (typeof window === 'undefined') return { tab: 'HOME' };
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (path === '/portfolio') return { tab: 'PORTFOLIO' };
  if (path === '/videos') return { tab: 'VÍDEOS' };
  if (path === '/digital') return { tab: 'DIGITAL' };
  if (path === '/about' || path === '/info') return { tab: '+INFO' };
  if (path === '/contact') return { tab: 'HOME', scrollToContact: true };
  if (path === '/impressum') return { tab: 'HOME', legalTab: 'IMPRESSUM' };
  if (path === '/privacy') return { tab: 'HOME', legalTab: 'PRIVACY' };
  if (path === '/cookies') return { tab: 'HOME', legalTab: 'COOKIES' };
  return { tab: 'HOME' };
}

export function App() {
  const initialRoute = resolveInitialRoute();

  const [activeTab, setActiveTab] = useState<AppTab>(initialRoute.tab);
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [bookingInitialType, setBookingInitialType] = useState<string | undefined>(undefined);

  const { openPreferences } = useConsent();

  // LEGAL MODAL STATE (SWISS nLPD & EU GDPR COMPLIANCE)
  const [legalModalOpen, setLegalModalOpen] = useState<boolean>(Boolean(initialRoute.legalTab));
  const [legalInitialTab, setLegalInitialTab] = useState<LegalTab>(initialRoute.legalTab || 'IMPRESSUM');

  const handleOpenBooking = (type?: string) => {
    setBookingInitialType(type);
    setBookingModalOpen(true);
  };

  const handleOpenLegal = useCallback((tab: LegalTab = 'IMPRESSUM') => {
    setLegalInitialTab(tab);
    setLegalModalOpen(true);
  }, []);

  const handleSelectTab = useCallback((tab: AppTab) => {
    setActiveTab(tab);
    const targetPath = TAB_TO_PATH[tab] || '/';
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (initialRoute.scrollToContact) {
      setTimeout(() => {
        document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }

    const onPopState = () => {
      const route = resolveInitialRoute();
      setActiveTab(route.tab);
      if (route.legalTab) {
        setLegalInitialTab(route.legalTab);
        setLegalModalOpen(true);
      } else {
        setLegalModalOpen(false);
      }
      if (route.scrollToContact) {
        setTimeout(() => {
          document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    };

    const onWebMcpNavigate = (e: Event) => {
      const section = (e as CustomEvent<{ section: string }>).detail?.section;
      const map: Record<string, AppTab> = {
        home: 'HOME',
        portfolio: 'PORTFOLIO',
        videos: 'VÍDEOS',
        digital: 'DIGITAL',
        about: '+INFO',
      };
      if (section === 'contact') {
        document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
      } else if (section && map[section]) {
        handleSelectTab(map[section]);
      }
    };

    window.addEventListener('popstate', onPopState);
    window.addEventListener('dsf:navigate', onWebMcpNavigate);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('dsf:navigate', onWebMcpNavigate);
    };
  }, [handleSelectTab, initialRoute.scrollToContact]);

  return (
    <div className="min-h-screen bg-white text-[#0F0F12] font-sans selection:bg-[#0F0F12] selection:text-white relative">

      {/* STICKY HEADER */}
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onSelectCategory={setSelectedCategory}
      />

      {/* MAIN VIEWPORT SWITCHER */}
      <main className="w-full">
        {activeTab === 'HOME' && (
          <HomeGallery
            onOpenBooking={handleOpenBooking}
          />
        )}

        {activeTab === 'PORTFOLIO' && (
          <PortfolioGrid
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onOpenBooking={handleOpenBooking}
          />
        )}

        {activeTab === 'VÍDEOS' && (
          <VideoGrid
            onOpenBooking={handleOpenBooking}
          />
        )}

        {activeTab === 'DIGITAL' && (
          <DigitalShowcase
            onOpenBooking={handleOpenBooking}
          />
        )}

        {activeTab === '+INFO' && (
          <AboutGear onOpenBooking={handleOpenBooking} />
        )}
      </main>

      {/* FOOTER & FLOATING DOCK */}
      <ContactDock
        onOpenBooking={handleOpenBooking}
        onOpenLegal={handleOpenLegal}
        onOpenCookieSettings={openPreferences}
        onSelectTab={handleSelectTab}
      />

      {/* INTERACTIVE BRIEFING & BOOKING MODAL */}
      <BriefingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialType={bookingInitialType}
        onOpenLegal={handleOpenLegal}
      />

      {/* SWISS nDSG & EU GDPR LEGAL MODAL (IMPRESSUM, PRIVACY & COOKIES) */}
      <LegalModal
        isOpen={legalModalOpen}
        onClose={() => setLegalModalOpen(false)}
        initialTab={legalInitialTab}
        onOpenCookieSettings={openPreferences}
      />

      {/* SWISS & EU PRIVACY / COOKIE CONSENT BANNER & PREFERENCES POPUP */}
      <CookieBanner onOpenLegal={handleOpenLegal} />

    </div>
  );
}

export default App;
