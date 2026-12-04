import React from 'react';
import SectionHeading from './SectionHeading';

const services = ['Einzeltherapie für Erwachsene', 'Therapie für Jugendliche', 'Kunsttherapie', 'Supervision'];
const Prices = () => (
  <section id="prices" className="border-t border-[var(--border-subtle)] bg-surface-muted py-12 md:py-16">
    <div className="mx-auto max-w-3xl px-5 sm:px-8">
      <SectionHeading title="Honorar" />
      <dl className="border-t border-[var(--border-subtle)]">
        {services.map(service => (
          <div key={service} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[var(--border-subtle)] py-3">
            <dt className="font-medium">{service}</dt>
            <dd className="text-sm text-[var(--text-secondary)]">Noch zu ergänzen</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-[var(--text-secondary)]">Die vollständige Preisliste wird noch ergänzt.</p>
    </div>
  </section>
);
export default Prices;
