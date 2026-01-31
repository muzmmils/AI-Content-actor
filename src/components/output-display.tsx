'use client';

import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ContentForgeLogo } from './content-forge-logo';
import { PlatformIcon } from './platform-icons';
import { Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { GenerateMultiPlatformPostsOutput } from '@/ai/flows/generate-multi-platform-posts';
import type { ProcessBatchOfTopicsOutput } from '@/ai/flows/process-batch-of-topics';
import type { RepurposeExistingContentOutput } from '@/ai/flows/repurpose-existing-content';


type Results = GenerateMultiPlatformPostsOutput | ProcessBatchOfTopicsOutput['results'] | RepurposeExistingContentOutput[] | null;

type OutputDisplayProps = {
  isLoading: boolean;
  results: Results;
  error: string | null;
};

const LoadingSkeleton = () => (
    <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
            <Card key={i}>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <Skeleton className="h-6 w-6 rounded-full" />
                        <Skeleton className="h-5 w-32" />
                    </div>
                    <Skeleton className="h-4 w-48 mt-1" />
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                    </div>
                </CardContent>
                <CardFooter>
                    <Skeleton className="h-6 w-20" />
                </CardFooter>
            </Card>
        ))}
    </div>
);

const EmptyState = () => (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <ContentForgeLogo className="h-16 w-16 text-muted-foreground/50 mb-4" />
        <h2 className="text-2xl font-headline font-semibold">Welcome to ContentForge AI</h2>
        <p className="text-muted-foreground mt-2 max-w-sm">
            Fill out the form on the left to start generating high-quality content for all your platforms.
        </p>
    </div>
);


const ResultCard = ({ result }: { result: any }) => {
    const { toast } = useToast();

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        toast({ title: 'Copied to clipboard!' });
    };
    
    // Normalize different output structures
    const platform = result.platform || 'N/A';
    const content = result.content || result.body || '';
    const title = result.title;
    const hashtags = result.hashtags;

    return (
        <Card className="overflow-hidden animate-in fade-in-50 slide-in-from-bottom-5 duration-500">
             <CardHeader className="flex flex-row items-start bg-muted/50 justify-between">
                <div>
                    <CardTitle className="flex items-center gap-2 text-lg font-headline">
                        <PlatformIcon platform={platform} />
                        <span className="capitalize">{platform.replace(/_/g, ' ')}</span>
                    </CardTitle>
                    {title && <CardDescription className="mt-1">{title}</CardDescription>}
                </div>
                <Button variant="ghost" size="icon" onClick={() => handleCopy(content)}>
                    <Copy className="h-4 w-4" />
                </Button>
            </CardHeader>
            <CardContent className="pt-6 text-sm">
                <p className="whitespace-pre-wrap">{content}</p>
            </CardContent>
            {hashtags && hashtags.length > 0 && (
                <CardFooter className="flex flex-wrap gap-2">
                    {hashtags.map((tag: string) => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                </CardFooter>
            )}
        </Card>
    );
}

export function OutputDisplay({ isLoading, results, error }: OutputDisplayProps) {
  const getNormalizedResults = () => {
    if (!results) return [];
    if ('posts' in results && Array.isArray(results.posts)) {
        return results.posts;
    }
    if(Array.isArray(results)) {
        return results;
    }
    return [];
  };

  const normalizedResults = getNormalizedResults();

  return (
    <ScrollArea className="h-[calc(100vh-4rem)]">
      <div className="p-6 md:p-8">
        {isLoading ? (
          <LoadingSkeleton />
        ) : error ? (
            <Alert variant="destructive">
                <AlertTitle>Generation Failed</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        ) : normalizedResults.length > 0 ? (
          <div className="space-y-4">
            {normalizedResults.map((result, index) => (
              <ResultCard key={index} result={result} />
            ))}
          </div>
        ) : (
          <EmptyState />
        )}
      </div>
    </ScrollArea>
  );
}
