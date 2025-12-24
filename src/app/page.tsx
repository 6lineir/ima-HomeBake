
'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { InstagramPost } from '@/components/instagram-post';
import ScrollReveal from '@/components/scroll-reveal';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import { Instagram, Phone, Mail, ArrowRight } from 'lucide-react';
import { ProcessSection } from '@/components/process-section';
import { useLanguage } from '@/context/language-context';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

type InstagramPostType = ImagePlaceholder & {
  caption: string;
  likes: number;
  comments: number;
  isReel?: boolean;
}

export default function Home() {
  const { t, language } = useLanguage();
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-image');
  const certificateImage = PlaceHolderImages.find((img) => img.id === 'certificate-image');
  const heroImages = PlaceHolderImages.filter(img => ['hero-cake', 'cake-1', 'cake-2', 'cake-3'].includes(img.id));
  const [instagramPosts, setInstagramPosts] = useState<InstagramPostType[]>([]);

  useEffect(() => {
    const generatedPosts = PlaceHolderImages.filter(
      (img) => img.id.startsWith('cake-')
    ).slice(0, 9).map((img, index) => ({
      ...img,
      caption: `Another beautiful creation! #${img.imageHint.replace(' ', '')} #ImaHomeBake`,
      likes: Math.floor(Math.random() * 200) + 50,
      comments: Math.floor(Math.random() * 30) + 5,
      isReel: index % 4 === 0,
    }));
    setInstagramPosts(generatedPosts);
  }, []);

  const autoplayPlugin = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  return (
    <div dir={language === 'fa' ? 'rtl' : 'ltr'} className={`flex flex-col min-h-screen`}>
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-screen min-h-[700px] w-full flex items-center justify-center text-center text-foreground overflow-hidden">
            <Carousel
              className="absolute inset-0 w-full h-full"
              plugins={[autoplayPlugin.current]}
              onMouseEnter={autoplayPlugin.current.stop}
              onMouseLeave={autoplayPlugin.current.reset}
              opts={{ loop: true }}
            >
              <CarouselContent className="h-full">
                {heroImages.map((image, index) => (
                  <CarouselItem key={image.id} className="h-full">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover"
                      priority={index === 0}
                      sizes="100vw"
                      data-ai-hint={image.imageHint}
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          <div className="absolute inset-0 bg-black/30 z-10" />
          <div className="relative z-20 flex flex-col items-center px-4">
            <ScrollReveal>
              <h1 className={`text-5xl md:text-7xl lg:text-8xl drop-shadow-lg text-white ${language === 'fa' ? 'font-lalezar' : 'font-headline'}`}>
                {t('heroTitle')}
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={500}>
              <p className={`mt-4 max-w-2xl text-lg md:text-xl text-white/90 drop-shadow-md ${language === 'fa' ? 'font-vazir' : 'font-body'}`}>
                {t('heroSubtitle')}
              </p>
            </ScrollReveal>
            <ScrollReveal delay={700}>
              <Button asChild size="lg" className={`mt-8 jelly-hover glow ${language === 'fa' ? 'font-vazir' : 'font-body'}`}>
                <Link href="#gallery">
                  {t('heroButton')} <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </ScrollReveal>
          </div>
        </section>

        {/* Process Section */}
        <ProcessSection />

        {/* Instagram Gallery Section */}
        <section id="gallery" className="py-16 sm:py-24 bg-accent/50">
          <div className="container mx-auto px-4">
            <ScrollReveal className="text-center mb-12">
              <h2 className={`text-4xl md:text-5xl font-bold text-foreground ${language === 'fa' ? 'font-lalezar' : 'font-headline'}`}>{t('instagramTitle')}</h2>
              <p className={`mt-4 max-w-2xl mx-auto text-lg text-muted-foreground ${language === 'fa' ? 'font-vazir' : 'font-body'}`}>
                {t('instagramSubtitle')}
              </p>
               <Button asChild variant="outline" className={`mt-6 jelly-hover ${language === 'fa' ? 'font-vazir' : 'font-body'}`}>
                <a href="https://www.instagram.com/ima.homebake" target="_blank" rel="noopener noreferrer">
                  <Instagram className="mr-2 h-5 w-5" /> {t('followUs')}
                </a>
              </Button>
            </ScrollReveal>
            <Carousel
              opts={{
                align: "center",
                loop: true,
              }}
              plugins={[
                Autoplay({
                  delay: 3000,
                  stopOnInteraction: true,
                }),
              ]}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {instagramPosts.map((post) => (
                  <CarouselItem key={post.id} className="md:basis-1/2 lg:basis-1/3 pl-4">
                     <div className="float jelly-hover" style={{animationDelay: `${Math.random() * 2}s`}}>
                       <InstagramPost post={post} />
                     </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 sm:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-5 gap-12 items-center">
              <ScrollReveal className="md:col-span-2">
                {aboutImage && (
                  <Image
                    src={aboutImage.imageUrl}
                    alt="Ima, the baker"
                    width={800}
                    height={1000}
                    className="rounded-lg shadow-xl object-cover w-full h-full aspect-[4/5] jelly-hover"
                    data-ai-hint={aboutImage.imageHint}
                  />
                )}
              </ScrollReveal>
              <div className="md:col-span-3 space-y-6">
                <ScrollReveal delay={200}>
                  <h2 className={`text-4xl md:text-5xl font-bold text-foreground ${language === 'fa' ? 'font-lalezar' : 'font-headline'}`}>
                    {t('aboutTitle')}
                  </h2>
                  <p className={`mt-4 text-lg text-muted-foreground leading-relaxed ${language === 'fa' ? 'font-vazir' : 'font-body'}`}>
                    {t('aboutParagraph1')}
                  </p>
                  <p className={`text-lg text-muted-foreground leading-relaxed mt-4 ${language === 'fa' ? 'font-vazir' : 'font-body'}`}>
                    {t('aboutParagraph2')}
                  </p>
                </ScrollReveal>
                <ScrollReveal delay={400}>
                    {certificateImage && (
                        <div className="mt-8">
                            <a href={certificateImage.postUrl} target="_blank" rel="noopener noreferrer" className="jelly-hover block">
                                <Image
                                    src={certificateImage.imageUrl}
                                    alt={certificateImage.description}
                                    width={400}
                                    height={300}
                                    className="rounded-lg shadow-xl object-contain w-full h-auto max-w-md mx-auto"
                                    data-ai-hint={certificateImage.imageHint}
                                />
                            </a>
                        </div>
                    )}
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 sm:py-24 bg-accent/50">
          <div className="container mx-auto px-4 text-center">
            <ScrollReveal>
              <h2 className={`text-4xl md:text-5xl font-bold text-foreground ${language === 'fa' ? 'font-lalezar' : 'font-headline'}`}>{t('contactTitle')}</h2>
              <p className={`mt-4 max-w-2xl mx-auto text-lg text-muted-foreground ${language === 'fa' ? 'font-vazir' : 'font-body'}`}>
                {t('contactSubtitle')}
              </p>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div className="mt-10 flex flex-wrap justify-center gap-4 sm:gap-8 md:gap-12">
                <Button asChild variant="ghost" className="jelly-hover text-lg">
                  <a href="https://www.instagram.com/ima.homebake" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                    <Instagram className="h-7 w-7 text-primary" />
                    <span className={`group-hover:underline ${language === 'fa' ? 'font-vazir' : 'font-body'}`}>@ima.homebake</span>
                  </a>
                </Button>
                <Button asChild variant="ghost" className="jelly-hover text-lg">
                  <a href="mailto:hello@imahomebake.com" className="flex items-center gap-3 group">
                    <Mail className="h-7 w-7 text-primary" />
                    <span className={`group-hover:underline ${language === 'fa' ? 'font-vazir' : 'font-body'}`}>hello@imahomebake.com</span>
                  </a>
                </Button>
                <Button asChild variant="ghost" className="jelly-hover text-lg">
                  <a href="tel:+1-234-567-890" className="flex items-center gap-3 group">
                    <Phone className="h-7 w-7 text-primary" />
                    <span className={`group-hover:underline ${language === 'fa' ? 'font-vazir' : 'font-body'}`}>+1 (234) 567-890</span>
                  </a>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

    