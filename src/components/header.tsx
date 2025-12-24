'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Menu, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/language-context';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Header() {
  const { t, language, setLanguage } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMobileMenuOpen(false);

  const navLinks = [
    { href: '#process', label: t('navProcess') },
    { href: '#gallery', label: t('navGallery') },
    { href: '#about', label: t('navAbout') },
    { href: '#contact', label: t('navContact') },
  ];

  const handleLanguageChange = (lang: 'en' | 'fa') => {
    setLanguage(lang);
  };

  return (
    <header
      className={cn(
        'fixed top-0 z-40 w-full transition-all duration-300',
        isScrolled ? 'glass' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3 jelly-hover" onClick={closeMenu}>
          <Logo />
          <span className={cn('text-2xl font-bold text-foreground', language === 'fa' ? 'font-lalezar' : 'font-headline')}>
            Ima HomeBake
          </span>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <Button variant="ghost" asChild key={link.href}>
              <Link 
                href={link.href} 
                className={cn(
                  'text-lg text-foreground/80 hover:text-foreground', 
                  language === 'fa' ? 'font-vazir' : 'font-medium' 
                )}
              >
                {link.label}
              </Link>
            </Button>
          ))}
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className='text-foreground/80 hover:bg-white/20 hover:text-foreground'>
                <Globe className="h-6 w-6" />
                <span className="sr-only">Change language</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass">
              <DropdownMenuItem onClick={() => handleLanguageChange('en')}>English</DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleLanguageChange('fa')}>فارسی</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden flex items-center gap-2">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className='text-foreground/80 hover:bg-white/20 hover:text-foreground'>
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="glass w-[80vw] sm:w-[320px]">
              <SheetHeader className="mb-8">
                 <Link href="/" className="flex items-center gap-3" onClick={closeMenu}>
                  <Logo />
                  <span className={`text-2xl font-bold ${language === 'fa' ? 'font-lalezar' : 'font-headline'}`}>Ima HomeBake</span>
                </Link>
                <SheetTitle className="sr-only">Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-2xl ${language === 'fa' ? 'font-vazir' : 'font-medium'}`}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
               <div className="absolute bottom-8 left-0 right-0 p-6 flex justify-center">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className='glass'>
                        <Globe className="mr-2 h-5 w-5" />
                        <span>{language === 'en' ? 'Language' : 'زبان'}</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="center" className="glass w-[180px]">
                      <DropdownMenuItem onClick={() => handleLanguageChange('en')}>English</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleLanguageChange('fa')}>فارسی</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
