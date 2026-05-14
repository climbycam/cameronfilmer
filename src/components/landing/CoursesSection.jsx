import React from "react";
import { useScrollReveal } from "./useScrollReveal";
import { Play, Clock, Users } from "lucide-react";

const courses = [
  {
    title: "Cinematic Storytelling",
    description: "Master visual narrative — from shot composition to color grading that makes people feel something.",
    status: "available",
    cta: "View Course",
    meta: "12 Modules",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&q=80&auto=format&fit=crop",
  },
  {
    title: "The Hybrid Athlete Protocol",
    description: "Strength, endurance, and mobility in one system. Train like you mean it.",
    status: "available",
    cta: "View Course",
    meta: "8 Weeks",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80&auto=format&fit=crop",
  },
  {
    title: "AI for Creators",
    description: "Leverage AI tools to 10x your creative workflow — no coding required.",
    status: "waitlist",
    cta: "Join Waitlist",
    meta: "Coming Soon",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80&auto=format&fit=crop",
  },
];

function CourseCard({ course, index, isVisible }) {
  return (
    <div
      className="group"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(32px)",
        transition: `all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${index * 0.15}s`,
      }}
    >
      <div className="relative overflow-hidden rounded-2xl bg-[#f0ece6]/[0.03] border border-[#f0ece6]/[0.06] transition-all duration-500 hover:border-[#f0ece6]/[0.12] hover:-translate-y-1 hover:shadow-[0_20px_60px_-15px_rgba(107,138,255,0.08)]">
        {/* Image */}
        <div className="relative h-44 overflow-hidden">
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/40 to-transparent" />
          {course.status === "waitlist" && (
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#6B8AFF]/20 border border-[#6B8AFF]/30 text-[#6B8AFF] text-xs font-medium">
              Waitlist
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="flex items-center gap-1.5 text-[#f0ece6]/30 text-xs">
              <Clock className="w-3.5 h-3.5" />
              {course.meta}
            </span>
          </div>

          <h3 className="text-lg font-semibold text-[#f0ece6] mb-2 tracking-tight">
            {course.title}
          </h3>

          <p className="text-[#f0ece6]/35 text-sm leading-relaxed mb-6">
            {course.description}
          </p>

          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#f0ece6]/60 group-hover:text-[#6B8AFF] transition-colors duration-300"
          >
            {course.status === "available" && <Play className="w-3.5 h-3.5" />}
            {course.status === "waitlist" && <Users className="w-3.5 h-3.5" />}
            {course.cta}
            <span className="w-0 group-hover:w-4 overflow-hidden transition-all duration-300">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function CoursesSection() {
  const [titleRef, titleVisible] = useScrollReveal(0.15);
  const [cardsRef, cardsVisible] = useScrollReveal(0.1);

  return (
    <section id="courses" className="relative bg-[#0a0a0b] py-28 md:py-36 px-6 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <div
          ref={titleRef}
          style={{
            opacity: titleVisible ? 1 : 0,
            transform: titleVisible ? "translateY(0)" : "translateY(24px)",
            transition: "all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          }}
        >
          <p className="text-[#6B8AFF] text-xs tracking-[0.3em] uppercase font-medium mb-6">
            Learn
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#f0ece6] tracking-tight mb-16">
            Courses & Programs.
          </h2>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {courses.map((course, i) => (
            <CourseCard key={course.title} course={course} index={i} isVisible={cardsVisible} />
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-[#0c0c0e] pointer-events-none" />
    </section>
  );
}