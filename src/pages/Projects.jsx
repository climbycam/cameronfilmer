import React from "react";
import ScrollHeader from "@/components/landing/ScrollHeader";
import ProjectsSection from "@/components/landing/ProjectsSection";
import { ArrowLeft } from "lucide-react";
import { createPageUrl } from "@/utils";
import { Link } from "react-router-dom";

export default function Projects() {
  return (
    <div className="relative bg-[#0a0a0b] min-h-screen overflow-x-hidden">
      <ScrollHeader />
      <div className="pt-24 px-6 md:px-16 lg:px-24">
        <Link
          to={createPageUrl("Home")}
          className="inline-flex items-center gap-2 text-[#f0ece6]/50 hover:text-[#f0ece6] text-sm tracking-wide transition-colors duration-300 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
      <ProjectsSection />
    </div>
  );
}