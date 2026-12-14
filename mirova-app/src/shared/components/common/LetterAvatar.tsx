import { AVATAR_TONES } from "@/shared/constants/avatar";
import { cn } from "@/shared/utils/cn";

const SIZE_CLASSES = {
  sm: "size-7 text-[11px]",
  md: "size-9 text-sm",
  lg: "size-11 text-base",
} as const;

export type LetterAvatarSize = keyof typeof SIZE_CLASSES;

interface LetterAvatarProps {
  name: string;
  size?: LetterAvatarSize;
  className?: string;
}

function toneFor(name: string) {
  let hash = 0;

  for (let index = 0; index < name.length; index += 1) {
    hash = (hash * 31 + name.charCodeAt(index)) % 9973;
  }

  return AVATAR_TONES[hash % AVATAR_TONES.length];
}

/** Colored circle with the first letter of a company or person name. */
export function LetterAvatar({ name, size = "md", className }: LetterAvatarProps) {
  const initial = name.trim().charAt(0).toLocaleUpperCase("az");

  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center rounded-full font-semibold ring-1 ring-inset ring-black/5 dark:ring-white/10",
        SIZE_CLASSES[size],
        toneFor(name),
        className,
      )}
    >
      {initial}
    </span>
  );
}
