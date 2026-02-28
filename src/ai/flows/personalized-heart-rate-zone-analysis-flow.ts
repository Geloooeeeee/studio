'use server';
/**
 * @fileOverview An AI agent that analyzes heart rate data, categorizes it into personalized zones, and provides 'Always Be Improving' (ABI) feedback.
 *
 * - personalizedHeartRateZoneAnalysis - A function that handles the heart rate zone analysis process.
 * - PersonalizedHeartRateZoneAnalysisInput - The input type for the personalizedHeartRateZoneAnalysis function.
 * - PersonalizedHeartRateZoneAnalysisOutput - The return type for the personalizedHeartRateZoneAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedHeartRateZoneAnalysisInputSchema = z.object({
  currentBpm: z
    .number()
    .int()
    .min(30)
    .max(220)
    .describe('The current Beats Per Minute (BPM) reading.'),
  historicalBpmData: z
    .array(z.number().int().min(30).max(220))
    .min(5) // Ensure enough data to calculate a reasonable baseline
    .describe(
      'An array of past heart rate readings (BPM) used to establish a dynamic user baseline.'
    ),
});
export type PersonalizedHeartRateZoneAnalysisInput = z.infer<
  typeof PersonalizedHeartRateZoneAnalysisInputSchema
>;

const PersonalizedHeartRateZoneAnalysisOutputSchema = z.object({
  zone: z
    .union([z.literal('Resting'), z.literal('Active'), z.literal('Warning')])
    .describe(
      "The categorized heart rate zone: 'Resting', 'Active', or 'Warning'."
    ),
  feedback: z
    .string()
    .describe(
      "'Always Be Improving' (ABI) feedback based on the current heart rate and its zone."
    ),
  calculatedBaselineBpm: z
    .number()
    .int()
    .min(30)
    .max(220)
    .describe(
      'The calculated dynamic baseline BPM derived from historical data.'
    ),
  deviationPercentage: z
    .number()
    .min(-100)
    .max(200) // Max reasonable deviation from baseline
    .describe(
      'The percentage deviation of the current BPM from the calculated baseline BPM.'
    ),
});
export type PersonalizedHeartRateZoneAnalysisOutput = z.infer<
  typeof PersonalizedHeartRateZoneAnalysisOutputSchema
>;

export async function personalizedHeartRateZoneAnalysis(
  input: PersonalizedHeartRateZoneAnalysisInput
): Promise<PersonalizedHeartRateZoneAnalysisOutput> {
  return personalizedHeartRateZoneAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedHeartRateZoneAnalysisPrompt',
  input: {schema: PersonalizedHeartRateZoneAnalysisInputSchema},
  output: {schema: PersonalizedHeartRateZoneAnalysisOutputSchema},
  prompt: `You are an expert health and fitness coach specializing in heart rate zone analysis and providing "Always Be Improving" (ABI) feedback.

Your task is to analyze a user's current heart rate against their historical data to determine their personalized heart rate zone and offer constructive feedback.

First, calculate a dynamic baseline BPM from the provided historical heart rate data. You can do this by finding the average of the 'historicalBpmData'.

Then, compare the 'currentBpm' to this 'calculatedBaselineBpm' to categorize it into one of three personalized zones: 'Resting', 'Active', or 'Warning'.
Consider the following general guidelines for defining the zones relative to the calculated baseline, but use your expertise to make the most appropriate determination:
- **Resting Zone**: Typically at or below the baseline, indicating a state of rest or very light activity. Can be up to 10% below or 5% above the baseline for a comfortable resting range.
- **Active Zone**: Above the resting zone, indicating moderate to vigorous physical activity. This could be anywhere from 5% to 30% above the baseline.
- **Warning Zone**: Significantly above the active zone, suggesting potential overexertion, stress, or a need for caution. This is typically more than 30% above the baseline.

Provide 'Always Be Improving' (ABI) feedback that is encouraging, informative, and actionable, guiding the user towards optimal heart health based on their current zone and deviation from baseline.

Finally, calculate the percentage deviation of the 'currentBpm' from the 'calculatedBaselineBpm'.

Input Data:
Current BPM: {{{currentBpm}}}
Historical BPM Data: {{{historicalBpmData}}}
`,
});

const personalizedHeartRateZoneAnalysisFlow = ai.defineFlow(
  {
    name: 'personalizedHeartRateZoneAnalysisFlow',
    inputSchema: PersonalizedHeartRateZoneAnalysisInputSchema,
    outputSchema: PersonalizedHeartRateZoneAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
