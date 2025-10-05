
'use server';
import { answerGymFAQ } from '@/ai/flows/answer-gym-faq';

export async function askQuestion(
  prevState: any,
  formData: FormData
): Promise<{
  answer?: string;
  error?: string;
  timestamp: number;
}> {
  const query = formData.get('query') as string;

  if (!query) {
    return { error: 'Question cannot be empty.', timestamp: Date.now() };
  }
  try {
    const result = await answerGymFAQ({ query });
    return { answer: result.answer, timestamp: Date.now() };
  } catch (error) {
    console.error('AI request failed:', error);
    return {
      error: "Sorry, I couldn't get a response. Please try again later.",
      timestamp: Date.now(),
    };
  }
}
