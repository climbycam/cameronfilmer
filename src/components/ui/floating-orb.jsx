import React, { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValue, useTransform, motion } from "framer-motion";

// Simple Perlin-like noise for organic drift
class SimpleNoise {
  constructor(seed = 0) {
    this.permutation = [];
    const p = [];
    for (let i = 0; i < 256; i++) {
      p[i] = Math.floor(Math.random() * 256);
    }
    this.permutation = p.concat(p);
    this.seed = seed;
  }

  fade(t) {
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  lerp(t, a, b) {
    return a + t * (b - a);
  }

  grad(hash, x) {
    const h = hash & 15;
    const u = h < 8 ? x : -x;
    return u;
  }

  noise(x) {
    const xi = Math.floor(x) & 255;
    const xf = x - Math.floor(x);
    const u = this.fade(xf);

    const p = this.permutation;
    const a = p[xi];
    const b = p[xi + 1];

    const ga = this.grad(a, xf);
    const gb = this.grad(b, xf - 1);

    return this.lerp(u, ga, gb);
  }
}

const TrailCanvas = React.forwardRef(({ scrollProgress }, ref) => {
  const canvasRef = useRef(null);
  const trailRef = useRef([]);
  const noiseRef = useRef(new SimpleNoise());
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = Math.min(document.documentElement.scrollHeight, 8000); // Cap at 8000px

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = Math.min(document.documentElement.scrollHeight, 8000);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const animate = () => {
      frameRef.current++;
      const scroll = scrollProgress.get();
      const scrollY = scroll * (document.documentElement.scrollHeight - window.innerHeight);

      // Generate organic horizontal drift
      const noise = noiseRef.current.noise((frameRef.current * 0.005) + scroll);
      const drift = noise * 40; // Max 40px drift

      const orbX = window.innerWidth / 2 + drift;
      const orbY = scrollY;

      // Add to trail
      trailRef.current.push({ x: orbX, y: orbY, age: 0 });

      // Keep trail length reasonable
      if (trailRef.current.length > 100) {
        trailRef.current.shift();
      }

      // Clear and redraw
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw trail
      if (trailRef.current.length > 1) {
        for (let i = 0; i < trailRef.current.length - 1; i++) {
          const point = trailRef.current[i];
          const nextPoint = trailRef.current[i + 1];
          const opacity = 1 - i / trailRef.current.length;

          ctx.strokeStyle = `rgba(99, 102, 241, ${opacity * 0.3})`;
          ctx.lineWidth = 1.5;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";

          ctx.beginPath();
          ctx.moveTo(point.x, point.y);
          ctx.lineTo(nextPoint.x, nextPoint.y);
          ctx.stroke();

          // Glow effect
          const gradient = ctx.createRadialGradient(point.x, point.y, 0, point.x, point.y, 20);
          gradient.addColorStop(0, `rgba(129, 140, 248, ${opacity * 0.15})`);
          gradient.addColorStop(1, `rgba(129, 140, 248, 0)`);
          ctx.fillStyle = gradient;
          ctx.fillRect(point.x - 20, point.y - 20, 40, 40);
        }
      }

      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [scrollProgress]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full pointer-events-none z-10"
      style={{ height: "100vh", maxHeight: "none" }}
    />
  );
});

TrailCanvas.displayName = "TrailCanvas";

export function FloatingOrb() {
  const { scrollYProgress } = useScroll();
  const scrollProgress = useMotionValue(0);
  const isMobileRef = useRef(false);

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      isMobileRef.current = window.innerWidth < 768;
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Update scroll progress
  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      scrollProgress.set(latest);
    });
  }, [scrollYProgress, scrollProgress]);

  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const orbY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, scrollHeight]
  );

  // Subtle floating animation when not scrolling
  const [floatOffset, setFloatOffset] = useState(0);
  useEffect(() => {
    let animationFrame;
    let time = 0;

    const animate = () => {
      time += 0.01;
      setFloatOffset(Math.sin(time * 0.5) * 3);
      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  if (isMobileRef.current) {
    return null; // Disable on mobile for performance
  }

  return (
    <>
      <TrailCanvas scrollProgress={scrollProgress} />
      <motion.div
        className="fixed left-1/2 top-0 w-4 h-4 rounded-full pointer-events-none z-20"
        style={{
          x: "-50%",
          y: orbY,
          transform: `translateY(calc(-50% + ${floatOffset}px))`,
        }}
      >
        {/* Main orb */}
        <div className="w-full h-full rounded-full bg-indigo-500 shadow-lg"
          style={{
            boxShadow: "0 0 20px rgba(99, 102, 241, 0.8), 0 0 40px rgba(99, 102, 241, 0.4), inset 0 0 10px rgba(255, 255, 255, 0.3)",
          }}
        />

        {/* Outer glow */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            boxShadow: "0 0 60px rgba(99, 102, 241, 0.3)",
            animation: "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
          }}
        />
      </motion.div>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }
      `}</style>
    </>
  );
}