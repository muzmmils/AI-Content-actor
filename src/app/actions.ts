'use server';

import { z } from 'zod';
import { generateMultiPlatformPosts } from '@/ai/flows/generate-multi-platform-posts';
import { processBatchOfTopics } from '@/ai/flows/process-batch-of-topics';
import { repurposeExistingContent } from '@/ai/flows/repurpose-existing-content';
import {
  singleTopicSchema,
  batchTopicSchema,
  repurposeSchema,
} from '@/lib/schemas';

export async function handleSingleTopicGeneration(
  values: z.infer<typeof singleTopicSchema>
) {
  try {
    const validatedValues = singleTopicSchema.parse(values);
    const result = await generateMultiPlatformPosts({
      topic: validatedValues.mainTopic,
      platforms: validatedValues.platforms,
      language: validatedValues.primaryLanguage,
      tone: validatedValues.tone,
      includeHashtags: validatedValues.includeHashtags,
      includeEmojis: validatedValues.includeEmojis,
    });
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: error instanceof Error ? error.message : "An unknown error occurred." };
  }
}

export async function handleBatchTopicGeneration(
  values: z.infer<typeof batchTopicSchema>
) {
  try {
    const validatedValues = batchTopicSchema.parse(values);
    const result = await processBatchOfTopics(validatedValues);
    return { success: true, data: result.results };
  } catch (error) {
    console.error(error);
    return { success: false, error: error instanceof Error ? error.message : "An unknown error occurred." };
  }
}

export async function handleRepurposeGeneration(
  values: z.infer<typeof repurposeSchema>
) {
  try {
    const validatedValues = repurposeSchema.parse(values);
    const result = await repurposeExistingContent(validatedValues);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: error instanceof Error ? error.message : "An unknown error occurred." };
  }
}
