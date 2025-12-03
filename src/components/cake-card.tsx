import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Cake } from '@/types';

export function CakeCard({ cake }: { cake: Cake }) {
  return (
    <Card className="w-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2 group">
      <CardHeader className="p-0">
        <div className="aspect-[3/4] relative overflow-hidden">
          <Image
            src={cake.imageUrl}
            alt={cake.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            data-ai-hint={cake.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <CardTitle className="font-headline text-2xl tracking-wide">{cake.name}</CardTitle>
        <CardDescription className="mt-2 text-base font-body text-muted-foreground h-16">{cake.description}</CardDescription>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <p className="text-xl font-bold font-headline text-primary">{cake.price}</p>
      </CardFooter>
    </Card>
  );
}
