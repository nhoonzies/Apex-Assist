import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

const googleGenAiApiKey = process.env.GOOGLE_GENAI_API_KEY ?? process.env.GEMINI_API_KEY;

if (!googleGenAiApiKey) {
  throw new Error(
    'Missing Google AI API key. Set GOOGLE_GENAI_API_KEY (or GEMINI_API_KEY) in your environment.'
  );
}

export const ai = genkit({
  plugins: [googleAI({apiVersion: 'v1beta', apiKey: googleGenAiApiKey})],
  logLevel: 'debug',
  enableTracingAndMetrics: true,
});
