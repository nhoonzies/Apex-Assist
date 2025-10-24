import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {registerPlugin} from 'genkit';

export const ai = genkit({
  plugins: [googleAI({apiVersion: 'v1beta'})],
  logLevel: 'debug',
  enableTracingAndMetrics: true,
});
