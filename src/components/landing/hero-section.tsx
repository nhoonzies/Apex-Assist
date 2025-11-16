import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Mouse } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-bg');

  return (
    <section
      id="home"
      className="relative flex h-screen w-full items-center justify-center"
    >
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 mx-auto max-w-4xl text-center text-foreground">
        <h1 className="font-headline text-5xl font-extrabold tracking-tight text-gradient sm:text-7xl md:text-8xl">
          Apex Assist
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-foreground/80 md:text-xl">
          Premium equipment, expert guidance, and an atmosphere designed to push
          your limits. Start achieving your goals today.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Link href="/demo">
            <Button size="lg">Start Your Trial</Button>
          </Link>
          <a href="#pricing">
            <Button size="lg" variant="outline">
              View Plans
            </Button>
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 text-foreground">
          <Mouse className="h-8 w-8 animate-scroll-bounce" />
          <span className="text-sm font-medium">Scroll Down</span>
        </div>
      </div>
    </section>
  );
}
