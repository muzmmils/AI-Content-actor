'use server';

/**
 * @fileOverview Applies platform-specific rules to content generation to ensure posts feel native and optimized.
 *
 * - applyPlatformSpecificRules - A function that processes content based on platform-specific rules.
 * - ApplyPlatformSpecificRulesInput - The input type for the applyPlatformSpecificRules function.
 * - ApplyPlatformSpecificRulesOutput - The return type for the applyPlatformSpecificRules function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ApplyPlatformSpecificRulesInputSchema = z.object({
  platform: z
    .enum([
      'linkedin',
      'twitter',
      'instagram',
      'facebook',
      'youtube_community',
      'threads',
      'whatsapp',
      'telegram',
      'generic',
    ])
    .describe('The social media platform for which to tailor the content.'),
  contentType: z
    .enum([
      'social_post',
      'thread',
      'short_form_video_script',
      'blog_outline',
      'short_blog',
      'ad_copy',
      'email_copy',
      'whatsapp_broadcast',
      'telegram_post',
    ])
    .describe('The type of content to be generated.'),
  content: z.string().describe('The content to be adapted for the specified platform.'),
  includeHashtags: z.boolean().optional().describe('Whether to include hashtags in the content.'),
  maxHashtags: z.number().optional().describe('Maximum number of hashtags to include.'),
  includeEmojis: z.boolean().optional().describe('Whether to include emojis in the content.'),
  includeCTA: z.boolean().optional().describe('Whether to include a call to action.'),
});
export type ApplyPlatformSpecificRulesInput = z.infer<typeof ApplyPlatformSpecificRulesInputSchema>;

const ApplyPlatformSpecificRulesOutputSchema = z.object({
  adaptedContent: z.string().describe('The content adapted to the platform-specific rules.'),
  hashtags: z.array(z.string()).optional().describe('Extracted hashtags from the content.'),
});
export type ApplyPlatformSpecificRulesOutput = z.infer<typeof ApplyPlatformSpecificRulesOutputSchema>;

export async function applyPlatformSpecificRules(
  input: ApplyPlatformSpecificRulesInput
): Promise<ApplyPlatformSpecificRulesOutput> {
  return applyPlatformSpecificRulesFlow(input);
}

const platformSpecificRulesPrompt = ai.definePrompt({
  name: 'platformSpecificRulesPrompt',
  input: {schema: ApplyPlatformSpecificRulesInputSchema},
  output: {schema: ApplyPlatformSpecificRulesOutputSchema},
  prompt: `You are an expert social media manager. You will adapt the given content based on the platform and content type-specific rules to ensure it is optimized for that platform.

Content: {{{content}}}
Platform: {{{platform}}}
Content Type: {{{contentType}}}
Include Hashtags: {{includeHashtags}}
Max Hashtags: {{maxHashtags}}
Include Emojis: {{includeEmojis}}
Include CTA: {{includeCTA}}


Here are some platform-specific rules to consider:

- **LinkedIn**
  - Prefer 100–250 words, clear hook, 1–3 paragraphs, optional bullet points.
  - Example constraints: \"No hashtags inside sentences, put 3–5 at end.\"

- **Twitter/X**
  - Shorter: use maxCharactersPerPost ~240–260.
  - For thread type: generate numbered mini-posts.

- **Instagram / Facebook**
  - Slightly more emotional, story-driven captions.
  - More emojis if includeEmojis is true.

- **YouTube Community**
  - Hooks and questions to drive comments.
  - 1–3 short paragraphs.

- **WhatsApp / Telegram**
  - Keep line length comfortable for mobile.
  - Less hashtags, more direct CTAs.


Adapt the content according to these rules. Extract any hashtags into a separate list and return both the adapted content and the list of hashtags.
`,
});

const applyPlatformSpecificRulesFlow = ai.defineFlow(
  {
    name: 'applyPlatformSpecificRulesFlow',
    inputSchema: ApplyPlatformSpecificRulesInputSchema,
    outputSchema: ApplyPlatformSpecificRulesOutputSchema,
  },
  async input => {
    const {output} = await platformSpecificRulesPrompt(input);
    return output!;
  }
);
