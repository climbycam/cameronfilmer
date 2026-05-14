import React from "react";
import { ZoomParallax } from "@/components/ui/zoom-parallax";

export default function AboutSection() {
  return (
    <section id="about" className="relative pt-0 pb-0 px-6 md:px-16 lg:px-24">
      {/* Zoom Parallax replacing the divider photo */}
      <div className="-mx-6 md:-mx-16 lg:-mx-24">
        <ZoomParallax
          images={[
            { src: "/images/50007c38c_img-0715.jpg", alt: "Cameron" },
            { src: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=600&fit=crop", alt: "Mountain climbing" },
            { src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop", alt: "Mountain landscape" },
            { src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop", alt: "Forest" },
            { src: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&h=600&fit=crop", alt: "Ocean" },
            { src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=600&fit=crop", alt: "Rocky peaks" },
            { src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&h=600&fit=crop", alt: "Sunrise hike" },
          ]}
        />
      </div>
    </section>
  );
}