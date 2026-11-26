/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { MobileBottomBar } from './components/MobileBottomBar';
import { Hero } from './components/Hero';
import { TeamPhotoBanner } from './components/TeamPhotoBanner';
import { ModalitiesSection } from './components/ModalitiesSection';
import { ExploreHubSection } from './components/ExploreHubSection';
import { MiniAutoPhotoCarousel } from './components/MiniAutoPhotoCarousel';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';

// Full Dedicated Pages
import { AboutPage } from './pages/AboutPage';
import { TeamPage } from './pages/TeamPage';
import { CalendarPage } from './pages/CalendarPage';
import { GalleryPage } from './pages/GalleryPage';
import { FaqPage } from './pages/FaqPage';
import { CommunityPage } from './pages/CommunityPage';
import { SponsorsPage } from './pages/SponsorsPage';
import { AdminPage } from './pages/AdminPage';

// Action & Portal Modals
import { SupportModal } from './components/SupportModal';
import { ContactModal } from './components/ContactModal';
import { AthleteEnrollmentModal } from './components/AthleteEnrollmentModal';
import { MemberPortalModal } from './components/MemberPortalModal';
import { AdminCoachPortalModal } from './components/AdminCoachPortalModal';
import { CommunityNewsModal } from './components/CommunityNewsModal';
import { FirestoreQuotaNotice } from './components/FirestoreQuotaNotice';

import { PhotosProvider, usePhotos } from './context/PhotosContext';
import { CommunityProvider, useCommunity } from './context/CommunityContext';
import { useInactivityTimeout } from './hooks/useInactivityTimeout';

// Monitor de segurança de sessão: encerra sessões inativas automaticamente após 30 minutos (Proteção LGPD)
const SecuritySessionWatcher: React.FC = () => {
  const { isAdminAuthenticated, logoutAdmin } = usePhotos();
  const { isGuardianAuthenticated, guardianLogout } = useCommunity();

  const isAnyAuthenticated = isAdminAuthenticated || isGuardianAuthenticated;

  useInactivityTimeout(isAnyAuthenticated, () => {
    if (isAdminAuthenticated) {
      logoutAdmin();
    }
    if (isGuardianAuthenticated) {
      guardianLogout();
    }
  }, 30);

  return null;
};

export type AppPage = 'home' | 'sobre' | 'equipe' | 'calendario' | 'galeria' | 'faq' | 'comunidade' | 'apoiadores' | 'admin';

const resolvePageFromLocation = (): AppPage => {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.toLowerCase().replace(/^\//, '').replace(/\/$/, '');
  const hash = window.location.hash.toLowerCase().replace(/^#/, '');
  if (path === 'admin' || path === 'painel' || path === 'gestao' || hash === 'admin' || hash === 'painel') {
    return 'admin';
  }
  if (path === 'sobre' || path === 'sobre-nos' || hash === 'sobre' || hash === 'sobre-nos') return 'sobre';
  if (path === 'equipe' || hash === 'equipe') return 'equipe';
  if (path === 'calendario' || hash === 'calendario') return 'calendario';
  if (path === 'galeria' || hash === 'galeria') return 'galeria';
  if (path === 'faq' || hash === 'faq') return 'faq';
  if (path === 'comunidade' || hash === 'comunidade') return 'comunidade';
  if (path === 'apoiadores' || path === 'parceiros' || path === 'patrocinadores' || hash === 'apoiadores' || hash === 'parceiros') return 'apoiadores';
  return 'home';
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>(resolvePageFromLocation);

  // Action Modals
  const [supportModalOpen, setSupportModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [memberPortalOpen, setMemberPortalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  React.useEffect(() => {
    const handlePopState = () => {
      setMobileMenuOpen(false);
      setCurrentPage(resolvePageFromLocation());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigateToPage = (page: AppPage) => {
    setMobileMenuOpen(false);
    setCurrentPage(page);
    try {
      const targetPath = page === 'home' ? '/' : `/${page}`;
      if (window.location.pathname !== targetPath || window.location.hash) {
        window.history.pushState({ page }, '', targetPath);
      }
    } catch {}
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <PhotosProvider>
      <CommunityProvider>
        <div className="min-h-screen bg-[#060e1c] text-slate-100 selection:bg-[#d4af37] selection:text-[#060e1c] overflow-x-hidden w-full max-w-full">
          {/* Header & Navbar */}
          <Navbar
            currentPage={currentPage}
            onNavigateToPage={handleNavigateToPage}
            onOpenSupportModal={() => setSupportModalOpen(true)}
            onOpenContactModal={() => setContactModalOpen(true)}
            onOpenMemberPortal={() => setMemberPortalOpen(true)}
            mobileMenuOpen={mobileMenuOpen}
            onSetMobileMenuOpen={setMobileMenuOpen}
          />

          {/* Main Content Area: Conditional rendering based on active Page */}
          <main>
            {currentPage === 'home' && (
              <>
                {/* 1. Hero Section */}
                <Hero
                  onOpenSupportModal={() => setSupportModalOpen(true)}
                  onOpenContactModal={() => setContactModalOpen(true)}
                  onOpenEnrollModal={() => setEnrollModalOpen(true)}
                />

                {/* 2. Team Photo Banner (Foto Oficial da Equipe na Home) */}
                <TeamPhotoBanner
                  onNavigateToAbout={() => handleNavigateToPage('sobre')}
                />

                {/* 3. Modalities & Training Programs (Natação S14 & Grade Horária) */}
                <ModalitiesSection onOpenEnrollModal={() => setEnrollModalOpen(true)} />

                {/* 4. Explore Hub Section (Links rápidos para equipe, calendário, galeria e faq) */}
                <ExploreHubSection
                  onNavigateToPage={handleNavigateToPage}
                  onOpenSupportModal={() => setSupportModalOpen(true)}
                />

                {/* 5. Mini Carrossel de Fotos Automático */}
                <MiniAutoPhotoCarousel
                  onOpenFullGallery={() => handleNavigateToPage('galeria')}
                />

                {/* 6. Call To Action */}
                <CtaSection
                  onOpenSupportModal={() => setSupportModalOpen(true)}
                  onOpenEnrollModal={() => setEnrollModalOpen(true)}
                />
              </>
            )}

            {currentPage === 'sobre' && (
              <AboutPage
                onBackToHome={() => handleNavigateToPage('home')}
                onOpenEnrollModal={() => setEnrollModalOpen(true)}
                onOpenSupportModal={() => setSupportModalOpen(true)}
                onNavigateToPage={handleNavigateToPage}
              />
            )}

            {currentPage === 'equipe' && (
              <TeamPage
                onBackToHome={() => handleNavigateToPage('home')}
                onOpenSupportModal={() => setSupportModalOpen(true)}
                onNavigateToPage={handleNavigateToPage}
              />
            )}

            {currentPage === 'calendario' && (
              <CalendarPage
                onBackToHome={() => handleNavigateToPage('home')}
                onNavigateToPage={handleNavigateToPage}
              />
            )}

            {currentPage === 'galeria' && (
              <GalleryPage
                onBackToHome={() => handleNavigateToPage('home')}
                onOpenSupportModal={() => setSupportModalOpen(true)}
                onNavigateToPage={handleNavigateToPage}
              />
            )}

            {currentPage === 'faq' && (
              <FaqPage
                onBackToHome={() => handleNavigateToPage('home')}
                onOpenContactModal={() => setContactModalOpen(true)}
                onOpenEnrollModal={() => setEnrollModalOpen(true)}
                onNavigateToPage={handleNavigateToPage}
              />
            )}

            {currentPage === 'comunidade' && (
              <CommunityPage
                onBackToHome={() => handleNavigateToPage('home')}
                onOpenSupportModal={() => setSupportModalOpen(true)}
                onNavigateToPage={handleNavigateToPage}
              />
            )}

            {currentPage === 'apoiadores' && (
              <SponsorsPage
                onBackToHome={() => handleNavigateToPage('home')}
                onOpenSupportModal={() => setSupportModalOpen(true)}
                onOpenContactModal={() => setContactModalOpen(true)}
              />
            )}

            {currentPage === 'admin' && (
              <AdminPage
                onBackToHome={() => handleNavigateToPage('home')}
              />
            )}
          </main>

          {/* Footer */}
          <Footer
            onNavigateToPage={handleNavigateToPage}
            onOpenSupportModal={() => setSupportModalOpen(true)}
            onOpenContactModal={() => setContactModalOpen(true)}
            onOpenMemberPortal={() => setMemberPortalOpen(true)}
          />

          {/* Action Modals */}
          <SupportModal
            isOpen={supportModalOpen}
            onClose={() => setSupportModalOpen(false)}
          />

          <ContactModal
            isOpen={contactModalOpen}
            onClose={() => setContactModalOpen(false)}
          />

          <AthleteEnrollmentModal
            isOpen={enrollModalOpen}
            onClose={() => setEnrollModalOpen(false)}
          />

          <MemberPortalModal
            isOpen={memberPortalOpen}
            onClose={() => setMemberPortalOpen(false)}
          />

          <CommunityNewsModal />

          <AdminCoachPortalModal />

          <FirestoreQuotaNotice />

          {currentPage !== 'admin' && (
            <MobileBottomBar
              currentPage={currentPage}
              mobileMenuOpen={mobileMenuOpen}
              onNavigateHome={() => handleNavigateToPage('home')}
              onNavigateCalendar={() => handleNavigateToPage('calendario')}
              onOpenMemberPortal={() => {
                setMobileMenuOpen(false);
                setMemberPortalOpen(true);
              }}
              onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
            />
          )}

          {/* Guarda de segurança de sessão contra abandono de tela aberta */}
          <SecuritySessionWatcher />
        </div>
      </CommunityProvider>
    </PhotosProvider>
  );
}