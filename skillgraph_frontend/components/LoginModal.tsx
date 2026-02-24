"use client";
import React, { useState } from "react";
import axios from "axios";

export default function LoginModal({ onClose, onLoginSuccess }: { onClose: () => void; onLoginSuccess: () => void }) {
  const [isRegisterMode, setIsRegisterMode] = useState(false); // Toggle between Login and Register
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isError, setIsError] = useState(false);

  const inputStyles = `w-full p-4 bg-slate-50/50 border rounded-2xl text-slate-900 font-semibold focus:bg-white focus:ring-8 focus:ring-blue-500/5 focus:border-blue-500 transition-all duration-500 outline-none shadow-inner ${
    isError ? "border-red-400" : "border-slate-200"
  }`;

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsError(false);

    // Determine which backend endpoint to hit
    const endpoint = isRegisterMode ? "/register" : "/login";

    try {
      const res = await axios.post(`http://localhost:5000${endpoint}`, {
        email,
        password,
      });

      if (isRegisterMode) {
        // After registering, automatically switch to login mode
        alert("Neural identity created successfully! Please authenticate.");
        setIsRegisterMode(false);
      } else {
        // If login is successful, unlock the dashboard
        if (res.data.success) {
          onLoginSuccess();
        }
      }
    } catch (err: any) {
      setIsError(true);
      const errorMessage = err.response?.data?.error || "Neural sync failed. Please check credentials.";
      alert(errorMessage);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-[150] px-4">
      <div 
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-xl animate-in fade-in duration-700" 
        onClick={onClose} 
      />
      
      <div className="relative glass-card material-elevation p-2 md:p-12 max-w-md w-full rounded-[48px] border-white/60 animate-in zoom-in-95 slide-in-from-bottom-10 duration-700 bg-white/80">
        
        <div className="relative z-10 space-y-10">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl mx-auto flex items-center justify-center shadow-2xl shadow-blue-200 mb-6 group hover:rotate-12 transition-transform">
               <span className="text-white font-black text-2xl italic">S</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              {isRegisterMode ? "Create Identity" : "Access Console"}
            </h2>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
              {isRegisterMode ? "Register new system user" : "Initialize Identity Sync"}
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleAuth}>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Neural Identifier</label>
              <input 
                type="email" 
                placeholder="email@example.com" 
                required
                className={inputStyles}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Secure Key</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                required
                className={inputStyles}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button 
              type="submit"
              className="w-full py-6 bg-slate-950 text-white rounded-[24px] font-black uppercase tracking-[0.4em] text-[11px] hover:bg-blue-600 hover:shadow-[0_20px_40px_-10px_rgba(37,99,235,0.4)] transition-all duration-500 material-elevation active:scale-95"
            >
              {isRegisterMode ? "Register System" : "Authenticate System"}
            </button>
          </form>

          <div className="text-center space-y-4">
            <button 
              onClick={() => setIsRegisterMode(!isRegisterMode)}
              className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline block w-full"
            >
              {isRegisterMode ? "Return to Login" : "Need an identity? Register here"}
            </button>
            <button 
              onClick={onClose}
              className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-red-500 transition-colors"
            >
              Cancel Access Request
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}