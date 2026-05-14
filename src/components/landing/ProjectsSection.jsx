import React, { useRef, useState, useEffect, useCallback } from "react";
import { useScrollReveal } from "./useScrollReveal";

// The diagonal clip offset in px — how far the angled edge cuts in
const CLIP_OFFSET = 24;

export default function ProjectsSection() {
  const [titleRef, titleVisible] = useScrollReveal(0.15);
  const rowRef = useRef(null);
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);

  // 0 = inner diagonal edges touching, 1 = fully separated (final positions)
  // Each button shifts by CLIP_OFFSET/2 px toward center at sep=0
  const sepRef = useRef(0);
  const [sepState, setSepState] = useState(0);

  // Spring strings: each string has a position along the button height (yRatio)
  // and a lateral offset (bow) that springs back to 0
  const stringsRef = useRef(
    Array.from({ length: 8 }, (_, i) => ({
      yRatio: (i + 1) / 9,
      bow: 0,
      vel: 0,
    }))
  );

  // Animate separation on mount
  useEffect(() => {
    const delay = setTimeout(() => {
      const start = performance.now();
      const duration = 2400;
      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1);
        // ease out expo
        const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        sepRef.current = eased;
        setSepState(eased);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, 400);
    return () => clearTimeout(delay);
  }, []);

  const leftBtnRef = useRef(null);
  const rightBtnRef = useRef(null);

  // Canvas draw loop — reads actual button positions via getBoundingClientRect
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const row = rowRef.current;
    const leftBtn = leftBtnRef.current;
    const rightBtn = rightBtnRef.current;
    if (!canvas || !row || !leftBtn || !rightBtn) {
      animFrameRef.current = requestAnimationFrame(draw);
      return;
    }

    const ctx = canvas.getContext("2d");
    const rowRect = row.getBoundingClientRect();
    const W = rowRect.width;
    const H = rowRect.height;
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }
    ctx.clearRect(0, 0, W, H);

    const sep = sepRef.current;

    // Read the actual current right edge of the left button and left edge of right button
    // (these already account for the CSS translateX transform)
    const leftRect = leftBtn.getBoundingClientRect();
    const rightRect = rightBtn.getBoundingClientRect();
    const leftBtnActualRight = leftRect.right - rowRect.left;
    const rightBtnActualLeft = rightRect.left - rowRect.left;

    stringsRef.current.forEach((s, i) => {
      const y = s.yRatio * H;

      // Left button clip cuts bottom-right: at yRatio, edge is at (right - CLIP_OFFSET * yRatio)
      const leftBtnRightEdge = leftBtnActualRight - CLIP_OFFSET * s.yRatio;
      // Right button clip cuts top-left: at yRatio, edge is at (left + CLIP_OFFSET * (1 - yRatio))
      const rightBtnLeftEdge = rightBtnActualLeft + CLIP_OFFSET * (1 - s.yRatio);

      const gap = rightBtnLeftEdge - leftBtnRightEdge;
      if (gap < 1) return;

      const alpha = Math.min(sep * 3, 1) * 0.85;
      if (alpha < 0.01) return;

      const color = i % 2 === 0
        ? `rgba(255,140,50,${alpha * 0.9})`
        : `rgba(45,212,191,${alpha * 0.65})`;

      ctx.beginPath();
      ctx.moveTo(leftBtnRightEdge, y);
      ctx.lineTo(rightBtnLeftEdge, y);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    });

    animFrameRef.current = requestAnimationFrame(draw);
  }, []);

  useEffect(() => {
    animFrameRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [draw]);

  // At sep=0: shift each button inward by CLIP_OFFSET/2 px so the diagonal edges meet at center
  // translateX for left = +(CLIP_OFFSET/2 * (1-sep)) px, right = -(CLIP_OFFSET/2 * (1-sep)) px
  const mergeShiftPx = (1 - sepState) * (CLIP_OFFSET / 2);

  return (
    <section id="projects" className="relative bg-[#0c0c0e] pt-4 pb-12 md:pt-6 md:pb-16">
      <div className="px-6 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto">
          <div
            ref={titleRef}
            style={{
              opacity: titleVisible ? 1 : 0,
              transform: titleVisible ? "translateY(0)" : "translateY(24px)",
              transition: "all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            }}
          >
            <p className="text-[#6B8AFF] text-xs tracking-[0.3em] uppercase font-medium mb-6">Community</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#f0ece6] tracking-tight mb-8">
              Wait, but which one?
            </h2>
          </div>
        </div>
      </div>

      {/* CTA button row — full width */}
      <div
        ref={rowRef}
        className="relative flex items-stretch w-full overflow-hidden"
        style={{ gap: "0", minHeight: "80px" }}
      >
            {/* Canvas overlay for elastic strings */}
            <canvas
              ref={canvasRef}
              className="pointer-events-none absolute inset-0 z-20"
              style={{ width: "100%", height: "100%" }}
            />

            {/* Left button — splits from center */}
            <div
              ref={leftBtnRef}
              className="flex-1 relative z-10"
              style={{
                transform: `translateX(-${mergeShiftPx}px)`,
                transition: "none",
                borderRadius: "0",
                overflow: "hidden",
              }}
            >
              <a
                href="#"
                className="flex flex-col items-start gap-1 px-5 py-4 bg-[#FF8C32]/[0.08] text-[#f0ece6] font-semibold tracking-wide hover:bg-[#FF8C32]/15 transition-colors duration-300 hover:shadow-[0_8px_30px_-8px_rgba(255,140,50,0.4)] w-full h-full"
                  style={{
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(/images/9d70ca26c_6DCD30F7-7D0A-4C0C-8A48-1E68897292BD.png)`,
                    backgroundSize: "auto, 140%",
                    backgroundPosition: "center, center",
                    backgroundAttachment: "fixed",
                    border: "1px solid rgba(255,140,50,0.3)",
                    paddingRight: `${CLIP_OFFSET + 12}px`,
                    borderRadius: "0",
                    clipPath: `polygon(0% 0%, 100% 0%, calc(100% - ${CLIP_OFFSET}px) 100%, 0% 100%)`,
                  }}
              >
                <span className="text-[#FF8C32] text-[10px] tracking-[0.2em] uppercase font-bold">Multisport</span>
                <span className="text-xs sm:text-sm leading-snug">Join a multisports community</span>
                <span className="text-[#f0ece6]/30 text-[10px] font-normal tracking-wider">Function.All.Over.</span>
              </a>
            </div>

            {/* Right button — splits from center */}
            <div
              ref={rightBtnRef}
              className="flex-1 relative z-10"
              style={{
                transform: `translateX(${mergeShiftPx}px)`,
                transition: "none",
                borderRadius: "0",
                overflow: "hidden",
              }}
            >
              <a
                href="https://www.instagram.com/channel/Abal6gPAqcPqbTfi/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-start gap-1 px-5 py-4 bg-[#2DD4BF]/[0.08] text-[#f0ece6] font-semibold tracking-wide hover:bg-[#2DD4BF]/15 transition-colors duration-300 hover:shadow-[0_8px_30px_-8px_rgba(45,212,191,0.4)] w-full h-full"
                style={{
                  backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(/images/076b23ddf_Untitleddesign1.png)`,
                  backgroundSize: "auto, 140%",
                  backgroundPosition: "center, center",
                  backgroundAttachment: "fixed",
                  border: "1px solid rgba(45,212,191,0.3)",
                  paddingLeft: `${CLIP_OFFSET + 12}px`,
                  borderRadius: "0",
                  clipPath: `polygon(${CLIP_OFFSET}px 0%, 100% 0%, 100% 100%, 0% 100%)`,
                }}
              >
                <span className="text-[#2DD4BF] text-[10px] tracking-[0.2em] uppercase font-bold">Adventure</span>
                <span className="text-xs sm:text-sm leading-snug">Did someone say adventure?</span>
                <span className="text-[#f0ece6]/30 text-[10px] font-normal tracking-wider">↗ explore more</span>
                </a>
                </div>
                </div>

                {/* Animated arrows pointing down */}
                <div className="absolute left-1/4 right-1/4 flex justify-between pointer-events-none z-30" style={{ width: "100vw", left: "50%", top: "calc(100% - 40px)", transform: "translateX(-50%)" }}>
                  <div className="absolute left-0 animate-bounce text-[#FF8C32] text-2xl" style={{ animationDuration: "2s", marginLeft: "calc(25vw - 12px)" }}>↓</div>
                  <div className="absolute right-0 animate-bounce text-[#2DD4BF] text-2xl" style={{ animationDuration: "2s", marginRight: "calc(25vw - 12px)" }}>↓</div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-[#0a0a0b] pointer-events-none" />
                </section>
                );
                }