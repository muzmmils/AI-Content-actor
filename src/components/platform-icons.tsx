import {
  Linkedin,
  Instagram,
  Facebook,
  Youtube,
  Globe,
  MessageSquare,
  FileText,
} from 'lucide-react';
import type { SVGProps } from 'react';

const XIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const ThreadsIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
        <path d="M12 22a10 10 0 0 1-10-10c0-4.42 2.86-8.17 6.84-9.5.4-.1.82.17.92.57.1.4-.17.82-.57.92A8.02 8.02 0 0 0 6 12c0 4.41 3.59 8 8 8s8-3.59 8-8a8.02 8.02 0 0 0-3.1-6.1c-.35-.3-.4-.84-.1-1.18.3-.34.84-.4 1.18-.1A10.02 10.02 0 0 1 22 12a10 10 0 0 1-10 10Z"/>
    </svg>
);

const WhatsAppIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
    </svg>
);

const TelegramIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>
    </svg>
);


const iconSize = { className: 'h-5 w-5' };

export const platformIcons: Record<string, JSX.Element> = {
  linkedin: <Linkedin {...iconSize} />,
  twitter: <XIcon {...iconSize} />,
  instagram: <Instagram {...iconSize} />,
  facebook: <Facebook {...iconSize} />,
  youtube_community: <Youtube {...iconSize} />,
  threads: <ThreadsIcon {...iconSize} />,
  whatsapp: <WhatsAppIcon {...iconSize} />,
  telegram: <TelegramIcon {...iconSize} />,
  generic: <Globe {...iconSize} />,
  webpage_url: <Globe {...iconSize} />,
  youtube_url: <Youtube {...iconSize} />,
  raw_text: <FileText {...iconSize} />
};

export const PlatformIcon = ({ platform, className }: { platform: string, className?: string }) => {
  const Icon = platformIcons[platform] || <MessageSquare className={className || iconSize.className} />;
  return Icon;
};
