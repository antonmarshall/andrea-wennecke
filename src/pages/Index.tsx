import React from 'react';
import { useSearchParams } from 'react-router-dom';
import Brochure from './Brochure';
import Header from '../components/Header';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import TherapyServices from '../components/TherapyServices';
import Prices from '../components/Prices';
import ContactSection from '../components/ContactSection';
import FaqSection from '../components/FaqSection';
import Footer from '../components/Footer';
import Directions from '../components/Directions';
import { Welcome, Practice } from '../components/PracticeAtmosphere';

const WarmIndex = () => (
  <div className="min-h-screen flex flex-col warm-home">
    <Header />
    <main className="flex-grow">
      <Hero />
      <Welcome />
      <TherapyServices />
      <AboutSection />
      <Practice />
      <Prices />
      <ContactSection />
      <Directions />
      <FaqSection />
    </main>
    <Footer />
  </div>
);
const Index = () => {
  const [params] = useSearchParams();
  return params.get('design') === 'broschuere' ? <Brochure /> : <WarmIndex />;
};
export default Index;
