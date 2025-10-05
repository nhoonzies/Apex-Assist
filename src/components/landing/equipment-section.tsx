import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Dumbbell, Heart, Zap } from 'lucide-react';
import type { ReactNode } from 'react';

const equipment = [
  {
    id: 'equipment-strength',
    icon: <Dumbbell className="h-8 w-8 text-primary" />,
    title: 'Strength Training',
    description:
      'Premium free weights, resistance machines, and power racks for serious muscle building.',
  },
  {
    id: 'equipment-cardio',
    icon: <Heart className="h-8 w-8 text-primary" />,
    title: 'Cardio Zone',
    description:
      'Latest treadmills, bikes, and ellipticals with entertainment systems.',
  },
  {
    id: 'equipment-functional',
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: 'Functional Training',
    description:
      'Battle ropes, kettlebells, TRX, and plyometric equipment for dynamic workouts.',
  },
];

export default function EquipmentSection() {
  const equipmentImages = PlaceHolderImages.filter((img) =>
    equipment.map((e) => e.id).includes(img.id)
  );

  return (
    <section id="equipment" className="bg-card/30 py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
            Premium Equipment
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Fuel your workout with our top-of-the-line fitness gear.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {equipment.map((item) => {
            const image = equipmentImages.find((img) => img.id === item.id);
            return (
              <Card
                key={item.title}
                className="overflow-hidden border-border/60 bg-card transition-shadow duration-300 hover:shadow-2xl hover:shadow-primary/20"
              >
                {image && (
                  <div className="aspect-video overflow-hidden">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      width={600}
                      height={400}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    {item.icon}
                    <h3 className="font-headline text-2xl font-bold">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
