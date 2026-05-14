import React from "react";
import { Instagram, Youtube, Mail } from "lucide-react";

const socials = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Mail, href: "mailto:hello@example.com", label: "Email" },
];

export default function FooterSection() {
  return (
    <footer className="relative bg-[#0a0a0b] pt-2 pb-12 px-6 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto">
        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#f0ece6]/10 to-transparent mb-16" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo / Name */}
          <div>
            <p className="text-[#f0ece6] font-semibold text-lg tracking-tight">
              climbycam<span className="text-[#6B8AFF]">.</span>
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-5">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="group w-11 h-11 rounded-full border border-[#f0ece6]/[0.08] flex items-center justify-center transition-all duration-400 hover:border-[#f0ece6]/20 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_-8px_rgba(107,138,255,0.12)]"
                >
                  <Icon className="w-4.5 h-4.5 text-[#f0ece6]/35 transition-colors duration-300 group-hover:text-[#f0ece6]/70" />
                </a>
              );
            })}
          </div>

          {/* Copyright */}
          <p className="text-[#f0ece6]/20 text-xs tracking-wide">
            © 2026 Cameron Filmer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}