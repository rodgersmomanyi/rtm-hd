"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";

/* Visible only while <html> carries data-intro, which the inline script in
   layout.tsx sets before first paint. */
export function IntroOverlay() {
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!("intro" in root.dataset)) return;

    const overlay = overlayRef.current;
    const letters = lettersRef.current;
    if (!overlay || !letters) {
      delete root.dataset.intro;
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        delete root.dataset.intro;
        try {
          sessionStorage.setItem("intro-played", "1");
        } catch {
          // Site data blocked: the intro simply plays again next load.
        }
      },
    });

    const letterEls = letters.querySelectorAll<HTMLSpanElement>(".intro-letter");

    // Stagger letters in
    tl.fromTo(
      letterEls,
      { y: (i) => (i % 2 === 0 ? -80 : 80), opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.07,
        ease: "power3.out",
      }
    )
      .to(letterEls, {
        opacity: 0,
        y: -20,
        duration: 0.4,
        stagger: 0.04,
        ease: "power2.in",
        delay: 0.5,
      })
      .to(
        overlay,
        {
          scaleY: 0,
          transformOrigin: "top",
          duration: 0.6,
          ease: "power3.inOut",
        },
        "-=0.1"
      );

    return () => {
      tl.kill();
    };
  }, []);

  if (pathname !== "/") return null;

  return (
    <div
      ref={overlayRef}
      id="intro-overlay"
    >
      <div ref={lettersRef} className="flex items-center gap-1 md:gap-2">
        {"RTM-HD".split("").map((char, i) => (
          <span
            key={i}
            className="intro-letter inline-block font-display font-black text-off-white opacity-0"
            style={{
              fontSize: "clamp(3rem, 10vw, 9rem)",
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            {char}
          </span>
        ))}
      </div>
    </div>
  );
}
