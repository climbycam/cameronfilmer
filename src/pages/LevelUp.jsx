import React, { useCallback, useRef } from "react";
import { ArrowLeft, Dumbbell, Video, Layers } from "lucide-react";
import { createPageUrl } from "@/utils";
import { Link } from "react-router-dom";
import { Radar } from "@/components/ui/radar-effect";

const BLIPS = [
  { text: "Coaching",    angle: Math.PI * 0.85, radius: 0.55, icon: Dumbbell },
  { text: "Videography", angle: Math.PI * 0.50, radius: 0.55, icon: Video    },
  { text: "Apps",        angle: Math.PI * 0.15, radius: 0.60, icon: Layers   },
];

const TRAIL_SPAN = Math.PI * 1.1;

function getBlipOpacity(sweepAngle, blipAngle) {
  const canvasBlipAngle = -blipAngle;
  let diff = sweepAngle - canvasBlipAngle;
  while (diff < 0) diff += 2 * Math.PI;
  while (diff > 2 * Math.PI) diff -= 2 * Math.PI;
  if (diff < TRAIL_SPAN) return 1 - diff / TRAIL_SPAN;
  return 0;
}

export default function LevelUp() {
  const iconDivRefs = useRef(BLIPS.map(() => React.createRef()));

  const handleSweepAngle = useCallback((angle) => {
    BLIPS.forEach((blip, i) => {
      const el = iconDivRefs.current[i].current;
      if (el) el.style.opacity = getBlipOpacity(angle, blip.angle);
    });
  }, []);

  return (
    <div className="relative bg-[#0a0a0b] h-screen overflow-hidden flex flex-col">

      {/* Top nav */}
      <div className="relative pt-8 px-6 md:px-16 lg:px-24 flex-shrink-0">
        <Link
          to={createPageUrl("Home")}
          className="inline-flex items-center gap-2 text-[#f0ece6]/50 hover:text-[#f0ece6] text-sm tracking-wide transition-colors duration-300"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div className="text-center -mt-5 mb-2">
          <p className="text-green-400 text-xs tracking-[0.3em] uppercase font-medium">Level Up</p>
        </div>
      </div>

      {/* Radar */}
      <div className="relative w-full flex-shrink-0" style={{ transform: "scale(1.25) translateY(30%)", transformOrigin: "bottom center" }}>
        <Radar
          fullWidth
          blips={BLIPS.map(b => ({ angle: b.angle, radius: b.radius }))}
          onSweepAngle={handleSweepAngle}
        />
        {/* Icons overlaid on radar */}
        {BLIPS.map(({ text, angle, radius, icon: Icon }, i) => {
          const xPct = 50 + Math.cos(angle) * radius * 50;
          const yPct = 100 - Math.sin(angle) * radius * 100;
          return (
            <div
              key={text}
              ref={iconDivRefs.current[i]}
              className="absolute flex flex-col items-center gap-0.5 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none"
              style={{ left: `${xPct}%`, top: `${yPct}%`, opacity: 0 }}
            >
              <div
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-green-400/80 bg-green-950/90"
                style={{ boxShadow: "0 0 12px 4px rgba(0,255,120,0.55), inset 0 0 8px rgba(0,255,120,0.2)" }}
              >
                <Icon className="h-4 w-4 text-green-300" style={{ filter: "drop-shadow(0 0 4px rgba(0,255,120,0.9))" }} />
              </div>
              <span
                className="text-[9px] font-bold text-green-300 tracking-widest uppercase whitespace-nowrap"
                style={{ textShadow: "0 0 8px rgba(0,255,120,0.8)" }}
              >
                {text}
              </span>
            </div>
          );
        })}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-green-700/40 to-transparent" />
      </div>

      {/* Text below radar */}
      <div className="flex-1 px-6 md:px-16 lg:px-24 flex flex-col items-center justify-center text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-[#f0ece6] tracking-tight mb-4">
          What suits you best?
        </h2>
        <p className="text-[#f0ece6]/50 text-base leading-relaxed max-w-xl mx-auto">
          Welcome to my HUB... Everything I have built to assist you in different paths of life, which one will you choose?
        </p>
      </div>

    </div>
  );
}