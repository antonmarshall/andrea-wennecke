import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import TherapyServices from '../components/TherapyServices';
import PracticeGallery from '../components/PracticeGallery';
import Prices from '../components/Prices';
import ContactSection from '../components/ContactSection';
import FaqSection from '../components/FaqSection';
import Footer from '../components/Footer';
import Directions from '../components/Directions';

const Index = () => (
  <div className="min-h-screen flex flex-col feedback-home">
    <Header />
    <aside className="border-b border-[var(--border-subtle)] bg-surface-muted px-5 py-2 text-center text-sm text-[var(--text-secondary)]">
      Arbeitsentwurf · Texte, Fotos, Honorar und Angaben noch nicht abschließend freigegeben.
    </aside>
    <main className="flex-grow">
      <Hero />
      <TherapyServices />
      <AboutSection />
      <PracticeGallery />
      <Prices />
      <ContactSection />
      <Directions />
      <FaqSection />
    </main>
    <Footer />
  </div>
);
export default Index;
