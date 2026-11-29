import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import WhySystemBug from './components/WhySystemBug';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import { ServicesPage, AboutPage, ContactPage } from './pages/SubPages';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [quoteModal, setQuoteModal] = useState({ open: false, topic: '' });

  const handleNavigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuote = (topic = '') => {
    setQuoteModal({ open: true, topic });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenQuote={handleOpenQuote}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {activePage === 'home' && (
              <>
                <Hero onNavigate={handleNavigate} />
                <ServicesSection
                  onSelectService={(service) => handleOpenQuote(service.title)}
                  onViewAll={() => handleNavigate('services')}
                />
                <WhySystemBug />
                <CtaBanner onOpenQuote={handleOpenQuote} />
              </>
            )}

            {activePage === 'services' && (
              <>
                <ServicesPage onOpenQuote={handleOpenQuote} />
                <CtaBanner onOpenQuote={handleOpenQuote} />
              </>
            )}

            {activePage === 'about' && (
              <>
                <AboutPage onOpenQuote={handleOpenQuote} />
                <CtaBanner onOpenQuote={handleOpenQuote} />
              </>
            )}

            {activePage === 'contact' && <ContactPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={handleNavigate} onOpenQuote={handleOpenQuote} />

      <QuoteModal
        isOpen={quoteModal.open}
        initialTopic={quoteModal.topic}
        onClose={() => setQuoteModal({ open: false, topic: '' })}
      />
    </div>
  );
}
