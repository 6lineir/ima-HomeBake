'use server';

/**
 * @fileOverview AI tool that analyzes an Instagram feed and profile to generate a website theme.
 *
 * - generateWebsiteTheme - A function that handles the theme generation process.
 * - GenerateWebsiteThemeInput - The input type for the generateWebsiteTheme function.
 * - GenerateWebsiteThemeOutput - The return type for the generateWebsiteTheme function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateWebsiteThemeInputSchema = z.object({
  instagramHandle: z.string().describe('The Instagram handle of the brand.'),
  profilePictureDataUri: z.string().optional().describe("The profile picture of the brand, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
  exampleCakeImages: z.array(z.string()).describe("Urls of cake images from the Instagram feed")
});
export type GenerateWebsiteThemeInput = z.infer<typeof GenerateWebsiteThemeInputSchema>;

const GenerateWebsiteThemeOutputSchema = z.object({
  primaryColor: z.string().describe('The primary color for the website theme (in hex format).'),
  backgroundColor: z.string().describe('The background color for the website theme (in hex format).'),
  accentColor: z.string().describe('The accent color for the website theme (in hex format).'),
  fontHeadline: z.string().describe('The font for headlines.'),
  fontBody: z.string().describe('The font for body text.'),
  layoutDescription: z.string().describe('Description of the layout.'),
  animationDescription: z.string().describe('Description of the desired animations.'),
});
export type GenerateWebsiteThemeOutput = z.infer<typeof GenerateWebsiteThemeOutputSchema>;

export async function generateWebsiteTheme(input: GenerateWebsiteThemeInput): Promise<GenerateWebsiteThemeOutput> {
  return generateWebsiteThemeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateWebsiteThemePrompt',
  input: {schema: GenerateWebsiteThemeInputSchema},
  output: {schema: GenerateWebsiteThemeOutputSchema},
  prompt: `Analyze the Instagram feed of {{instagramHandle}} and generate a website theme that matches the brand\'s style.

Determine appropriate values (in hex format) for:
- primaryColor
- backgroundColor
- accentColor

Determine appropriate fonts for:
- fontHeadline
- fontBody

Describe the desired layout in layoutDescription.
Describe the desired animations in animationDescription.

Consider the following example cake images:
{{#each exampleCakeImages}}
  {{this}}
{{/each}}

{{#if profilePictureDataUri}}
Also, consider the profile picture: {{media url=profilePictureDataUri}}
{{/if}}

Output in JSON format.
`,
});

const generateWebsiteThemeFlow = ai.defineFlow(
  {
    name: 'generateWebsiteThemeFlow',
    inputSchema: GenerateWebsiteThemeInputSchema,
    outputSchema: GenerateWebsiteThemeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
