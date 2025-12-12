'use server';

/**
 * @fileOverview This file defines a Genkit flow to generate summaries of cryptocurrency tokens.
 *
 * - generateTokenSummary - A function that generates a summary of a given cryptocurrency token.
 * - GenerateTokenSummaryInput - The input type for the generateTokenSummary function.
 * - GenerateTokenSummaryOutput - The output type for the generateTokenSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTokenSummaryInputSchema = z.object({
  tokenName: z.string().describe('The name of the cryptocurrency token to summarize.'),
});
export type GenerateTokenSummaryInput = z.infer<typeof GenerateTokenSummaryInputSchema>;

const GenerateTokenSummaryOutputSchema = z.object({
  summary: z.string().describe('A short, AI-generated summary of the cryptocurrency token.'),
});
export type GenerateTokenSummaryOutput = z.infer<typeof GenerateTokenSummaryOutputSchema>;

export async function generateTokenSummary(input: GenerateTokenSummaryInput): Promise<GenerateTokenSummaryOutput> {
  return generateTokenSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTokenSummaryPrompt',
  input: {schema: GenerateTokenSummaryInputSchema},
  output: {schema: GenerateTokenSummaryOutputSchema},
  prompt: `You are a cryptocurrency expert. Provide a concise summary of the following cryptocurrency token, including its purpose, technology, and potential risks:\n\nToken Name: {{{tokenName}}}`,
});

const generateTokenSummaryFlow = ai.defineFlow(
  {
    name: 'generateTokenSummaryFlow',
    inputSchema: GenerateTokenSummaryInputSchema,
    outputSchema: GenerateTokenSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
