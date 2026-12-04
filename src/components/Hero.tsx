import React from 'react';
import { HERO_IMAGE } from '@/constants/images';

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section id="home" aria-labelledby="hero-heading" className="bg-surface py-10 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-[1400px] items-center gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 xl:gap-20">
        <div className="min-w-0 max-w-xl py-4 lg:py-10">
          <p className="mb-6 text-sm font-medium tracking-[0.07em] text-brand-accent">Andrea Wennecke · Lübeck</p>
          <h1 id="hero-heading" className="editorial-heading text-[clamp(2rem,4.3vw,4.8rem)] [overflow-wrap:anywhere] hyphens-auto leading-[1.08] text-[var(--text-primary)]">
            Praxis für Psychotherapie <span className="block italic text-brand-accent">&amp; Kunsttherapie</span>
          </h1>
          <p className="mt-7 max-w-[43ch] text-lg leading-[1.8] text-[var(--text-secondary)]">
            Körperorientierte Therapie für Erwachsene und Jugendliche in einem geschützten Raum.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <button type="button" onClick={() => scrollToSection('contact')} className="min-h-12 bg-brand-accent px-6 py-3 font-medium text-white transition-colors hover:bg-brand-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
              Erstgespräch vereinbaren
            </button>
            <button type="button" onClick={() => scrollToSection('therapy')} className="min-h-12 font-medium text-brand-primary underline underline-offset-[6px] hover:text-brand-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
              Therapieangebote
            </button>
          </div>
        </div>
        <figure className="min-w-0">
          <img src={HERO_IMAGE} alt="Therapieraum von Andrea Wennecke mit Sitzgelegenheiten, Büchern und Kunstmaterialien" className="h-[320px] w-full object-cover object-[center_58%] sm:h-[440px] lg:h-[580px]" loading="eager" fetchPriority="high" decoding="async" />
          <figcaption className="mt-3 text-xs text-[var(--text-secondary)]">Der Therapieraum</figcaption>
        </figure>
      </div>
    </section>
  );
};
export default Hero;
