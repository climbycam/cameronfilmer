import React from "react";
import { useScrollReveal } from "./useScrollReveal";

const VIDEO_ID = "laW2hJFMU-U";
const isPreview = window.location.hostname.includes("base44.com");

export default function YoutubeSection() {
  const [ref, isVisible] = useScrollReveal(0.1);

  return (
    <section className="relative py-20 px-6 md:px-16 lg:px-24">
      <div
        ref={ref}
        className="max-w-4xl mx-auto"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(32px)",
          transition: "all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}
      >
        <div className="relative w-full rounded-2xl overflow-hidden border border-[#f0ece6]/[0.06]" style={{ paddingTop: "56.25%" }}>
          {isPreview ? (
            <a
              href={`https://www.youtube.com/watch?v=${VIDEO_ID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 w-full h-full group"
            >
              <img
                src={`https://img.youtube.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
                alt="Video thumbnail"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                  <svg className="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <span className="text-[#f0ece6]/70 text-sm tracking-wide">Watch on YouTube</span>
              </div>
            </a>
          ) : (
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube.com/embed/${VIDEO_ID}?rel=0&modestbranding=1&playsinline=1`}
              title="Recent YouTube Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
      </div>
    </section>
  );
}