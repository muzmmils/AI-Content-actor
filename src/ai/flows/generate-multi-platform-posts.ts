'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating tailored content for multiple platforms.
 *
 * The flow takes a topic and generates social media posts for platforms like LinkedIn, X/Twitter, Instagram, and Facebook.
 *
 * @exports generateMultiPlatformPosts - An async function to trigger the content generation flow.
 * @exports GenerateMultiPlatformPostsInput - The input type for the generateMultiPlatformPosts function.
 * @exports GenerateMultiPlatformPostsOutput - The output type for the generateMultiPlatformPosts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMultiPlatformPostsInputSchema = z.object({
  topic: z.string().describe('The topic for which to generate social media posts.'),
  platforms: z
    .array(z.enum(['linkedin', 'twitter', 'instagram', 'facebook']))
    .describe('The platforms for which to generate posts.'),
  language: z.enum(['en', 'hi', 'hi-en', 'mr']).describe('The language of the posts.'),
  tone: z
    .enum(['educational', 'storytelling', 'casual', 'professional', 'humorous', 'persuasive'])
    .describe('The tone of the posts.'),
  includeHashtags: z.boolean().describe('Whether to include hashtags in the posts.'),
  includeEmojis: z.boolean().describe('Whether to include emojis in the posts.'),
});

export type GenerateMultiPlatformPostsInput = z.infer<
  typeof GenerateMultiPlatformPostsInputSchema
>;

const GenerateMultiPlatformPostsOutputSchema = z.object({
  posts: z.array(
    z.object({
      platform: z.string(),
      content: z.string(),
    })
  ),
});

export type GenerateMultiPlatformPostsOutput = z.infer<
  typeof GenerateMultiPlatformPostsOutputSchema
>;

export async function generateMultiPlatformPosts(
  input: GenerateMultiPlatformPostsInput
): Promise<GenerateMultiPlatformPostsOutput> {
  return generateMultiPlatformPostsFlow(input);
}

const generatePostPrompt = ai.definePrompt({
  name: 'generatePostPrompt',
  input: {schema: GenerateMultiPlatformPostsInputSchema},
  prompt: `You are an expert social media manager. Generate a social media post for the following topic for the given platform with the specified tone and language.

Topic: {{{topic}}}
Platform: {{{platform}}}
Language: {{{language}}}
Tone: {{{tone}}}
Include Hashtags: {{#if includeHashtags}}Yes{{else}}No{{/if}}
Include Emojis: {{#if includeEmojis}}Yes{{else}}No{{/if}}

Post:`,
});

const generateMultiPlatformPostsFlow = ai.defineFlow(
  {
    name: 'generateMultiPlatformPostsFlow',
    inputSchema: GenerateMultiPlatformPostsInputSchema,
    outputSchema: GenerateMultiPlatformPostsOutputSchema,
  },
  async input => {
    const posts = [];
    for (const platform of input.platforms) {
      const {text} = await generatePostPrompt({ ...input, platform });
      posts.push({
        platform: platform,
        content: text,
      });
    }
    return {posts};
  }
);
