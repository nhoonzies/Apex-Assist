import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Dumbbell } from 'lucide-react';
import type { ReactNode } from 'react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

const equipment = [
  {
    title: 'Treadmill',
    imageId: 'equipment-treadmill',
  },
  {
    title: 'Dumbbell Area',
    imageId: 'equipment-dumbbell',
  },
  {
    title: 'Peck Deck',
    imageId: 'equipment-peck-deck',
  },
  {
    title: 'Shoulder Press',
    imageId: 'equipment-shoulder-press',
  },
  {
    title: 'Cable Machine',
    imageId: 'equipment-cable-machine',
  },
  {
    title: 'Lat Pull Down Machine',
    imageId: 'equipment-lat-pulldown',
  },
  {
    title: 'Bench Press',
    imageId: 'equipment-bench-press',
  },
  {
    title: 'Squat Rack',
    imageId: 'equipment-squat-rack',
  },
  {
    title: 'Leg Press',
    imageId: 'equipment-leg-press',
  },
  {
    title: 'Leg Extension',
    imageId: 'equipment-leg-extension',
  },
  {
    title: 'Incline Chest Machine',
    imageId: 'equipment-incline-chest',
  },
  {
    title: 'Flat Chest Machine',
    imageId: 'equipment-flat-chest',
  },
  {
    title: 'Machine Shrug',
    imageId: 'equipment-machine-shrug',
  },
  {
    title: 'Rowing Machine',
    imageId: 'equipment-rowing-machine',
  },
  {
    title: 'Boxing Bag',
    imageId: 'equipment-boxing-bag',
  },
];

export default function EquipmentSection() {
  const getImage = (id: string) => {
    return PlaceHolderImages.find((img) => img.id === id);
  };

  return (
    <section id="equipment" className="bg-card/30 py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
            Our Equipment
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A selection of our top-of-the-line fitness gear.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {equipment.map((item) => {
            const image = getImage(item.imageId);
            return (
              <Card
                key={item.title}
                className="relative overflow-hidden border-border/60 bg-card text-card-foreground transition-shadow duration-300 hover:shadow-lg"
              >
                {image && (
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover"
                    data-ai-hint={image.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-black/50" />
                <CardContent className="relative flex h-full items-center justify-center p-4 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <Dumbbell className="h-6 w-6 text-primary" />
                    <h3 className="font-headline text-base font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
