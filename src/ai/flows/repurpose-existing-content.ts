'use server';

/**
 * @fileOverview A flow that repurposes existing content from various sources into engaging posts for different platforms.
 *
 * - `repurposeExistingContent`: A function that handles the content repurposing process.
 * - `RepurposeExistingContentInput`: The input type for the `repurposeExistingContent` function.
 * - `RepurposeExistingContentOutput`: The return type for the `repurposeExistingContent` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RepurposeExistingContentInputSchema = z.object({
  sourceType: z.enum(['youtube_url', 'webpage_url', 'raw_text']).describe('The type of the source content.'),
  sourceContent: z.string().describe('The actual content from the source.').optional(),
  sourceUrl: z.string().describe('The URL of the source content.').optional(),
  platforms: z
    .array(z.enum(['linkedin', 'twitter', 'instagram', 'facebook', 'youtube_community', 'threads', 'whatsapp', 'telegram', 'generic']))
    .describe('The platforms to generate content for.'),
  primaryLanguage: z.enum(['en', 'hi', 'hi-en', 'mr']).describe('The primary language for the content.'),
  tone: z
    .enum(['educational', 'storytelling', 'casual', 'professional', 'humorous', 'persuasive'])
    .describe('The tone of the generated content.'),
  contentGoal: z.string().describe('The goal of the content, e.g., "get leads for CRM SaaS", "grow LinkedIn audience".'),
  audienceDescription: z.string().describe('Description of the target audience, e.g., "Indian SME owners", "US founders".'),
  brandVoice: z.string().describe('1-2 lines describing the brand style.'),
  includeHashtags: z.boolean().describe('Whether to include hashtags in the content.'),
  maxHashtags: z.number().int().default(5).describe('Maximum number of hashtags to include.'),
  includeEmojis: z.boolean().describe('Whether to include emojis in the content.'),
  includeCTA: z.boolean().describe('Whether to include a call to action in the content.'),
  variantsPerTopic: z.number().int().min(1).max(5).default(1).describe('Number of content variants to generate per platform.'),
  maxCharactersPerPost: z.number().int().optional().describe('Maximum characters per post, override for strict platforms like X.'),
  outputFormat: z.enum(['structured_json', 'plain_text', 'markdown_bundle']).describe('The output format for the content.'),
  scheduleLabel: z.string().describe('Label for scheduling, e.g., "March - Week 1 calendar".').optional(),
  creativityLevel: z.number().int().min(0).max(100).default(70).describe('Creativity level (0-100), maps to temperature.'),
  avoidPolitical: z.boolean().describe('Whether to avoid political content.'),
  avoidFinancialPromises: z.boolean().describe('Whether to avoid financial promises.'),
  contentTypes: z
    .array(z.enum(['social_post', 'thread', 'short_form_video_script', 'blog_outline', 'short_blog', 'ad_copy', 'email_copy', 'whatsapp_broadcast', 'telegram_post']))
    .describe('The content types to generate.'),
});

export type RepurposeExistingContentInput = z.infer<typeof RepurposeExistingContentInputSchema>;

const RepurposeExistingContentOutputSchema = z.object({
  topic: z.string(),
  platform: z.string(),
  contentType: z.string(),
  variantIndex: z.number().int(),
  language: z.string(),
  title: z.string().optional(),
  body: z.string(),
  hashtags: z.array(z.string()).optional(),
  cta: z.string().optional(),
  estimatedLength: z
    .object({
      characters: z.number().int(),
      words: z.number().int(),
    })
    .optional(),
  meta: z
    .object({
      mode: z.string(),
      scheduleLabel: z.string().optional(),
      sourceType: z.string(),
      model: z.string(),
      createdAt: z.string(),
    })
    .optional(),
  sourceSummary: z.string().optional(),
  keyIdeas: z.array(z.string()).optional(),
});

export type RepurposeExistingContentOutput = z.infer<typeof RepurposeExistingContentOutputSchema>;

async function fetchAndSummarizeContent(sourceType: string, sourceContent?: string, sourceUrl?: string): Promise<{sourceSummary: string, keyIdeas: string[]}> {
  // TODO: Implement fetching and summarization logic based on source type.
  // This is a placeholder, replace with actual implementation.
  console.log('Fetching and summarizing content', sourceType, sourceContent, sourceUrl);

  // Mimic fetching and basic summarization
  let fetchedContent = sourceContent || 'Default content.';
  if (sourceType === 'youtube_url' && sourceUrl) {
      fetchedContent = `YouTube transcript from ${sourceUrl}`;
  }
  else if (sourceType === 'webpage_url' && sourceUrl) {
      fetchedContent = `Content from webpage ${sourceUrl}`;
  }

  return {sourceSummary: `Summary of: ${fetchedContent}`, keyIdeas: ['Key idea 1', 'Key idea 2']};
}

const prompt = ai.definePrompt({
  name: 'repurposeExistingContentPrompt',
  input: {schema: RepurposeExistingContentInputSchema},
  output: {schema: RepurposeExistingContentOutputSchema},
  prompt: `You are an AI content creator specializing in repurposing content for various social media platforms.

  Instructions: Based on the provided source content, generate engaging posts tailored to each specified platform.
  Consider the content goal, audience description, and brand voice to ensure the posts align with the brand identity.

  Source Summary: {{{sourceSummary}}}
  Key Ideas: {{#each keyIdeas}}- {{{this}}}\n{{/each}}
  Platform: {{{platform}}}
  Content Type: {{{contentType}}}
  Tone: {{{tone}}}
  Language: {{{primaryLanguage}}}
  Content Goal: {{{contentGoal}}}
  Audience Description: {{{audienceDescription}}}
  Brand Voice: {{{brandVoice}}}

  Output Format: Provide the content in a format suitable for direct posting. Include relevant hashtags and a call to action if specified.
  Avoid hashtags or CTAs if user disabled them.
  Max Characters per Post: {{{maxCharactersPerPost}}}

  Ensure that each post is optimized for the specified platform, taking into account platform-specific rules and best practices.
  `,
});

export async function repurposeExistingContent(input: RepurposeExistingContentInput): Promise<RepurposeExistingContentOutput[]> {
  return repurposeExistingContentFlow(input);
}

const repurposeExistingContentFlow = ai.defineFlow(
  {
    name: 'repurposeExistingContentFlow',
    inputSchema: RepurposeExistingContentInputSchema,
    outputSchema: z.array(RepurposeExistingContentOutputSchema),
  },
  async input => {
    const {sourceType, sourceContent, sourceUrl, platforms, contentTypes, variantsPerTopic} = input;

    // 1. Validate Input
    if (sourceType !== 'raw_text' && !sourceUrl) {
      throw new Error('Source URL is required for YouTube and Webpage source types.');
    }

    if (sourceType === 'raw_text' && !sourceContent) {
      throw new Error('Source Content is required for Raw Text source type.');
    }

    // 2. Normalize Topics (Repurpose Mode)
    const {sourceSummary, keyIdeas} = await fetchAndSummarizeContent(sourceType, sourceContent, sourceUrl);

    const results: RepurposeExistingContentOutput[] = [];

    // 3. Per topic, per platform generation
    for (const platform of platforms) {
      for (const contentType of contentTypes) {
        for (let i = 1; i <= variantsPerTopic; i++) {
          const promptInput = {
            ...input,
            platform,
            contentType,
            sourceSummary,
            keyIdeas,
            variantIndex: i,
          };

          const {output} = await prompt(promptInput);
          results.push(output! as RepurposeExistingContentOutput);
        }
      }
    }

    return results;
  }
);
