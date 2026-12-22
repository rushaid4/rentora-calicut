"use client";
import { useEffect } from "react";
export function Scroll() {
  useEffect(() => {
    let disposed = false;
    let revert = () => {};
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
        ([{ gsap }, { ScrollTrigger }]) => {
          if (disposed) return;
          gsap.registerPlugin(ScrollTrigger);
          const mm = gsap.matchMedia();
          mm.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.utils
              .toArray<HTMLElement>(
                "main h2, .categories button, main article, .steps div",
              )
              .forEach((el) => {
                gsap.from(el, {
                  y: 18,
                  opacity: 0.45,
                  delay: el.matches("article:nth-child(even)") ? 0.12 : 0,
                  duration: 0.85,
                  ease: "power3.out",
                  scrollTrigger: { trigger: el, start: "top 97%", once: true },
                });
              });
          });
          mm.add(
            "(min-width: 761px) and (prefers-reduced-motion: no-preference)",
            () => {
              gsap.fromTo(
                ".scene",
                { scale: 1.01 },
                {
                  scale: 1.07,
                  yPercent: 3,
                  scrollTrigger: {
                    trigger: ".hero",
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                  },
                },
              );
              gsap.utils
                .toArray<HTMLElement>(".story .photo,.split .photo")
                .forEach((el) =>
                  gsap.from(el, {
                    clipPath: "inset(12% 8%)",
                    scrollTrigger: {
                      trigger: el,
                      start: "top bottom",
                      end: "center center",
                      scrub: true,
                    },
                  }),
                );
            },
          );
          revert = () => mm.revert();
        },
      );
    return () => {
      disposed = true;
      revert();
    };
  }, []);
  return null;
}
