'use client';
import Image from 'next/image';

export function Logo() {
  return (
    <Image
      src="/logo.png"
      alt="Ima HomeBake Logo"
      width={50}
      height={50}
      className="rounded-full border-2 border-primary shadow-lg"
      data-ai-hint="baker logo"
      priority
    />
  );
}
