'use server';

/**
 * @fileOverview A flow to process a batch of topics and generate content for each.
 *
 * - processBatchOfTopics - A function that handles the processing of a batch of topics.
 * - ProcessBatchOfTopicsInput - The input type for the processBatchOfTopics function.
 * - ProcessBatchOfTopicsOutput - The return type for the processBatchOfTopics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProcessBatchOfTopicsInputSchema = z.object({
  topicsList: z
    .string()
    .describe('A list of topics, separated by newlines.'),
  platforms: z
    .array(z.enum(['linkedin', 'twitter', 'instagram', 'facebook', 'youtube_community', 'threads', 'whatsapp', 'telegram', 'generic']))
    .describe('An array of platforms to generate content for.'),
  contentTypes: z
    .array(z.enum(['social_post', 'thread', 'short_form_video_script', 'blog_outline', 'short_blog', 'ad_copy', 'email_copy', 'whatsapp_broadcast', 'telegram_post']))
    .describe('An array of content types to generate.'),
  primaryLanguage: z
    .enum(['en', 'hi', 'hi-en', 'mr'])
    .describe('The primary language for the generated content.'),
  tone: z
    .enum(['educational', 'storytelling', 'casual', 'professional', 'humorous', 'persuasive'])
    .describe('The tone of the generated content.'),
  contentGoal: z
    .string()
    .describe('The goal of the content, e.g. \"get leads for CRM SaaS\", \"grow LinkedIn audience\".'),
  audienceDescription: z
    .string()
    .describe('Description of the target audience, e.g. \"Indian SME owners\", \"US founders\".'),
  brandVoice: z
    .string()
    .describe('1-2 lines describing the brand style.'),
  includeHashtags: z
    .boolean()
    .describe('Whether to include hashtags in the generated content.'),
  maxHashtags: z
    .number()
    .int()
    .default(5)
    .describe('Maximum number of hashtags to include.'),
  includeEmojis: z
    .boolean()
    .describe('Whether to include emojis in the generated content.'),
  includeCTA: z
    .boolean()
    .describe('Whether to include a call to action in the generated content.'),
  variantsPerTopic: z
    .number()
    .int()
    .min(1)
    .max(5)
    .default(1)
    .describe('Number of content variants to generate per topic.'),
  maxCharactersPerPost: z
    .number()
    .int()
    .optional()
    .describe('Maximum number of characters per post (override for strict platforms like X).'),
  creativityLevel: z
    .number()
    .int()
    .min(0)
    .max(100)
    .describe('A number between 0 and 100 indicating the creativity level (maps to temperature).'),
  safetyFilters: z
    .object({
      avoid_political: z.boolean().optional().describe('Avoid political content.'),
      avoid_financial_promises: z.boolean().optional().describe('Avoid financial promises.'),
    })
    .optional()
    .describe('Safety filter preferences.'),
});
export type ProcessBatchOfTopicsInput = z.infer<typeof ProcessBatchOfTopicsInputSchema>;

const ProcessBatchOfTopicsOutputSchema = z.object({
  results: z.array(z.any()),
  progress: z.string(),
});
export type ProcessBatchOfTopicsOutput = z.infer<typeof ProcessBatchOfTopicsOutputSchema>;

export async function processBatchOfTopics(input: ProcessBatchOfTopicsInput): Promise<ProcessBatchOfTopicsOutput> {
  return processBatchOfTopicsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'batchTopicPrompt',
  input: {schema: ProcessBatchOfTopicsInputSchema},
  prompt: `You are a social media expert. Generate engaging content for the following topic, 
tailored for the specified platforms and content types.

Topic: {{{topicsList}}}
Platforms: {{platforms}}
Content Types: {{contentTypes}}
Language: {{primaryLanguage}}
Tone: {{tone}}
Content Goal: {{contentGoal}}
Audience Description: {{audienceDescription}}
Brand Voice: {{brandVoice}}

Include Hashtags: {{includeHashtags}}
Max Hashtags: {{maxHashtags}}
Include Emojis: {{includeEmojis}}
Include CTA: {{includeCTA}}
Max Characters Per Post: {{maxCharactersPerPost}}

Output should be a JSON array of objects, each object containing the generated content.
Each object should have fields like platform, contentType, variantIndex, language, title, body, hashtags, and cta.
`, // Removed `output: {schema: ProcessBatchOfTopicsOutputSchema}` as it's for the overall flow, not the individual content items
});

const processBatchOfTopicsFlow = ai.defineFlow(
  {
    name: 'processBatchOfTopicsFlow',
    inputSchema: ProcessBatchOfTopicsInputSchema,
    outputSchema: ProcessBatchOfTopicsOutputSchema,
  },
  async input => {
    const topics = input.topicsList.split('\n').map(topic => topic.trim()).filter(topic => topic !== '');
    const results = [];

    for (const topic of topics) {
      for (const platform of input.platforms) {
        for (const contentType of input.contentTypes) {
          for (let i = 1; i <= input.variantsPerTopic; i++) {
            const promptInput = {
              ...input,
              topicsList: topic,
              platforms: [platform],
              contentTypes: [contentType],
            };

            try {
              const {output} = await prompt(promptInput as any);  // Type assertion to 'any' as the prompt doesn't take the full input
              results.push(output);
            } catch (error) {
              console.error(`Failed to generate content for topic: ${topic}, platform: ${platform}, content type: ${contentType}`, error);
              results.push({error: `Failed to generate content: ${error}`});
            }
          }
        }
      }
    }

    return {
      results,
      progress: 'Generated content calendar for a list of topics.',
    };
  }
);
