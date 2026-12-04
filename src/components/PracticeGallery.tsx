import React from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { practiceGalleryImages } from '@/data/practiceGallery';
import SectionHeading from './SectionHeading';

const PracticeGallery = () => (
  <section id="galerie" className="bg-surface py-14 md:py-20">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading title="Praxisrundgang" description="Ein Blick in die Praxisräume in Lübeck" />
      <Carousel className="mx-auto w-full max-w-5xl" opts={{ align: 'start', loop: true }}>
        <CarouselContent>
          {practiceGalleryImages.map(image => (
            <CarouselItem key={image.id} className="basis-full sm:basis-1/2 lg:basis-1/3">
              <figure className="h-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-surface-elevated">
                <img src={image.image} alt={image.title} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                <figcaption className="p-4 sm:p-5">
                  <h3 className="text-lg font-semibold text-brand-primary">{image.title}</h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">{image.description}</p>
                </figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-5 flex items-center justify-center gap-4">
          <CarouselPrevious aria-label="Vorheriges Praxisfoto" className="static h-11 w-11 translate-y-0 border-[var(--border-subtle)] bg-surface-muted text-brand-primary" />
          <CarouselNext aria-label="Nächstes Praxisfoto" className="static h-11 w-11 translate-y-0 border-[var(--border-subtle)] bg-surface-muted text-brand-primary" />
        </div>
      </Carousel>
    </div>
  </section>
);
export default PracticeGallery;
