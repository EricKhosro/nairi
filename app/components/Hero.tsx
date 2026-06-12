"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";

const Bottle = dynamic(() => import("./Bottle"), { ssr: false });

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Hero() {
  const container = useRef(null);

  useGSAP(
    () => {
      gsap.from(".hero-line", {
        yPercent: 120,
        ease: "power4.out",
        delay: 0.3,
        duration: 1,
      });

      gsap.from(".hero-meta", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.12,
        delay: 0.4,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "+=80%",
          pin: true,
          scrub: 1,
        },
      });

      tl.to(".hero-copy", { yPercent: -30, opacity: 0, ease: "none" }, 0);
      tl.to(".hero-visual", { scale: 1.2, yPercent: -10, ease: "none" }, 0);
    },
    { scope: container },
  );

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden px-6 md:px-10"
      ref={container}
    >
      <div
        className="hero-visual pointer-events-none absolute right-[6%] top-1/2 h-[70vmin] w-[30vmin] -translate-y-1/2 opacity-90"
        aria-hidden
      >
        <Bottle />
      </div>

      <div className="hero-copy relative mx-auto w-full max-w-7xl">
        <p className="eyebrow hero-meta mb-8">
          Areni Noir · Vayots Dzor, Armenia
        </p>

        <h1 className="display text-[clamp(3rem,13vw,11rem)] text-fg">
          <span className="block overflow-hidden">
            <span className="hero-line block">NAIRÍ</span>
          </span>
        </h1>

        <p className="hero-meta mt-8 max-w-md text-lg leading-7 text-muted">
          Six thousand years of winemaking, pressed into a single high-altitude
          glass<span className="text-accent">.</span>
        </p>
      </div>

      <span className="eyebrow hero-meta absolute bottom-8 left-6 md:left-10">
        Scroll
      </span>
    </section>
  );
}
