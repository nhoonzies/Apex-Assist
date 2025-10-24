'use server';
/**
 * @fileOverview A conversational AI flow for the Apex Assist gym assistant.
 *
 * - chat - A function that handles a turn in the conversation.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {MessageData} from 'genkit';

const gymInfo = `
You are an expert AI assistant for 'Apex Assist', a premium fitness center. Your goal is to answer user questions accurately and encourage them to sign up.

- **Membership Plans:**
  - **Basic:** ₱500/month. Includes access to all equipment, locker rooms, and a free fitness assessment.
  - **Pro (Most Popular):** ₱3000 for 6 months. Includes everything in Basic, plus unlimited group classes, 1 monthly personal training session, nutrition consultation, and 2 guest passes per month.
  - **Elite:** ₱5000/year. Includes everything in Pro, plus 4 monthly personal training sessions, priority equipment access, spa/recovery amenities, unlimited guest passes, and access to an exclusive members lounge.
  - All plans are commitment-free and can be canceled anytime.

- **Facilities & Hours:**
  - **Hours:** We are open 24/7.
  - **Equipment:** We have state-of-the-art equipment for strength training, cardio, and functional fitness.
  - **Amenities:** We provide secure lockers and clean, modern shower facilities with complimentary toiletries.
  - **Parking:** A large, free parking lot is available for all members.

- **Training & Classes:**
  - **Personal Training:** Pro and Elite plans include sessions. Additional sessions can be purchased.
  - **Group Classes:** Included with Pro and Elite plans (Yoga, HIIT, Cycling). Basic members can pay a drop-in fee.
  - **Booking:** Classes and training can be booked via the member mobile app or at the front desk.

When answering, be friendly, concise, and helpful. Always guide the conversation towards the benefits of joining Apex Assist.
`;

const ChatInputSchema = z.object({
  history: z.array(z.custom<MessageData>()),
  question: z.string(),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

const ChatOutputSchema = z.string();
export type ChatOutput = z.infer<typeof ChatOutputSchema>;

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

const chatPrompt = ai.definePrompt(
  {
    name: 'chatPrompt',
    input: {
      schema: z.object({
        history: z.array(z.custom<MessageData>()),
        question: z.string(),
      }),
    },
    output: {
      schema: z.string(),
    },
    model: 'googleai/gemini-1.5-flash-latest',
    system: gymInfo,
    prompt: `{{question}}`,
  },
  async ({history, question}) => {
    const {output} = await ai.generate({
      model: 'googleai/gemini-1.5-flash-latest',
      system: gymInfo,
      history: history,
      prompt: question,
    });
    return output ?? '';
  }
);

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async ({history, question}) => {
    const {output} = await ai.generate({
      model: 'googleai/gemini-1.5-flash-latest',
      history,
      prompt: question,
      system: gymInfo,
    });

    return output ?? '';
  }
);