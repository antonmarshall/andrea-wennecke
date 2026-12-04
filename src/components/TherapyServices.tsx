import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { therapyServices, type TherapyServiceId } from '@/data/therapyServices';
import { cn } from '@/lib/utils';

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
    <section id="therapy" className="py-20 bg-surface">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="text-3xl font-bold text-center mb-4 text-brand-primary">
          Therapieangebote
        </h2>
        <p className="text-center text-[var(--text-secondary)] max-w-2xl mx-auto mb-12">
          Wählen Sie ein Angebot, um mehr zu erfahren. Die ausführlichen Texte
          werden noch von Andrea Wennecke ergänzt.
        </p>

        {/* Responsive Flexbox centers the final row automatically:
            1 card on phones, 2 on tablets, 4 on wide screens.
            No special case for the last service: adding/removing offers keeps the layout balanced. */}
        <div
          ref={servicesGridRef}
          className="mx-auto flex max-w-6xl scroll-mt-[5.75rem] flex-wrap justify-center gap-4 md:gap-5"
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
                style={{ backgroundColor: `var(${service.colorVar})` }}
              >
                <Icon
                  className="mb-3 opacity-95 transition-transform duration-300 group-hover:scale-110"
                  size={36}
                  strokeWidth={1.5}
                  aria-hidden
                />
                <span className="text-lg font-semibold leading-snug">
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
            className="mt-7 scroll-mt-[5.75rem] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-panel)] shadow-sm animate-panel-in"
          >
            <div
              className="h-1.5 w-full"
              style={{ backgroundColor: `var(${openService.colorVar})` }}
              aria-hidden="true"
            />
            <div className="flex justify-start px-6 pt-5 sm:px-9 lg:px-12">
              <button
                type="button"
                onClick={closeService}
                className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--surface-elevated)] px-4 py-2 text-sm font-medium text-brand-primary shadow-sm transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-focus)] focus-visible:ring-offset-2"
              >
                <ChevronUp
                  size={19}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-y-0.5"
                />
                Zurück zu den Angeboten
              </button>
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
