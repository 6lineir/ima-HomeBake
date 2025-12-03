import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CakeCard } from '@/components/cake-card';
import ScrollReveal from '@/components/scroll-reveal';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import type { Cake } from '@/types';
import { Instagram, Phone, Mail, ArrowRight } from 'lucide-react';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-cake');
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-image');

  const cakeDetails: Omit<Cake, 'imageUrl' | 'imageHint'>[] = [
    {
      id: 'cake-1',
      name: 'Pink Macaron Delight',
      price: '$55.00',
      description: 'Layers of vanilla sponge with a raspberry cream filling, adorned with pink macarons.',
    },
    {
      id: 'cake-2',
      name: 'Classic White Floral',
      price: '$75.00',
      description: 'An elegant white cake decorated with fresh, seasonal flowers. Perfect for any celebration.',
    },
    {
      id: 'cake-3',
      name: 'Chocolate Drip Dream',
      price: '$60.00',
      description: 'A rich chocolate cake with a decadent dark chocolate drip and assorted chocolate toppings.',
    },
    {
      id: 'cake-4',
      name: 'Tiered Celebration Cake',
      price: '$150.00',
      description: 'A stunning multi-tiered cake, customizable for weddings, anniversaries, and big events.',
    },
    {
      id: 'cake-5',
      name: 'Whimsical Creation',
      price: '$65.00',
      description: 'Bring your favorite characters to life with our fun and creative cartoon-themed cakes.',
    },
    {
      id: 'cake-6',
      name: 'Minimalist Elegance',
      price: '$50.00',
      description: 'A simple yet beautiful cake with clean lines and a touch of modern design.',
    },
  ];

  const cakes: Cake[] = cakeDetails
    .map((cakeInfo) => {
      const image = PlaceHolderImages.find((img) => img.id === cakeInfo.id);
      return {
        ...cakeInfo,
        imageUrl: image?.imageUrl || '',
        imageHint: image?.imageHint || '',
      };
    })
    .filter((cake) => cake.imageUrl);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[90vh] min-h-[600px] w-full flex items-center justify-center text-center text-white">
          <div className="absolute inset-0 bg-black/40 z-10" />
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt="Artisan cake"
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="relative z-20 flex flex-col items-center px-4">
            <ScrollReveal>
              <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl drop-shadow-lg">
                Baking Dreams into Reality
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="mt-4 max-w-2xl text-lg md:text-xl font-body drop-shadow-md">
                Welcome to Ima HomeBake, where every cake is a piece of art, baked with love and the finest ingredients.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <Button asChild size="lg" className="mt-8">
                <Link href="#gallery">
                  View Our Creations <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </ScrollReveal>
          </div>
        </section>

        {/* Cake Showcase Section */}
        <section id="gallery" className="py-16 sm:py-24">
          <div className="container mx-auto px-4">
            <ScrollReveal className="text-center mb-12">
              <h2 className="font-headline text-4xl md:text-5xl font-bold text-foreground">Our Creations</h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Each cake is a unique masterpiece, crafted to make your special moments even sweeter.
              </p>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {cakes.map((cake, index) => (
                <ScrollReveal key={cake.id} delay={index * 100}>
                  <CakeCard cake={cake} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 sm:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <ScrollReveal>
                {aboutImage && (
                  <Image
                    src={aboutImage.imageUrl}
                    alt="Ima, the baker"
                    width={800}
                    height={600}
                    className="rounded-lg shadow-xl object-cover aspect-square md:aspect-[4/3]"
                    data-ai-hint={aboutImage.imageHint}
                  />
                )}
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <h2 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
                  From Passion to Profession
                </h2>
                <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                  Ima HomeBake started in a small kitchen with a big dream: to share the joy of delicious, homemade cakes. My name is Ima, and my passion for baking has been a lifelong journey. I pour my heart into every creation, combining traditional recipes with modern artistry to create cakes that are as beautiful as they are tasty.
                </p>
                <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                  Using only the finest ingredients, I ensure that every bite is a moment of pure bliss. Thank you for letting me be a part of your celebrations.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 sm:py-24">
          <div className="container mx-auto px-4 text-center">
            <ScrollReveal>
              <h2 className="font-headline text-4xl md:text-5xl font-bold text-foreground">Get in Touch</h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Have a question or want to order a custom cake? I'd love to hear from you.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div className="mt-10 flex flex-wrap justify-center gap-8 md:gap-12">
                <a href="https://www.instagram.com/ima.homebake" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                  <Instagram className="h-8 w-8 text-primary" />
                  <span className="text-lg font-medium group-hover:underline">@ima.homebake</span>
                </a>
                <a href="mailto:hello@imahomebake.com" className="flex items-center gap-3 group">
                  <Mail className="h-8 w-8 text-primary" />
                  <span className="text-lg font-medium group-hover:underline">hello@imahomebake.com</span>
                </a>
                <a href="tel:+1-234-567-890" className="flex items-center gap-3 group">
                  <Phone className="h-8 w-8 text-primary" />
                  <span className="text-lg font-medium group-hover:underline">+1 (234) 567-890</span>
                </a>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
