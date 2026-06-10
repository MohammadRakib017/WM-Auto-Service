/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import ServiceProcess from './components/ServiceProcess';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';

export default function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [modalService, setModalService] = useState<string>('');

  const handleOpenQuoteWithService = (serviceName: string) => {
    setModalService(serviceName);
    setIsQuoteOpen(true);
  };

  const handleOpenGeneralQuote = () => {
    setModalService('');
    setIsQuoteOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#fcfdfe] text-brand-dark overflow-x-hidden selection:bg-brand-red selection:text-white">
      {/* Dynamic Header / Navigation */}
      <Navbar onOpenQuote={handleOpenGeneralQuote} />

      {/* Main Structural Core */}
      <main>
        {/* Hero Section */}
        <Hero onOpenQuote={handleOpenGeneralQuote} />

        {/* Company Presentation */}
        <AboutUs />

        {/* Dynamic Interactive Services Drawer and grid */}
        <Services onSelectService={handleOpenQuoteWithService} />

        {/* Why Choose Us features */}
        <WhyChooseUs />

        {/* Process Timeline */}
        <ServiceProcess />

        {/* Testimonials */}
        <Reviews />

        {/* FAQs Accordion */}
        <FAQ />

        {/* Contact form, direct details, and Map Embed */}
        <Contact />
      </main>

      {/* Footer / Copyright / Map references / Local Keywords Tag Cloud */}
      <Footer />

      {/* Interactive Quotation Engine overlay */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        preselectedService={modalService}
      />
    </div>
  );
}
