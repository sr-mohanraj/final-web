"use client";

import { useEffect, useState } from "react";
import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  // Lenis retunes wheel/touch input into eased native scrollTo calls - it never
  // takes over on its own, so gating it behind the same media query the rest of
  // the site already checks (see Hero.tsx, Reveal.tsx) is enough to fully back
  // out of it for users who've asked for reduced motion.
  const [smoothScrollEnabled, setSmoothScrollEnabled] = useState(false);

  useEffect(() => {
    setSmoothScrollEnabled(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (!smoothScrollEnabled) return <>{children}</>;

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.11,
        duration: 1.1,
        smoothWheel: true,
        anchors: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
