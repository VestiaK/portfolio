"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

gsap.registerPlugin(useGSAP);

type HomeEntranceProps = {
  children: ReactNode;
};

export default function HomeEntrance({ children }: HomeEntranceProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const timeline = gsap.timeline({
            defaults: { duration: 0.34, ease: "power3.out" },
          });

          timeline
            .fromTo(
              ".home-intro__identity",
              { autoAlpha: 0, x: -18 },
              { autoAlpha: 1, x: 0 },
            )
            .fromTo(
              ".home-intro__feature",
              { autoAlpha: 0, x: 16 },
              { autoAlpha: 1, x: 0 },
              "<0.08",
            );

          return () => timeline.kill();
        },
        containerRef,
      );

      return () => media.revert();
    },
    { scope: containerRef },
  );

  return (
    <div className="home-entrance" ref={containerRef}>
      {children}
    </div>
  );
}
