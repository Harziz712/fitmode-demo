'use client';

import { useRef } from "react";
import { ArrowDownIcon } from "lucide-react";
import GradientText from "./ui/GradientText";
import TextPressure from "./ui/TextPressure";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";

const Hero = () => {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // Entrance: background settles in, then the copy staggers up
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".hero-bg", { scale: 1.25 }, { scale: 1.1, duration: 1.8, ease: "power2.out" })
        .to("[data-hero]", { opacity: 1, y: 0, duration: 1, stagger: 0.15 }, 0.3);

      // Smooth parallax instead of `bg-fixed` (janky, and ignored on iOS)
      gsap.to(".hero-bg", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: scope.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Copy drifts up and fades slightly as you scroll away
      gsap.to(".hero-content", {
        yPercent: -15,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: scope.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope }
  );

  return (
    <section
      ref={scope}
      id="home"
      className="relative px-4 md:py-48 pt-48 md:pt-72 pb-5 h-[100vh] overflow-hidden border-b-2 border-b-neutral-600"
    >
      <div
        aria-hidden
        className="hero-bg absolute inset-0 bg-[url(/herobg.png)] bg-cover bg-center bg-no-repeat will-change-transform"
      />
      <div className="absolute inset-0 bg-black/20 z-10" />

      <div className="flex flex-col md:flex-row items-center justify-between h-full w-full">
        <div className="flex-1 w-full h-[100vh] flex items-center">
          <div className="hero-content relative z-10 w-full lg:w-3/4 text-left text-white mx-auto">
            <h1 className="font-bold leading-tight mb-6">
              <div data-hero>
                <TextPressure
                  text="Next."
                  flex={true}
                  alpha={false}
                  stroke={false}
                  width={true}
                  weight={true}
                  italic={true}
                  textColor="#ffffff"
                  strokeColor="#ff0000"
                  minFontSize={10}
                />
              </div>
              <div data-hero className="mt-4">
                <GradientText
                  colors={["#22c55e", "#06b6d4", "#22c55e", "#06b6d4", "#22c55e"]}
                  animationSpeed={3}
                  showBorder={false}
                  className="text-6xl md:text-7xl"
                >
                  Generation Fitness
                </GradientText>
              </div>
            </h1>
            <p data-hero className="text-gray-300 text-lg md:text-lg mb-10">
              At ZeezFitHub, we’re not just a fitness and nutrition platform; we’re your dedicated partners on your journey to a healthier, happier you.
            </p>
            <a
              data-hero
              href="#team"
              className="group w-fit border border-white text-white hover:bg-white rounded-md hover:text-black transition-colors duration-300 flex items-center gap-2 px-4 py-2"
            >
              Meet Our Team
              <ArrowDownIcon className="transition-transform duration-300 group-hover:translate-y-1" />
            </a>
          </div>
        </div>
        <div className="flex-1 w-full h-[100vh] relative" />
      </div>
    </section>
  );
};

export default Hero;
