import React from "react";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-[#0a0a0b]">
      <style>{`
        html {
          scroll-behavior: smooth;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        html::-webkit-scrollbar {
          display: none;
        }
        body {
          background: #0a0a0b;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        body::-webkit-scrollbar {
          display: none;
        }
        * {
          -webkit-tap-highlight-color: transparent;
        }
        ::selection {
          background: rgba(107, 138, 255, 0.3);
          color: #f0ece6;
        }
      `}</style>
      {children}
    </div>
  );
}