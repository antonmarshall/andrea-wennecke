import React from 'react';
import { HERO_IMAGE } from '@/constants/images';

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="bg-gradient-to-b from-surface-muted to-surface pb-12 pt-14 sm:pb-16 sm:pt-20 lg:pb-20 lg:pt-24"
    >
      {/* A narrow, generous text column contrasts with the panoramic image below. */}
      <div className="mx-auto max-w-[980px] px-5 text-center sm:px-8">
        <div className="relative mx-auto mt-3 max-w-[740px] rounded-[2px] border-x border-b border-[var(--sign-border)] px-4 pb-8 pt-9 sm:px-10 sm:pb-12 sm:pt-12">
          <div className="absolute inset-x-[-1px] top-0 flex -translate-y-1/2 items-center gap-3 sm:gap-5">
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--sign-border)]" />
            <p className="shrink-0 text-[10px] font-medium uppercase tracking-[0.12em] text-brand-accent sm:text-sm sm:tracking-[0.18em]">
              Andrea Wennecke · Lübeck
            </p>
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--sign-border)]" />
          </div>
          <h1 id="hero-heading" className="m-0 font-medium leading-[1.16] text-brand-primary">
            <span className="mb-4 block text-lg font-normal tracking-[0.07em] sm:mb-5 sm:text-2xl">Praxis für</span>
            <span className="block text-[clamp(1.5rem,5.5vw,3.85rem)] tracking-[-0.03em]">Psychotherapie</span>
            <span className="mt-1 block text-[clamp(1.5rem,5.5vw,3.85rem)] tracking-[-0.03em]"><span className="font-serif font-normal italic text-[var(--brand-accent-large)]">&amp;</span>{' '}Kunsttherapie</span>
          </h1>
        </div>

        <p className="mx-auto mt-6 max-w-[640px] text-pretty text-base leading-[1.8] text-[var(--text-secondary)] sm:mt-7 sm:text-lg">
          Körperorientierte Therapie für Erwachsene und Jugendliche in einem
          geschützten Raum.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row sm:gap-5">
          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-primary px-7 py-3 font-medium text-white shadow-sm transition-colors duration-200 hover:bg-brand-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-focus)] focus-visible:ring-offset-2 sm:w-auto"
          >
            Kontakt aufnehmen
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('therapy')}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-brand-primary/20 bg-[var(--surface-elevated)] px-6 py-3 font-medium text-brand-primary shadow-sm transition-colors duration-200 hover:border-brand-primary/35 hover:bg-brand-primary/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-focus)] focus-visible:ring-offset-2 sm:w-auto"
          >
            Therapieangebote
          </button>
        </div>
      </div>

      {/* One real photograph, spanning more of the desktop viewport than the text.
          Responsive heights and object-fit keep it panoramic without distortion. */}
      <div className="mx-auto mt-11 w-[calc(100%-1.5rem)] max-w-[1600px] sm:mt-14 sm:w-[calc(100%-3rem)] lg:mt-16 lg:w-[calc(100%-5rem)]">
        <div className="overflow-hidden rounded-2xl bg-surface-muted shadow-sm sm:rounded-[1.75rem]">
          <img
            src={HERO_IMAGE}
            alt="Der helle Therapieraum von Andrea Wennecke mit gemütlichen Sitzgelegenheiten, Bücherregalen und Kunstmaterialien"
            className="h-[255px] w-full object-cover object-[center_58%] sm:h-[350px] md:h-[440px] lg:h-[510px] xl:h-[560px]"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
