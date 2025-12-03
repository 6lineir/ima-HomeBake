import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Logo() {
  const logoImage = PlaceHolderImages.find((img) => img.id === 'logo');
  
  if (!logoImage) {
    return (
      <div className="h-[50px] w-[50px] rounded-full bg-muted flex items-center justify-center">
        <span className="text-xs text-muted-foreground">Logo</span>
      </div>
    );
  }

  return (
    <Image
      src={logoImage.imageUrl}
      alt="Ima HomeBake Logo"
      width={50}
      height={50}
      className="rounded-full border-2 border-white shadow-sm"
      data-ai-hint={logoImage.imageHint}
    />
  );
}
