
import React, { useState, useEffect, useRef } from 'react';
import { ShieldAlert, TrendingUp, Globe, Loader2, X, Activity, Terminal, AlertTriangle, Coins, Heart, Info, ShieldCheck, Anchor, Cross, Lock, Target, Trash2 } from 'lucide-react';
import { IntelligenceResponse, RiskLevel } from '../types';
import { RISK_COLORS } from '../constants';

interface IntelligencePanelProps {
  countryId: string;
  countryName: string;
  briefing: IntelligenceResponse | null;
  loading: boolean;
  onClose: () => void;
  currentRisk: { score: number; level: RiskLevel };
  isPro?: boolean;
}

const ALPHA3_TO_ALPHA2: Record<string, string> = {
  USA: 'us', CAN: 'ca', RUS: 'ru', CHN: 'cn', UKR: 'ua',
  AFG: 'af', IRN: 'ir', SAU: 'sa', BRA: 'br', IND: 'in',
  DEU: 'de', FRA: 'fr', GBR: 'gb', AUS: 'au', JPN: 'jp',
  ISR: 'il', MEX: 'mx', NGA: 'ng', EGY: 'eg', PRK: 'kp',
  VEN: 've', ARG: 'ar', ZAF: 'za', TUR: 'tr', KOR: 'kr',
  ITA: 'it', ESP: 'es', KAZ: 'kz', PAK: 'pk', IRQ: 'iq'
};

const IntelligencePanel: React.FC<IntelligencePanelProps> = ({ 
  countryId, 
  countryName, 
  briefing, 
  loading,
  onClose,
  currentRisk,
  isPro = false
}) => {
  const [logs, setLogs] = useState<string[]>([]);
  const prevLevelRef = useRef<RiskLevel | null>(null);

  useEffect(() => {
    if (currentRisk.level === RiskLevel.CRITICAL && prevLevelRef.current !== RiskLevel.CRITICAL) {
      setLogs(prev => [`ALERT: Priority One escalation in ${countryName}.`, ...prev.slice(0, 10)]);
    }
    prevLevelRef.current = currentRisk.level;
  }, [currentRisk.level, countryName]);

  useEffect(() => {
    if (!countryId) return;
    setLogs(["// INITIALIZING MULTI-AGENCY LINK...", "// QUERING FARNESINA (IT) & MAEC (ES) DATABASES...", "// SCANNING REUTERS FEED..."]);
    
    const interval = setInterval(() => {
      const newsEvents = [
        "[REUTERS] Breaking: Economic shifts in region detected.",
        "[FARN_CRISIS] Level 3 Alert: Unità di Crisi travel warning updated.",
        "[MAEC_ES] Consular alert: Monitor local sector channels.",
        "[MSF_MED] Medical unit reporting influx of civilians in Sector A.",
        "[OPEN_ARMS] Maritime monitoring: Vessel activity increased.",
        "[NEWS_AGENCY] Unconfirmed reports of border instability.",
        "[UNICEF] Humanitarian corridor verification in progress.",
        "[SIGINT] Signal variance detected in diplomatic frequency."
      ];
      setLogs(prev => [newsEvents[Math.floor(Math.random() * newsEvents.length)], ...prev.slice(0, 8)]);
    }, 4500);
    return () => clearInterval(interval);
  }, [countryId]);

  const flagCode = ALPHA3_TO_ALPHA2[countryId] || countryId?.toLowerCase().slice(0, 2);
  const flagUrl = flagCode && countryId ? `https://flagcdn.com/h80/${flagCode}.png` : null;

  return (
    <div className="h-full w-full bg-black/95 backdrop-blur-xl border-l border-emerald-500/20 flex flex-col shadow-2xl overflow-hidden relative text-emerald-500">
      {/* Header HUD */}
      <div className="p-8 bg-gradient-to-br from-emerald-950/20 to-transparent border-b border-emerald-500/20 relative">
        <div className="absolute top-0 right-0 w-32 h-32 opacity-10 pointer-events-none">
           <Globe size={128} className="text-emerald-500" />
        </div>
        
        <div className="flex flex-col gap-3 relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] px-2.5 py-1 rounded bg-black text-emerald-500 border border-emerald-500/30">
                {isPro ? 'Command Grade Intel' : 'Public Terminal View'}
              </span>
              <div className="flex items-center gap-1.5">
                <div className={`w-2 h-2 rounded-full animate-pulse`} style={{ backgroundColor: RISK_COLORS[currentRisk.level] }} />
                <span className={`text-[11px] font-black uppercase tracking-widest`} style={{ color: RISK_COLORS[currentRisk.level] }}>
                  {currentRisk.level} THREAT
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-end gap-5 mt-2">
            {flagUrl && (
              <div className="p-1 bg-black rounded border border-emerald-500/30 shadow-2xl">
                <img 
                  src={flagUrl} 
                  alt={`${countryName} flag`}
                  className="h-10 w-auto rounded-sm grayscale-[0.5] brightness-[0.8]"
                />
              </div>
            )}
            <h2 className="text-4xl font-black text-emerald-50 tracking-tight uppercase leading-none">{countryName}</h2>
          </div>
        </div>
        
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 p-2 hover:bg-red-500/20 text-emerald-900 hover:text-red-500 rounded-full transition-all group"
          title="Eliminate active brief"
        >
          <Trash2 size={24} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar bg-transparent">
        {loading ? (
          <div className="h-full flex flex-col items-center justify-center text-emerald-800 gap-6">
            <Loader2 className="animate-spin text-emerald-500" size={48} />
            <div className="text-center font-mono">
               <p className="text-[10px] uppercase tracking-[0.4em] font-black animate-pulse text-emerald-500">Initializing Signal Lock</p>
               <p className="text-[9px] text-emerald-900 uppercase mt-2 font-bold tracking-widest">Collecting multi-agency intelligence range...</p>
            </div>
          </div>
        ) : briefing ? (
          <>
            {/* Humanitarian & NGO Watch */}
            <section className="relative p-6 bg-red-950/10 border-2 border-red-500/20 rounded-xl overflow-hidden group shadow-[0_0_50px_rgba(239,68,68,0.05)]">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                <Heart size={80} className="text-red-500" />
              </div>
              
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-500/20 rounded border border-red-500/40">
                    <Heart size={20} className="text-red-400 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-red-100 uppercase tracking-widest">NGO Watch & Crisis Link</h3>
                    <p className="text-[9px] mono font-bold text-red-900 uppercase">Farnesina // MAEC // MSF // Open Arms</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 relative z-10">
                <div className="bg-black/60 p-5 rounded-lg border border-red-500/10 text-emerald-50 leading-relaxed text-base italic shadow-inner font-bold">
                  "{briefing.ngoWatch}"
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-start gap-3 p-4 bg-red-900/10 border border-red-500/10 rounded">
                    <AlertTriangle className="text-red-500 shrink-0" size={18} />
                    <div>
                      <span className="text-[9px] font-black text-red-100 uppercase tracking-widest leading-none">Diplomatic Alert</span>
                      <p className="text-[10px] text-emerald-400 mt-1 leading-snug font-bold">Crisis Units reporting high-frequency shifts in local sector G-Range.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-red-900/10 border border-red-500/10 rounded">
                    <ShieldCheck className="text-red-500 shrink-0" size={18} />
                    <div>
                      <span className="text-[9px] font-black text-red-100 uppercase tracking-widest leading-none">Field Monitoring</span>
                      <p className="text-[10px] text-emerald-400 mt-1 leading-snug font-bold">Active medical and rescue teams report critical logistical bottlenecks.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <div className="grid grid-cols-1 gap-8">
              <section className="relative">
                <div className="absolute -left-4 top-0 w-1 h-full bg-emerald-500/20 rounded-full" />
                <h3 className="text-[11px] font-black text-emerald-400 uppercase tracking-[0.3em] mb-4 flex items-center gap-3">
                  <Target size={16} className="text-emerald-500" />
                  Situation Audit
                </h3>
                <p className="text-emerald-50 leading-relaxed text-xl font-black tracking-tight uppercase">
                  {briefing.summary}
                </p>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 bg-emerald-950/20 rounded-xl border border-emerald-500/10 hover:bg-emerald-950/30 transition-all group">
                  <h4 className="text-[10px] font-black text-emerald-400 uppercase mb-3 flex items-center gap-2">
                    <ShieldAlert size={14} className="text-red-500" /> Stability Rank
                  </h4>
                  <p className="text-emerald-100 text-[12px] leading-relaxed font-bold">{briefing.politicalStability}</p>
                </div>
                <div className="p-5 bg-emerald-950/20 rounded-xl border border-emerald-500/10 hover:bg-emerald-950/30 transition-all group">
                  <h4 className="text-[10px] font-black text-emerald-400 uppercase mb-3 flex items-center gap-2">
                    <TrendingUp size={14} className="text-orange-500" /> Escalation Gap
                  </h4>
                  <p className="text-emerald-100 text-[12px] leading-relaxed font-bold">{briefing.conflictPotential}</p>
                </div>
                <div className="p-5 bg-emerald-950/20 rounded-xl border border-emerald-500/10 hover:bg-emerald-950/30 transition-all group">
                  <h4 className="text-[10px] font-black text-emerald-400 uppercase mb-3 flex items-center gap-2">
                    <Coins size={14} className="text-emerald-500" /> Economic Buffer
                  </h4>
                  <p className="text-emerald-100 text-[12px] leading-relaxed font-bold">{briefing.economicRisk}</p>
                </div>
              </div>
            </div>

            {/* Signal Monitor - PRO ONLY */}
            {isPro && (
              <section className="p-6 bg-black/60 rounded-xl border border-emerald-500/20 relative overflow-hidden group shadow-[inset_0_0_40px_rgba(0,0,0,0.5)]">
                <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <h3 className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                  <Terminal size={16} className="text-emerald-500" />
                  Tactical Signal Monitor
                </h3>
                <div className="space-y-2 h-44 overflow-hidden font-mono">
                  {logs.map((log, i) => (
                    <div key={i} className={`text-[10px] flex gap-3 transition-all duration-300 ${i === 0 ? 'text-emerald-300 font-black border-l-2 border-emerald-500 pl-3' : 'text-emerald-900/80 pl-3'}`}>
                       <span className="opacity-40">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
                       <span className="uppercase tracking-tighter truncate font-bold">{log}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Aggregated Risk Analytics - FULL FOR PRO */}
            {isPro ? (
              <section className="pt-8 border-t border-emerald-500/20">
                <div className="flex justify-between items-end mb-6">
                  <div>
                    <h4 className="text-[11px] font-black text-emerald-400 uppercase tracking-widest flex items-center gap-2 mb-2">
                      <Activity size={16} />
                      Convergence Vector Score
                    </h4>
                    <p className="text-[10px] text-emerald-700 mono uppercase font-black tracking-widest">Real-time analytical depth</p>
                  </div>
                  <div className="text-right">
                    <span className="mono text-5xl font-black leading-none drop-shadow-[0_0_12px_currentColor]" style={{ color: RISK_COLORS[currentRisk.level] }}>{currentRisk.score}</span>
                    <span className="mono text-sm text-emerald-500 font-black ml-1">/100</span>
                  </div>
                </div>
                
                <div className="h-6 w-full bg-emerald-950/50 rounded-full overflow-hidden p-1 border border-emerald-500/20 mb-6">
                  <div 
                    className="h-full rounded-full transition-all duration-1000 shadow-[0_0_20px_currentColor]" 
                    style={{ 
                      width: `${currentRisk.score}%`, 
                      backgroundColor: RISK_COLORS[currentRisk.level]
                    }} 
                  />
                </div>
              </section>
            ) : (
              <div className="p-10 bg-emerald-950/40 rounded-xl border border-emerald-500/20 text-center space-y-6">
                 <Lock size={40} className="mx-auto text-emerald-800" />
                 <div>
                   <h4 className="text-[14px] font-black uppercase tracking-[0.2em] text-emerald-50">Command Rank Required</h4>
                   <p className="text-[10px] mono text-emerald-700 mt-3 uppercase max-w-sm mx-auto font-black leading-relaxed">
                     Upgrade to Command Pro tiers or acquire Intel Credits to unlock the full Signal Monitor and Vector Analytics suite.
                   </p>
                 </div>
              </div>
            )}
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-emerald-950 text-center gap-8 px-12">
             <AlertTriangle size={80} className="opacity-10" />
             <p className="text-sm mono uppercase text-emerald-500 font-black tracking-widest leading-relaxed">Select a global coordinate to initiate deep intelligence collection protocol.</p>
          </div>
        )}
      </div>

      <div className="px-8 py-5 bg-black border-t border-emerald-500/20 flex justify-between items-center text-[10px] mono text-emerald-400 font-black uppercase tracking-[0.4em]">
        <span>SECTOR_INTEL_G2_STRICT</span>
        <div className="flex gap-6">
           <span className="animate-pulse">SIGNAL_STABLE</span>
           <span className={isPro ? "text-emerald-400" : "text-emerald-900"}>{isPro ? "COMMAND_RANK_PRO" : "TERMINAL_PUBLIC"}</span>
        </div>
      </div>
    </div>
  );
};

export default IntelligencePanel;
