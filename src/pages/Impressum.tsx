
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Impressum = () => {
  return (
    <div className="flex min-h-screen flex-col bg-surface-muted">
      <Header />
      <main className="mx-auto w-full max-w-4xl flex-grow px-5 py-16 sm:px-8 md:py-24">
        <h1 className="text-3xl font-semibold tracking-tight text-brand-primary sm:text-4xl">
          Impressum
        </h1>
        <div className="mt-10 space-y-8 rounded-3xl border border-[var(--border-card)] bg-[var(--surface-elevated)] p-6 shadow-sm sm:p-10">
          <section>
            <h2 className="text-xl font-semibold mb-3">Angaben gemäß § 5 TMG</h2>
            <p>Andrea Wennecke</p>
            <p>Kreativtherapeutin</p>
            <p>Beckergrube 11</p>
            <p>23552 Lübeck</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Kontakt</h2>
            <p>Telefon: +49 451 47047/42</p>
            <p>E-Mail: info@kreativtherapie-wennecke.de</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Berufsbezeichnung und berufsrechtliche Regelungen</h2>
            <p>Berufsbezeichnung: Kreativtherapeutin</p>
            <p>Zuständige Kammer: [Kammer einfügen]</p>
            <p>Verliehen durch: [Institution einfügen]</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Impressum;
