'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ContentForgeLogo } from '@/components/content-forge-logo';
import { SingleTopicForm } from '@/components/single-topic-form';
import { BatchTopicForm } from '@/components/batch-topic-form';
import { RepurposeForm } from '@/components/repurpose-form';
import { OutputDisplay } from '@/components/output-display';
import type { GenerateMultiPlatformPostsOutput } from '@/ai/flows/generate-multi-platform-posts';
import type { ProcessBatchOfTopicsOutput } from '@/ai/flows/process-batch-of-topics';
import type { RepurposeExistingContentOutput } from '@/ai/flows/repurpose-existing-content';


type Results = GenerateMultiPlatformPostsOutput | ProcessBatchOfTopicsOutput['results'] | RepurposeExistingContentOutput[] | null;

export default function Home() {
  const [results, setResults] = useState<Results>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerationStart = () => {
    setIsLoading(true);
    setResults(null);
    setError(null);
  };

  const handleGenerationSuccess = (data: Results) => {
    setResults(data);
    setIsLoading(false);
  };

  const handleGenerationError = (errorMessage: string) => {
    setError(errorMessage);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b">
        <div className="flex items-center gap-3">
          <ContentForgeLogo className="h-6 w-6" />
          <h1 className="text-xl font-bold font-headline tracking-tight">ContentForge AI</h1>
        </div>
      </header>
      <main className="grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100vh-4rem)]">
        <ScrollArea className="h-[calc(100vh-4rem)]">
          <div className="p-6 md:p-8">
            <Tabs defaultValue="single_topic" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="single_topic">Single Topic</TabsTrigger>
                <TabsTrigger value="multi_topic">Batch Topics</TabsTrigger>
                <TabsTrigger value="repurpose">Repurpose</TabsTrigger>
              </TabsList>
              <TabsContent value="single_topic">
                <SingleTopicForm
                  onGenerationStart={handleGenerationStart}
                  onGenerationSuccess={handleGenerationSuccess}
                  onGenerationError={handleGenerationError}
                />
              </TabsContent>
              <TabsContent value="multi_topic">
                <BatchTopicForm
                  onGenerationStart={handleGenerationStart}
                  onGenerationSuccess={handleGenerationSuccess}
                  onGenerationError={handleGenerationError}
                />
              </TabsContent>
              <TabsContent value="repurpose">
                <RepurposeForm
                  onGenerationStart={handleGenerationStart}
                  onGenerationSuccess={handleGenerationSuccess}
                  onGenerationError={handleGenerationError}
                />
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>
        <div className="bg-muted/30 border-l">
          <OutputDisplay isLoading={isLoading} results={results} error={error} />
        </div>
      </main>
    </div>
  );
}
