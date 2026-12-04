import React from 'react';
import { HERO_IMAGE } from '@/constants/images';

type ContactSectionProps = {
  showPracticePhoto?: boolean;
};

const ContactSection = ({ showPracticePhoto = false }: ContactSectionProps) => (
  <section id="contact" aria-labelledby="contact-heading" className="border-t border-[var(--border-subtle)] bg-surface-muted py-14 md:py-20">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className={showPracticePhoto ? 'grid min-w-0 items-center gap-8 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:gap-12' : 'grid min-w-0 gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-16'}>
        {showPracticePhoto && (
          <figure className="min-w-0">
            <img src={HERO_IMAGE} alt="Sitzbereich der Praxis in Lübeck" className="aspect-[4/3] w-full object-cover" loading="lazy" decoding="async" />
            <figcaption className="mt-2 text-sm text-[var(--text-secondary)]">Einblick in die Praxis</figcaption>
          </figure>
        )}
        <div className="min-w-0">
          <h2 id="contact-heading" className="editorial-heading mb-5 text-3xl leading-tight text-[var(--text-primary)] sm:text-4xl">Kontakt und Erstgespräch</h2>
          <p className="max-w-[46ch] text-base leading-[1.8] text-[var(--text-secondary)] sm:text-lg">
            Für die Vereinbarung eines Erstgesprächs rufen Sie mich gerne an. Falls Sie mich nicht persönlich erreichen, hinterlassen Sie bitte eine Nachricht. Ich rufe Sie zurück.
          </p>
          <a href="tel:+494514704742" className="mt-5 inline-flex min-h-11 max-w-full items-center text-[clamp(1.35rem,4vw,1.9rem)] font-medium text-brand-primary underline decoration-1 underline-offset-[6px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
            +49 451 47047/42
          </a>
        </div>
        <dl className={showPracticePhoto ? 'grid min-w-0 gap-x-8 gap-y-5 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-2 md:col-span-2 lg:grid-cols-3' : 'grid min-w-0 gap-5 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-2 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0'}>
          <div className="min-w-0">
            <dt className="font-medium text-[var(--text-primary)]">E-Mail</dt>
            <dd className="mt-1 text-[var(--text-secondary)]"><a href="mailto:info@kreativtherapie-wennecke.de" className="text-brand-primary underline underline-offset-4 [overflow-wrap:anywhere]">info@kreativtherapie-wennecke.de</a></dd>
          </div>
          <div>
            <dt className="font-medium text-[var(--text-primary)]">Praxisadresse</dt>
            <dd className="mt-1 text-[var(--text-secondary)]">Beckergrube 11<br />23552 Lübeck</dd>
          </div>
          <div>
            <dt className="font-medium text-[var(--text-primary)]">Sprechzeiten</dt>
            <dd className="mt-1 text-[var(--text-secondary)]">Mo–Fr: 9:00 – 18:00 Uhr<br />Termine nach Vereinbarung</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
);
export default ContactSection;
