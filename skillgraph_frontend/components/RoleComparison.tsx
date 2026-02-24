"use client";
import React from "react";

export default function RoleComparison({ comparisonData }: any) {
  // Enhanced safety check to prevent rendering during data transitions
  if (!comparisonData || !comparisonData.uniqueA || !comparisonData.uniqueB) {
    return null;
  }

  const { overlap, uniqueA, uniqueB, recommendation } = comparisonData;

  // Modern UI Utility Classes for Glassmorphism
  const glassCard = "glass-card material-elevation rounded-[40px] overflow-hidden transition-all duration-700";
  const innerSurface = "bg-white/40 backdrop-blur-sm border border-white/60 shadow-inner rounded-[28px]";

  return (
    <div className="mt-12 p-2 md:p-12 glass-card material-elevation rounded-[56px] border-white/60 space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      
      {/* 🎯 High-Impact Recommendation Header */}
      <div className="relative group overflow-hidden bg-slate-950 rounded-[32px] p-8 shadow-2xl shadow-blue-900/20">
        {/* Animated Background Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 blur-[100px] group-hover:bg-blue-600/30 transition-colors duration-700" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="flex items-center justify-center min-w-[80px] h-20 bg-blue-600 rounded-3xl shadow-xl shadow-blue-500/40 rotate-3 group-hover:rotate-0 transition-transform duration-500">
            <span className="text-4xl">🎯</span>
          </div>
          <div className="text-center md:text-left space-y-2">
            <h3 className="text-blue-400 font-black uppercase text-[10px] tracking-[0.4em]">Strategic Path Alignment</h3>
            <p className="text-white text-lg font-medium leading-relaxed max-w-2xl">
              The <span className="text-blue-400 font-black italic underline decoration-blue-400/30 underline-offset-8">
                {recommendation.easierPathName}
              </span> framework is 
              your optimized route. {recommendation.reason}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
        
        {/* Role A Card */}
        <div className="space-y-6">
          <div className={`${glassCard} p-8 group border-white/80 ${
            recommendation.easierPathName === uniqueA.name 
            ? 'ring-4 ring-blue-500/10 scale-[1.02] bg-white/90' 
            : 'opacity-80 grayscale-[20%]'
          }`}>
            <div className="flex justify-between items-start mb-6">
               <div className={`${innerSurface} p-3 group-hover:bg-white transition-colors`}>
                  <span className="text-xs font-black text-slate-400 uppercase tracking-widest px-2 truncate max-w-[120px] block">
                    {uniqueA.name}
                  </span>
               </div>
               {recommendation.easierPathName === uniqueA.name && (
                 <span className="bg-blue-600 text-white text-[8px] font-black px-3 py-1 rounded-full shadow-lg animate-pulse">WINNER</span>
               )}
            </div>
            <p className="text-6xl font-black text-slate-900 tracking-tighter tabular-nums mb-1">
              {uniqueA.remainingHours}<span className="text-2xl text-blue-600 opacity-50 ml-1">h</span>
            </p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Required specialization</p>
          </div>
          
          <ul className="space-y-3 px-4 min-h-[100px]">
            {uniqueA.skills.map((s: string) => (
              <li key={s} className="flex items-center gap-4 text-xs font-bold text-slate-600 group">
                <div className="h-1 w-4 bg-slate-200 rounded-full group-hover:bg-blue-400 group-hover:w-6 transition-all" />
                {s}
              </li>
            ))}
          </ul>
        </div>

        {/* 🤝 Shared Foundation (The Core Bridge) */}
        <div className="flex flex-col items-center p-10 bg-slate-900/[0.02] border-2 border-dashed border-slate-200 rounded-[48px] relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-6 py-2 border border-slate-200 rounded-full shadow-sm whitespace-nowrap">
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Commonality</span>
          </div>
          <div className="bg-white p-6 rounded-full shadow-xl shadow-slate-200/50 mb-8 border border-slate-50">
            <span className="text-4xl">🤝</span>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {overlap.map((s: string) => (
              <span key={s} className="px-4 py-2 bg-white text-slate-900 text-[10px] rounded-2xl font-black uppercase tracking-tighter border border-slate-200 shadow-sm hover:scale-110 transition-transform">
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Role B Card */}
        <div className="space-y-6">
          <div className={`${glassCard} p-8 group border-white/80 ${
            recommendation.easierPathName === uniqueB.name 
            ? 'ring-4 ring-blue-500/10 scale-[1.02] bg-white/90' 
            : 'opacity-80 grayscale-[20%]'
          }`}>
            <div className="flex justify-between items-start mb-6">
               <div className={`${innerSurface} p-3 group-hover:bg-white transition-colors`}>
                  <span className="text-xs font-black text-slate-400 uppercase tracking-widest px-2 truncate max-w-[120px] block">
                    {uniqueB.name}
                  </span>
               </div>
               {recommendation.easierPathName === uniqueB.name && (
                 <span className="bg-blue-600 text-white text-[8px] font-black px-3 py-1 rounded-full shadow-lg animate-pulse">WINNER</span>
               )}
            </div>
            <p className="text-6xl font-black text-slate-900 tracking-tighter tabular-nums mb-1">
              {uniqueB.remainingHours}<span className="text-2xl text-blue-600 opacity-50 ml-1">h</span>
            </p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Required specialization</p>
          </div>
          
          <ul className="space-y-3 px-4 min-h-[100px]">
            {uniqueB.skills.map((s: string) => (
              <li key={s} className="flex items-center gap-4 text-xs font-bold text-slate-600 group">
                <div className="h-1 w-4 bg-slate-200 rounded-full group-hover:bg-blue-400 group-hover:w-6 transition-all" />
                {s}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}