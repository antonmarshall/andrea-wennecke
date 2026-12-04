import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import SectionHeading from './SectionHeading';

const ContactInfo = ({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) => (
  <div className="flex h-full items-start gap-4 rounded-xl border border-[var(--border-card)] bg-[var(--surface-elevated)] p-5 sm:p-6">
    <div className="shrink-0 text-brand-primary">{icon}</div>
    <div className="min-w-0">
      <h3 className="mb-1 font-semibold text-[var(--text-primary)]">{title}</h3>
      <div className="break-words text-[var(--text-secondary)]">{children}</div>
    </div>
  </div>
);

const ContactSection = () => (
  <section id="contact" className="border-t border-[var(--border-subtle)] bg-surface-muted py-16 md:py-24">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading
        title="Kontakt"
        description="Für ein erstes Gespräch können Sie sich telefonisch oder per E-Mail melden."
      />

      <div className="mx-auto max-w-4xl rounded-3xl border border-[var(--border-card)] bg-[var(--surface-elevated)] p-3 shadow-sm sm:p-5 md:p-6">
        <div className="rounded-2xl border border-[var(--border-card)] bg-[var(--surface-card)] p-6 sm:p-8">
          <h3 className="mb-4 text-xl font-semibold text-brand-primary">
            Erstgespräch
          </h3>
          <p className="max-w-[66ch] leading-[1.8] text-[var(--text-secondary)]">
            Am Anfang steht ein persönliches Gespräch. Sie können mir in Ruhe von Ihrem
            Anliegen erzählen und wir besprechen gemeinsam die nächsten Schritte.
          </p>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:mt-4 sm:grid-cols-2 sm:gap-4">
          <ContactInfo icon={<Phone size={24} />} title="Telefon">
            <a
              href="tel:+494514704742"
              className="font-medium text-brand-primary underline decoration-brand-primary/30 underline-offset-4 hover:decoration-brand-primary"
            >
              +49 451 47047/42
            </a>
            <p className="mt-1 text-sm">
              Bitte hinterlassen Sie eine Nachricht, ich rufe Sie zurück.
            </p>
          </ContactInfo>

          <ContactInfo icon={<Mail size={24} />} title="E-Mail">
            <a
              href="mailto:info@kreativtherapie-wennecke.de"
              className="font-medium text-brand-primary underline decoration-brand-primary/30 underline-offset-4 hover:decoration-brand-primary"
            >
              info@kreativtherapie-wennecke.de
            </a>
          </ContactInfo>

          <ContactInfo icon={<MapPin size={24} />} title="Adresse">
            <p>Beckergrube 11</p>
            <p>23552 Lübeck</p>
          </ContactInfo>

          <ContactInfo icon={<Clock size={24} />} title="Sprechzeiten">
            <p>Mo–Fr: 9:00 – 18:00 Uhr</p>
            <p className="mt-1 text-sm">Termine nach Vereinbarung</p>
          </ContactInfo>
        </div>
      </div>
    </div>
  </section>
);

export default ContactSection;
