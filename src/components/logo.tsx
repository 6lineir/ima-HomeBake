'use client';
import Image from 'next/image';

export function Logo() {
  return (
    <Image
      src="https://scontent-fra5-1.cdninstagram.com/v/t51.2885-19/449195398_495269786184976_446849495756350993_n.jpg?_nc_ht=scontent-fra5-1.cdninstagram.com&_nc_cat=109&_nc_ohc=2dfd5f66190AX-z2OOk&edm=AP_V10EBAAAA&ccb=7-5&oh=00_AYC2q_3w3b7V2O2Bv2R8yEa9b_lYtV7tA-M2S4z-B0pQbg&oe=66838392&_nc_sid=2999b2"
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
