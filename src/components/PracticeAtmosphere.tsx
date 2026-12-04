import React from 'react';
import { HERO_IMAGE } from '@/constants/images';

const artwork = import.meta.env.BASE_URL + 'images/hero-artwork.png';

export const Welcome = () => (
  <section aria-labelledby="welcome-heading" className="border-t border-[var(--border-subtle)] bg-surface-elevated">
    <div className="mx-auto max-w-4xl px-5 py-14 text-center sm:px-8 md:py-20">
      <h2 id="welcome-heading" className="editorial-heading text-3xl text-[var(--text-primary)] sm:text-4xl">Willkommen in meiner Praxis</h2>
      <p className="mx-auto mt-5 max-w-[62ch] text-lg leading-[1.85] text-[var(--text-secondary)]">
        Neben dem Gespräch haben auch künstlerischer Ausdruck und Körperwahrnehmung ihren Platz. In meiner Praxis begleite ich Erwachsene und Jugendliche.
      </p>
    </div>
    <div className="mx-auto max-w-6xl px-5 pb-10 sm:px-8 md:pb-16">
      <figure>
        <img src={artwork} alt="Ausschnitt eines Kunstwerks" loading="lazy" decoding="async" className="h-[180px] w-full object-cover object-center sm:h-[260px] md:h-[330px]" />
        <figcaption className="mt-3 text-xs text-[var(--text-secondary)]">Künstlerischer Ausdruck</figcaption>
      </figure>
    </div>
  </section>
);

export const Practice = () => (
  <section id="practice" aria-labelledby="practice-heading" className="border-t border-[var(--border-subtle)] bg-surface py-14 md:py-20">
    <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:gap-14">
      <figure>
        <img src={HERO_IMAGE} alt="Sitzbereich der Praxis" loading="lazy" className="aspect-[4/3] w-full object-cover object-center" />
        <figcaption className="mt-3 text-xs text-[var(--text-secondary)]">Der Therapieraum</figcaption>
      </figure>
      <div>
        <p className="mb-3 text-sm text-brand-accent">Beckergrube 11 · Lübeck</p>
        <h2 id="practice-heading" className="editorial-heading text-3xl text-[var(--text-primary)] sm:text-4xl">Meine Praxis in Lübeck</h2>
        <p className="mt-5 max-w-md text-base leading-[1.85] text-[var(--text-secondary)]">Mir ist ein geschützter, respektvoller Rahmen wichtig, in dem unterschiedliche Erfahrungen und Lebenswege Raum finden.</p>
        <button type="button" onClick={() => document.getElementById('directions')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })} className="mt-6 font-medium text-brand-primary underline underline-offset-4">Zur Anfahrt</button>
      </div>
    </div>
  </section>
);
