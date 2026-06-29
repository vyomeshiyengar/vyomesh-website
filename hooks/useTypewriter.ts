"use client";

import { useState, useEffect, useRef } from "react";

export function useTypewriter(
  phrases: string[],
  typeMs = 50,
  backspaceMs = 25
): string {
  const [displayText, setDisplayText] = useState("");
  const phraseIndex = useRef(0);
  const charIndex = useRef(0);
  const isDeleting = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (phrases.length === 0) return;

    const tick = () => {
      const currentPhrase = phrases[phraseIndex.current];

      if (!isDeleting.current) {
        // Typing
        charIndex.current += 1;
        setDisplayText(currentPhrase.slice(0, charIndex.current));

        if (charIndex.current === currentPhrase.length) {
          // Done typing — pause then start deleting
          timeoutRef.current = setTimeout(() => {
            isDeleting.current = true;
            timeoutRef.current = setTimeout(tick, backspaceMs);
          }, 1500);
          return;
        }
        timeoutRef.current = setTimeout(tick, typeMs);
      } else {
        // Deleting
        charIndex.current -= 1;
        setDisplayText(currentPhrase.slice(0, charIndex.current));

        if (charIndex.current === 0) {
          // Done deleting — move to next phrase
          isDeleting.current = false;
          phraseIndex.current = (phraseIndex.current + 1) % phrases.length;
          timeoutRef.current = setTimeout(tick, typeMs);
          return;
        }
        timeoutRef.current = setTimeout(tick, backspaceMs);
      }
    };

    timeoutRef.current = setTimeout(tick, typeMs);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [phrases, typeMs, backspaceMs]);

  return displayText;
}
