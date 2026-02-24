"use client";
import React, { useState, useEffect } from "react";

export default function Navbar({ onLogout }: { onLogout: () => void }) {
  const [activeSection, setActiveSection] = useState("");

  // Intersection Observer to highlight active section
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -70% 0px", // Trigger when section is in top-middle of screen
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Target the IDs defined in page.tsx
    const sections = ["architecture", "dashboard", "neural-map"];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { name: "Architecture", id: "architecture" },
    { name: "Dashboard", id: "dashboard" },
    { name: "Neural Map", id: "neural-map" },
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-[95%] max-w-6xl">
      <div className="glass-card material-elevation px-8 py-4 rounded-[24px] flex items-center justify-between border-white/60 bg-white/40 backdrop-blur-md">
        
        {/* Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-200 transition-transform group-hover:rotate-12">
            <span className="text-white font-black text-xs italic">S</span>
          </div>
          <span className="text-sm font-black text-slate-900 tracking-tighter uppercase">
            SkillGraph <span className="text-blue-600">AI</span>
          </span>
        </div>

        {/* Navigation Links with Active State Tracking */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.id} 
              href={`#${link.id}`}
              className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 relative py-1 ${
                activeSection === link.id ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              {link.name}
              {/* Active Indicator Underline */}
              {activeSection === link.id && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-full animate-in fade-in zoom-in duration-300" />
              )}
            </a>
          ))}
        </div>

        {/* Action Section */}
        <div className="flex items-center gap-4">
          <button 
            onClick={onLogout}
            className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4 py-2 hover:text-red-500 transition-all active:scale-95"
          >
            Logout
          </button>
          <div className="h-8 w-px bg-slate-200" />
          
          {/* Personalized Profile for Aaryan Gill */}
          <div 
            title="Aaryan Gill"
            className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-black text-[10px] shadow-lg border-2 border-white cursor-help group relative"
          >
            AG
            {/* Tooltip on Hover */}
            <span className="absolute -bottom-10 right-0 bg-slate-900 text-white text-[8px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Console: Aaryan Gill
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}