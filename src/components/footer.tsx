'use client';
import { Instagram, Phone, Mail } from 'lucide-react';
import Link from 'next/link';
import { Logo } from './logo';
import { useLanguage } from '@/context/language-context';

export function Footer() {
  const { t, language } = useLanguage();
  return (
    <footer className="glass">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 jelly-hover">
            <Logo />
            <div>
              <p className={`text-2xl font-bold ${language === 'fa' ? 'font-lalezar' : 'font-headline'}`}>Ima HomeBake</p>
              <p className={`text-sm text-muted-foreground ${language === 'fa' ? 'font-vazir' : 'font-body'}`}>{t('footerSlogan')}</p>
            </div>
          </div>
          <div className="flex gap-6">
            <a href="https://www.instagram.com/ima.homebake" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted-foreground transition-colors hover:text-primary jelly-hover">
              <Instagram className="h-7 w-7" />
            </a>
            <a href="tel:+1234567890" aria-label="Phone" className="text-muted-foreground transition-colors hover:text-primary jelly-hover">
              <Phone className="h-7 w-7" />
            </a>
            <a href="mailto:hello@imahomebake.com" aria-label="Email" className="text-muted-foreground transition-colors hover:text-primary jelly-hover">
              <Mail className="h-7 w-7" />
            </a>
          </div>
        </div>
        <div className="mt-8 border-t border-primary/20 pt-6 text-center text-sm text-muted-foreground">
          <p className={language === 'fa' ? 'font-vazir' : 'font-body'}>&copy; {new Date().getFullYear()} {t('footerRights')}</p>
        </div>
      </div>
    </footer>
  );
}
