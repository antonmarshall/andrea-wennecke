import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { therapyServices, type TherapyServiceId } from '@/data/therapyServices';
import { cn } from '@/lib/utils';
import SectionHeading from './SectionHeading';
import { PORTRAIT_IMAGE, HERO_IMAGE } from '@/constants/images';
import { practiceGalleryImages } from '@/data/practiceGallery';

const TherapyServices = () => {
  const [openId, setOpenId] = useState<TherapyServiceId | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const servicesGridRef = useRef<HTMLDivElement>(null);

  const toggleService = (id: TherapyServiceId) => {
    if (openId === id) {
      closeService();
      return;
    }

    setOpenId(id);
  };

  const closeService = () => {
    setOpenId(null);
    requestAnimationFrame(() => {
      servicesGridRef.current?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
        block: 'start',
      });
    });
  };

  const openService = openId
    ? therapyServices.find((s) => s.id === openId)
    : null;

  useEffect(() => {
    if (openId && panelRef.current) {
      panelRef.current.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
        block: 'start',
      });
    }
  }, [openId]);

  return (
    <section id="therapy" className="bg-surface-muted py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          title="Therapieangebote"
          description="Wählen Sie ein Angebot, um mehr zu erfahren. Die ausführlichen Texte werden noch von Andrea Wennecke ergänzt."
        />

        {/* Responsive Flexbox centers the final row automatically:
            1 card on phones, 2 on tablets, 4 on wide screens.
            No special case for the last service: adding/removing offers keeps the layout balanced. */}
        <div
          ref={servicesGridRef}
          className="mx-auto flex max-w-6xl flex-wrap justify-center gap-4 md:gap-5"
        >
          {therapyServices.map((service) => {
            const Icon = service.icon;
            const isOpen = openId === service.id;

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => toggleService(service.id)}
                aria-expanded={isOpen}
                aria-controls={`therapy-panel-${service.id}`}
                className={cn(
                  'group relative flex w-full shrink-0 flex-col items-center justify-center rounded-xl p-5 sm:p-6 text-center text-white shadow-md transition-all duration-300',
                  'min-h-[156px] sm:min-h-[174px] lg:min-h-[184px]',
                  'sm:w-[calc(50%-0.5rem)] md:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)]',
                  'hover:shadow-lg hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-focus)] focus-visible:ring-offset-2',
                  isOpen &&
                    'ring-2 ring-white ring-offset-2 ring-offset-surface brightness-110 shadow-lg'
                )}
                style={{ backgroundColor: `var(${service.colorVar})`, color: service.id === 'art' ? '#1a2e3d' : undefined }}
              >
                <Icon
                  className="mb-3 opacity-95 transition-transform duration-300 group-hover:scale-110"
                  size={36}
                  strokeWidth={1.5}
                  aria-hidden
                />
                <span className="min-w-0 max-w-full break-words text-lg font-semibold leading-snug [overflow-wrap:anywhere] hyphens-auto">
                  {service.title}
                </span>
                <ChevronDown
                  className={cn(
                    'absolute bottom-3 right-3 h-5 w-5 opacity-70 transition-transform duration-300',
                    isOpen && 'rotate-180'
                  )}
                  aria-hidden
                />
              </button>
            );
          })}
        </div>

        {openService && (
          <div
            ref={panelRef}
            id={`therapy-panel-${openService.id}`}
            role="region"
            aria-labelledby={`therapy-heading-${openService.id}`}
            className="mt-12 overflow-hidden rounded-3xl border border-[var(--border-card)] bg-[var(--surface-elevated)] shadow-[0_20px_55px_rgba(70,50,35,0.10)] animate-panel-in sm:mt-14"
          >
            <div
              className="h-1.5 w-full"
              style={{ backgroundColor: `var(${openService.colorVar})` }}
              aria-hidden="true"
            />
            <div className="grid px-6 pt-5 sm:px-9 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] md:gap-12 lg:px-12">
              <div className="hidden md:block" aria-hidden="true" />
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={closeService}
                  aria-label="Zurück zu den Angeboten"
                  title="Zurück zu den Angeboten"
                  className="group inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--surface)] text-brand-primary transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-focus)] focus-visible:ring-offset-2"
                >
                  <ChevronUp
                    size={28}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:-translate-y-0.5"
                  />
                </button>
              </div>
            </div>
            <div className="grid gap-7 px-6 pb-8 pt-6 sm:px-9 sm:pb-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] md:gap-12 lg:px-12">
              <div className="md:border-r md:border-[var(--border-subtle)] md:pr-10">
                <h3
                  id={`therapy-heading-${openService.id}`}
                  className="text-2xl font-semibold leading-tight tracking-tight text-brand-primary"
                >
                  {openService.title}
                </h3>
                <p className="mt-4 text-base font-medium leading-[1.75] text-[var(--text-secondary)]">
                  {openService.shortDescription}
                </p>
                <figure className="mt-6">
                  <img src={openService.id === 'art' ? practiceGalleryImages[2].image : openService.id === 'expressive' ? HERO_IMAGE : PORTRAIT_IMAGE} alt={openService.id === 'art' ? 'Arbeitstisch im Atelier' : openService.id === 'expressive' ? 'Praxisraum' : 'Porträt von Andrea Wennecke'} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
                  <figcaption className="mt-2 text-xs text-[var(--text-secondary)]">Vorläufiges Foto</figcaption>
                </figure>
              </div>
              <div className="max-w-[66ch] space-y-5 text-[var(--text-primary)]">
                {openService.detailText.split('\n\n').map((paragraph, i) => (
                  <p
                    key={i}
                    className={
                      paragraph.startsWith('[Dieser Text ist ein Platzhalter')
                        ? 'border-t border-[var(--border-subtle)] pt-5 text-sm leading-relaxed text-[var(--text-secondary)]'
                        : 'text-base leading-[1.85] text-[var(--text-primary)]'
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default TherapyServices;
