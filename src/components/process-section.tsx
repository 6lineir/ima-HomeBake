
'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import ScrollReveal from './scroll-reveal';
import { ChefHat, Wand2, CakeSlice } from 'lucide-react';
import './process-section.css';

const processSteps = [
  {
    icon: ChefHat,
    title: 'Finest Ingredients',
    description: 'We start with the highest quality ingredients, sourced for freshness and flavor.',
    imageId: 'process-1',
  },
  {
    icon: Wand2,
    title: 'Expert Craftsmanship',
    description: 'Each cake is skillfully crafted by hand, with passion and precision in every detail.',
    imageId: 'process-2',
  },
  {
    icon: CakeSlice,
    title: 'Artistic Finishing',
    description: 'The final touch is a work of art, designed to be as beautiful as it is delicious.',
    imageId: 'process-3',
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <ScrollReveal className="text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-foreground">Our Artful Process</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            From our kitchen to your celebration, every step is a labor of love.
          </p>
        </ScrollReveal>

        <div className="process-grid">
          {processSteps.map((step, index) => {
            const image = PlaceHolderImages.find((img) => img.id === step.imageId);
            return (
              <div key={index} className="process-step">
                <div className="process-image-wrapper">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={step.title}
                      width={600}
                      height={800}
                      className="process-image"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                </div>
                <div className="process-content">
                  <div className="process-icon-wrapper">
                    <step.icon className="process-icon" />
                  </div>
                  <h3 className="process-title">{step.title}</h3>
                  <p className="process-description">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
