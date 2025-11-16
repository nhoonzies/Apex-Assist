import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Dumbbell } from 'lucide-react';
import type { ReactNode } from 'react';

const equipment = [
  {
    title: 'Treadmill',
  },
  {
    title: 'Dumbbell Area',
  },
  {
    title: 'Peck Deck',
  },
  {
    title: 'Shoulder Press',
  },
  {
    title: 'Cable Machine',
  },
  {
    title: 'Lat Pull Down Machine',
  },
  {
    title: 'Bench Press',
  },
  {
    title: 'Squat Rack',
  },
  {
    title: 'Leg Press',
  },
  {
    title: 'Leg Extension',
  },
  {
    title: 'Incline Chest Machine',
  },
  {
    title: 'Flat Chest Machine',
  },
  {
    title: 'Machine Shrug',
  },
  {
    title: 'Rowing Machine',
  },
  {
    title: 'Elliptical Trainer',
  },
];

export default function EquipmentSection() {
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
          {equipment.map((item) => (
            <Card
              key={item.title}
              className="overflow-hidden border-border/60 bg-card transition-shadow duration-300 hover:shadow-lg"
            >
              <CardContent className="p-4 text-center">
                <div className="flex flex-col items-center gap-2">
                  <Dumbbell className="h-6 w-6 text-primary" />
                  <h3 className="font-headline text-base font-bold">
                    {item.title}
                  </h3>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
