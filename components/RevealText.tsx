import type { CSSVars } from "@/lib/motion";

type RevealTextProps = {
  text: string;
  // Índice desde el que arranca el escalonado, para encadenar título y párrafo.
  startIndex?: number;
};

// Parte el texto en palabras; cada una se desenfoca y aparece con un pequeño retraso.
export const RevealText = ({ text, startIndex = 0 }: RevealTextProps) => {
  const words = text.trim().split(/\s+/);
  return (
    <>
      {words.map((word, index) => (
        <span key={index}>
          <span className="w" style={{ "--i": startIndex + index } as CSSVars}>
            {word}
          </span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
};

export const wordCount = (text: string): number => text.trim().split(/\s+/).length;
