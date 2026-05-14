import React, { useState } from "react";
import { useScrollReveal } from "./useScrollReveal";
import { base44 } from "@/api/base44Client";

export default function IdeaForm() {
  const [formRef, formVisible] = useScrollReveal(0.1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [idea, setIdea] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await base44.integrations.Core.SendEmail({
      to: "contact@functionallover.com",
      subject: `Collab Idea from ${name}`,
      body: `Name: ${name}\nEmail: ${email}\n\nIdea:\n${idea}`,
    });
    setSent(true);
    setLoading(false);
  };

  return (
    <div
      ref={formRef}
      style={{
        opacity: formVisible ? 1 : 0,
        transform: formVisible ? "translateY(0)" : "translateY(32px)",
        transition: "all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.2s",
      }}
      className="space-y-2"
    >
      <p className="text-[#6B8AFF] text-[10px] tracking-[0.25em] uppercase font-bold mb-1">Collaborate</p>
      <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-1">Got an idea?</h3>
      <p className="text-white/70 text-sm leading-relaxed mb-3">
        Drop your idea below — whether it's a project, event, or something wild you want to build together. I'm all ears.
      </p>

      {sent ? (
        <div className="text-center py-8">
          <p className="text-[#2DD4BF] text-lg font-semibold mb-2">Idea received 🤝</p>
          <p className="text-[#f0ece6]/40 text-sm">I'll be in touch soon.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-2">
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
             <input
               type="text"
               placeholder="Your name"
               value={name}
               onChange={(e) => setName(e.target.value)}
               required
               className="w-full bg-white/10 border border-white/30 rounded-lg px-3 py-2 text-white placeholder-white/50 text-sm focus:outline-none focus:border-[#6B8AFF]/60 transition-colors"
             />
             <input
               type="email"
               placeholder="Your email"
               value={email}
               onChange={(e) => setEmail(e.target.value)}
               required
               className="w-full bg-white/10 border border-white/30 rounded-lg px-3 py-2 text-white placeholder-white/50 text-sm focus:outline-none focus:border-[#6B8AFF]/60 transition-colors"
             />
           </div>
           <textarea
             placeholder="Tell me your idea — the more detail, the better..."
             value={idea}
             onChange={(e) => setIdea(e.target.value)}
             required
             rows={3}
             className="w-full bg-white/10 border border-white/30 rounded-lg px-3 py-2 text-white placeholder-white/50 text-sm focus:outline-none focus:border-[#6B8AFF]/60 transition-colors resize-none"
           />
           <button
             type="submit"
             disabled={loading}
             className="px-5 py-2 rounded-lg bg-[#6B8AFF]/10 border border-[#6B8AFF]/30 text-[#6B8AFF] font-semibold text-sm tracking-wide hover:bg-[#6B8AFF]/20 hover:border-[#6B8AFF]/50 transition-all duration-300 disabled:opacity-50"
           >
            {loading ? "Sending..." : "Send My Idea →"}
          </button>
        </form>
      )}
    </div>
  );
}