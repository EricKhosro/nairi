// ─────────────────────────────────────────────────────────────────────────
// THE WINE — static shell. YOUR GSAP targets (Day 1 + Day 3):
//   .svc-grid / .note-card → staggered batch reveal on scroll
//   (Day 3) the <Bottle /> can rotate to its back label as THIS section scrolls
// ─────────────────────────────────────────────────────────────────────────
"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

const notes = [
  { title: "Pomegranate", body: "Bright, jammy, unmistakably Armenian." },
  { title: "Sour cherry", body: "Tart lift that keeps the fruit honest." },
  { title: "Dried fig", body: "Sun-cured depth from high-altitude ripening." },
  { title: "Mountain herbs", body: "Wild thyme and oregano off the slopes." },
];

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Wine() {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.from(".note-card", {
        opacity: 0,
        y: 40,
        stagger: 0.25,
        scrollTrigger: {
          trigger: ".svc-grid",
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: ref },
  );

  return (
    <section
      id="wine"
      className="relative bg-surface px-6 py-28 md:px-10 md:py-44"
      ref={ref}
    >
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow mb-6">The Wine</p>
        <h2 className="display mb-16 max-w-2xl text-4xl text-fg md:text-6xl">
          Tasting notes<span className="text-accent">.</span>
        </h2>

        <div className="svc-grid grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {notes.map((n) => (
            <article
              key={n.title}
              className="note-card flex flex-col gap-3 bg-surface p-8"
            >
              <h3 className="text-xl font-medium text-fg">{n.title}</h3>
              <p className="leading-7 text-muted">{n.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
