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
      {
        question: 'Do you offer a free trial?',
        answer:
          'Yes! We offer a 3-day free trial for all new visitors. Come in, try our equipment, and experience the Apex Assist atmosphere for yourself.',
      },
    ],
  },
  {
    value: 'facilities',
    title: 'Facilities',
    questions: [
      {
        question: "What are the gym's hours?",
        answer: 'We are open 24/7 to accommodate all schedules!',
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
      {
        question: 'How clean is the facility?',
        answer:
          'We pride ourselves on maintaining a spotless facility. Our staff performs regular cleaning throughout the day, and we have a deep cleaning crew every night.',
      },
      {
        question: 'Is there Wi-Fi available?',
        answer:
          'Yes, we provide free high-speed Wi-Fi for all our members. You can stream music or videos while you work out.',
      },
    ],
  },
  {
    value: 'training',
    title: 'Training',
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
      {
        question: 'Are the trainers certified?',
        answer:
          'Yes, all of our personal trainers are certified by accredited fitness organizations and have extensive experience in helping clients achieve their goals.',
      },
      {
        question: "What if I've never worked out before?",
        answer:
          "No problem at all! Our trainers are fantastic with beginners. We recommend starting with a free fitness assessment to build a plan that's right for you.",
      },
    ],
  },
  {
    value: 'equipment',
    title: 'Equipment',
    questions: [
      {
        question: 'What kind of cardio equipment do you have?',
        answer:
          'We have a full range of cardio machines, including treadmills, rowing machines, and more to get your heart rate up.',
      },
      {
        question: 'What strength training machines are available?',
        answer:
          'We offer a wide selection of strength machines, such as the peck deck, shoulder press, lat pull down, leg press, and various chest machines.',
      },
      {
        question: 'Is there a free weights area?',
        answer:
          'Yes, we have a large free weights area with a wide range of dumbbells, barbells, and benches.',
      },
      {
        question: 'Do you have squat racks and bench presses?',
        answer:
          'Absolutely. We have multiple squat racks and bench press stations to accommodate our members.',
      },
      {
        question: 'Do you have a boxing bag?',
        answer:
          'Yes, we have a heavy boxing bag available for members to use for their cardio and strength training.',
      },
    ],
  },
  {
    value: 'general',
    title: 'General Info',
    questions: [
      {
        question: 'Do I need to bring a towel?',
        answer:
          'We offer towel service for a small fee, but you are also welcome to bring your own.',
      },
      {
        question: 'Is there a dress code?',
        answer:
          'We require all members to wear appropriate athletic attire and closed-toe shoes for safety.',
      },
      {
        question: 'Can I bring a guest?',
        answer:
          'Yes! Our Pro and Elite plans come with monthly guest passes. Guests can also purchase a day pass at the front desk.',
      },
      {
        question: 'What is the minimum age to join?',
        answer: 'The minimum age to join Apex Assist is 16 years old.',
      },
      {
        question: 'How do I get started?',
        answer:
          "It's easy! You can sign up online through our pricing section or visit us in person to get a tour and sign up at the front desk. We look forward to seeing you!",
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
        <div className="mx-auto mt-16 max-w-4xl">
          <Tabs defaultValue="membership" className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-5">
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
