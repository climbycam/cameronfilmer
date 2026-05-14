import React, { useEffect, useState, useRef } from "react";
import { CinematicHero } from "@/components/ui/cinematic-landing-hero";
import AboutSection from "@/components/landing/AboutSection";

import CollaborateSection from "@/components/landing/CollaborateSection";
import FooterSection from "@/components/landing/FooterSection";

import NatureBackground from "@/components/ui/nature-background";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import InteractiveBentoGallery from "@/components/ui/interactive-bento-gallery";


export default function Home() {
  const [mounted, setMounted] = useState(false);
  const fallingRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <div className="relative min-h-screen">
      <NatureBackground />

      {/* Subtle Film Grain Overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-50 opacity-[0.025]"
        style={{
          background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.15), rgba(0,0,0,0.15) 1px, transparent 1px, transparent 2px), repeating-linear-gradient(90deg, rgba(0,0,0,0.15), rgba(0,0,0,0.15) 1px, transparent 1px, transparent 2px)"
        }}
      />



      <div>
        <CinematicHero
          brandName="Cameron Filmer"
          tagline1="adventure beyond"
          tagline2="the screen."
          cardHeading=""
          cardDescription={<>Filmmaker, climber, creator. <span className="text-white font-semibold">Cameron Filmer</span> blends movement, creativity and authenticity into everything he builds.</>}
          metricValue={2026}
          metricLabel="Year of Vision"
          ctaHeading="Cameron Filmer"
          ctaDescription="Adventure beyond the screen. Builder, athlete, human — always refining, always improving."
          cardBgImage="/images/ece0e8bf3_HD.jpg"
        />

        <div style={{ position: "relative", zIndex: 2 }}><AboutSection /></div>

        <div ref={fallingRef} className="relative w-full flex items-center justify-center py-8 mt-12 mb-0">
          <h2
            className="text-3xl md:text-5xl lg:text-6xl text-[#f0ece6] text-center leading-tight tracking-tight"
            style={{
              fontFamily: "'Bahiana', cursive",
              textShadow: "0 0 60px rgba(107,138,255,0.6), 0 0 20px rgba(107,138,255,0.3)",
            }}
          >
            wanna really<br />get to know me?
          </h2>
        </div>

        <InteractiveBentoGallery
          mediaItems={[
            {
              id: 1,
              type: "video",
              title: "Cameron Filmer",
              desc: "Watch my story",
              url: "https://www.youtube.com/embed/laW2hJFMU-U?si=9LbWryg_MOuNXdxP",
              span: "md:col-span-2 md:row-span-2 col-span-1 sm:col-span-2 sm:row-span-2",
            },
            {
              id: 2,
              type: "image",
              title: "Ocean Waves",
              desc: "Peaceful ocean scenery",
              url: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800&h=600&fit=crop",
              span: "md:col-span-1 md:row-span-3 sm:col-span-1 sm:row-span-2",
            },
            {
              id: 3,
              type: "image",
              title: "Forest Path",
              desc: "Mystical forest trail",
              url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop",
              span: "md:col-span-1 md:row-span-3 sm:col-span-2 sm:row-span-2",
            },
            {
              id: 4,
              type: "image",
              title: "Autumn Leaves",
              desc: "Fall colors",
              url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&h=600&fit=crop",
              span: "md:col-span-2 md:row-span-2 sm:col-span-1 sm:row-span-2",
            },
          ]}
          title="Adventure Gallery"
          description="Drag and explore our curated collection of moments"
        />



        <CollaborateSection />

          <FooterSection />
          </div>
          </div>
          );
          }