"use client";
import { useState, useEffect, useCallback } from "react";
import { ReactFlowProvider } from "reactflow";
import axios from "axios";
import Navbar from "../components/Navbar";
import SkillInput from "../components/SkillInput";
import SkillGraph from "../components/SkillGraph";
import Dashboard from "../components/Dashboard";
import SuccessBadge from "../components/SuccessBadge";
import RoleComparison from "../components/RoleComparison";
import LoginModal from "../components/LoginModal";

export default function Home() {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const [analysis, setAnalysis] = useState<any>(null);
  const [comparison, setComparison] = useState<any>(null);
  const [showBadge, setShowBadge] = useState(false);
  const [activeSkills, setActiveSkills] = useState<any[]>([]);
  const [activeRole, setActiveRole] = useState("Software Engineer");

  const handleLogout = () => {
    setIsAuthorized(false);
    setAnalysis(null);
    setComparison(null);
    setActiveSkills([]);
    setShowLogin(true);
  };

  const handleMarkComplete = useCallback(async (skillName: string) => {
    const alreadyMastered = activeSkills.find(s => s.name.toLowerCase() === skillName.toLowerCase());
    let updatedSkills = alreadyMastered 
      ? activeSkills.map(s => s.name.toLowerCase() === skillName.toLowerCase() ? { ...s, level: "Advanced" } : s)
      : [...activeSkills, { name: skillName, level: "Advanced" }];

    setActiveSkills(updatedSkills);
    try {
      const res = await axios.post("http://localhost:5000/analyze", { role: activeRole, skills: updatedSkills });
      setAnalysis(res.data);
    } catch (err) { console.error("Neural update failed:", err); }
  }, [activeSkills, activeRole]);

  useEffect(() => {
    if (analysis?.readinessScore === 100) setShowBadge(true);
  }, [analysis]);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 selection:bg-blue-100 selection:text-blue-700 scroll-smooth">
      
      {!isAuthorized && showLogin && (
        <LoginModal 
          onClose={() => setShowLogin(false)} 
          onLoginSuccess={() => setIsAuthorized(true)} 
        />
      )}

      {isAuthorized ? (
        <>
          <Navbar onLogout={handleLogout} /> 

          {showBadge && (
            <SuccessBadge role={analysis?.role || "Specialist"} onClose={() => setShowBadge(false)} />
          )}

          <div className="pt-32 pb-20 px-6 md:px-12">
            <main className="max-w-6xl mx-auto space-y-16">
              
              {/* Added scroll-mt to prevent navbar overlap */}
              <section id="architecture" className="scroll-mt-32">
                <SkillInput 
                  setAnalysis={setAnalysis} 
                  setComparison={setComparison} 
                  onSkillsChange={setActiveSkills}
                  onRoleChange={setActiveRole}
                />
              </section>

              {analysis ? (
                <div className="space-y-16 animate-in fade-in slide-in-from-bottom-6 duration-1000">
                  <section id="dashboard" className="scroll-mt-32">
                    <Dashboard data={analysis} />
                  </section>
                  
                  {comparison && <RoleComparison comparisonData={comparison} />}
                  
                  <section id="neural-map" className="relative group scroll-mt-32">
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-[48px] blur-2xl group-hover:opacity-100 opacity-0 transition duration-1000" />
                    <div className="relative glass-card material-elevation rounded-[48px] border-white/60 p-2 overflow-hidden bg-white/40">
                       <ReactFlowProvider>
                          <SkillGraph 
                            data={analysis} 
                            onMarkComplete={handleMarkComplete} 
                          />
                       </ReactFlowProvider>
                    </div>
                  </section>
                </div>
              ) : (
                <div className="mt-20 text-center py-24 glass-card material-elevation rounded-[48px] border-dashed border-2 border-slate-200">
                  <p className="text-slate-400 font-bold tracking-widest uppercase text-[10px]">
                    Awaiting Skill Indexing to Generate Neural Map
                  </p>
                </div>
              )}
            </main>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center h-screen space-y-6">
           <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-blue-200 animate-bounce">
              <span className="text-white font-black text-3xl italic">S</span>
           </div>
           <div className="text-center">
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">SkillGraph AI</h1>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-2">Identity Sync Required to Access Console</p>
           </div>
           <button 
             onClick={() => setShowLogin(true)} 
             className="bg-slate-950 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-600 transition-all material-elevation active:scale-95"
           >
             Open Access Console
           </button>
        </div>
      )}
    </div>
  );
}