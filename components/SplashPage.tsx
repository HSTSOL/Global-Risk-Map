
import React, { useState, useEffect, useRef } from 'react';
import { Crosshair, Shield, Zap, Globe, Lock, Terminal, CreditCard, Calendar, Package, AlertCircle, ChevronRight, CheckCircle2, X, Command, Activity } from 'lucide-react';
import { getGlobalLiveFeed } from '../services/geminiService';

interface SplashPageProps {
  onEnter: (isPro: boolean, initialCredits?: number) => void;
}

const SplashPage: React.FC<SplashPageProps> = ({ onEnter }) => {
  const [logs, setLogs] = useState<string[]>(["// INITIALIZING BOOT SEQUENCE...", "// ATTEMPTING SATELLITE HANDSHAKE..."]);
  const [isTyping, setIsTyping] = useState(true);
  const [showPayment, setShowPayment] = useState(false);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchLiveFeed = async () => {
      try {
        const liveLogs = await getGlobalLiveFeed();
        let index = 0;
        const interval = setInterval(() => {
          if (index < liveLogs.length) {
            setLogs(prev => [...prev, liveLogs[index]]);
            index++;
          } else {
            setIsTyping(false);
            clearInterval(interval);
          }
        }, 300);
        return () => clearInterval(interval);
      } catch (err) {
        setIsTyping(false);
      }
    };
    fetchLiveFeed();
  }, []);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const plans = [
    { 
      id: 'per-intel', 
      name: 'Pay-Per-Intel', 
      price: '$0.99', 
      duration: '1 Scan', 
      icon: Package, 
      desc: 'Acquire 5 Intel Scan Credits for immediate use.',
      credits: 5 
    },
    { 
      id: 'week', 
      name: 'Command Week', 
      price: '$4.99', 
      duration: '7 Days', 
      icon: Calendar,
      desc: 'Full access range for high-stakes short-term monitoring.',
      pro: true
    },
    { 
      id: 'month', 
      name: 'Command Month', 
      price: '$14.99', 
      duration: '30 Days', 
      icon: Command, 
      popular: true,
      desc: 'Strategic deployment tier for professional analysts.',
      pro: true
    },
    { 
      id: 'year', 
      name: 'Command Year', 
      price: '$99.00', 
      duration: '365 Days', 
      icon: Shield,
      desc: 'Permanent strategic asset status and full-year uplink.',
      pro: true
    }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/95 backdrop-blur-2xl overflow-y-auto custom-scrollbar">
      <div className="max-w-4xl w-full bg-black border border-emerald-500/30 rounded-[2rem] shadow-[0_0_150px_rgba(0,0,0,1)] overflow-hidden animate-in fade-in zoom-in duration-700 my-auto">
        <div className="p-6 sm:p-12 relative">
          <div className="absolute top-0 right-0 p-4 opacity-[0.03] pointer-events-none">
            <Globe size={500} className="text-emerald-500" />
          </div>

          {!showPayment ? (
            <div className="flex flex-col items-center text-center gap-10 relative z-10">
              <div className="group cursor-pointer relative" onClick={() => onEnter(false)}>
                <div className="absolute inset-0 bg-emerald-500/10 rounded-full animate-ping group-hover:bg-emerald-500/30 transition-all" />
                <div className="p-6 bg-emerald-900/10 rounded-full border border-emerald-500/30 text-emerald-400 relative shadow-[0_0_40px_rgba(16,185,129,0.15)]">
                  <Activity size={48} className="animate-pulse" />
                </div>
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl sm:text-6xl font-black text-emerald-50 tracking-[0.25em] uppercase leading-tight">
                  Global <span className="text-emerald-500">Risk</span> <br />
                  Matrix 26.2
                </h1>
                <p className="text-emerald-700 mono text-[10px] sm:text-[11px] uppercase tracking-[0.5em] font-black">
                  Encrypted Sector Uplink // Active Monitoring
                </p>
              </div>

              {/* TACTICAL LIVE STATUS (PUBLIC PORTION) */}
              <div className="w-full bg-black/40 border border-emerald-500/10 rounded-2xl p-6 text-left space-y-4 font-mono shadow-inner">
                <div className="flex items-center justify-between border-b border-emerald-500/10 pb-3">
                  <div className="flex items-center gap-2">
                    <Terminal size={14} className="text-emerald-500" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Satellite Signal Log</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[9px] font-bold text-emerald-900 uppercase">Live Stream</span>
                  </div>
                </div>
                <div className="h-44 overflow-y-auto custom-scrollbar relative pr-2">
                   <div className="space-y-2">
                     {logs.map((log, i) => (
                       <div key={i} className="text-[10px] text-emerald-400/60 leading-tight border-l-2 border-emerald-500/5 pl-3 py-0.5 hover:text-emerald-300 transition-colors">
                         <span className="text-emerald-900 mr-2 font-bold opacity-40">[{new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second: '2-digit'})}]</span>
                         {log}
                       </div>
                     ))}
                     <div ref={logEndRef} />
                   </div>
                </div>
              </div>

              <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* PUBLIC ACCESS BUTTON */}
                <button 
                  onClick={() => onEnter(false)}
                  className="group relative p-8 bg-black border border-emerald-900/40 rounded-[1.5rem] hover:border-emerald-500/60 hover:bg-emerald-950/10 transition-all text-left flex flex-col gap-4 overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-3xl -mr-12 -mt-12 group-hover:bg-emerald-500/10 transition-all" />
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-emerald-900/20 rounded-lg border border-emerald-500/20 text-emerald-900 group-hover:text-emerald-500 transition-colors">
                      <Terminal size={20} />
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-900 group-hover:text-emerald-500 transition-colors">Tier 01</span>
                      <h3 className="text-sm font-black text-emerald-100 uppercase tracking-widest">Public Terminal</h3>
                    </div>
                  </div>
                  <p className="text-[10px] mono text-emerald-900 group-hover:text-emerald-700/80 uppercase leading-relaxed font-bold transition-colors">Standard sector monitoring with restricted scan threshold and public intelligence feeds.</p>
                  <div className="mt-2 flex items-center gap-2 text-emerald-900 group-hover:text-emerald-500 transition-colors">
                     <span className="text-[9px] font-black uppercase tracking-widest">Connect to Node</span>
                     <ChevronRight size={14} />
                  </div>
                </button>

                {/* COMMAND ACCESS BUTTON */}
                <button 
                  onClick={() => setShowPayment(true)}
                  className="group relative p-8 bg-emerald-500/5 border border-emerald-500/30 rounded-[1.5rem] hover:border-emerald-500 hover:bg-emerald-500/10 transition-all text-left flex flex-col gap-4 overflow-hidden shadow-[0_0_50px_rgba(16,185,129,0.05)]"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-emerald-500/20 transition-all" />
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-emerald-500/20 rounded-lg border border-emerald-500/40 text-emerald-400 group-hover:scale-110 transition-transform">
                      <Lock size={20} />
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400">Tier MAX</span>
                      <h3 className="text-sm font-black text-emerald-50 uppercase tracking-widest">Command Access</h3>
                    </div>
                  </div>
                  <p className="text-[10px] mono text-emerald-500/60 uppercase leading-relaxed font-bold">Unlock tactical facility overlays, deep vector analysis, and permanent high-frequency satellite uplink.</p>
                  <div className="mt-2 flex items-center gap-2 text-emerald-400 group-hover:drop-shadow-[0_0_8px_#10b981] transition-all">
                     <span className="text-[9px] font-black uppercase tracking-widest">Authorize Elevation</span>
                     <ChevronRight size={14} />
                  </div>
                </button>
              </div>
            </div>
          ) : (
            <div className="relative z-10 animate-in slide-in-from-bottom-4 duration-500">
              <button 
                onClick={() => setShowPayment(false)}
                className="absolute -top-6 -right-6 p-3 text-emerald-900 hover:text-emerald-500 transition-colors bg-black/50 rounded-full border border-emerald-500/10"
              >
                <X size={24} />
              </button>
              
              <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-4 mb-6">
                   <div className="w-16 h-px bg-emerald-500/20" />
                   <div className="p-3 bg-emerald-500/10 rounded-xl">
                    <CreditCard size={24} className="text-emerald-500" />
                   </div>
                   <div className="w-16 h-px bg-emerald-500/20" />
                </div>
                <h2 className="text-3xl font-black uppercase tracking-[0.3em] text-emerald-50 mb-3">Deployment Funding</h2>
                <p className="text-[11px] mono text-emerald-800 uppercase tracking-widest font-black">Secure Multi-Agency Gateway // Protocol Selection</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
                {plans.map((plan) => (
                  <button 
                    key={plan.id}
                    onClick={() => onEnter(plan.pro || false, plan.credits)}
                    className={`group p-8 rounded-2xl border transition-all text-left flex flex-col gap-5 relative overflow-hidden ${plan.popular ? 'bg-emerald-500/10 border-emerald-500 shadow-[0_0_40px_rgba(16,185,129,0.2)]' : 'bg-black border-emerald-900/50 hover:border-emerald-500/50'}`}
                  >
                    {plan.popular && (
                      <div className="absolute top-0 right-0 bg-emerald-500 text-black text-[9px] font-black px-4 py-1.5 uppercase tracking-tighter shadow-lg">Strategic Value</div>
                    )}
                    <div className="p-3 bg-emerald-500/10 rounded-xl w-fit group-hover:rotate-12 transition-transform">
                      <plan.icon size={28} className="text-emerald-500" />
                    </div>
                    <div>
                      <h3 className="text-[13px] font-black uppercase text-emerald-50 mb-1.5 tracking-wider">{plan.name}</h3>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-black text-emerald-400">{plan.price}</span>
                        <span className="text-[10px] mono text-emerald-800 uppercase font-black">/ {plan.duration}</span>
                      </div>
                    </div>
                    <p className="text-[10px] mono text-emerald-100/40 uppercase leading-relaxed font-bold">{plan.desc}</p>
                    <div className="mt-auto pt-5 border-t border-emerald-500/10 flex items-center justify-between">
                       <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500 group-hover:drop-shadow-[0_0_8px_#10b981] transition-all">Authorize Transfer</span>
                       <ChevronRight size={16} className="text-emerald-900 group-hover:text-emerald-500 transition-colors" />
                    </div>
                  </button>
                ))}
              </div>

              <div className="p-8 bg-emerald-950/10 border border-emerald-500/20 rounded-2xl flex flex-col sm:flex-row items-center gap-8 shadow-inner">
                 <div className="p-5 bg-emerald-500/10 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                    <CheckCircle2 className="text-emerald-400" size={40} />
                 </div>
                 <div className="space-y-2.5 text-center sm:text-left">
                    <h4 className="text-[12px] font-black uppercase tracking-[0.2em] text-emerald-50">Secure Deployment Protocol Verification</h4>
                    <p className="text-[10px] mono text-emerald-900 uppercase leading-relaxed font-bold max-w-2xl">
                      Uplink funds are immediately utilized for high-priority signal aggregation, global NGO coordination, and maintaining real-time intelligence feeds across all 24 monitored sectors.
                    </p>
                 </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SplashPage;
