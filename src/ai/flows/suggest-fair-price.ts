'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting a fair price for produce based on market data.
 *
 * The flow takes produce name and quantity as input and returns a suggested price.
 * @interface SuggestFairPriceInput - defines the input schema
 * @interface SuggestFairPriceOutput - defines the output schema
 * @function suggestFairPrice - The wrapper function for the suggestFairPriceFlow
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFairPriceInputSchema = z.object({
  produceName: z.string().describe('The name of the produce.'),
  quantity: z.number().describe('The quantity of the produce available (e.g., in kilograms).'),
});
export type SuggestFairPriceInput = z.infer<typeof SuggestFairPriceInputSchema>;

const SuggestFairPriceOutputSchema = z.object({
  suggestedPrice: z.number().describe('The suggested fair price for the produce.'),
  marketDataSummary: z.string().describe('A brief summary of the market data used to determine the suggested price.'),
});
export type SuggestFairPriceOutput = z.infer<typeof SuggestFairPriceOutputSchema>;


export async function suggestFairPrice(input: SuggestFairPriceInput): Promise<SuggestFairPriceOutput> {
  return suggestFairPriceFlow(input);
}

const getMarketData = ai.defineTool(
  {
    name: 'getMarketData',
    description: 'Retrieves current market data for a specific type of produce.',
    inputSchema: z.object({
      produceName: z.string().describe('The name of the produce to retrieve market data for.'),
    }),
    outputSchema: z.object({
      averagePrice: z.number().describe('The average price per unit for the produce in the current market.'),
      demand: z
        .string()
        .describe(
          'A description of the current market demand for the produce (e.g., high, medium, low).' + 
          'If the market demand is high, this suggests a higher price point. If the market demand is low, it suggest a lower price point.'
        ),
      supply: z
        .string()
        .describe(
          'A description of the current market supply for the produce (e.g., high, medium, low).' + 
          'If the market supply is high, this suggests a lower price point. If the market supply is low, it suggest a higher price point.'
        ),
    }),
  },
  async ({produceName}) => {
    // TODO: Implement the logic to fetch real-time market data here.
    // This is a placeholder implementation.
    //In a real application, this would involve querying a database or external API.
    const averagePrice = Math.random() * 100; // Mock price
    const demand = ['high', 'medium', 'low'][Math.floor(Math.random() * 3)]; // Mock demand
    const supply = ['high', 'medium', 'low'][Math.floor(Math.random() * 3)]; // Mock supply

    console.log('Market Data for', produceName, ':', {averagePrice, demand, supply});
    return {averagePrice, demand, supply};
  }
);

const prompt = ai.definePrompt({
  name: 'suggestFairPricePrompt',
  input: {schema: SuggestFairPriceInputSchema},
  output: {schema: SuggestFairPriceOutputSchema},
  tools: [getMarketData],
  prompt: `You are an AI assistant helping farmers determine a fair price for their produce.

  The farmer has {{$input.quantity}} kg of {{$input.produceName}} to sell.

  Use the getMarketData tool to retrieve current market data for the produce, then generate a suggested price and a brief summary of the market data.

  Consider the demand and supply when calculating the suggested price. Higher demand and lower supply should lead to higher prices, and vice versa.

  The suggested price should be a number.
  `,
});

const suggestFairPriceFlow = ai.defineFlow(
  {
    name: 'suggestFairPriceFlow',
    inputSchema: SuggestFairPriceInputSchema,
    outputSchema: SuggestFairPriceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
