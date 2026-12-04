import React from 'react';
import SectionHeading from './SectionHeading';

const ContactSection = () => (
  <section id="contact" className="bg-surface py-14 md:py-20">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading title="Kontakt" />
      <div className="mx-auto grid max-w-5xl gap-9 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <h3 className="text-xl font-semibold text-brand-primary">Erstgespräch</h3>
          <p className="mt-3 max-w-[48ch] leading-[1.8] text-[var(--text-secondary)]">Termine vereinbare ich nach einem ersten telefonischen Kontakt.</p>
          <a href="tel:+494514704742" className="mt-5 inline-block text-[clamp(1.3rem,4vw,1.85rem)] font-medium text-brand-primary underline underline-offset-4">+49 451 47047/42</a>
          <p className="mt-2 text-[var(--text-secondary)]">Bitte hinterlassen Sie eine Nachricht, ich rufe Sie zurück.</p>
        </div>
        <dl className="grid min-w-0 gap-4 border-t border-[var(--border-subtle)] pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div><dt className="font-semibold">E-Mail</dt><dd className="text-[var(--text-secondary)]"><a href="mailto:info@kreativtherapie-wennecke.de" className="underline [overflow-wrap:anywhere]">info@kreativtherapie-wennecke.de</a></dd></div>
          <div><dt className="font-semibold">Adresse</dt><dd className="text-[var(--text-secondary)]">Beckergrube 11<br />23552 Lübeck</dd></div>
          <div><dt className="font-semibold">Sprechzeiten</dt><dd className="text-[var(--text-secondary)]">Mo–Fr: 9:00 – 18:00 Uhr<br />Termine nach Vereinbarung</dd></div>
        </dl>
      </div>
    </div>
  </section>
);
export default ContactSection;
