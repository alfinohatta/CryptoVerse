'use server';

/**
 * @fileOverview A cross-border transfer simulator AI agent.
 *
 * - crossBorderTransferSimulator - A function that simulates a cross-border transfer.
 * - CrossBorderTransferSimulatorInput - The input type for the crossBorderTransferSimulator function.
 * - CrossBorderTransferSimulatorOutput - The return type for the crossBorderTransferSimulator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CrossBorderTransferSimulatorInputSchema = z.object({
  sourceCountry: z.string().describe('The country from which the transfer is initiated.'),
  destinationCountry: z.string().describe('The country to which the transfer is sent.'),
  sourceCurrency: z.string().describe('The currency of the source country.'),
  destinationCurrency: z.string().describe('The currency of the destination country.'),
  transferAmount: z.number().describe('The amount to be transferred.'),
});
export type CrossBorderTransferSimulatorInput = z.infer<typeof CrossBorderTransferSimulatorInputSchema>;

const CrossBorderTransferSimulatorOutputSchema = z.object({
  estimatedFees: z.number().describe('The estimated fees for the transfer.'),
  conversionRate: z.number().describe('The estimated conversion rate between the source and destination currencies.'),
  transferSummary: z.string().describe('A summary of the cross-border transfer, including fees and conversion rates.'),
});
export type CrossBorderTransferSimulatorOutput = z.infer<typeof CrossBorderTransferSimulatorOutputSchema>;

export async function crossBorderTransferSimulator(input: CrossBorderTransferSimulatorInput): Promise<CrossBorderTransferSimulatorOutput> {
  return crossBorderTransferSimulatorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'crossBorderTransferSimulatorPrompt',
  input: {schema: CrossBorderTransferSimulatorInputSchema},
  output: {schema: CrossBorderTransferSimulatorOutputSchema},
  prompt: `You are a financial expert specializing in cross-border transfers.

You will use the following information to simulate a cross-border transfer, and provide estimated fees and conversion rates.

Source Country: {{{sourceCountry}}}
Destination Country: {{{destinationCountry}}}
Source Currency: {{{sourceCurrency}}}
Destination Currency: {{{destinationCurrency}}}
Transfer Amount: {{{transferAmount}}}

Based on this information, please provide estimated fees, conversion rate, and a summary of the transfer.

Ensure that the estimated fees and conversion rate are realistic and up-to-date.
`,
});

const crossBorderTransferSimulatorFlow = ai.defineFlow(
  {
    name: 'crossBorderTransferSimulatorFlow',
    inputSchema: CrossBorderTransferSimulatorInputSchema,
    outputSchema: CrossBorderTransferSimulatorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
