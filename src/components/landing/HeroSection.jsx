import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Win98Button } from "@/components/ui/win-98-button";
import { createPageUrl } from "@/utils";
import { Link } from "react-router-dom";

function TypewriterText({ text, delay = 0 }) {
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (currentIndex < text.length) {
        setDisplayText(text.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }
    }, currentIndex === 0 ? delay * 1000 : 50);
    return () => clearTimeout(timeout);
  }, [currentIndex, text, delay]);

  return (
    <span>
      {displayText}
      {currentIndex < text.length && (
        <span className="animate-pulse text-[#6B8AFF]">|</span>
      )}
    </span>
  );
}

const LOGOS = [
  {
    src: "/images/0ad1e5111_6DCD30F7-7D0A-4C0C-8A48-1E68897292BD.png",
    alt: "F.A.O",
    label: "F.A.O",
  },
  {
    src: "/images/60f83d3c3_Untitleddesign1.png",
    alt: "climbycam",
    label: "climbycam",
  },
  {
    src: "/images/ad3ac60dd_IMG_8516-remove-backgroundcom.png",
    alt: "filmoracam",
    label: "filmoracam",
    invert: true,
  },
];

// Flat array of 6 logos (2 copies) for seamless CSS loop
const LOGOS_DOUBLED = [...LOGOS, ...LOGOS];

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    setLoaded(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const parallaxOffset = scrollY * 0.35;
  const zoomScale = 1 + scrollY * 0.0003;
  const opacity = Math.max(0, 1 - scrollY / 700);

  return (
    <section ref={heroRef} className="relative h-screen w-full overflow-hidden bg-[#0a0a0b]">
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: `translateY(${parallaxOffset}px) scale(${zoomScale})`,
          transition: "transform 0.1s linear",
        }}
      >
        <img
          src="/images/ece0e8bf3_HD.jpg"
          alt="Portrait"
          className="w-full h-full object-cover"
          style={{ minHeight: "120%", objectPosition: "center 35%" }}
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0b]/40 via-[#0a0a0b]/20 to-[#0a0a0b]" />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(105deg, transparent 40%, rgba(107,138,255,0.04) 50%, transparent 60%)",
          animation: "lightSweep 8s ease-in-out infinite",
        }}
      />

      <div className="relative z-10 pt-8 px-6 md:px-16 lg:px-24 flex justify-between items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ opacity }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-[#f0ece6] tracking-tight leading-[0.95]">
            Cameron
            <br />
            <span className="text-[#f0ece6]/70">Filmer</span>
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={loaded ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 1 }}
            className="text-[#f0ece6]/70 text-sm md:text-base font-light tracking-[0.15em] whitespace-nowrap mt-4"
            style={{ textShadow: "0 0 20px rgba(107, 138, 255, 0.15)" }}
          >
            {loaded && (
              <>"<TypewriterText text="adventure beyond the screen" delay={1.2} />"</>
            )}
          </motion.p>
        </motion.div>
        <div className="sticky top-0 z-[60]">
          <img
            src="/images/15d84ba57_Untitleddesign1.png"
            alt="Logo"
            className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 object-contain"
          />
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 z-30 flex flex-col items-center pb-4 px-6 md:px-16 lg:px-24"
        style={{ opacity }}
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-[#6B8AFF] text-sm tracking-[0.3em] uppercase font-medium mb-1 text-center w-full"
          style={{ textShadow: "0 0 8px rgba(0,0,0,1), 0 0 20px rgba(0,0,0,1), 0 0 40px rgba(0,0,0,0.9)" }}
        >
          Builder · Athlete · Human
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.0, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-col items-center gap-4 mt-8"
        >
          <div className="flex gap-4">
            <Link to={createPageUrl("Community")}>
              <Win98Button className="px-8 py-3 text-sm min-w-[130px] text-center">Join Game</Win98Button>
            </Link>
            <Link to={createPageUrl("LevelUp")}>
              <Win98Button className="px-8 py-3 text-sm min-w-[130px] text-center">Profile</Win98Button>
            </Link>
          </div>

          <p className="text-[#f0ece6]/50 text-[10px] tracking-[0.3em] uppercase mt-4 mb-1">Powered By Cameron</p>

          <div
            className="w-full overflow-hidden"
            style={{ maskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)" }}
          >
            <div
              className="flex items-center opacity-50"
              style={{ animation: "logoScroll 14s linear infinite", width: "max-content", willChange: "transform" }}
            >
              {[0, 1].map((copy) => (
                <div key={copy} className="flex items-center" style={{ gap: "4rem", paddingRight: "4rem" }}>
                  {LOGOS.map((logo) => (
                    <div key={logo.alt} className="flex flex-col items-center gap-2 flex-shrink-0">
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="h-16 w-auto object-contain"
                        style={logo.invert ? { filter: "invert(1)" } : {}}
                      />
                      <span className="text-[#f0ece6] text-[10px] tracking-widest uppercase">{logo.label}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/80 to-transparent pointer-events-none z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-[#0a0a0b] pointer-events-none z-20" />

      <style>{`
        @keyframes lightSweep {
          0%, 100% { transform: translateX(-100%); }
          50% { transform: translateX(100%); }
        }
        @keyframes logoScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}