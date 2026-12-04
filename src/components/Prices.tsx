import React from 'react';
import { User, Users } from 'lucide-react';
import SectionHeading from './SectionHeading';

const Prices = () => {
  return (
    <section id="prices" className="border-t border-[var(--border-subtle)] bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading title="Preise" />

        {/* One shared frame makes the two prices read as a single set. */}
        <div className="mx-auto grid max-w-4xl grid-cols-1 overflow-hidden rounded-3xl border border-[var(--border-card)] bg-[var(--surface-elevated)] shadow-[0_16px_40px_rgba(70,50,35,0.08)] md:grid-cols-2">
          <div className="flex flex-col items-center px-6 py-9 text-center sm:px-8 md:py-11">
            <div className="mb-5 flex items-center justify-center rounded-full bg-brand-primary/10 p-3">
              <User size={32} className="text-brand-primary" aria-hidden="true" />
            </div>
            <h3 className="mb-4 text-xl font-semibold">
              Einzeltherapie
            </h3>
            <p className="mb-3 text-3xl font-bold text-brand-primary">
              120€
            </p>
            <p className="text-[var(--text-secondary)]">
              pro Stunde
            </p>
          </div>

          <div className="flex flex-col items-center border-t border-[var(--border-card)] px-6 py-9 text-center sm:px-8 md:border-l md:border-t-0 md:py-11">
            <div className="mb-5 flex items-center justify-center rounded-full bg-brand-primary/10 p-3">
              <Users size={32} className="text-brand-primary" aria-hidden="true" />
            </div>
            <h3 className="mb-4 text-xl font-semibold">
              Gruppentherapie
            </h3>
            <p className="mb-3 text-3xl font-bold text-brand-primary">
              200€
            </p>
            <p className="text-[var(--text-secondary)]">
              pro Stunde
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Prices;
