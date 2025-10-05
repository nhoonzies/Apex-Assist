import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqItems = [
  {
    question: 'What are your membership prices?',
    answer:
      'We have a variety of plans. Our Basic plan is ₱500/month, Pro is ₱3000/6 months, and Elite is ₱5000/year. You can see more details on our pricing section.',
  },
  {
    question: "What are the gym's hours?",
    answer: 'We are open 24/7 to accommodate all schedules!',
  },
  {
    question: 'Do you offer personal training?',
    answer:
      'Yes! Our Pro and Elite memberships include personal training sessions. You can also purchase additional sessions separately.',
  },
  {
    question: 'What kind of equipment do you have?',
    answer:
      'We have a wide range of state-of-the-art equipment for strength training, cardio, and functional fitness.',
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
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
