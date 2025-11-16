'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

const formSchema = z.object({
  fullName: z.string().min(2, {
    message: 'Full name must be at least 2 characters.',
  }),
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
});

type FormData = z.infer<typeof formSchema>;

export default function DemoPage() {
  const { toast } = useToast();
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      email: '',
    },
  });

  function onSubmit(values: FormData) {
    console.log(values);
    toast({
      title: 'Registration Successful!',
      description: `Welcome, ${values.fullName}! We've sent a confirmation to ${values.email}.`,
    });
    form.reset();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="text-center">
            <Link href="/" className="inline-block">
              <span className="font-headline text-2xl font-bold tracking-wider">
                APEX<span className="text-primary">ASSIST</span>
              </span>
            </Link>
          </div>
          <CardTitle className="mt-4 text-center text-2xl font-bold">
            Start Your Free Trial
          </CardTitle>
          <CardDescription className="text-center">
            Enter your details below to begin your fitness journey.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="john.doe@example.com"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">
                Register
              </Button>
            </form>
          </Form>
        </CardContent>
        <CardFooter className="flex-col gap-4 text-center">
          <p className="text-xs text-muted-foreground">
            By registering, you agree to our Terms of Service.
          </p>
          <Link
            href="/"
            className="text-sm text-primary hover:underline"
          >
            &larr; Back to Home
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
