'use server';

/**
 * @fileOverview Flow for customizing the tone of generated content.
 *
 * - customizeContentTone - A function that customizes the tone of content based on user input.
 * - CustomizeContentToneInput - The input type for the customizeContentTone function.
 * - CustomizeContentToneOutput - The return type for the customizeContentTone function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CustomizeContentToneInputSchema = z.object({
  content: z.string().describe('The content to adjust the tone of.'),
  tone: z
    .enum([
      'educational',
      'storytelling',
      'casual',
      'professional',
      'humorous',
      'persuasive',
    ])
    .describe('The desired tone of the content.'),
});
export type CustomizeContentToneInput = z.infer<typeof CustomizeContentToneInputSchema>;

const CustomizeContentToneOutputSchema = z.object({
  adjustedContent: z.string().describe('The content with the adjusted tone.'),
});
export type CustomizeContentToneOutput = z.infer<typeof CustomizeContentToneOutputSchema>;

export async function customizeContentTone(
  input: CustomizeContentToneInput
): Promise<CustomizeContentToneOutput> {
  return customizeContentToneFlow(input);
}

const prompt = ai.definePrompt({
  name: 'customizeContentTonePrompt',
  input: {schema: CustomizeContentToneInputSchema},
  output: {schema: CustomizeContentToneOutputSchema},
  prompt: `You are an expert content rewriter specializing in adjusting the tone of content.

  Please rewrite the following content to match the specified tone.

  Content: {{{content}}}
  Tone: {{{tone}}}

  Ensure the rewritten content maintains the original meaning while adopting the desired tone.`,
});

const customizeContentToneFlow = ai.defineFlow(
  {
    name: 'customizeContentToneFlow',
    inputSchema: CustomizeContentToneInputSchema,
    outputSchema: CustomizeContentToneOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
