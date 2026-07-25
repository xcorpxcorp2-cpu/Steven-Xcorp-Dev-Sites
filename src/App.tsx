import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ValueProof } from './components/ValueProof';
import { Services } from './components/Services';
import { Comparison } from './components/Comparison';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { Testimonials } from './components/Testimonials';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LegalModals } from './components/LegalModals';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Preloader } from './components/Preloader';
import { RedSmokeBackground } from './components/RedSmokeBackground';
import { LukeShowcase } from './components/LukeShowcase';
import { ScrollReveal } from './components/ScrollReveal';

export default function App() {
  const [contactSubject, setContactSubject] = useState<string>('');
  const [legalModalType, setLegalModalType] = useState<'terms' | 'privacy' | null>(null);

  const handleOpenContact = (subject?: string) => {
    if (subject) setContactSubject(subject);
    const element = document.querySelector('#contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#070204] text-slate-100 font-sans selection:bg-rose-600 selection:text-white antialiased relative overflow-hidden">
      
      {/* 1. Atmospheric Red Smoke Background */}
      <RedSmokeBackground />

      {/* 2. Preloader */}
      <Preloader />

      {/* 3. Header */}
      <Header onOpenContact={handleOpenContact} />

      {/* 5. Main Content Sections with Scroll Reveal Animations */}
      <main className="relative z-10">
        {/* Hero Section */}
        <Hero onOpenContact={handleOpenContact} />

        {/* Value Proof */}
        <ScrollReveal direction="up" delay={0.1}>
          <ValueProof onOpenContact={handleOpenContact} />
        </ScrollReveal>

        {/* Services */}
        <ScrollReveal direction="up" delay={0.1}>
          <Services onOpenContact={handleOpenContact} />
        </ScrollReveal>

        {/* Luke Baffait Inspired High-End Interactive Showcase */}
        <ScrollReveal direction="up" delay={0.1}>
          <LukeShowcase onOpenContact={handleOpenContact} />
        </ScrollReveal>

        {/* Comparison Matrix */}
        <ScrollReveal direction="up" delay={0.1}>
          <Comparison onOpenContact={handleOpenContact} />
        </ScrollReveal>

        {/* Portfolio Showcase */}
        <ScrollReveal direction="up" delay={0.1}>
          <Portfolio onOpenContact={handleOpenContact} />
        </ScrollReveal>

        {/* Process Methodology */}
        <ScrollReveal direction="up" delay={0.1}>
          <Process />
        </ScrollReveal>

        {/* Testimonials - Human & Diverse */}
        <ScrollReveal direction="up" delay={0.1}>
          <Testimonials />
        </ScrollReveal>

        {/* Final Contact CTA Form */}
        <ScrollReveal direction="up" delay={0.1}>
          <ContactSection initialSubject={contactSubject} />
        </ScrollReveal>
      </main>

      {/* Footer */}
      <Footer
        onOpenLegal={(type) => setLegalModalType(type)}
        onOpenContact={handleOpenContact}
      />

      {/* Legal Modals */}
      <LegalModals
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />

      {/* Floating WhatsApp Quick Action Button */}
      <WhatsAppButton />

    </div>
  );
}

