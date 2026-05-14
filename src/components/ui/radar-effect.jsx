import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export const IconContainer = ({ icon, text, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: delay ?? 0 }}
      className="relative z-50 flex flex-col items-center justify-center space-y-2"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-green-700/60 bg-green-950/80 shadow-inner shadow-green-900/50">
        {icon}
      </div>
      <div className="rounded-md px-2 py-1">
        <div className="text-center text-xs font-bold text-green-400/80 tracking-widest uppercase">
          {text}
        </div>
      </div>
    </motion.div>
  );
};

export const Radar = ({ className = "", blips = [], fullWidth = false, onSweepAngle }) => {
  const canvasRef = useRef(null);
  const angleRef = useRef(Math.PI);
  const rafRef = useRef(null);
  const onSweepAngleRef = useRef(onSweepAngle);
  useEffect(() => { onSweepAngleRef.current = onSweepAngle; }, [onSweepAngle]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      const W = fullWidth ? window.innerWidth : 500;
      const H = Math.round(W / 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = fullWidth ? "100%" : "500px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    if (fullWidth) window.addEventListener("resize", resize);

    function getDims() {
      const W = canvas.width / dpr;
      const H = canvas.height / dpr;
      const cx = W / 2;
      const cy = H;
      const R = H - 10;
      return { W, H, cx, cy, R };
    }

    const GREEN = "#00ff88";
    const DIM_GREEN = "rgba(0,255,100,0.15)";
    const GLOW = "rgba(0,255,100,0.5)";

    function drawFrame() {
      const { W, H, cx, cy, R } = getDims();
      ctx.clearRect(0, 0, W, H);

      // Clip to 270-degree arc with opening at bottom
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, Math.PI, 0, false);
      ctx.lineTo(cx, cy);
      ctx.closePath();
      ctx.clip();

      // Dark background
      ctx.fillStyle = "#010f06";
      ctx.fillRect(0, 0, W, H);

      // Grid lines (horizontal)
      ctx.strokeStyle = "rgba(0,180,60,0.12)";
      ctx.lineWidth = 0.5;
      for (let y = cy - 20; y > 0; y -= 20) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      // Grid lines (vertical)
      for (let x = cx % 20; x < W; x += 20) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }

      // Concentric rings
      const rings = 5;
      for (let i = 1; i <= rings; i++) {
        const r = (R / rings) * i;
        ctx.beginPath();
        ctx.arc(cx, cy, r, Math.PI, 0, false);
        ctx.strokeStyle = `rgba(0,220,80,${0.15 + i * 0.04})`;
        ctx.lineWidth = i === rings ? 1.5 : 0.8;
        ctx.shadowBlur = i === rings ? 8 : 0;
        ctx.shadowColor = GREEN;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      // Cross lines: vertical (up from center)
      ctx.strokeStyle = "rgba(0,220,80,0.25)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, cy - R);
      ctx.stroke();
      // horizontal
      ctx.beginPath();
      ctx.moveTo(cx - R, cy);
      ctx.lineTo(cx + R, cy);
      ctx.stroke();

      // Diagonal lines at 30° intervals
      for (let deg = 30; deg < 180; deg += 30) {
        const rad = (deg * Math.PI) / 180;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - Math.cos(rad) * R, cy - Math.sin(rad) * R);
        ctx.strokeStyle = "rgba(0,200,70,0.12)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Tick marks on outer ring
      ctx.strokeStyle = GREEN;
      ctx.lineWidth = 1;
      for (let deg = 0; deg <= 180; deg += 5) {
        const rad = (deg * Math.PI) / 180;
        const inner = deg % 10 === 0 ? R - 10 : R - 5;
        const x1 = cx - Math.cos(rad) * R;
        const y1 = cy - Math.sin(rad) * R;
        const x2 = cx - Math.cos(rad) * inner;
        const y2 = cy - Math.sin(rad) * inner;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.globalAlpha = deg % 10 === 0 ? 0.8 : 0.4;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Sweep trail (conic-style fan)
      const sweepAngle = angleRef.current;
      const trailSpan = Math.PI * 0.45; // ~80° trailing fan

      const gradient = ctx.createConicalGradient
        ? null // fallback below
        : null;

      // Draw fan manually using arc segments (trail is behind sweep, so from sweepAngle - trailSpan to sweepAngle)
      const steps = 60;
      for (let s = 0; s < steps; s++) {
        const t = s / steps;
        const a = sweepAngle - trailSpan + trailSpan * t;
        const aNext = sweepAngle - trailSpan + trailSpan * (s + 1) / steps;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, R, a, aNext, false);
        ctx.closePath();
        ctx.fillStyle = `rgba(0,255,100,${t * 0.18})`;
        ctx.fill();
      }

      // Sweep line
      ctx.save();
      ctx.shadowBlur = 18;
      ctx.shadowColor = GREEN;
      ctx.strokeStyle = GREEN;
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.95;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(
        cx + Math.cos(sweepAngle) * R,
        cy + Math.sin(sweepAngle) * R
      );
      ctx.stroke();
      ctx.restore();

      // Center dot
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fillStyle = GREEN;
      ctx.shadowBlur = 12;
      ctx.shadowColor = GREEN;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Blips — light up when sweep passes over them (radius is 0–1 fraction of R)
      blips.forEach(({ angle, radius }) => {
        const blipR = radius * R;
        let diff = sweepAngle - angle;
        while (diff < 0) diff += 2 * Math.PI;
        while (diff > 2 * Math.PI) diff -= 2 * Math.PI;
        const brightness = diff < trailSpan ? 1 - diff / trailSpan : 0;
        if (brightness > 0) {
          const bx = cx + Math.cos(angle) * blipR;
          const by = cy + Math.sin(angle) * blipR;
          ctx.beginPath();
          ctx.arc(bx, by, 5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0,255,150,${brightness})`;
          ctx.shadowBlur = 14 * brightness;
          ctx.shadowColor = GREEN;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // Outer arc border with glow
      ctx.save();
      ctx.shadowBlur = 12;
      ctx.shadowColor = GREEN;
      ctx.strokeStyle = GREEN;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, R, Math.PI, 0, false);
      ctx.stroke();

      // Corner brackets
      ctx.lineWidth = 3;
      // left bracket
      ctx.beginPath();
      ctx.moveTo(cx - R - 1, cy - 30);
      ctx.lineTo(cx - R - 1, cy);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - R - 1, cy);
      ctx.lineTo(cx - R + 20, cy);
      ctx.stroke();
      // right bracket
      ctx.beginPath();
      ctx.moveTo(cx + R + 1, cy - 30);
      ctx.lineTo(cx + R + 1, cy);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + R + 1, cy);
      ctx.lineTo(cx + R - 20, cy);
      ctx.stroke();
      ctx.restore();

      ctx.restore(); // remove clip

      // Advance sweep angle (goes from π → 0 → π, i.e. left to right across top)
      angleRef.current += 0.012;
      if (angleRef.current < 0) angleRef.current += Math.PI * 2;
      // Keep it in the upper half only (π to 0 via top)
      // When it goes below 0 (past right edge), reset to π (left edge)
      if (angleRef.current < Math.PI - Math.PI || angleRef.current > Math.PI * 2 - 0.01) {
        // wrap: keep sweeping continuously but clamp visual to upper half via clip
      }

      if (onSweepAngleRef.current) onSweepAngleRef.current(angleRef.current);
      rafRef.current = requestAnimationFrame(drawFrame);
    }

    drawFrame();
    return () => {
      cancelAnimationFrame(rafRef.current);
      if (fullWidth) window.removeEventListener("resize", resize);
    };
  }, [blips, fullWidth]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ display: "block", width: fullWidth ? "100%" : "500px", height: "auto" }}
    />
  );
};