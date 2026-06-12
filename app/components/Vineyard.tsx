// ─────────────────────────────────────────────────────────────────────────
// THE VINEYARD — static shell. YOUR GSAP target (Day 1): numeric count-up.
//   Each .stat-num has a data-value. Tween a { val } object from 0 → data-value
//   and write Math.round(val) into textContent via onUpdate (ScrollTrigger once).
// ─────────────────────────────────────────────────────────────────────────
"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

const stats = [
  { value: 1400, suffix: "m", label: "Vineyard altitude" },
  { value: 2021, suffix: "", label: "Vintage" },
  { value: 6000, suffix: "", label: "Bottles produced" },
  { value: 6100, suffix: "yr", label: "Of winemaking nearby" },
];

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Vineyard() {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.utils.toArray(".stat-num").forEach((stat: any) => {
        const target = Number(stat.dataset.value);
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => {
            stat.textContent = Math.round(counter.val).toString();
          },
          scrollTrigger: {
            trigger: stat,
            start: "top 85%",
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section id="vineyard" className="px-6 py-28 md:px-10 md:py-44">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow mb-12">The Vineyard</p>
        <div className="grid grid-cols-2 gap-y-12 md:grid-cols-4" ref={ref}>
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-2">
              <span className="display flex items-baseline text-5xl text-fg md:text-7xl">
                {/* static shows the final number; your count-up starts it at 0 */}
                <span className="stat-num" data-value={s.value}>
                  {s.value}
                </span>
                <span className="text-accent">{s.suffix}</span>
              </span>
              <span className="text-sm text-muted">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
