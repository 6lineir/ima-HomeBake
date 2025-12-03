import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { InstagramPost } from '@/components/instagram-post';
import ScrollReveal from '@/components/scroll-reveal';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Instagram, Phone, Mail, ArrowRight, ChefHat, Spatula, CakeSlice } from 'lucide-react';
import { HeroVideo } from '@/components/hero-video';
import { ProcessSection } from '@/components/process-section';

export default function Home() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-image');

  // We'll use the existing cake images as our instagram posts for now.
  const instagramPosts = PlaceHolderImages.filter(
    (img) => img.id.startsWith('cake-')
  ).map((img) => ({
    id: img.id,
    imageUrl: img.imageUrl,
    imageHint: img.imageHint,
    caption: `Another beautiful creation! #${img.imageHint.replace(' ', '')} #ImaHomeBake`,
    likes: Math.floor(Math.random() * 200) + 50,
    comments: Math.floor(Math.random() * 30) + 5,
  }));


  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[90vh] min-h-[600px] w-full flex items-center justify-center text-center text-white overflow-hidden">
          <HeroVideo />
          <div className="absolute inset-0 bg-black/50 z-10" />
          <div className="relative z-20 flex flex-col items-center px-4">
            <ScrollReveal>
              <div className="animate-text-reveal-foreground [text-wrap:balance]" style={{animationDelay: '0.5s'}}>
                <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl drop-shadow-lg bg-clip-text text-transparent bg-gradient-to-br from-white via-neutral-200 to-white">
                  Baking Dreams into Reality
                </h1>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={500}>
              <p className="mt-4 max-w-2xl text-lg md:text-xl font-body drop-shadow-md">
                Welcome to Ima HomeBake, where every cake is a piece of art, baked with love and the finest ingredients.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={700}>
              <Button asChild size="lg" className="mt-8">
                <Link href="#gallery">
                  View Our Creations <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </ScrollReveal>
          </div>
        </section>

        {/* Process Section */}
        <ProcessSection />

        {/* Instagram Gallery Section */}
        <section id="gallery" className="py-16 sm:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <ScrollReveal className="text-center mb-12">
              <h2 className="font-headline text-4xl md:text-5xl font-bold text-foreground">Follow Our Journey on Instagram</h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                See our latest creations and behind-the-scenes moments.
              </p>
               <Button asChild variant="outline" className="mt-6">
                <a href="https://www.instagram.com/ima.homebake" target="_blank" rel="noopener noreferrer">
                  <Instagram className="mr-2 h-5 w-5" /> Follow @ima.homebake
                </a>
              </Button>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {instagramPosts.map((post, index) => (
                <ScrollReveal key={post.id} delay={index * 100}>
                  <InstagramPost post={post} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 sm:py-24 bg-background">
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
        <section id="contact" className="py-16 sm:py-24 bg-secondary">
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
