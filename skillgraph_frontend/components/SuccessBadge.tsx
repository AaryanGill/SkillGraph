"use client";
import React from "react";

export default function SuccessBadge({ role, onClose }: { role: string; onClose: () => void }) {
  // Modern UI Utility Classes
  const glassSurface = "bg-white/80 backdrop-blur-xl border border-white/60 shadow-[0_32px_64px_-15px_rgba(0,0,0,0.1)] rounded-[48px]";
  const innerRecessed = "bg-slate-50/50 border border-slate-100 shadow-inner rounded-[32px]";

  return (
    <div className="fixed inset-0 flex items-center justify-center z-[100] px-4 overflow-hidden">
      {/* 🌑 Deep Neural Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/20 backdrop-blur-md animate-in fade-in duration-700" 
        onClick={onClose} 
      />
      
      {/* 🏆 Luxury Success Card */}
      <div className={`relative ${glassSurface} p-2 md:p-12 max-w-md w-full text-center animate-in zoom-in-90 slide-in-from-bottom-12 duration-700 ease-expo`}>
        
        {/* Decorative Background Glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-500/10 blur-[80px] pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-emerald-500/10 blur-[80px] pointer-events-none" />

        <div className="relative z-10">
          {/* Floating Icon Surface */}
          <div className={`mx-auto w-24 h-24 ${innerRecessed} flex items-center justify-center mb-8 group transition-transform duration-500 hover:scale-110`}>
            <div className="w-16 h-16 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-2xl flex items-center justify-center shadow-xl shadow-emerald-200/50 rotate-3 group-hover:rotate-0 transition-transform">
              <span className="text-4xl">🏆</span>
            </div>
          </div>

          <div className="space-y-3 mb-10">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight leading-none">
              Roadmap <span className="text-blue-600">Synced</span>
            </h2>
            <div className="flex items-center justify-center gap-2">
              <div className="h-px w-8 bg-slate-200" />
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Analysis Complete</p>
              <div className="h-px w-8 bg-slate-200" />
            </div>
          </div>
          
          <div className={`${innerRecessed} p-6 mb-10`}>
            <p className="text-slate-500 text-sm font-medium leading-relaxed">
              Neural mapping successful. You are now tracking the optimized path to 
              <span className="block text-slate-900 font-black text-lg mt-1 italic tracking-tight underline decoration-blue-500/20 decoration-4 underline-offset-4">
                {role}
              </span>
            </p>
          </div>

          <div className="space-y-4">
            <button
              onClick={onClose}
              className="w-full bg-slate-900 text-white py-6 rounded-[24px] font-black uppercase tracking-[0.4em] text-[11px] hover:bg-blue-600 hover:shadow-[0_20px_40px_-10px_rgba(37,99,235,0.4)] transition-all duration-500 active:scale-[0.98] material-elevation"
            >
              Initialize Training
            </button>
            
            <button
              onClick={onClose}
              className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors"
            >
              Return to Console
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}