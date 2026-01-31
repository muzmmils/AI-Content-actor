'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { repurposeSchema } from '@/lib/schemas';
import { PLATFORMS, CONTENT_TYPES, LANGUAGES, TONES, SOURCE_TYPES } from '@/lib/constants';
import { handleRepurposeGeneration } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { PlatformIcon } from './platform-icons';

type RepurposeFormProps = {
  onGenerationStart: () => void;
  onGenerationSuccess: (data: any) => void;
  onGenerationError: (error: string) => void;
};

export function RepurposeForm({
  onGenerationStart,
  onGenerationSuccess,
  onGenerationError,
}: RepurposeFormProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof repurposeSchema>>({
    resolver: zodResolver(repurposeSchema),
    defaultValues: {
      sourceType: 'webpage_url',
      sourceUrl: '',
      sourceContent: '',
      contentTypes: ['social_post'],
      platforms: ['linkedin'],
      primaryLanguage: 'en',
      tone: 'professional',
      contentGoal: '',
      audienceDescription: '',
      brandVoice: '',
      includeHashtags: true,
      maxHashtags: 5,
      includeEmojis: true,
      includeCTA: false,
      variantsPerTopic: 1,
      creativityLevel: 70,
    },
  });

  const { formState: { isSubmitting }, watch } = form;
  const sourceType = watch('sourceType');

  async function onSubmit(values: z.infer<typeof repurposeSchema>) {
    onGenerationStart();
    const result = await handleRepurposeGeneration(values);
    if (result.success) {
      onGenerationSuccess(result.data);
      toast({
        title: 'Content Repurposed',
        description: 'Your existing content has been transformed.',
      });
    } else {
      onGenerationError(result.error || 'An unknown error occurred.');
      toast({
        variant: 'destructive',
        title: 'Repurposing Failed',
        description: result.error || 'An unknown error occurred.',
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Source Content</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="sourceType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Source Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a source type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {SOURCE_TYPES.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          <div className="flex items-center gap-2">
                            <PlatformIcon platform={type.value} />
                            {type.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            {sourceType === 'youtube_url' || sourceType === 'webpage_url' ? (
              <FormField
                control={form.control}
                name="sourceUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Source URL</FormLabel>
                    <FormControl>
                      <Input placeholder="https://..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ) : null}
            {sourceType === 'raw_text' ? (
              <FormField
                control={form.control}
                name="sourceContent"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Source Content</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Paste your text here..."
                        className="min-h-[150px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ) : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Content & Platform</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="contentTypes"
              render={() => (
                <FormItem>
                  <div className="mb-4">
                    <FormLabel className="text-base">Content Types</FormLabel>
                    <FormDescription>
                      Select the types of content to generate.
                    </FormDescription>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {CONTENT_TYPES.map((type) => (
                      <FormField
                        key={type}
                        control={form.control}
                        name="contentTypes"
                        render={({ field }) => (
                          <FormItem key={type} className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox
                                checked={field.value?.includes(type)}
                                onCheckedChange={(checked) =>
                                  checked
                                    ? field.onChange([...field.value, type])
                                    : field.onChange(field.value?.filter((value) => value !== type))
                                }
                              />
                            </FormControl>
                            <FormLabel className="font-normal capitalize">
                              {type.replace(/_/g, ' ')}
                            </FormLabel>
                          </FormItem>
                        )}
                      />
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="platforms"
              render={() => (
                <FormItem>
                  <div className="mb-4">
                    <FormLabel className="text-base">Platforms</FormLabel>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {PLATFORMS.map((platform) => (
                      <FormField
                        key={platform}
                        control={form.control}
                        name="platforms"
                        render={({ field }) => (
                          <FormItem key={platform} className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox
                                checked={field.value?.includes(platform)}
                                onCheckedChange={(checked) =>
                                  checked
                                    ? field.onChange([...field.value, platform])
                                    : field.onChange(field.value?.filter((value) => value !== platform))
                                }
                              />
                            </FormControl>
                            <FormLabel className="font-normal capitalize">
                              {platform.replace(/_/g, ' ')}
                            </FormLabel>
                          </FormItem>
                        )}
                      />
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>
        
        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? 'Repurposing...' : 'Repurpose Content'}
        </Button>
      </form>
    </Form>
  );
}
