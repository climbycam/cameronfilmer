import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

export default function WaterButton({ href, children, style = {}, className = "", tint = "neutral" }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const lastScrollRef = useRef(window.scrollY);

  useEffect(() => {
    const init = () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;

      const W = container.clientWidth;
      const H = container.clientHeight;

      if (W === 0 || H === 0) {
        requestAnimationFrame(init);
        return;
      }

      canvas.width = W;
      canvas.height = H;
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";

      const ctx = canvas.getContext("2d");
      const cols = W;
      const rows = H;

      let cur  = new Float32Array(cols * rows);
      let prev = new Float32Array(cols * rows);

      const idx = (x, y) => y * cols + x;

      const addRipple = (cx, cy, strength, radius = 8) => {
        const r2 = radius * radius;
        for (let dy = -radius; dy <= radius; dy++) {
          for (let dx = -radius; dx <= radius; dx++) {
            if (dx * dx + dy * dy > r2) continue;
            const nx = Math.round(cx + dx);
            const ny = Math.round(cy + dy);
            if (nx > 1 && nx < cols - 2 && ny > 1 && ny < rows - 2) {
              const falloff = 1 - Math.sqrt(dx * dx + dy * dy) / radius;
              cur[idx(nx, ny)] += strength * falloff;
            }
          }
        }
      };

      const dripInterval = setInterval(() => {
        const x = 2 + Math.random() * (cols - 4);
        const y = 2 + Math.random() * (rows - 4);
        addRipple(x, y, 15 + Math.random() * 20, 4);
      }, 1800 + Math.random() * 2000);

      const onScroll = () => {
        const sy = window.scrollY;
        const delta = Math.abs(sy - lastScrollRef.current);
        lastScrollRef.current = sy;
        if (delta > 2) {
          const strength = Math.min(delta * 0.08, 8);
          const x = 4 + Math.random() * (cols - 8);
          const y = 4 + Math.random() * (rows - 8);
          addRipple(x, y, strength, 10 + Math.random() * 8);
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });

      const animate = () => {
        for (let y = 1; y < rows - 1; y++) {
          for (let x = 1; x < cols - 1; x++) {
            const i = idx(x, y);
            cur[i] = (
              prev[idx(x - 1, y)] + prev[idx(x + 1, y)] +
              prev[idx(x, y - 1)] + prev[idx(x, y + 1)]
            ) * 0.5 - cur[i];
            cur[i] *= 0.985;
          }
        }

        const imageData = ctx.createImageData(cols, rows);
        const data = imageData.data;

        for (let y = 1; y < rows - 1; y++) {
          for (let x = 1; x < cols - 1; x++) {
            const dX = cur[idx(x + 1, y)] - cur[idx(x - 1, y)];
            const dY = cur[idx(x, y + 1)] - cur[idx(x, y - 1)];

            const normalStrength = 0.018;
            const nx2 = dX * normalStrength;
            const ny2 = dY * normalStrength;
            const mag = Math.sqrt(nx2 * nx2 + ny2 * ny2);
            const fresnel = Math.min(mag * 12, 1);

            if (fresnel < 0.008) continue;

            const lightZ = 0.8;
            const spec = Math.pow(Math.max(0, lightZ / (1 + mag)), 6);

            const pi = (y * cols + x) * 4;
            const isBlue = tint === "blue";
            data[pi]     = Math.min(255, (isBlue ? 30  : 80)  + Math.floor(fresnel * (isBlue ? 60  : 120) + spec * (isBlue ? 80  : 200)));
            data[pi + 1] = Math.min(255, (isBlue ? 80  : 140) + Math.floor(fresnel * (isBlue ? 100 : 90)  + spec * (isBlue ? 150 : 180)));
            data[pi + 2] = Math.min(255, (isBlue ? 255 : 220) + Math.floor(fresnel * (isBlue ? 0   : 35)  + spec * (isBlue ? 80  : 50)));
            data[pi + 3] = Math.min(220, Math.floor(fresnel * 180 + spec * 120));
          }
        }

        ctx.putImageData(imageData, 0, 0);

        const tmp = prev; prev = cur; cur = tmp;
        animRef.current = requestAnimationFrame(animate);
      };

      setTimeout(() => addRipple(W * 0.25, H * 0.5, 40, 8), 50);
      setTimeout(() => addRipple(W * 0.5,  H * 0.5, 35, 7), 200);
      setTimeout(() => addRipple(W * 0.75, H * 0.5, 30, 6), 380);

      animate();

      animRef._cleanup = () => {
        clearInterval(dripInterval);
        window.removeEventListener("scroll", onScroll);
      };
    };

    requestAnimationFrame(init);

    return () => {
      cancelAnimationFrame(animRef.current);
      if (animRef._cleanup) animRef._cleanup();
    };
  }, []);

  const canvasEl = (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        mixBlendMode: "screen",
        borderRadius: "9999px",
        display: "block",
      }}
    />
  );

  const sharedClassName = `group relative overflow-hidden rounded-full no-underline ${className}`;

  if (href && href.startsWith("/")) {
    return (
      <Link ref={containerRef} to={href} className={sharedClassName} style={style}>
        {canvasEl}
        <span className="relative z-10">{children}</span>
      </Link>
    );
  }

  return (
    <a ref={containerRef} href={href} className={sharedClassName} style={style}>
      {canvasEl}
      <span className="relative z-10">{children}</span>
    </a>
  );
}