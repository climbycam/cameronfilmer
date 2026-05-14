import React from "react";
import ProjectsSection from "@/components/landing/ProjectsSection";
import StickyScrollGallery from "@/components/ui/sticky-scroll";
import { ArrowLeft } from "lucide-react";
import { createPageUrl } from "@/utils";
import { Link } from "react-router-dom";

const phrases = ["Have an idea?"];

export default function Community() {

  return (
    <div className="relative bg-[#0a0a0b] min-h-screen overflow-hidden">

      <div className="pt-10 px-6 md:px-16 lg:px-24">
        <Link
          to={createPageUrl("Home")}
          className="inline-flex items-center gap-2 text-[#f0ece6]/50 hover:text-[#f0ece6] text-sm tracking-wide transition-colors duration-300 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
      </div>

      <ProjectsSection />

      <StickyScrollGallery />
    </div>
  );
}