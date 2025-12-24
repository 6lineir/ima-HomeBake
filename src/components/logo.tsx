'use client';
import Image from 'next/image';

export function Logo() {
  return (
    <Image
      src="https://storage.googleapis.com/stabl-media/6959550b-4171-464a-a92c-15745818987b.png"
      alt="Ima HomeBake Logo"
      width={50}
      height={50}
      className="rounded-full border-2 border-primary shadow-lg"
      data-ai-hint="baker logo"
      priority
      unoptimized
    />
  );
}
