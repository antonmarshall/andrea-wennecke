import React from 'react';
import { ArrowUpRight, GraduationCap, Award, Briefcase } from 'lucide-react';
import { PORTRAIT_IMAGE } from '@/constants/images';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

const AboutSection = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-surface-muted py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-14 lg:gap-20">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-medium tracking-[0.08em] text-brand-accent">
              Andrea Wennecke
            </p>
            <h2
              id="about-heading"
              className="text-3xl font-semibold leading-tight tracking-tight text-brand-primary sm:text-4xl"
            >
              Über mich
            </h2>
            <p className="mt-6 text-base leading-[1.85] text-[var(--text-secondary)] sm:text-lg">
              Als Psychologin und Kunsttherapeutin verbinde ich im therapeutischen Arbeiten
              Gespräche mit kreativen und körperorientierten Ansätzen.
            </p>
            <p className="mt-4 text-base leading-[1.85] text-[var(--text-secondary)]">
              Mir ist ein geschützter Rahmen wichtig, in dem Erwachsene und Jugendliche
              ihren Anliegen auf unterschiedliche Weise begegnen können.
            </p>

            <Dialog>
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="group mt-7 inline-flex min-h-11 items-center gap-2 text-base font-medium text-brand-primary underline decoration-brand-accent/60 underline-offset-[6px] transition-colors hover:text-brand-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-focus)] focus-visible:ring-offset-4"
                >
                  Mehr über mich
                  <ArrowUpRight
                    size={19}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </button>
              </DialogTrigger>

              <DialogContent className="max-h-[88vh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-3xl border-[var(--border-card)] bg-[var(--surface-elevated)] p-0 text-[var(--text-primary)] shadow-[0_30px_90px_rgba(26,42,55,0.22)]">
                <div className="px-6 pb-8 pt-16 sm:px-10 sm:pb-10 sm:pt-14">
                  <DialogHeader className="max-w-2xl pr-8 text-left">
                    <p className="text-sm font-medium tracking-[0.08em] text-brand-accent">
                      Andrea Wennecke
                    </p>
                    <DialogTitle className="text-3xl font-semibold leading-tight text-brand-primary sm:text-4xl">
                      Mein beruflicher Werdegang
                    </DialogTitle>
                    <DialogDescription className="text-base leading-relaxed text-[var(--text-secondary)]">
                      Psychotherapeutin und Kunsttherapeutin in Lübeck. Wissenschaftlich
                      fundierte Methoden verbinde ich mit kreativen und körperorientierten
                      Ansätzen.
                    </DialogDescription>
                  </DialogHeader>

                  <div className="mt-8 grid gap-5 lg:grid-cols-2">
                    <section className="rounded-2xl border border-[var(--border-card)] bg-[var(--surface)] p-5 sm:p-6">
                      <div className="mb-5 flex items-center gap-3">
                        <div className="rounded-full bg-brand-primary/10 p-3 text-brand-primary">
                          <GraduationCap size={24} aria-hidden="true" />
                        </div>
                        <h3 className="text-xl font-semibold text-brand-primary">
                          Qualifikationen & Ausbildung
                        </h3>
                      </div>

                      <div className="space-y-5 text-[var(--text-secondary)]">
                        <div>
                          <h4 className="font-medium text-[var(--text-primary)]">
                            Studium der Psychologie
                          </h4>
                          <p className="mt-1">Universität Hamburg, Abschluss mit Diplom</p>
                        </div>
                        <div>
                          <div className="mb-2 flex items-center gap-2">
                            <Award size={19} className="text-brand-accent" aria-hidden="true" />
                            <h4 className="font-medium text-[var(--text-primary)]">
                              Weiterbildungen & Zertifizierungen
                            </h4>
                          </div>
                          <ul className="space-y-2 pl-5 marker:text-brand-accent">
                            <li className="list-disc">Zertifizierte Kunsttherapeutin</li>
                            <li className="list-disc">Traumatherapie-Ausbildung</li>
                            <li className="list-disc">Supervisionsausbildung</li>
                            <li className="list-disc">Fortbildungen in therapeutischen Methoden</li>
                          </ul>
                        </div>
                      </div>
                    </section>

                    <section className="rounded-2xl border border-[var(--border-card)] bg-[var(--surface)] p-5 sm:p-6">
                      <div className="mb-5 flex items-center gap-3">
                        <div className="rounded-full bg-brand-primary/10 p-3 text-brand-primary">
                          <Briefcase size={24} aria-hidden="true" />
                        </div>
                        <h3 className="text-xl font-semibold text-brand-primary">
                          Berufserfahrung
                        </h3>
                      </div>
                      <ul className="space-y-3 pl-5 text-[var(--text-secondary)] marker:text-brand-accent">
                        <li className="list-disc">Langjährige psychotherapeutische Praxis</li>
                        <li className="list-disc">Kunsttherapie und Traumatherapie</li>
                        <li className="list-disc">Arbeit mit Jugendlichen und Erwachsenen</li>
                        <li className="list-disc">
                          Kultursensible Therapie und migrationssensible Kontexte
                        </li>
                        <li className="list-disc">Supervision und Weiterbildung für Fachkräfte</li>
                      </ul>
                    </section>

                    <section className="rounded-2xl border border-[var(--border-card)] bg-[var(--surface-panel)] p-5 sm:p-6 lg:col-span-2">
                      <h3 className="text-xl font-semibold text-brand-primary">
                        Therapeutischer Ansatz
                      </h3>
                      <p className="mt-3 leading-[1.8] text-[var(--text-secondary)]">
                        Als studierte Psychologin und erfahrene Therapeutin verbinde ich
                        wissenschaftlich fundierte Methoden mit kreativen Ansätzen. Mein
                        therapeutischer Werdegang ist geprägt von kontinuierlicher Weiterbildung
                        und der Integration verschiedener therapeutischer Methoden, um eine
                        individuelle Begleitung zu ermöglichen.
                      </p>
                    </section>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* The portrait remains a single natural photo; an adjusted crop
              brings Andrea's face higher in the frame without editing the file. */}
          <div className="mx-auto w-full max-w-[360px] md:max-w-[420px]">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-surface shadow-sm">
              <img
                src={PORTRAIT_IMAGE}
                alt="Portrait von Andrea Wennecke vor grünen Pflanzen"
                className="h-full w-full -translate-y-[7%] scale-[1.10] object-cover object-[center_68%]"
                loading="lazy"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
