// ─────────────────────────────────────────────────────────────────────────
// HERITAGE — static shell. YOUR GSAP target (Day 1): scroll-reveal + parallax.
//   .reveal      → rises/fades in as the section enters the viewport
//   .parallax    → drifts slowly on scrub (tie to scroll position)
// ─────────────────────────────────────────────────────────────────────────
"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Heritage() {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.from(".reveal", {
        y: 60,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 75%",
          once: true,
        },
      });

      gsap.to(".parallax", {
        yPercent: -40,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: ref },
  );

  return (
    <section
      id="heritage"
      className="relative px-6 py-28 md:px-10 md:py-44"
      ref={ref}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow reveal mb-8">Heritage</p>
          <h2 className="display parallax text-5xl text-fg md:text-7xl">
            6,100 years
            <br />
            in the making<span className="text-accent">.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-6 md:col-span-6 md:col-start-7">
          <p className="reveal text-lg leading-8 text-muted">
            In a cave above the village of Areni, archaeologists uncovered the
            oldest known winery on earth — clay vats, a press, and the residue
            of a vintage poured more than six millennia ago.
          </p>
          <p className="reveal text-lg leading-8 text-muted">
            NAIRÍ is made a few valleys away, from the same indigenous Areni
            Noir grape, aged in traditional <em className="text-fg">karas</em>{" "}
            clay. Old methods, modern precision.
          </p>
        </div>
      </div>
    </section>
  );
}
