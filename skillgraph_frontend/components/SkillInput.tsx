"use client";
import { useState } from "react";
import axios from "axios";

export default function SkillInput({ setAnalysis, setComparison }: any) {
  const [role, setRole] = useState("Software Engineer");
  const [compareRole, setCompareRole] = useState("ML Engineer");
  const [isCompareMode, setIsCompareMode] = useState(false);
  const [skillName, setSkillName] = useState("");
  const [level, setLevel] = useState("Intermediate");
  const [userSkills, setUserSkills] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // List of all roles from your dataset
  const rolesList = [
    "Software Engineer",
    "Core CSE Subjects",
    "DSA Expert",
    "ML Engineer",
    "Data Scientist",
    "Full Stack Developer",
    "Cloud Engineer",
    "Cybersecurity Analyst",
    "Blockchain Developer",
    "IoT Engineer",
    "Game Developer",
    "Big Data Engineer"
  ];

  const inputClasses = "w-full p-4 bg-white/50 backdrop-blur-sm rounded-2xl border border-slate-200 text-slate-900 font-semibold transition-all duration-500 focus:bg-white focus:ring-8 focus:ring-blue-500/5 focus:border-blue-500 outline-none shadow-inner cursor-pointer";

  const normalizeSkillName = (str: string) => {
    return str.trim().split(" ").map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(" ");
  };

  const addSkill = () => {
    if (!skillName.trim()) return;
    const normalizedName = normalizeSkillName(skillName);
    if (userSkills.find((s) => s.name === normalizedName)) {
      alert("Skill already added!");
      return;
    }
    setUserSkills([...userSkills, { name: normalizedName, level: level }]);
    setSkillName("");
  };

  const removeSkill = (index: number) => {
    setUserSkills(userSkills.filter((_, i) => i !== index));
  };

  const handleSubmit = async (currentRole = role, currentCompareRole = compareRole) => {
    if (userSkills.length === 0) {
      alert("Please add skills first!");
      return;
    }

    setLoading(true);
    try {
      // 1. Primary Analysis
      const analysisRes = await axios.post("http://localhost:5000/analyze", { 
        role: currentRole, 
        skills: userSkills 
      });
      
      // 2. Optional Comparison
      let comparisonData = null;
      if (isCompareMode) {
        const compareRes = await axios.post("http://localhost:5000/compare", { 
          roleA: currentRole, 
          roleB: currentCompareRole, 
          skills: userSkills 
        });
        comparisonData = compareRes.data;
      }

      setAnalysis(analysisRes.data);
      setComparison(comparisonData);
    } catch (err) {
      console.error("Neural Roadmap Error:", err);
      alert("Failed to initialize roadmap.");
    } finally {
      setLoading(false);
    }
  };

  // --- FULL SWAP LOGIC ---
  const handleSwap = () => {
    const primary = role;
    const secondary = compareRole;
    
    // Swap internal states
    setRole(secondary);
    setCompareRole(primary);

    // Auto-trigger analysis refresh with swapped values
    if (userSkills.length > 0) {
      handleSubmit(secondary, primary);
    }
  };

  return (
    <div className="glass-card material-elevation p-2 md:p-12 rounded-[56px] mb-16 border-white/60 relative overflow-hidden text-slate-900">
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500/5 blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-slate-100 pb-10">
          <div className="space-y-2">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Career Architecture</h2>
            <p className="text-slate-400 font-medium text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              Configure your path parameters
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Swap Button (Only visible in Compare Mode) */}
            {isCompareMode && (
              <button
                onClick={handleSwap}
                title="Swap Target & Comparison Roles"
                className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-blue-600 hover:border-blue-200 hover:shadow-xl hover:rotate-180 transition-all duration-700 active:scale-90 shadow-sm"
              >
                <span className="text-xl">🔄</span>
              </button>
            )}

            <div className={`flex items-center gap-3 p-2 rounded-[22px] border-2 transition-all duration-500 ${isCompareMode ? 'bg-blue-600 border-blue-600 shadow-xl shadow-blue-100' : 'bg-slate-50 border-slate-100'}`}>
              <input
                type="checkbox"
                id="compareToggle"
                checked={isCompareMode}
                onChange={(e) => setIsCompareMode(e.target.checked)}
                className="w-5 h-5 accent-blue-600 cursor-pointer ml-2"
              />
              <label htmlFor="compareToggle" className={`text-[11px] font-black uppercase tracking-widest cursor-pointer pr-4 ${isCompareMode ? 'text-white' : 'text-slate-500'}`}>
                Comparison Mode
              </label>
            </div>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="space-y-4">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-slate-900 text-white flex items-center justify-center text-[10px]">01</span> Primary Target
              </label>
              <select value={role} onChange={(e) => setRole(e.target.value)} className={inputClasses}>
                {rolesList.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            {isCompareMode && (
              <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-500">
                <label className="text-[11px] font-black text-blue-500 uppercase tracking-[0.2em] flex items-center gap-2">
                  <span className="w-6 h-6 rounded bg-blue-600 text-white flex items-center justify-center text-[10px]">02</span> Comparison Path
                </label>
                <select value={compareRole} onChange={(e) => setCompareRole(e.target.value)} className={`${inputClasses} bg-blue-50/30 border-blue-100 italic`}>
                   {rolesList.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
            )}
          </div>

          {/* Skill Indexing */}
          <div className="space-y-4">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
               <span className="w-6 h-6 rounded bg-slate-900 text-white flex items-center justify-center text-[10px]">03</span> Expertise Index
            </label>
            <div className="bg-slate-100/50 p-3 rounded-[32px] border border-slate-100 shadow-inner">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  value={skillName}
                  onChange={(e) => setSkillName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addSkill()}
                  placeholder="Enter skill (e.g. Java)"
                  className="flex-[2] p-4 bg-transparent border-none focus:outline-none font-bold text-slate-700"
                />
                <div className="flex flex-1 gap-2 bg-white p-2 rounded-2xl shadow-sm">
                  <select 
                    value={level} 
                    onChange={(e) => setLevel(e.target.value)} 
                    className="flex-1 bg-transparent px-2 text-[10px] font-black text-slate-500 uppercase outline-none cursor-pointer"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Inter.</option>
                    <option value="Advanced">Expert</option>
                  </select>
                  <button onClick={addSkill} className="bg-slate-900 text-white px-6 py-3 rounded-xl font-black text-xs hover:bg-blue-600 transition-all active:scale-95 shadow-lg">
                    ADD
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skill Inventory */}
        <div className={`min-h-[120px] flex flex-wrap gap-4 p-8 rounded-[40px] border-2 border-dashed transition-all duration-700 ${userSkills.length > 0 ? 'bg-white/40 border-slate-200 shadow-inner' : 'bg-slate-50/50 border-slate-100'}`}>
          {userSkills.length === 0 ? (
            <div className="w-full flex flex-col items-center justify-center text-slate-300 gap-2">
              <span className="text-3xl">🧩</span>
              <p className="text-[10px] font-black uppercase tracking-widest italic text-center">No skills indexed yet</p>
            </div>
          ) : (
            userSkills.map((s, i) => (
              <div key={i} className="group flex items-center gap-4 bg-white px-6 py-3 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-300 transition-all animate-in zoom-in duration-300">
                <div className="flex flex-col">
                  <span className="text-[10px] text-blue-600 font-black uppercase tracking-tighter">{s.level}</span>
                  <span className="text-sm font-bold text-slate-800 tracking-tight">{s.name}</span>
                </div>
                <button onClick={() => removeSkill(i)} className="w-6 h-6 rounded-full bg-slate-50 text-slate-300 hover:bg-red-50 hover:text-red-500 flex items-center justify-center transition-colors">
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        {/* Action Button */}
        <div className="pt-6">
          <button
            disabled={loading || userSkills.length === 0}
            onClick={() => handleSubmit()}
            className={`group relative w-full py-8 bg-slate-950 text-white rounded-[32px] font-black uppercase tracking-[0.6em] text-[11px] overflow-hidden transition-all duration-700 ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-600 hover:shadow-[0_25px_50px_-12px_rgba(37,99,235,0.5)] active:scale-[0.98]'}`}
          >
            <span className="relative z-10">
              {loading ? "Processing Intelligence..." : "Initialize Neural Roadmap"}
            </span>
            {!loading && <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />}
          </button>
        </div>
      </div>
    </div>
  );
}