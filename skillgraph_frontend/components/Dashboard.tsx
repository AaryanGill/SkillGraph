"use client";
import React from "react";

export default function Dashboard({ data }: any) {
  // Safe extraction of scores and metrics with fallback values
  const score = typeof data?.readinessScore === 'number' ? data.readinessScore : 0;
  const estimatedTime = data?.estimatedTime || "Pending Analysis";
  const recommendedNext = Array.isArray(data?.recommendedNext) ? data.recommendedNext : [];

  // Modern UI Utility Classes
  const glassCard = "glass-card material-elevation rounded-[48px] overflow-hidden transition-all duration-700";
  const innerSurface = "bg-white/40 backdrop-blur-sm border border-white/60 shadow-inner rounded-[32px]";

  const renderProgressBar = (currentScore: number) => (
    <div className={`${glassCard} p-1 md:p-12 col-span-full mb-12 relative group border-white/50 bg-white/30`}>
      {/* Dynamic Background Ornament */}
      <div className="absolute -top-12 -right-12 p-10 opacity-[0.02] group-hover:opacity-[0.05] group-hover:scale-125 transition-all duration-1000 pointer-events-none">
        <span className="text-[14rem] font-black italic">AI</span>
      </div>

      <div className="relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
              <h2 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.4em]">Neural Alignment</h2>
            </div>
            <p className="text-4xl font-black text-slate-900 tracking-tight italic">Skill Architecture</p>
          </div>
          <div className="text-right bg-white/70 px-6 py-2 rounded-2xl border border-white shadow-sm backdrop-blur-md">
            <span className="text-6xl font-black text-slate-900 tabular-nums tracking-tighter">
              {currentScore}<span className="text-2xl text-blue-500 opacity-60">%</span>
            </span>
          </div>
        </div>
        
        {/* Modern "Recessed" Progress Bar */}
        <div className="w-full h-8 bg-slate-950/5 rounded-full p-1.5 border border-slate-200/50 shadow-inner overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-400 rounded-full transition-all duration-[1500ms] ease-[cubic-bezier(0.23,1,0.32,1)] relative shadow-lg"
            style={{ width: `${currentScore}%` }}
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-white/30 to-transparent opacity-40 rounded-full" />
            <div className="absolute inset-0 w-full h-full animate-pulse bg-white/10 rounded-full" />
          </div>
        </div>
        
        <div className="flex justify-between mt-6 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] px-2">
          <div className="flex items-center gap-2">
            <span className={`w-1.5 h-1.5 rounded-full ${currentScore < 30 ? 'bg-blue-500' : 'bg-slate-200'}`} />
            <span>Initiate</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`w-1.5 h-1.5 rounded-full ${currentScore >= 30 && currentScore < 70 ? 'bg-indigo-500' : 'bg-slate-200'}`} />
            <span>Specialist</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`w-1.5 h-1.5 rounded-full ${currentScore >= 70 ? 'bg-emerald-500' : 'bg-slate-200'}`} />
            <span>Vanguard</span>
          </div>
        </div>
      </div>
    </div>
  );

  // Loading state placeholder if data hasn't arrived yet
  if (!data) {
    return (
      <div className="w-full max-w-6xl mx-auto space-y-10 py-10">
        {renderProgressBar(0)}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-48 bg-white/20 border border-slate-200 rounded-[40px] animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto py-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {renderProgressBar(score)}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Metric 1: Readiness */}
        <div className={`${glassCard} p-8 group cursor-default bg-white/40`}>
          <div className={`${innerSurface} p-4 mb-6 w-fit group-hover:scale-110 transition-transform duration-500`}>
             <span className="text-3xl filter drop-shadow-md">🧠</span>
          </div>
          <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Readiness Index</h2>
          <p className="text-5xl font-black text-slate-900 tracking-tighter">
            {score}<span className="text-emerald-500 text-2xl ml-1 font-bold">%</span>
          </p>
          <div className="mt-4 h-1 w-12 bg-emerald-500/20 rounded-full" />
        </div>

        {/* Metric 2: Estimated Time */}
        <div className={`${glassCard} p-8 group cursor-default bg-white/40`}>
          <div className={`${innerSurface} p-4 mb-6 w-fit group-hover:-rotate-12 transition-transform duration-500`}>
             <span className="text-3xl filter drop-shadow-md">⏳</span>
          </div>
          <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Sync Timeline</h2>
          <p className="text-3xl font-black text-slate-900 tracking-tight leading-none">
            {score === 100 ? "Goal Reached" : estimatedTime} 
          </p>
          <div className="mt-4 h-1 w-12 bg-blue-500/20 rounded-full" />
        </div>

        {/* Metric 3: Next Skills */}
        <div className={`${glassCard} p-8 group cursor-default bg-white/40`}>
          <div className={`${innerSurface} p-4 mb-6 w-fit group-hover:translate-x-2 transition-transform duration-500`}>
             <span className="text-3xl filter drop-shadow-md">🎯</span>
          </div>
          <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Neural Objectives</h2>
          <div className="flex flex-wrap gap-2">
            {recommendedNext.length > 0 ? (
              recommendedNext.map((skill: string) => (
                <span key={skill} className="px-4 py-2 bg-slate-950 text-white text-[9px] font-black rounded-xl uppercase tracking-widest hover:bg-blue-600 transition-colors shadow-lg shadow-slate-950/20">
                  {skill}
                </span>
              ))
            ) : (
              <p className="text-xs font-bold text-slate-400 italic">Alignment Complete.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}