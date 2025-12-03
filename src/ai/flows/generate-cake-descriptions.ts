'use server';

/**
 * @fileOverview Cake description generator flow.
 *
 * - generateCakeDescription - A function that generates a cake description.
 * - GenerateCakeDescriptionInput - The input type for the generateCakeDescription function.
 * - GenerateCakeDescriptionOutput - The return type for the generateCakeDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCakeDescriptionInputSchema = z.object({
  cakeImageUri: z
    .string()
    .describe(
      'A photo of the cake, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
  cakeName: z.string().describe('The name of the cake.'),
  cakeFlavor: z.string().describe('The flavor of the cake.'),
  cakePrice: z.number().describe('The price of the cake.'),
});

export type GenerateCakeDescriptionInput = z.infer<typeof GenerateCakeDescriptionInputSchema>;

const GenerateCakeDescriptionOutputSchema = z.object({
  cakeDescription: z.string().describe('A detailed and engaging description of the cake.'),
});

export type GenerateCakeDescriptionOutput = z.infer<typeof GenerateCakeDescriptionOutputSchema>;

export async function generateCakeDescription(
  input: GenerateCakeDescriptionInput
): Promise<GenerateCakeDescriptionOutput> {
  return generateCakeDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCakeDescriptionPrompt',
  input: {schema: GenerateCakeDescriptionInputSchema},
  output: {schema: GenerateCakeDescriptionOutputSchema},
  prompt: `You are a professional copywriter specializing in creating enticing descriptions for cakes.

  Given the following information, write a detailed and engaging description of the cake that will attract customers:

  Cake Name: {{{cakeName}}}
  Cake Flavor: {{{cakeFlavor}}}
  Cake Price: {{{cakePrice}}}
  Cake Image: {{media url=cakeImageUri}}
  `,
});

const generateCakeDescriptionFlow = ai.defineFlow(
  {
    name: 'generateCakeDescriptionFlow',
    inputSchema: GenerateCakeDescriptionInputSchema,
    outputSchema: GenerateCakeDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
