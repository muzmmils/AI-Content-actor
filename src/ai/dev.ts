import { config } from 'dotenv';
config();

import '@/ai/flows/customize-content-tone.ts';
import '@/ai/flows/generate-multi-platform-posts.ts';
import '@/ai/flows/repurpose-existing-content.ts';
import '@/ai/flows/apply-platform-specific-rules.ts';
import '@/ai/flows/process-batch-of-topics.ts';