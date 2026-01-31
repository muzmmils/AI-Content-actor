export const PLATFORMS = [
  'linkedin',
  'twitter',
  'instagram',
  'facebook',
  'youtube_community',
  'threads',
  'whatsapp',
  'telegram',
  'generic',
] as const;

export const CONTENT_TYPES = [
  'social_post',
  'thread',
  'short_form_video_script',
  'blog_outline',
  'short_blog',
  'ad_copy',
  'email_copy',
  'whatsapp_broadcast',
  'telegram_post',
] as const;

export const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'Hindi' },
  { value: 'hi-en', label: 'Hinglish' },
  { value: 'mr', label: 'Marathi' },
] as const;

export const TONES = [
  'educational',
  'storytelling',
  'casual',
  'professional',
  'humorous',
  'persuasive',
] as const;

export const SOURCE_TYPES = [
    { value: 'youtube_url', label: 'YouTube URL' },
    { value: 'webpage_url', label: 'Webpage URL' },
    { value: 'raw_text', label: 'Raw Text' },
] as const;
