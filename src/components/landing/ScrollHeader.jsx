import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function ScrollHeader() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Start appearing after Cameron Filmer is out of view
  const startFade = 150;
  const endFade = 700;
  const progress = Math.min(Math.max((scrollY - startFade) / (endFade - startFade), 0), 1);
  // Ease-in-out for smoother transition
  const opacity = progress * progress * (3 - 2 * progress);
  const bgOpacity = opacity * 0.98;

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out"
      style={{
        opacity,
        backgroundColor: `rgba(10, 10, 11, ${bgOpacity})`,
        backdropFilter: scrollY > startFade ? "blur(12px)" : "none",
        borderBottom: scrollY > startFade ? "0.5px solid rgba(240, 236, 230, 0.06)" : "none",
      }}
    >
      <div className="flex items-center justify-center py-3 px-6">
        <img
          src="/images/15d84ba57_Untitleddesign1.png"
          alt="Logo"
          className="h-8 w-auto object-contain"
        />
      </div>
    </motion.header>
  );
}