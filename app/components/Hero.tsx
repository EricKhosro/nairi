"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";

const Bottle = dynamic(() => import("./Bottle"), { ssr: false });

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Hero() {
  const container = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  // Lay the bottle on its side on narrow (phone) screens.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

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
        className="hero-visual pointer-events-none absolute inset-x-0 top-[22%] h-[42vmin] w-full -translate-y-1/2 opacity-90 md:inset-x-auto md:right-[6%] md:top-1/2 md:h-[70vmin] md:w-[30vmin]"
        aria-hidden
      >
        <Bottle horizontal={isMobile} />
      </div>

      <div className="hero-copy relative z-10 mx-auto w-full max-w-7xl">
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
