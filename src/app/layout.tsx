import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { LanguageProvider } from '@/context/language-context';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ima HomeBake Showcase',
  description: 'Discover the art of homemade cakes by Ima HomeBake.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <LanguageProvider>
      {children}
      <Toaster />
    </LanguageProvider>
  );
}
