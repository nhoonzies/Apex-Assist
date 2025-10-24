import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';

const faqCategories = [
  {
    value: 'membership',
    title: 'Membership',
    questions: [
      {
        question: 'What are your membership prices?',
        answer:
          'We have a variety of plans. Our Basic plan is ₱500/month, Pro is ₱3000/6 months, and Elite is ₱5000/year. You can see more details on our pricing section.',
      },
      {
        question: 'Is there a joining fee?',
        answer:
          'No, we believe in transparent pricing. There are no hidden joining fees or annual charges.',
      },
      {
        question: 'What is your cancellation policy?',
        answer:
          'Our plans are commitment-free. You can cancel your membership anytime with no penalty. Your access will continue until the end of your current billing period.',
      },
      {
        question: 'Can I freeze my membership?',
        answer:
          'Yes, members on our Pro and Elite plans can freeze their membership for up to 3 months per year. Please contact the front desk for assistance.',
      },
    ],
  },
  {
    value: 'facilities',
    title: 'Facilities & Hours',
    questions: [
      {
        question: "What are the gym's hours?",
        answer: 'We are open 24/7 to accommodate all schedules!',
      },
      {
        question: 'What kind of equipment do you have?',
        answer:
          'We have a wide range of state-of-the-art equipment for strength training, cardio, and functional fitness.',
      },
      {
        question: 'Do you provide lockers and showers?',
        answer:
          'Absolutely. We offer secure lockers for your belongings and clean, modern shower facilities equipped with complimentary toiletries.',
      },
      {
        question: 'Is there parking available?',
        answer:
          'Yes, we have a large, free parking lot available for all our members.',
      },
    ],
  },
  {
    value: 'training',
    title: 'Training & Classes',
    questions: [
      {
        question: 'Do you offer personal training?',
        answer:
          'Yes! Our Pro and Elite memberships include personal training sessions. You can also purchase additional sessions separately with any of our certified trainers.',
      },
      {
        question: 'Are group classes included in the membership?',
        answer:
          'Group classes are included with our Pro and Elite plans. We offer a wide variety of classes like Yoga, HIIT, and Cycling. Basic plan members can join for a small drop-in fee.',
      },
      {
        question: 'How do I book a class or a personal training session?',
        answer:
          'You can easily book classes and sessions through our mobile app, available to all members. You can also book in person at the front desk.',
      },
    ],
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="bg-card/30 py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Have questions? We have answers. If you can't find what you're
            looking for, feel free to contact us.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-3xl">
          <Tabs defaultValue="membership" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              {faqCategories.map((category) => (
                <TabsTrigger key={category.value} value={category.value}>
                  {category.title}
                </TabsTrigger>
              ))}
            </TabsList>
            {faqCategories.map((category) => (
              <TabsContent key={category.value} value={category.value}>
                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((item, index) => (
                    <AccordionItem
                      key={index}
                      value={`item-${category.value}-${index}`}
                    >
                      <AccordionTrigger className="text-left text-lg hover:no-underline">
                        {item.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-base text-muted-foreground">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
}
