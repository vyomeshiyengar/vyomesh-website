"use client";

import { useEffect } from "react";
import { useAnimate } from "framer-motion";
import { useRouter } from "next/navigation";

export default function SplashScreen() {
  const router = useRouter();
  const [leftRef, animateLeft] = useAnimate();
  const [rightRef, animateRight] = useAnimate();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.replace("/landing");
      return;
    }

    let cancelled = false;

    const run = async () => {
      // Start left panel off-screen to the left
      animateLeft(leftRef.current, { x: "-100%" }, { duration: 0 });

      // Slide left panel in after short delay
      await new Promise((r) => setTimeout(r, 100));
      await animateLeft(leftRef.current, { x: "0%" }, {
        duration: 1,
        ease: [0.4, 0, 0.2, 1],
      });

      // Hold for a moment, then fade both out
      await new Promise((r) => setTimeout(r, 800));
      await Promise.all([
        animateLeft(
          leftRef.current,
          { opacity: 0 },
          { duration: 0.8, ease: "easeOut" }
        ),
        animateRight(
          rightRef.current,
          { opacity: 0 },
          { duration: 0.8, ease: "easeOut" }
        ),
      ]);

      if (!cancelled) router.push("/landing");
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [animateLeft, animateRight, leftRef, rightRef, router]);

  return (
    <div className="splash-screen">
      <div
        ref={leftRef}
        className="splash-panel splash-panel--left"
        style={{ transform: "translateX(-100%)" }}
      >
        <span className="splash-word splash-word--left">
          vyomesh
        </span>
      </div>

      <div
        ref={rightRef}
        className="splash-panel splash-panel--right"
      >
        <span className="splash-word splash-word--right">
          iyengar
        </span>
      </div>
    </div>
  );
}
