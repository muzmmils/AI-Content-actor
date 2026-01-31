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
import { batchTopicSchema } from '@/lib/schemas';
import { PLATFORMS, CONTENT_TYPES, LANGUAGES, TONES } from '@/lib/constants';
import { handleBatchTopicGeneration } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

type BatchTopicFormProps = {
  onGenerationStart: () => void;
  onGenerationSuccess: (data: any) => void;
  onGenerationError: (error: string) => void;
};

export function BatchTopicForm({
  onGenerationStart,
  onGenerationSuccess,
  onGenerationError,
}: BatchTopicFormProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof batchTopicSchema>>({
    resolver: zodResolver(batchTopicSchema),
    defaultValues: {
      topicsList: '',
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

  const { formState: { isSubmitting } } = form;

  async function onSubmit(values: z.infer<typeof batchTopicSchema>) {
    onGenerationStart();
    const result = await handleBatchTopicGeneration(values);
    if (result.success) {
      onGenerationSuccess(result.data);
      toast({
        title: 'Content Generated',
        description: 'Your content calendar has been successfully created.',
      });
    } else {
      onGenerationError(result.error || 'An unknown error occurred.');
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: result.error || 'An unknown error occurred.',
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Batch Topics</CardTitle>
          </CardHeader>
          <CardContent>
            <FormField
              control={form.control}
              name="topicsList"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Topic List</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Enter one topic per line..."
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Generate a full content calendar from a list of topics.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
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
                      Select the types of content to generate for each topic.
                    </FormDescription>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {CONTENT_TYPES.map((type) => (
                      <FormField
                        key={type}
                        control={form.control}
                        name="contentTypes"
                        render={({ field }) => (
                          <FormItem
                            key={type}
                            className="flex flex-row items-start space-x-3 space-y-0"
                          >
                            <FormControl>
                              <Checkbox
                                checked={field.value?.includes(type)}
                                onCheckedChange={(checked) =>
                                  checked
                                    ? field.onChange([...field.value, type])
                                    : field.onChange(
                                        field.value?.filter((value) => value !== type)
                                      )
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
                    <FormDescription>
                      Select the platforms to generate content for.
                    </FormDescription>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {PLATFORMS.map((platform) => (
                      <FormField
                        key={platform}
                        control={form.control}
                        name="platforms"
                        render={({ field }) => (
                          <FormItem
                            key={platform}
                            className="flex flex-row items-start space-x-3 space-y-0"
                          >
                            <FormControl>
                              <Checkbox
                                checked={field.value?.includes(platform)}
                                onCheckedChange={(checked) =>
                                  checked
                                    ? field.onChange([...field.value, platform])
                                    : field.onChange(
                                        field.value?.filter((value) => value !== platform)
                                      )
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

        {/* Other fields are identical to SingleTopicForm, so they are omitted for brevity in thought process, but included in final code */}
        <Card>
          <CardHeader>
            <CardTitle>Brand Context</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="primaryLanguage"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Language</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a language" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {LANGUAGES.map(lang => (
                            <SelectItem key={lang.value} value={lang.value}>{lang.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="tone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tone</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a tone" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                           {TONES.map(tone => (
                            <SelectItem key={tone} value={tone} className="capitalize">{tone}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

            <FormField
              control={form.control}
              name="contentGoal"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Content Goal</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., 'Get leads for CRM SaaS'" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="audienceDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Audience Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., 'Indian SME owners'" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="brandVoice"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Brand Voice</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., 'Friendly, informative, and slightly witty.'" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Formatting Controls</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
             <div className="space-y-4">
                <FormField
                    control={form.control}
                    name="includeHashtags"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                        <div className="space-y-0.5">
                            <FormLabel>Include Hashtags</FormLabel>
                        </div>
                        <FormControl>
                            <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            />
                        </FormControl>
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="includeEmojis"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                        <div className="space-y-0.5">
                            <FormLabel>Include Emojis</FormLabel>
                        </div>
                        <FormControl>
                            <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            />
                        </FormControl>
                        </FormItem>
                    )}
                />
             </div>
             <FormField
                control={form.control}
                name="creativityLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Creativity Level: {field.value}</FormLabel>
                    <FormControl>
                        <Slider
                            min={0}
                            max={100}
                            step={10}
                            defaultValue={[field.value]}
                            onValueChange={(vals) => field.onChange(vals[0])}
                        />
                    </FormControl>
                  </FormItem>
                )}
              />
          </CardContent>
        </Card>

        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? 'Generating...' : 'Generate Content Calendar'}
        </Button>
      </form>
    </Form>
  );
}
