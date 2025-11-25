'use server';

/**
 * @fileOverview Generates predictive analysis for event outcomes using AI.
 *
 * - generateAnalysis - A function that generates the predictive analysis.
 * - GenerateAnalysisInput - The input type for the generateAnalysis function.
 * - GenerateAnalysisOutput - The return type for the generateAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAnalysisInputSchema = z.object({
  eventDescription: z
    .string()
    .describe('The description of the event for which to generate a predictive analysis.'),
  historicalData: z
    .string()
    .describe('Historical data related to the event.'),
  currentTrends: z
    .string()
    .describe('Current trends that might affect the event outcome.'),
  expertOpinions: z
    .string()
    .describe('Expert opinions on the potential event outcomes.'),
});
export type GenerateAnalysisInput = z.infer<typeof GenerateAnalysisInputSchema>;

const GenerateAnalysisOutputSchema = z.object({
  analysis: z.string().describe('The generated predictive analysis for the event outcome.'),
  confidenceLevel: z.string().describe('The confidence level of the analysis (e.g., High, Medium, Low).'),
  keyFactors: z.string().describe('Key factors influencing the predicted outcome.'),
});
export type GenerateAnalysisOutput = z.infer<typeof GenerateAnalysisOutputSchema>;

export async function generateAnalysis(input: GenerateAnalysisInput): Promise<GenerateAnalysisOutput> {
  return generateAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAnalysisPrompt',
  input: {schema: GenerateAnalysisInputSchema},
  output: {schema: GenerateAnalysisOutputSchema},
  prompt: `You are an AI assistant designed to provide predictive analysis for event outcomes.

  Analyze the provided information to generate a predictive analysis, determine a confidence level, and identify key factors.

  Event Description: {{{eventDescription}}}
  Historical Data: {{{historicalData}}}
  Current Trends: {{{currentTrends}}}
  Expert Opinions: {{{expertOpinions}}}

  Analysis:
  Confidence Level:
  Key Factors:`,
});

const generateAnalysisFlow = ai.defineFlow(
  {
    name: 'generateAnalysisFlow',
    inputSchema: GenerateAnalysisInputSchema,
    outputSchema: GenerateAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
