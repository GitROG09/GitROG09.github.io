import type { CSSProperties } from "react";

type RedactStyle = CSSProperties & { "--redact-delay": string };

export function Redact({ text }: { text: string }) {
  const words = text.split(" ");

  return (
    <span aria-label={text}>
      {words.map((word, index) => (
        <span key={index} aria-hidden="true">
          <span
            className="redact-word"
            style={{ "--redact-delay": `${index * 65}ms` } as RedactStyle}
          >
            {word}
          </span>
          {index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}
