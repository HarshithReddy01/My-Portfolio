import type { CSSProperties } from "react";

interface SplitTextProps {
  text: string;
  startIndex?: number;
  className?: string;
  charClassName?: string;
}

export function SplitText({ text, startIndex = 0, className, charClassName }: SplitTextProps) {
  return (
    <span className={className} aria-hidden="true">
      {Array.from(text).map((character, index) => (
        <span key={`${character}-${index}`} className={charClassName} style={{ "--i": startIndex + index } as CSSProperties}>
          {character === " " ? " " : character}
        </span>
      ))}
    </span>
  );
}
