
import React, { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import * as d3 from 'd3';
import { Shield, Radio, Layers, Menu, Wifi, Eye, EyeOff, Globe, Crosshair, AlertTriangle, Zap, Terminal as TerminalIcon, X, ChevronRight, Activity, FileText, Cpu, ShieldAlert, Heart, Lock, BookOpen, Trash2 } from 'lucide-react';
import WorldMap from './components/WorldMap';
import IntelligencePanel from './components/IntelligencePanel';
import SplashPage from './components/SplashPage';
import { getCountryBriefing } from './services/geminiService';
import { IntelligenceResponse, RiskLevel, LayerVisibility } from './types';
import { MOCK_RISK_DATA, RISK_COLORS } from './constants';

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [isPro, setIsPro] = useState(false);
  const [credits, setCredits] = useState<number>(0);
  const [selectedCountry, setSelectedCountry] = useState<{ id: string; name: string } | null>(null);
  const [briefing, setBriefing] = useState<IntelligenceResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showGlobalReport, setShowGlobalReport] = useState(false);
  const [showHandbook, setShowHandbook] = useState(false);
  const [limitReached, setLimitReached] = useState(false);
  const [viewCommand, setViewCommand] = useState<{ lat: number, lng: number } | null>(null);
  const [geoData, setGeoData] = useState<any>(null);
  const [layerFeedback, setLayerFeedback] = useState<string | null>(null);
  
  const [layers, setLayers] = useState<LayerVisibility>({
    risk: true,
    bases: true,
    hud: true
  });

  const [riskData, setRiskData] = useState<Record<string, { score: number; level: RiskLevel }>>(MOCK_RISK_DATA);

  useEffect(() => {
    fetch('https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson')
      .then(res => res.json())
      .then(data => setGeoData(data));
  }, []);

  const checkDailyLimit = useCallback(() => {
    if (isPro) return true;
    if (credits > 0) return true;
    const today = new Date().toLocaleDateString();
    const lastDate = localStorage.getItem('intel_last_briefing_date');
    const count = parseInt(localStorage.getItem('intel_briefing_count') || '0');

    if (lastDate === today && count >= 1) {
      return false;
    }
    return true;
  }, [isPro, credits]);

  const incrementDailyCount = useCallback(() => {
    if (isPro) return;
    if (credits > 0) {
      setCredits(prev => prev - 1);
      return;
    }
    const today = new Date().toLocaleDateString();
    const lastDate = localStorage.getItem('intel_last_briefing_date');
    let count = 1;
    if (lastDate === today) {
      count = parseInt(localStorage.getItem('intel_briefing_count') || '0') + 1;
    }
    localStorage.setItem('intel_last_briefing_date', today);
    localStorage.setItem('intel_briefing_count', count.toString());
  }, [isPro, credits]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRiskData(prev => {
        const newData = { ...prev };
        const countryIds = Object.keys(newData);
        for (let i = 0; i < 2; i++) {
          const randomId = countryIds[Math.floor(Math.random() * countryIds.length)];
          const current = newData[randomId];
          if (!current) continue;

          let jitter = Math.floor(Math.random() * 11) - 5;
          const newScore = Math.max(0, Math.min(100, current.score + jitter));
          
          let newLevel = RiskLevel.LOW;
          if (newScore > 80) newLevel = RiskLevel.CRITICAL;
          else if (newScore > 60) newLevel = RiskLevel.HIGH;
          else if (newScore > 35) newLevel = RiskLevel.MEDIUM;

          newData[randomId] = { score: newScore, level: newLevel };
        }
        return newData;
      });
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleCountrySelect = useCallback(async (id: string, name: string) => {
    setSelectedCountry({ id, name });
    setShowGlobalReport(false);
    setIsSidebarOpen(true);
    setLimitReached(false);
    setBriefing(null);

    if (!checkDailyLimit()) {
      setLimitReached(true);
      return;
    }

    setLoading(true);
    try {
      const data = await getCountryBriefing(name);
      setBriefing(data);
      incrementDailyCount();
    } catch (error) {
      console.error(error);
      setBriefing(null);
    } finally {
      setLoading(false);
    }
  }, [checkDailyLimit, incrementDailyCount]);

  const handleDeselect = useCallback(() => {
    setSelectedCountry(null);
    setBriefing(null);
    setIsSidebarOpen(false);
    setLimitReached(false);
  }, []);

  const currentRisk = useMemo(() => {
    if (!selectedCountry) return { score: 0, level: RiskLevel.UNKNOWN };
    return riskData[selectedCountry.id] || { score: 0, level: RiskLevel.UNKNOWN };
  }, [selectedCountry, riskData]);

  const criticalCountries = useMemo(() => {
    return (Object.entries(riskData) as [string, { score: number; level: RiskLevel }][])
      .filter(([_, data]) => data.level === RiskLevel.CRITICAL || data.level === RiskLevel.HIGH)
      .sort((a, b) => b[1].score - a[1].score)
      .map(([id]) => id);
  }, [riskData]);

  const sortedThreats = useMemo(() => {
    const list = (Object.entries(riskData) as [string, { score: number; level: RiskLevel }][])
      .filter(([_, data]) => data.level === RiskLevel.CRITICAL || data.level === RiskLevel.HIGH)
      .sort((a, b) => b[1].score - a[1].score);
    
    if (isPro) return list;
    return list.slice(0, 3); 
  }, [riskData, isPro]);

  const handleEnterApp = (pro: boolean, initialCredits?: number) => {
    setIsPro(pro);
    if (initialCredits) setCredits(prev => prev + initialCredits);
    setShowSplash(false);
  };

  const handleMenuClick = () => {
    if (selectedCountry) {
      setIsSidebarOpen(!isSidebarOpen);
    } else {
      setShowGlobalReport(!showGlobalReport);
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-transparent text-emerald-500 selection:bg-emerald-500/30">
      {showSplash && <SplashPage onEnter={handleEnterApp} />}

      <div className="fixed top-0 left-0 w-8 h-8 border-t border-l border-emerald-500/30 z-50 pointer-events-none sm:w-12 h-12 sm:border-t-2 sm:border-l-2" />
      <div className="fixed top-0 right-0 w-8 h-8 border-t border-r border-emerald-500/30 z-50 pointer-events-none sm:w-12 h-12 sm:border-t-2 sm:border-r-2" />
      <div className="fixed bottom-0 left-0 w-8 h-8 border-b border-l border-emerald-500/30 z-50 pointer-events-none sm:w-12 h-12 sm:border-b-2 sm:border-l-2" />
      <div className="fixed bottom-0 right-0 w-8 h-8 border-b border-r border-emerald-500/30 z-50 pointer-events-none sm:w-12 h-12 sm:border-b-2 sm:border-r-2" />

      {layerFeedback && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] bg-black/80 border border-emerald-500/40 px-6 py-2 rounded-full shadow-2xl animate-in fade-in slide-in-from-top-4">
           <span className="text-[10px] mono font-black text-emerald-400 tracking-[0.2em] uppercase">{layerFeedback}</span>
        </div>
      )}

      <main className="flex-1 flex flex-col relative min-w-0">
        <header className="h-14 sm:h-16 border-b border-emerald-500/30 bg-black/60 backdrop-blur-2xl flex items-center justify-between px-4 sm:px-6 z-20">
          <div className="flex items-center gap-3 sm:gap-6">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="p-1.5 sm:p-2 bg-emerald-500/10 rounded border border-emerald-500/30 text-emerald-400">
                <Crosshair size={16} className="sm:w-5 sm:h-5" />
              </div>
              <div className="hidden xs:block">
                <h1 className="text-[10px] sm:text-xs font-black tracking-[0.3em] sm:tracking-[0.4em] uppercase text-emerald-300 leading-none">
                  Global Intel {isPro && <span className="text-emerald-500 ml-1">PRO</span>}
                </h1>
                <p className="text-[7px] sm:text-[9px] mono text-emerald-500/60 mt-0.5 sm:mt-1 uppercase font-bold tracking-widest">Active System</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            {credits > 0 && !isPro && (
              <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center gap-2 animate-pulse">
                 <Zap size={10} className="text-emerald-400" />
                 <span className="text-[9px] mono font-black text-emerald-400 uppercase tracking-widest">{credits} Intel Scans</span>
              </div>
            )}
            
            <button 
              onClick={() => setShowHandbook(!showHandbook)}
              className="p-2 sm:p-2.5 rounded hover:bg-emerald-900/40 text-emerald-400 border border-emerald-500/20 transition-all"
              title="Tactical Handbook"
            >
              <BookOpen size={16} className="sm:w-[18px] sm:h-[18px]" />
            </button>

            <div className="hidden lg:flex items-center gap-4 px-4 py-1.5 rounded bg-black border border-emerald-500/20">
               <div className="flex items-center gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                 <span className="text-[9px] mono text-emerald-700 uppercase font-bold tracking-widest">Critical: {criticalCountries.length}</span>
               </div>
               <div className="w-px h-3 bg-emerald-900/50" />
               <div className="flex items-center gap-2">
                 <Wifi size={10} className="text-emerald-500" />
                 <span className="text-[9px] mono text-emerald-500/80 uppercase font-bold tracking-widest">Live</span>
               </div>
            </div>
            
            <button 
              onClick={handleMenuClick}
              className={`p-2 sm:p-2.5 rounded border transition-all ${showGlobalReport || isSidebarOpen ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400' : 'hover:bg-emerald-900/40 border-emerald-500/20 text-emerald-700'}`}
              title={selectedCountry ? "Toggle Details" : "Global Threat Report"}
            >
              <Menu size={16} className="sm:w-[18px] sm:h-[18px]" />
            </button>
          </div>
        </header>

        <div className="flex-1 relative bg-black/40">
          <WorldMap 
            onCountrySelect={handleCountrySelect} 
            onDeselect={handleDeselect}
            selectedCountryId={selectedCountry?.id || null} 
            riskData={riskData}
            geoData={geoData}
            visibleLayers={layers}
            viewCommand={viewCommand}
            embossed={showSplash}
            activeBriefing={briefing}
            isPro={isPro || credits > 0}
          />
          
          {showGlobalReport && !selectedCountry && (
            <div className="absolute top-6 right-6 bottom-14 w-full max-w-[420px] z-30 animate-in slide-in-from-right-8 fade-in duration-500">
               <div className="h-full bg-black/98 backdrop-blur-3xl border border-emerald-500/30 rounded-lg shadow-[0_0_80px_rgba(0,0,0,1)] flex flex-col overflow-hidden relative">
                  <div className="p-6 border-b border-emerald-500/20 flex justify-between items-start bg-emerald-500/5">
                    <div className="flex gap-4">
                      <div className="p-2.5 bg-black border border-emerald-500/40 rounded text-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                        <FileText size={24} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                           <span className="text-[8px] mono font-black bg-emerald-500 text-black px-1 leading-tight uppercase">Top Secret</span>
                           {!isPro && <span className="text-[8px] mono font-black border border-emerald-500/40 text-emerald-500 px-1 leading-tight uppercase">Limited View</span>}
                        </div>
                        <h2 className="text-sm font-black uppercase tracking-[0.25em] text-emerald-50 drop-shadow-[0_0_8px_#10b981]">Global Risk Audit</h2>
                        <p className="text-[7px] mono text-emerald-800 uppercase tracking-widest font-black">Ref: OPS-SIGINT-77B // {new Date().toLocaleDateString()}</p>
                      </div>
                    </div>
                    <button onClick={() => setShowGlobalReport(false)} className="p-1.5 hover:bg-emerald-900/40 rounded-full transition-all text-emerald-900 hover:text-red-500">
                      <X size={20} />
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto p-4 custom-scrollbar space-y-3 bg-[radial-gradient(circle_at_center,_#10b98105_0%,_transparent_70%)]">
                    {sortedThreats.map(([id, data]) => (
                      <button 
                        key={id} 
                        onClick={() => handleCountrySelect(id, id)}
                        className="w-full flex items-center justify-between p-4 bg-black border border-emerald-500/10 rounded group hover:border-emerald-500/60 hover:bg-emerald-950/20 transition-all text-left relative overflow-hidden"
                      >
                        <div className="absolute top-0 left-0 w-1 h-full opacity-60" style={{ backgroundColor: RISK_COLORS[data.level] }} />
                        <div className="flex items-center gap-4 relative z-10">
                          <div className="relative">
                             <div className="w-2 h-2 rounded-full animate-ping opacity-20" style={{ backgroundColor: RISK_COLORS[data.level] }} />
                             <div className="absolute inset-0 w-2 h-2 rounded-full shadow-[0_0_10px_currentColor]" style={{ backgroundColor: RISK_COLORS[data.level] }} />
                          </div>
                          <div>
                             <h3 className="text-sm font-black text-emerald-100 tracking-wide uppercase group-hover:text-emerald-400 transition-colors">{id}</h3>
                             <p className="text-[8px] mono font-black uppercase tracking-widest flex items-center gap-1.5" style={{ color: RISK_COLORS[data.level] }}>
                               <ShieldAlert size={8} /> {data.level} REDLINE
                             </p>
                          </div>
                        </div>
                        <ChevronRight size={16} className="text-emerald-900 group-hover:text-emerald-400 transition-colors" />
                      </button>
                    ))}
                    {!isPro && (
                      <div className="p-8 border border-emerald-500/20 rounded bg-emerald-950/10 text-center space-y-4">
                         <Lock size={20} className="mx-auto text-emerald-800" />
                         <p className="text-[10px] mono uppercase text-emerald-400 font-bold leading-relaxed">Upgrade to PRO Command Access for full audit results.</p>
                         <button onClick={() => setShowSplash(true)} className="px-5 py-2.5 bg-emerald-500/20 border border-emerald-500/40 text-[10px] font-black uppercase tracking-widest text-emerald-50 hover:bg-emerald-500/40 transition-all shadow-[0_0_20px_rgba(16,185,129,0.1)]">Unlock Access</button>
                      </div>
                    )}
                  </div>
               </div>
            </div>
          )}

          {selectedCountry && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 animate-in slide-in-from-top-4 duration-500">
              <div className="px-6 py-2 bg-black/90 backdrop-blur-xl border border-emerald-500/40 rounded-full shadow-2xl flex items-center gap-3 group">
                 <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                 <span className="text-[10px] mono font-black text-emerald-500 uppercase tracking-[0.2em]">Eliminate Selection: {selectedCountry.name}</span>
                 <button 
                  onClick={handleDeselect}
                  className="p-1.5 hover:bg-red-500/20 text-emerald-900 hover:text-red-500 rounded-full transition-all ml-2"
                  title="Eliminate active selection"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {!showSplash && (
        <aside className={`fixed inset-y-0 right-0 z-40 w-full xs:w-[380px] md:w-[480px] transition-transform duration-500 ease-in-out ${isSidebarOpen && selectedCountry ? 'translate-x-0' : 'translate-x-full'} lg:relative lg:translate-x-0 lg:block lg:w-[450px] xl:w-[550px] ${!selectedCountry ? 'hidden' : ''}`}>
          {limitReached ? (
            <div className="h-full w-full bg-black/95 backdrop-blur-xl border-l border-emerald-500/20 flex flex-col p-12 items-center justify-center text-center gap-8">
               <div className="p-10 bg-red-900/20 border-2 border-red-500/50 rounded-full text-red-500 shadow-[0_0_60px_rgba(239,68,68,0.3)] animate-pulse">
                  <Lock size={64} />
               </div>
               <div className="space-y-6">
                  <h2 className="text-4xl font-black uppercase text-emerald-100 tracking-[0.1em] leading-none">Access Restriction</h2>
                  <p className="text-sm mono uppercase text-emerald-400 font-bold tracking-[0.2em] leading-relaxed px-6">Terminal restricted. Intelligence scanning threshold reached.</p>
                  <div className="h-px w-32 bg-emerald-500/30 mx-auto" />
                  <p className="text-base text-emerald-100/60 font-medium italic px-4">Authorize Command Pro or acquisition of Intel Credits to re-establish deep signal synchronization.</p>
               </div>
               <button 
                  onClick={() => setShowSplash(true)}
                  className="px-12 py-5 bg-emerald-500 border border-emerald-500/40 rounded-xl text-xs font-black uppercase tracking-[0.2em] text-black hover:bg-emerald-400 transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)]"
               >
                  Authorize Deployment
               </button>
            </div>
          ) : (
            <IntelligencePanel 
              countryId={selectedCountry?.id || ""} 
              countryName={selectedCountry?.name || "Global Overview"}
              briefing={briefing}
              loading={loading}
              onClose={handleDeselect}
              currentRisk={currentRisk}
              isPro={isPro || credits > 0}
            />
          )}
        </aside>
      )}

      <style>{`
        @keyframes ticker {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-300%); }
        }
        @keyframes progress-glow {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
        .animate-ticker {
          animation: ticker 120s linear infinite;
        }
        .animate-progress-glow {
          animation: progress-glow 3s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        @media (max-width: 480px) {
          .animate-ticker { animation-duration: 60s; }
        }
      `}</style>
    </div>
  );
};

export default App;
