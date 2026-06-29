"use client";

import { useTypewriter } from "@/hooks/useTypewriter";
import { typewriterFacts } from "@/data/typewriterFacts";

export default function TypewriterText() {
  const text = useTypewriter(typewriterFacts);

  return <span className="typewriter-line cursor-blink">{text}</span>;
}
