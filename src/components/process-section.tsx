'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import ScrollReveal from './scroll-reveal';
import { ChefHat, Wand2, CakeSlice } from 'lucide-react';
import './process-section.css';
import { useLanguage } from '@/context/language-context';

export function ProcessSection() {
    const { t, language } = useLanguage();

    const processSteps = [
        {
          icon: ChefHat,
          title: t('processStep1Title'),
          description: t('processStep1Desc'),
          imageId: 'process-1',
        },
        {
          icon: Wand2,
          title: t('processStep2Title'),
          description: t('processStep2Desc'),
          imageId: 'process-2',
        },
        {
          icon: CakeSlice,
          title: t('processStep3Title'),
          description: t('processStep3Desc'),
          imageId: 'process-3',
        },
      ];

  return (
    <section id="process" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <ScrollReveal className="text-center mb-12">
          <h2 className={`text-4xl md:text-5xl font-bold text-foreground ${language === 'fa' ? 'font-lalezar' : 'font-headline'}`}>{t('processTitle')}</h2>
          <p className={`mt-4 max-w-2xl mx-auto text-lg text-muted-foreground ${language === 'fa' ? 'font-vazir' : 'font-body'}`}>
            {t('processSubtitle')}
          </p>
        </ScrollReveal>

        <div className="process-grid">
          {processSteps.map((step, index) => {
            const image = PlaceHolderImages.find((img) => img.id === step.imageId);
            return (
              <div key={index} className="process-step jelly-hover">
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
                  <h3 className={`process-title ${language === 'fa' ? 'font-lalezar' : 'font-headline'}`}>{step.title}</h3>
                  <p className={`process-description ${language === 'fa' ? 'font-vazir' : 'font-body'}`}>{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
