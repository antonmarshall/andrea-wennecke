import React from 'react';

const artwork = import.meta.env.BASE_URL + 'images/hero-artwork.png';

export const Welcome = () => (
  <section aria-label="Kunst in der Praxis" className="border-y border-[var(--border-subtle)] bg-surface-elevated py-6 sm:py-9 md:py-12">
    <figure className="mx-auto max-w-6xl px-5 sm:px-8">
      <img src={artwork} alt="Ausschnitt eines Kunstwerks" loading="lazy" decoding="async" className="h-[150px] w-full object-cover object-center sm:h-[210px] md:h-[270px]" />
    </figure>
  </section>
);
