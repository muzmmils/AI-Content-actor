import { cn } from "@/lib/utils";
import type { SVGProps } from "react";

export function ContentForgeLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M14.23 4.23l-9.5 9.5a2.12 2.12 0 000 3l9.5 9.5a2.12 2.12 0 003 0l9.5-9.5a2.12 2.12 0 000-3l-9.5-9.5a2.12 2.12 0 00-3 0z" />
      <path d="M12 18V6" />
      <path d="M12 12h6" />
    </svg>
  );
}
