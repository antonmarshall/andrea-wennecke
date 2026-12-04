import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import SectionHeading from './SectionHeading';

const faqItems = [
  {
    question: 'Wie läuft eine Therapiesitzung ab?',
    answer:
      'Eine typische Therapiesitzung dauert etwa 50–60 Minuten. Nach einem kurzen Gespräch über Ihr aktuelles Befinden und mögliche Themen für die Sitzung, nutzen wir kreative Methoden wie Malen, Gestalten oder körperorientierte Übungen. Zum Abschluss reflektieren wir gemeinsam über den Prozess und die entstandenen Erkenntnisse.',
  },
  {
    question: 'Für wen eignet sich Kreativtherapie?',
    answer:
      'Kreativtherapie eignet sich grundsätzlich für Menschen jeden Alters und mit verschiedensten Anliegen – von Stressbewältigung über Traumaverarbeitung bis hin zu persönlicher Entwicklung. Künstlerische Vorkenntnisse sind nicht erforderlich, da der therapeutische Prozess und nicht das künstlerische Ergebnis im Vordergrund steht.',
  },
  {
    question: 'Werden die Kosten von der Krankenkasse übernommen?',
    answer:
      'Die Kostenübernahme hängt von Ihrer Versicherungssituation ab. Einige private Krankenkassen übernehmen die Kosten teilweise oder vollständig. Gesetzliche Krankenkassen übernehmen die Kosten in der Regel nicht direkt, können aber über bestimmte Zusatzleistungen oder im Rahmen einer ärztlich verordneten Heilmitteltherapie abgedeckt sein. Ich berate Sie gerne zu möglichen Erstattungswegen.',
  },
  {
    question: 'Wie viele Sitzungen sind notwendig?',
    answer:
      'Die Anzahl der notwendigen Sitzungen ist sehr individuell und hängt von Ihrem persönlichen Anliegen und Ihren Zielen ab. Manche Menschen profitieren bereits von 5–10 Sitzungen, während andere eine längerfristige Begleitung wünschen. Nach einem Erstgespräch können wir gemeinsam einen Therapieplan entwickeln und diesen regelmäßig an Ihre Bedürfnisse anpassen.',
  },
  {
    question: 'Brauche ich künstlerische Erfahrung für die Kunsttherapie?',
    answer:
      'Nein, künstlerische Vorkenntnisse oder Talente sind nicht notwendig. In der Kunsttherapie geht es nicht um ästhetische Bewertungen oder handwerkliches Können, sondern um den therapeutischen Prozess und die persönliche Ausdrucksmöglichkeit. Alle Materialien und Techniken werden so eingesetzt, dass sie für jeden zugänglich sind.',
  },
];

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="border-t border-[var(--border-subtle)] bg-surface-muted py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading title="Häufig gestellte Fragen" />

        <div className="mx-auto max-w-3xl space-y-3">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <article
                key={item.question}
                className="overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--surface-elevated)] shadow-sm"
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="group flex min-h-16 w-full items-center justify-between gap-5 px-5 py-4 text-left text-base font-semibold text-brand-primary transition-colors hover:bg-brand-primary/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ring-focus)] sm:px-6 sm:text-lg"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      size={22}
                      aria-hidden="true"
                      className={cn(
                        'shrink-0 transition-transform duration-300',
                        isOpen && 'rotate-180'
                      )}
                    />
                  </button>
                </h3>

                <div
                  id={answerId}
                  aria-hidden={!isOpen}
                  className={cn(
                    'grid transition-[grid-template-rows] duration-300 ease-out',
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-[var(--border-subtle)] px-5 py-5 leading-[1.8] text-[var(--text-secondary)] sm:px-6 sm:py-6">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
