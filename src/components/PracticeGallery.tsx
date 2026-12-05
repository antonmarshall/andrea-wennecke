import React from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { practiceGalleryImages } from '@/data/practiceGallery';
import SectionHeading from './SectionHeading';

const PracticeGallery = () => (
  <section id="galerie" className="bg-surface py-14 md:py-20">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading title="Praxisrundgang" description="Ein Blick in die Praxisräume in Lübeck" />
      <Carousel className="mx-auto w-full max-w-5xl px-12 sm:px-14" opts={{ align: 'start', loop: true, slidesToScroll: 1 }} aria-label="Praxisrundgang">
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
        <CarouselPrevious aria-label="Vorheriges Praxisfoto" className="left-0 h-10 w-10 border-[var(--border-subtle)] bg-[var(--gallery-control)] text-brand-primary hover:bg-[var(--gallery-control-hover)] hover:text-brand-primary sm:h-12 sm:w-12" />
        <CarouselNext aria-label="Nächstes Praxisfoto" className="right-0 h-10 w-10 border-[var(--border-subtle)] bg-[var(--gallery-control)] text-brand-primary hover:bg-[var(--gallery-control-hover)] hover:text-brand-primary sm:h-12 sm:w-12" />
      </Carousel>
      <p className="mt-4 text-center text-sm text-[var(--text-secondary)]">{practiceGalleryImages.length} Praxisfotos</p>
    </div>
  </section>
);
export default PracticeGallery;
