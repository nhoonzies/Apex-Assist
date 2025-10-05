import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Target, Users, Trophy, Clock } from 'lucide-react';

const features = [
  {
    icon: <Target className="h-8 w-8 text-primary" />,
    title: 'Goal-Focused',
    description:
      'Personalized training plans designed to help you reach your specific fitness goals.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Expert Trainers',
    description:
      'Certified professionals ready to guide and motivate you every step of the way.',
  },
  {
    icon: <Trophy className="h-8 w-8 text-primary" />,
    title: 'Premium Facility',
    description:
      'State-of-the-art equipment and amenities in a motivating environment.',
  },
  {
    icon: <Clock className="h-8 w-8 text-primary" />,
    title: 'Flexible Hours',
    description: 'Open early to late, 7 days a week to fit your busy schedule.',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
            Why Choose Our Gym
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We are dedicated to providing you with the ultimate fitness experience.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="transform-gpu border-border/60 bg-card/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20"
            >
              <CardHeader className="items-center text-center">
                {feature.icon}
                <CardTitle className="font-headline text-2xl">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                <p>{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
