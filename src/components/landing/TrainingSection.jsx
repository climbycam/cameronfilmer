import React, { useState, useEffect } from "react";
import { useScrollReveal, RevealGroup } from "./useScrollReveal";
import { Zap, Target, TrendingUp, Heart } from "lucide-react";

const bullets = [
  { icon: Target, text: "Athletes chasing the next level" },
  { icon: TrendingUp, text: "Creators who need to perform daily" },
  { icon: Zap, text: "Driven individuals ready to commit" },
  { icon: Heart, text: "Anyone serious about longevity" },
];

export default function TrainingSection() {
  const [titleRef, titleVisible] = useScrollReveal(0.15);
  const [bulletsRef, bulletsVisible] = useScrollReveal(0.1);
  const [glowActive, setGlowActive] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlowActive(true);
      setTimeout(() => setGlowActive(false), 1500);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="training" className="relative bg-[#0c0c0e] py-28 md:py-36 px-6 md:px-16 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <div ref={titleRef}>
          <RevealGroup staggerDelay={0.15}>
            <p className="text-[#6B8AFF] text-xs tracking-[0.3em] uppercase font-medium mb-6">
              Training
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#f0ece6] tracking-tight leading-[1.1] mb-6">
              Elevate your
              <br />
              <span className="text-[#f0ece6]/50">performance.</span>
            </h2>
            <p className="text-[#f0ece6]/40 text-base md:text-lg leading-relaxed max-w-xl mb-14">
              Personalized coaching built around your goals, your schedule, and your commitment level.
              This isn't a template — it's a system built for you.
            </p>
          </RevealGroup>
        </div>

        {/* Who It's For */}
        <div ref={bulletsRef} className="mb-14">
          <p className="text-[#f0ece6]/25 text-xs tracking-[0.2em] uppercase font-medium mb-6">
            Who it's for
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {bullets.map((bullet, i) => {
              const Icon = bullet.icon;
              return (
                <div
                  key={i}
                  className="flex items-center gap-4 py-3"
                  style={{
                    opacity: bulletsVisible ? 1 : 0,
                    transform: bulletsVisible ? "translateX(0)" : "translateX(-20px)",
                    transition: `all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${i * 0.12}s`,
                  }}
                >
                  <div className="w-9 h-9 rounded-lg bg-[#f0ece6]/[0.04] flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-[#6B8AFF]/60" />
                  </div>
                  <span className="text-[#f0ece6]/55 text-sm">{bullet.text}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#"
            className={`group relative inline-flex items-center justify-center px-8 py-4 bg-[#f0ece6] text-[#0a0a0b] text-sm font-semibold tracking-wide rounded-full overflow-hidden transition-all duration-500 ${
              glowActive ? "shadow-[0_0_40px_rgba(107,138,255,0.2)]" : ""
            }`}
          >
            <span className="relative z-10">Apply Now</span>
            <div className="absolute inset-0 bg-[#6B8AFF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center px-8 py-4 border border-[#f0ece6]/15 text-[#f0ece6]/60 text-sm font-medium tracking-wide rounded-full transition-all duration-300 hover:border-[#f0ece6]/30 hover:text-[#f0ece6]/80"
          >
            Book a Call
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-[#0a0a0b] pointer-events-none" />
    </section>
  );
}