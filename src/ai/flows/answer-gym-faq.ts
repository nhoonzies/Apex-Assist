'use server';

/**
 * @fileOverview Answers questions about the gym.
 *
 * - answerGymFAQ - A function that answers questions about the gym.
 * - AnswerGymFAQInput - The input type for the answerGymFAQ function.
 * - AnswerGymFAQOutput - The return type for the answerGymFAQ function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerGymFAQInputSchema = z.object({
  query: z.string().describe('The question to ask about the gym.'),
});
export type AnswerGymFAQInput = z.infer<typeof AnswerGymFAQInputSchema>;

const AnswerGymFAQOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
});
export type AnswerGymFAQOutput = z.infer<typeof AnswerGymFAQOutputSchema>;

export async function answerGymFAQ(input: AnswerGymFAQInput): Promise<AnswerGymFAQOutput> {
  return answerGymFAQFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerGymFAQPrompt',
  input: {schema: AnswerGymFAQInputSchema},
  output: {schema: AnswerGymFAQOutputSchema},
  prompt: `You are a helpful AI assistant for MA Lav Fitness Gym. Answer the following question about the gym:\n\n{{query}}`,
});

const answerGymFAQFlow = ai.defineFlow(
  {
    name: 'answerGymFAQFlow',
    inputSchema: AnswerGymFAQInputSchema,
    outputSchema: AnswerGymFAQOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
