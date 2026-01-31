import { z } from 'zod';
import { PLATFORMS, CONTENT_TYPES, LANGUAGES, TONES, SOURCE_TYPES } from './constants';

const languageValues = LANGUAGES.map(lang => lang.value) as [string, ...string[]];
const sourceTypesValues = SOURCE_TYPES.map(type => type.value) as [string, ...string[]];

const baseSchema = z.object({
  contentTypes: z
    .array(z.enum(CONTENT_TYPES))
    .min(1, 'Please select at least one content type.'),
  platforms: z
    .array(z.enum(PLATFORMS))
    .min(1, 'Please select at least one platform.'),
  primaryLanguage: z.enum(languageValues),
  tone: z.enum(TONES),
  contentGoal: z.string().min(1, 'Content goal is required.'),
  audienceDescription: z.string().min(1, 'Audience description is required.'),
  brandVoice: z.string().min(1, 'Brand voice is required.'),
  includeHashtags: z.boolean().default(true),
  maxHashtags: z.coerce.number().int().min(1).max(20).default(5),
  includeEmojis: z.boolean().default(true),
  includeCTA: z.boolean().default(false),
  variantsPerTopic: z.coerce.number().int().min(1).max(5).default(1),
  maxCharactersPerPost: z.coerce.number().int().optional(),
  creativityLevel: z.number().int().min(0).max(100).default(70),
});

export const singleTopicSchema = baseSchema.extend({
  mainTopic: z.string().min(3, 'Please enter a topic with at least 3 characters.'),
});

export const batchTopicSchema = baseSchema.extend({
  topicsList: z.string().min(3, 'Please enter at least one topic.'),
});

export const repurposeSchema = baseSchema.extend({
    sourceType: z.enum(sourceTypesValues),
    sourceUrl: z.string().optional(),
    sourceContent: z.string().optional(),
}).refine(data => {
    if (data.sourceType === 'youtube_url' || data.sourceType === 'webpage_url') {
        return !!data.sourceUrl && z.string().url().safeParse(data.sourceUrl).success;
    }
    return true;
}, {
    message: 'A valid URL is required for the selected source type.',
    path: ['sourceUrl'],
}).refine(data => {
    if (data.sourceType === 'raw_text') {
        return !!data.sourceContent && data.sourceContent.length > 10;
    }
    return true;
}, {
    message: 'Content must be at least 10 characters long.',
    path: ['sourceContent'],
});
