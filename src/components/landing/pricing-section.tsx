import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Check } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const plans = [
  {
    name: 'Basic',
    price: 500,
    pricePeriod: '/month',
    description: 'Perfect for getting started on your fitness journey.',
    features: [
      'Access to all equipment',
      'Locker room facilities',
      'Free fitness assessment',
      'Mobile app access',
    ],
    popular: false,
  },
  {
    name: 'Pro',
    price: 3000,
    pricePeriod: '/6 months',
    description: 'Our most popular plan for committed individuals.',
    features: [
      'Everything in Basic',
      'Unlimited group classes',
      '1 personal training session/month',
      'Nutrition consultation',
      'Guest passes (2/month)',
    ],
    popular: true,
  },
  {
    name: 'Elite',
    price: 5000,
    pricePeriod: '/year',
    description: 'The ultimate package for the dedicated fitness enthusiast.',
    features: [
      'Everything in Pro',
      '4 personal training sessions/month',
      'Priority equipment access',
      'Spa & recovery amenities',
      'Unlimited guest passes',
      'Exclusive members lounge',
    ],
    popular: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
            Membership Plans
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Choose a plan that works for you. All plans are commitment-free.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 items-start gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={cn(
                'flex flex-col border-border/60 bg-card/50',
                plan.popular ? 'border-primary shadow-2xl shadow-primary/20' : ''
              )}
            >
              <CardHeader className="relative">
                {plan.popular && (
                  <Badge className="absolute -top-3 right-6">Popular</Badge>
                )}
                <CardTitle className="font-headline text-3xl">
                  {plan.name}
                </CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="flex items-baseline">
                  <span className="font-headline text-5xl font-extrabold tracking-tight">
                    ₱{plan.price.toLocaleString()}
                  </span>
                  <span className="ml-1 text-muted-foreground">
                    {plan.pricePeriod}
                  </span>
                </div>
                <ul className="mt-6 space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check className="h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Link href="/demo" className="w-full">
                  <Button
                    className="w-full"
                    variant={plan.popular ? 'default' : 'outline'}
                  >
                    Sign Up
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
