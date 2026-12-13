"use client";

import { useEffect, useState } from "react";

const PHRASES = [
  "I also really like running.",
  "I should probably stop reading thrillers at night.",
  "I collect fun socks.",
  "I've watched too many sitcoms.",
  "I'm probably dancing in the kitchen right now.",
  "I love yogurt.",
];

const TYPE_MS = 60;
const DELETE_MS = 35;
const PAUSE_AFTER_MS = 1800;
const PAUSE_BEFORE_MS = 350;

export default function Typewriter() {
  const [displayed, setDisplayed] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setDisplayed(PHRASES[0]), 0);
      return () => clearTimeout(t);
    }

    const phrase = PHRASES[phraseIdx];

    if (!deleting && displayed === phrase) {
      const t = setTimeout(() => setDeleting(true), PAUSE_AFTER_MS);
      return () => clearTimeout(t);
    }

    if (deleting && displayed === "") {
      const t = setTimeout(() => {
        setPhraseIdx((i) => (i + 1) % PHRASES.length);
        setDeleting(false);
      }, PAUSE_BEFORE_MS);
      return () => clearTimeout(t);
    }

    const t = setTimeout(
      () =>
        setDisplayed(
          deleting
            ? phrase.slice(0, displayed.length - 1)
            : phrase.slice(0, displayed.length + 1)
        ),
      deleting ? DELETE_MS : TYPE_MS
    );
    return () => clearTimeout(t);
  }, [displayed, phraseIdx, deleting]);

  return (
    <>
      <span className="home-typewriter" aria-hidden="true">
        {displayed}
      </span>
      <span className="sr-only">{PHRASES.join(" ")}</span>
    </>
  );
}
