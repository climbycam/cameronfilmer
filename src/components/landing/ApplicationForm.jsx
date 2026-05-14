import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useScrollReveal } from "./useScrollReveal";

const INTERESTS = [
  "Learn to move",
  "Lets get filming",
  "Teach me your ways",
  "Tell me about FAO",
  "Other",
];

export default function ApplicationForm() {
  const [ref, isVisible] = useScrollReveal(0.1);
  const [form, setForm] = useState({ name: "", phone: "", email: "", interest: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await base44.entities.Application.create(form);
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <section className="relative bg-[#0a0a0b] pt-24 pb-0 px-6 md:px-16 lg:px-24 overflow-hidden">
      <div
        ref={ref}
        className="max-w-xl mx-auto"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(32px)",
          transition: "all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}
      >
        <p className="text-[#6B8AFF] text-xs tracking-[0.3em] uppercase font-medium mb-4">Apply</p>
        <h2 className="text-3xl md:text-4xl font-bold text-[#f0ece6] tracking-tight mb-2">
          Work With Me.
        </h2>
        <p className="text-[#f0ece6]/50 text-sm mb-10">
          Fill in the form and I'll be in touch.
        </p>

        {submitted ? (
          <div className="text-center py-16">
            <p className="text-[#6B8AFF] text-lg font-medium mb-2">Application received.</p>
            <p className="text-[#f0ece6]/50 text-sm">I'll be in touch soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-[#f0ece6]/[0.05] border border-[#f0ece6]/10 rounded-xl px-4 py-3 text-[#f0ece6] placeholder-[#f0ece6]/30 focus:outline-none focus:border-[#6B8AFF]/50 transition-colors"
            />
            <input
              type="tel"
              placeholder="Phone number"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full bg-[#f0ece6]/[0.05] border border-[#f0ece6]/10 rounded-xl px-4 py-3 text-[#f0ece6] placeholder-[#f0ece6]/30 focus:outline-none focus:border-[#6B8AFF]/50 transition-colors"
            />
            <input
              type="email"
              placeholder="Email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-[#f0ece6]/[0.05] border border-[#f0ece6]/10 rounded-xl px-4 py-3 text-[#f0ece6] placeholder-[#f0ece6]/30 focus:outline-none focus:border-[#6B8AFF]/50 transition-colors"
            />
            <select
              required
              value={form.interest}
              onChange={(e) => setForm({ ...form, interest: e.target.value })}
              className="w-full bg-[#0a0a0b] border border-[#f0ece6]/10 rounded-xl px-4 py-3 text-[#f0ece6] focus:outline-none focus:border-[#6B8AFF]/50 transition-colors appearance-none"
              style={{ color: form.interest ? "#f0ece6" : "rgba(240,236,230,0.3)" }}
            >
              <option value="" disabled>I'm interested in...</option>
              {INTERESTS.map((o) => (
                <option key={o} value={o} className="bg-[#0a0a0b] text-[#f0ece6]">{o}</option>
              ))}
            </select>
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full bg-[#6B8AFF] hover:bg-[#5a7aee] text-white font-medium py-3 rounded-xl transition-colors duration-200 disabled:opacity-50"
            >
              {loading ? "Sending..." : "Submit Application"}
            </button>

          </form>
        )}
      </div>
      <div className="relative w-screen left-1/2 -translate-x-1/2 mt-16" style={{marginBottom: 0}}>
        <img
          src="/images/7ebdc1fe5_IMG_9925.jpg"
          alt="Climber silhouette"
          className="w-full object-cover"
          style={{ display: "block" }}
        />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0a0a0b] to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0a0a0b] to-transparent pointer-events-none" />
      </div>
    </section>
  );
}