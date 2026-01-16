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
      {
        question: 'How do I pay for my membership?',
        answer:
          'We accept payments via credit/debit card, online bank transfer, and GCash. You can manage your payments easily through our member mobile app.',
      },
      {
        question: 'Are there discounts for students or corporations?',
        answer:
          'Yes, we offer special discounts for students and have corporate packages available. Please present a valid ID at the front desk or contact our corporate accounts manager for more details.',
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
      {
        question: 'Do you have a swimming pool?',
        answer:
          'While we do not have a swimming pool, our Elite members have access to our spa and recovery amenities, which include a sauna and steam room.',
      },
      {
        question: 'What are the peak hours?',
        answer:
          'Our busiest times are typically on weekdays from 5 PM to 8 PM. If you prefer a quieter workout, we recommend visiting during off-peak hours in the morning, early afternoon, or late at night.',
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
      {
        question: 'Can I choose my personal trainer?',
        answer:
          "Of course. You can view our trainers' profiles and specializations on our website or in the app and choose the one that best fits your goals and personality.",
      },
      {
        question: 'How long are the group classes?',
        answer:
          'Most of our group classes run for 45 to 60 minutes, including a warm-up and cool-down period. You can check the specific duration for each class on our schedule.',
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
      {
        question: 'Do I need to book equipment in advance?',
        answer:
          'Most of our equipment is available on a first-come, first-served basis. However, our Elite members have priority access, which can be helpful during peak hours.',
      },
      {
        question: "What if I don't know how to use a machine?",
        answer:
          "Don't hesitate to ask! Our friendly staff and trainers are always on the floor and happy to demonstrate how to use any piece of equipment safely and effectively.",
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
      {
        question: 'Do you sell supplements or drinks?',
        answer:
          'Yes, we have a juice and supplement bar where you can purchase protein shakes, energy drinks, and various nutritional supplements to support your workout.',
      },
      {
        question: 'Is there a lost and found?',
        answer:
          'Yes. If you believe you have left something at the gym, please inquire at the front desk. We keep found items for 30 days.',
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
