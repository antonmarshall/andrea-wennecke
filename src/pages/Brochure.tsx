import React from 'react';
import { Link } from 'react-router-dom';
import { HERO_IMAGE } from '@/constants/images';
import { therapyServices } from '@/data/therapyServices';
import AboutSection from '../components/AboutSection';
import Prices from '../components/Prices';
import ContactSection from '../components/ContactSection';
import Directions from '../components/Directions';
import FaqSection from '../components/FaqSection';
import './Brochure.css';

const artwork = import.meta.env.BASE_URL + 'images/hero-artwork.png';
const chapters = [
  { id: 'home', title: 'Start' },
  { id: 'about', title: 'Zur Person' },
  { id: 'therapy', title: 'Therapieangebote' },
  { id: 'first-session', title: 'Erstgespräch' },
  { id: 'prices', title: 'Honorar' },
  { id: 'contact', title: 'Kontakt' },
];

const go = (id: string) => {
  document.getElementById(id)?.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'start',
  });
};

const ChapterLink = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <button type="button" className="brochure-link" onClick={() => go(id)}>{children}</button>
);

const Brochure = () => (
  <div className="brochure">
    <a className="brochure-skip" href="#/" onClick={event => {
      event.preventDefault();
      document.getElementById('home')?.focus();
    }}>Zum Inhalt</a>
    <header className="brochure-header">
      <div className="brochure-shell brochure-header-inner">
        <button type="button" className="brochure-wordmark" onClick={() => go('home')}>Andrea Wennecke</button>
        <nav aria-label="Hauptnavigation">
          {chapters.slice(1).map(chapter => <ChapterLink key={chapter.id} id={chapter.id}>{chapter.title}</ChapterLink>)}
        </nav>
      </div>
    </header>
    <main>
      <section id="home" tabIndex={-1} aria-labelledby="brochure-title" className="brochure-cover brochure-shell">
        <div className="brochure-cover-top">
          <div className="brochure-kicker"><span>PRAXIS IN LÜBECK</span><span>PSYCHOLOGIE · KUNSTTHERAPIE</span></div>
          <h1 id="brochure-title">Andrea<br className="brochure-mobile-break" /> Wennecke<span>.</span></h1>
          <div className="brochure-subtitle">
            <h2>Psychotherapie<br />und Kunsttherapie</h2>
            <p>Körperorientierte Therapie für Erwachsene und Jugendliche in einem geschützten Raum.</p>
          </div>
        </div>
        <div className="brochure-cover-body">
          <aside className="brochure-contents" aria-label="Inhaltsübersicht">
            <p className="brochure-eyebrow">Zur Orientierung</p>
            {chapters.slice(1).map((chapter, i) => <div className="brochure-contents-row" key={chapter.id}>
              <span aria-hidden="true">0{i+1}</span><ChapterLink id={chapter.id}>{chapter.title}</ChapterLink>
            </div>)}
            <p className="brochure-address">Beckergrube 11<br />23552 Lübeck</p>
          </aside>
          <figure className="brochure-artwork">
            <img src={artwork} alt="Künstlerische Arbeit aus dem Bildbestand der Praxis" loading="eager" decoding="async" />
            <figcaption><span>Bild und Ausdruck</span><span>Psychotherapie &amp; Kunsttherapie</span></figcaption>
          </figure>
        </div>
      </section>

      <div className="brochure-section brochure-about">
        <div className="brochure-shell brochure-chapter-marker"><span>01</span><span>Die Person hinter der Praxis</span></div>
        <AboutSection />
      </div>

      <section id="therapy" className="brochure-section brochure-shell" aria-labelledby="brochure-therapy">
        <div className="brochure-chapter-marker"><span>02</span><span>Therapeutische Arbeit</span></div>
        <div className="brochure-section-intro">
          <h2 id="brochure-therapy">Therapieangebote</h2>
          <p>Gespräch, künstlerischer Ausdruck und körperorientierte Ansätze. Hier finden Sie die unterschiedlichen Angebote der Praxis.</p>
        </div>
        <div className="brochure-services">
          {therapyServices.map((service, i) => (
            <details key={service.id} className="brochure-service" style={{ '--chapter-accent': 'var(' + service.colorVar + ')' } as React.CSSProperties}>
              <summary>
                <span className="brochure-service-number" aria-hidden="true">0{i+1}</span>
                <span className="brochure-service-name"><span>{service.title}</span><small>{service.shortDescription}</small></span>
                <span className="brochure-plus" aria-hidden="true"></span>
              </summary>
              <div className="brochure-service-copy">
                {service.detailText.split('\n\n').map((paragraph, j) => <p key={j} className={paragraph.startsWith('[Dieser Text') ? 'brochure-draft-note' : undefined}>{paragraph}</p>)}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section id="first-session" className="brochure-section brochure-session" aria-labelledby="brochure-session-title">
        <div className="brochure-shell">
          <div className="brochure-chapter-marker"><span>03</span><span>Der erste Kontakt</span></div>
          <div className="brochure-session-grid">
            <figure><img src={HERO_IMAGE} alt="Sitzbereich der Praxis in Lübeck" loading="lazy" decoding="async" /><figcaption>Einblick in die Praxis</figcaption></figure>
            <div className="brochure-session-text">
              <h2 id="brochure-session-title">Das Erstgespräch</h2>
              <p>Am Anfang steht ein persönliches Gespräch. Sie können mir in Ruhe von Ihrem Anliegen erzählen und wir besprechen gemeinsam die nächsten Schritte.</p>
              <div className="brochure-next">
                <ChapterLink id="contact">Kontakt aufnehmen</ChapterLink>
                <ChapterLink id="prices">Honorar ansehen</ChapterLink>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="brochure-section brochure-practical">
        <div className="brochure-shell brochure-chapter-marker"><span>04</span><span>Rahmenbedingungen</span></div>
        <Prices />
      </div>
      <div className="brochure-section brochure-practical">
        <div className="brochure-shell brochure-chapter-marker"><span>05</span><span>Kontakt &amp; Anfahrt</span></div>
        <ContactSection />
        <Directions />
        <FaqSection />
      </div>
    </main>
    <footer className="brochure-footer">
      <div className="brochure-shell">
        <div className="brochure-footer-main"><div><p className="brochure-footer-name">Andrea Wennecke</p><p>Psychotherapie und Kunsttherapie · Lübeck</p></div><div><p>Beckergrube 11 · 23552 Lübeck</p><p><a href="mailto:info@kreativtherapie-wennecke.de">info@kreativtherapie-wennecke.de</a></p><p><a href="tel:+494514704742">+49 451 47047/42</a></p></div></div>
        <div className="brochure-footer-bottom"><span>© {new Date().getFullYear()} Andrea Wennecke</span><div><Link to="/impressum">Impressum</Link><Link to="/datenschutz">Datenschutz</Link><ChapterLink id="home">Nach oben ↑</ChapterLink></div></div>
      </div>
    </footer>
  </div>
);
export default Brochure;
