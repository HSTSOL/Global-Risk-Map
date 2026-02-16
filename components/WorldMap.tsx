import React, { useEffect, useRef, useState, useMemo } from 'react';
import * as d3 from 'd3';
import { ShieldAlert, Radio, Globe, Target, Shield, Crosshair, X, Info, Filter, Anchor, Plane, Lock, MapPin, Activity } from 'lucide-react';
import { RiskLevel, LayerVisibility, BaseType, IntelligenceResponse, MilitaryBase } from '../types';
import { RISK_COLORS, MOCK_BASES } from '../constants';

interface WorldMapProps {
  onCountrySelect: (countryId: string, countryName: string) => void;
  onDeselect: () => void;
  selectedCountryId: string | null;
  riskData: Record<string, { score: number; level: RiskLevel }>;
  geoData: any;
  visibleLayers: LayerVisibility;
  viewCommand: { lat: number, lng: number } | null;
  embossed?: boolean;
  activeBriefing?: IntelligenceResponse | null;
  isPro?: boolean;
}

const ALPHA3_TO_ALPHA2: Record<string, string> = {
  AFG: 'af', ALB: 'al', DZA: 'dz', ASM: 'as', AND: 'ad', AGO: 'ao', AIA: 'ai', ATA: 'aq', ATG: 'ag', ARG: 'ar', ARM: 'am', ABW: 'aw', AUS: 'au', AUT: 'at', AZE: 'az', BHS: 'bs', BHR: 'bh', BGD: 'bd', BRB: 'bb', BLR: 'by', BEL: 'be', BLZ: 'bz', BEN: 'bj', BMU: 'bm', BTN: 'bt', BOL: 'bo', BES: 'bq', BIH: 'ba', BWA: 'bw', BVT: 'bv', BRA: 'br', IOT: 'io', VGB: 'vg', BRN: 'bn', BGR: 'bg', BFA: 'bf', BDI: 'bi', CPV: 'cv', KHM: 'kh', CMR: 'cm', CAN: 'ca', CYM: 'ky', CAF: 'cf', TCD: 'td', CHL: 'cl', CHN: 'cn', CXR: 'cx', CCK: 'cc', COL: 'co', COM: 'km', COK: 'ck', CRI: 'cr', HRV: 'hr', CUB: 'cu', CUW: 'cw', CYP: 'cy', CZE: 'cz', COD: 'cd', DNK: 'dk', DJI: 'dj', DMA: 'dm', DOM: 'do', ECU: 'ec', EGY: 'eg', SLV: 'sv', GNQ: 'gq', ERI: 'er', EST: 'ee', SWZ: 'sz', ETH: 'et', FLK: 'fk', FRO: 'fo', FJI: 'fj', FIN: 'fi', FRA: 'fr', GUF: 'gf', PYF: 'pf', ATF: 'tf', GAB: 'ga', GMB: 'gm', GEO: 'ge', DEU: 'de', GHA: 'gh', GIB: 'gib', GRC: 'gr', GRL: 'gl', GRD: 'gd', GLP: 'gp', GUM: 'gu', GTM: 'gt', GGY: 'gg', GIN: 'gn', GNB: 'gw', GUY: 'gy', HTI: 'ht', HMD: 'hm', VAT: 'va', HND: 'hn', HKG: 'hk', HUN: 'hu', ISL: 'is', IND: 'in', IDN: 'id', IRN: 'ir', IRQ: 'iq', IRL: 'ie', IMN: 'im', ISR: 'il', ITA: 'it', CIV: 'ci', JAM: 'jm', JPN: 'jp', JEY: 'je', JOR: 'jo', KAZ: 'kz', KEN: 'ke', KIR: 'ki', PRK: 'kp', KOR: 'kr', KWT: 'kw', KGZ: 'kg', LAO: 'la', LVA: 'lv', LBN: 'lb', LSO: 'ls', LBR: 'lr', LBY: 'ly', LIE: 'li', LTU: 'lt', LUX: 'lu', MAC: 'mo', MDG: 'mg', MWI: 'mw', MYS: 'my', MDV: 'mv', MLI: 'ml', MLT: 'mt', MHL: 'mh', MTQ: 'mq', MRT: 'mr', MUS: 'mu', MYT: 'yt', MEX: 'mx', FSM: 'fm', MDA: 'md', MCO: 'mc', MNG: 'mn', MNE: 'me', MSR: 'ms', MAR: 'ma', MOZ: 'mz', MMR: 'mm', NAM: 'na', NRU: 'nr', NPL: 'np', NLD: 'nl', NCL: 'nc', NZL: 'nz', NIC: 'ni', NER: 'ne', NGA: 'ng', NIU: 'nu', NFK: 'nf', MNP: 'mp', NOR: 'no', OMN: 'om', PAK: 'pk', PLW: 'pw', PSE: 'ps', PAN: 'pa', PNG: 'pg', PRY: 'py', PER: 'pe', PHL: 'ph', PCN: 'pn', POL: 'pl', PRT: 'pt', PRI: 'pr', QAT: 'qa', REU: 're', ROU: 'ro', RUS: 'ru', RWA: 'rw', BLM: 'bl', SHN: 'sh', KNA: 'kn', LCA: 'lc', MAF: 'mf', SPM: 'pm', VCT: 'vc', WSM: 'ws', SMR: 'sm', STP: 'st', SAU: 'sa', SEN: 'sn', SRB: 'rs', SYC: 'sc', SLE: 'sl', SGP: 'sg', SXM: 'sx', SVK: 'sk', SVN: 'si', SLB: 'sb', SOM: 'so', ZAF: 'za', SGS: 'gs', SSD: 'ss', ESP: 'es', LKA: 'lk', SDN: 'sd', SUR: 'sr', SJM: 'sj', SWE: 'se', CHE: 'ch', SYR: 'sy', TWN: 'tw', TJK: 'tj', TZA: 'tz', THA: 'th', TLS: 'tl', TGO: 'tg', TKL: 'tk', TON: 'to', TTO: 'tt', TUN: 'tn', TUR: 'tr', TKM: 'tm', TCA: 'tc', TUV: 'tv', UGA: 'ug', UKR: 'ua', ARE: 'ae', GBR: 'gb', USA: 'us', UMI: 'um', URY: 'uy', UZB: 'uz', VUT: 'vu', VEN: 've', VNM: 'vn', VIR: 'vi', WLF: 'wf', ESH: 'eh', YEM: 'ye', ZMB: 'zm', ZWE: 'zw'
};

const WorldMap: React.FC<WorldMapProps> = ({ 
  onCountrySelect, 
  onDeselect,
  selectedCountryId, 
  riskData, 
  geoData,
  visibleLayers, 
  viewCommand,
  embossed = false,
  activeBriefing = null,
  isPro = false
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<any>(null);
  const [tooltip, setTooltip] = useState<{ x: number, y: number, name: string, level: string, isBase: boolean, countryCode?: string, threats?: string } | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [selectedBase, setSelectedBase] = useState<MilitaryBase | null>(null);
  const [activeFilters, setActiveFilters] = useState<Set<BaseType>>(new Set([BaseType.NATO, BaseType.STRATEGIC, BaseType.NAVAL, BaseType.AIRBASE]));
  const [showFilters, setShowFilters] = useState(false);

  const filteredBases = useMemo(() => {
    let bases = MOCK_BASES;
    if (!isPro) {
      bases = bases.filter(b => b.isMajor);
    }
    return bases.filter(b => activeFilters.has(b.type));
  }, [isPro, activeFilters]);

  const toggleFilter = (type: BaseType) => {
    setActiveFilters(prev => {
      const next = new Set(prev);
      if (next.has(type)) {
        if (next.size > 1) next.delete(type);
      } else {
        next.add(type);
      }
      return next;
    });
  };

  useEffect(() => {
    if (!geoData || !svgRef.current || !containerRef.current) return;

    const width = 800; 
    const height = 600;
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); 

    const defs = svg.append("defs");
    
    // Tactical Glow Filter
    const filter = defs.append("filter")
      .attr("id", "glow")
      .attr("x", "-50%")
      .attr("y", "-50%")
      .attr("width", "200%")
      .attr("height", "200%");
    filter.append("feGaussianBlur")
      .attr("stdDeviation", "2.5")
      .attr("result", "blur");
    filter.append("feComposite")
      .attr("in", "SourceGraphic")
      .attr("in2", "blur")
      .attr("operator", "over");

    // Tactical Phosphor Grid
    defs.append("pattern")
      .attr("id", "phosphor-grid")
      .attr("width", 25)
      .attr("height", 25)
      .attr("patternUnits", "userSpaceOnUse")
      .append("path")
      .attr("d", "M 25 0 L 0 0 0 25")
      .attr("fill", "none")
      .attr("stroke", "rgba(16, 185, 129, 0.05)")
      .attr("stroke-width", 0.5);

    const projection = d3.geoMercator().scale(130).translate([width / 2, height / 1.5]);
    const path = d3.geoPath().projection(projection);

    svg.append("rect")
      .attr("width", "100%").attr("height", "100%")
      .attr("fill", "url(#phosphor-grid)").style("pointer-events", "none")
      .style("opacity", (visibleLayers.hud && !embossed) ? 1 : 0);

    const mainGroup = svg.append("g").attr("class", "map-layers");
    const countriesGroup = mainGroup.append("g").attr("class", "countries");
    const basesGroup = mainGroup.append("g").attr("class", "bases").style("opacity", (visibleLayers.bases && !embossed) ? 1 : 0);

    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 12])
      .on("zoom", (event) => mainGroup.attr("transform", event.transform));
    
    zoomRef.current = zoom;
    if (!embossed) {
      svg.call(zoom);
    }

    countriesGroup.selectAll("path")
      .data(geoData.features).enter().append("path")
      .attr("d", path as any)
      .attr("id", (d: any) => `country-${d.id}`)
      .attr("fill", (d: any) => {
        if (embossed) return "rgba(6, 78, 59, 0.3)";
        if (!visibleLayers.risk) return "rgba(2, 44, 34, 0.4)";
        const country = riskData[d.id];
        return country ? RISK_COLORS[country.level] : RISK_COLORS[RiskLevel.UNKNOWN];
      })
      .attr("stroke", (d: any) => {
        if (embossed) return "rgba(0, 26, 0, 0.8)";
        return "rgba(16, 185, 129, 0.4)";
      })
      .attr("stroke-width", embossed ? 2 : 0.7)
      .attr("class", `country transition-all duration-700 ${embossed ? 'pointer-events-none opacity-50' : 'cursor-pointer hover:opacity-100'}`)
      .on("mouseenter", function(event, d: any) {
        if (embossed) return;
        if (d.id !== selectedCountryId) {
          d3.select(this).attr("stroke-width", 2).attr("stroke", "rgba(52, 211, 153, 0.8)");
        }
        const country = riskData[d.id];
        const threatSummary = (d.id === selectedCountryId && activeBriefing) 
          ? activeBriefing.summary 
          : "Sector evaluation required...";
        
        setTooltip({ 
          x: event.clientX, 
          y: event.clientY, 
          name: d.properties.name, 
          level: country?.level || RiskLevel.UNKNOWN, 
          isBase: false,
          countryCode: ALPHA3_TO_ALPHA2[d.id] || "??",
          threats: threatSummary
        });
      })
      .on("mousemove", (event) => {
        if (embossed) return;
        setTooltip(prev => prev ? { ...prev, x: event.clientX, y: event.clientY } : null);
      })
      .on("mouseleave", function(event, d: any) {
        if (embossed) return;
        if (d.id !== selectedCountryId) {
          d3.select(this).attr("stroke-width", 0.7).attr("stroke", "rgba(16, 185, 129, 0.4)");
        }
        setTooltip(null);
      })
      .on("click", (event, d: any) => {
        if (embossed) return;
        const [[x0, y0], [x1, y1]] = path.bounds(d);
        event.stopPropagation();
        svg.transition().duration(750).call(
          zoom.transform,
          d3.zoomIdentity.translate(width / 2, height / 2)
            .scale(Math.min(8, 0.9 / Math.max((x1 - x0) / width, (y1 - y0) / height)))
            .translate(-(x0 + x1) / 2, -(y0 + y1) / 2)
        );
        onCountrySelect(d.id, d.properties.name);
      });

    const drawBases = () => {
      basesGroup.selectAll(".base-marker").remove();
      if (!embossed) {
        const baseMarkers = basesGroup.selectAll(".base-marker")
          .data(filteredBases).enter().append("g")
          .attr("class", "base-marker cursor-help transition-all duration-300")
          .attr("transform", (d: any) => {
            const pos = projection(d.coordinates);
            return pos ? `translate(${pos[0]}, ${pos[1]})` : null;
          });

        baseMarkers.each(function(d) {
          const g = d3.select(this);
          
          g.append("circle")
            .attr("class", "marker-ring")
            .attr("r", 4)
            .attr("fill", "transparent")
            .attr("stroke", "#10b981")
            .attr("stroke-width", 1)
            .append("animate")
            .attr("attributeName", "r")
            .attr("values", "4;10")
            .attr("dur", "2s")
            .attr("repeatCount", "indefinite");

          if (d.type === BaseType.NATO) {
            g.append("path").attr("class", "marker-icon").attr("d", "M 0 -5 L 4 0 L 0 5 L -4 0 Z").attr("fill", "#10b981");
          } else if (d.type === BaseType.NAVAL) {
            g.append("circle").attr("class", "marker-icon").attr("r", 4).attr("fill", "#10b981");
            g.append("path").attr("d", "M -2 1 L 2 1").attr("stroke", "black").attr("stroke-width", 0.8);
          } else if (d.type === BaseType.AIRBASE) {
            g.append("path").attr("class", "marker-icon").attr("d", "M 0 -5 L 5 4 L -5 4 Z").attr("fill", "#10b981");
          } else {
            g.append("rect").attr("class", "marker-icon").attr("x", -3.5).attr("y", -3.5).attr("width", 7).attr("height", 7).attr("fill", "#10b981");
          }
        });

        baseMarkers.on("mouseenter", function(event, d) {
          d3.select(this).select(".marker-icon").attr("filter", "url(#glow)").attr("stroke", "#fff").attr("stroke-width", 1);
          setTooltip({ 
            x: event.clientX, 
            y: event.clientY, 
            name: d.name, 
            level: d.type, 
            isBase: true,
            countryCode: d.countryCode.toUpperCase(),
            threats: `Facility Class: ${d.type}`
          });
        }).on("mouseleave", function() {
          d3.select(this).select(".marker-icon").attr("filter", null).attr("stroke", null);
          setTooltip(null);
        }).on("click", (event, d) => {
          event.stopPropagation();
          setSelectedBase(d);
        });
      }
    };

    drawBases();

    svg.on("click", (event) => {
        if (embossed) return;
        if (event.target.tagName === 'svg' || event.target.tagName === 'rect') {
           svg.transition().duration(750).call(zoom.transform, d3.zoomIdentity);
           onDeselect();
           setSelectedBase(null);
        }
    });

  }, [geoData, embossed, activeBriefing, filteredBases]);

  useEffect(() => {
    if (embossed || !viewCommand || !svgRef.current || !zoomRef.current) return;
    const width = 800;
    const height = 600;
    const projection = d3.geoMercator().scale(130).translate([width / 2, height / 1.5]);
    const pos = projection([viewCommand.lng, viewCommand.lat]);

    if (pos) {
      d3.select(svgRef.current).transition().duration(1200).call(
        zoomRef.current.transform,
        d3.zoomIdentity.translate(width / 2, height / 2).scale(6).translate(-pos[0], -pos[1])
      );
    }
  }, [viewCommand, embossed]);

  useEffect(() => {
    if (!svgRef.current || embossed) return;
    const svg = d3.select(svgRef.current);
    svg.select(".bases").transition().duration(300).style("opacity", visibleLayers.bases ? 1 : 0);
    
    svg.selectAll(".country")
      .transition().duration(800)
      .attr("fill", (d: any) => {
        if (!visibleLayers.risk) return "rgba(2, 44, 34, 0.4)";
        const country = riskData[d.id];
        return country ? RISK_COLORS[country.level] : RISK_COLORS[RiskLevel.UNKNOWN];
      })
      .attr("stroke-width", (d: any) => d.id === selectedCountryId ? 3.5 : 0.7);
  }, [riskData, visibleLayers, selectedCountryId, embossed]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current || embossed) return;
    const rect = containerRef.current.getBoundingClientRect();
    setCursorPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div 
      ref={containerRef} 
      className={`w-full h-full relative overflow-hidden bg-transparent ${embossed ? 'pointer-events-none brightness-[0.7] contrast-[1.4]' : ''}`}
      onMouseMove={handleMouseMove}
    >
      {/* Legend & Filter Panel */}
      {!embossed && (
        <div className="absolute top-4 left-4 z-30 flex flex-col gap-3">
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2.5 rounded-lg border backdrop-blur-md transition-all flex items-center gap-3 ${showFilters ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400' : 'bg-black/60 border-emerald-500/20 text-emerald-700 hover:text-emerald-500'}`}
          >
            <Filter size={16} />
            <span className="text-[10px] mono font-black uppercase tracking-widest">Facility Filters</span>
          </button>

          {showFilters && (
            <div className="p-4 bg-black/90 backdrop-blur-xl border border-emerald-500/30 rounded-xl shadow-2xl space-y-3 min-w-[200px] animate-in slide-in-from-left-2 duration-300">
              <div className="border-b border-emerald-500/10 pb-2 mb-2 flex items-center gap-2">
                <Target size={12} className="text-emerald-500" />
                <span className="text-[9px] mono font-black text-emerald-700 uppercase tracking-widest">Active Layers</span>
              </div>
              <div className="space-y-1.5">
                {[
                  { type: BaseType.NATO, icon: Shield, color: 'text-emerald-400' },
                  { type: BaseType.STRATEGIC, icon: Lock, color: 'text-orange-500' },
                  { type: BaseType.NAVAL, icon: Anchor, color: 'text-blue-400' },
                  { type: BaseType.AIRBASE, icon: Plane, color: 'text-emerald-500' }
                ].map((f) => (
                  <button
                    key={f.type}
                    onClick={() => toggleFilter(f.type)}
                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded transition-all ${activeFilters.has(f.type) ? 'bg-emerald-500/10 border border-emerald-500/20 opacity-100' : 'opacity-30 border border-transparent'}`}
                  >
                    <div className="flex items-center gap-3">
                      <f.icon size={12} className={f.color} />
                      <span className="text-[9px] mono font-bold uppercase tracking-wide text-emerald-50">{f.type}</span>
                    </div>
                    <div className={`w-1.5 h-1.5 rounded-full ${activeFilters.has(f.type) ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-emerald-950'}`} />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Bottom Right Legend */}
      {!embossed && (
        <div className="absolute bottom-16 right-4 z-30 p-4 bg-black/40 backdrop-blur-md border border-emerald-500/10 rounded-xl hidden sm:block">
           <h4 className="text-[8px] mono font-black text-emerald-700 uppercase tracking-widest mb-3 border-b border-emerald-500/10 pb-1">Risk & Facility Legend</h4>
           <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#dc2626]" />
                <span className="text-[8px] mono font-bold text-emerald-400 uppercase">Critical Threat</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#064e3b]" />
                <span className="text-[8px] mono font-bold text-emerald-400 uppercase">Stable Sector</span>
              </div>
              <div className="h-px bg-emerald-500/10 my-1" />
              <div className="flex items-center gap-3">
                <Shield size={10} className="text-emerald-400" />
                <span className="text-[8px] mono font-bold text-emerald-400 uppercase">NATO / Multilateral</span>
              </div>
              <div className="flex items-center gap-3">
                <Anchor size={10} className="text-emerald-400" />
                <span className="text-[8px] mono font-bold text-emerald-400 uppercase">Naval Deployment</span>
              </div>
           </div>
        </div>
      )}

      {/* Base Information Modal */}
      {selectedBase && !embossed && (
        <div className="absolute inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="max-w-md w-full bg-black border-2 border-emerald-500/30 rounded-2xl shadow-[0_0_100px_rgba(16,185,129,0.15)] overflow-hidden">
            <div className="p-6 border-b border-emerald-500/20 bg-emerald-950/5 relative">
              <div className="flex items-center gap-4">
                 <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/30">
                    {selectedBase.type === BaseType.NATO && <Shield size={28} className="text-emerald-400" />}
                    {selectedBase.type === BaseType.NAVAL && <Anchor size={28} className="text-blue-400" />}
                    {selectedBase.type === BaseType.AIRBASE && <Plane size={28} className="text-emerald-500" />}
                    {selectedBase.type === BaseType.STRATEGIC && <Lock size={28} className="text-orange-500" />}
                 </div>
                 <div>
                    <div className="flex items-center gap-2 mb-1">
                       <span className="text-[9px] mono font-black bg-emerald-500 text-black px-1.5 py-0.5 rounded-sm uppercase tracking-tighter">Verified Facility</span>
                       <span className="text-[9px] mono font-black border border-emerald-500/40 text-emerald-500 px-1.5 py-0.5 rounded-sm uppercase tracking-tighter">{selectedBase.type}</span>
                    </div>
                    <h3 className="text-2xl font-black text-emerald-50 uppercase tracking-tight">{selectedBase.name}</h3>
                 </div>
              </div>
              <button 
                onClick={() => setSelectedBase(null)}
                className="absolute top-4 right-4 p-2 text-emerald-900 hover:text-emerald-500 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-8 space-y-6">
               <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1">
                     <span className="text-[9px] mono font-black text-emerald-900 uppercase tracking-widest">Sector ISO</span>
                     <div className="flex items-center gap-2">
                        <img 
                          src={`https://flagcdn.com/w40/${selectedBase.countryCode.toLowerCase()}.png`} 
                          alt="flag" 
                          className="h-3 w-auto rounded-sm grayscale-[0.5] brightness-[0.7]"
                        />
                        <span className="text-sm font-black text-emerald-100 uppercase">{selectedBase.countryCode} Deployment</span>
                     </div>
                  </div>
                  <div className="space-y-1">
                     <span className="text-[9px] mono font-black text-emerald-900 uppercase tracking-widest">Facility Status</span>
                     <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-sm font-black text-emerald-500 uppercase">Operational</span>
                     </div>
                  </div>
               </div>

               <div className="p-5 bg-emerald-950/10 border border-emerald-500/10 rounded-xl space-y-3">
                  <h4 className="text-[10px] font-black text-emerald-700 uppercase tracking-widest flex items-center gap-2">
                    <Activity size={14} /> Tactical Analysis
                  </h4>
                  <p className="text-[11px] mono text-emerald-100/70 leading-relaxed font-bold uppercase">
                    Strategic asset confirmed at coordinates [{selectedBase.coordinates[0].toFixed(2)}, {selectedBase.coordinates[1].toFixed(2)}]. 
                    Uplink synchronization stable. No critical signal deviations detected in current cycle.
                  </p>
               </div>

               <div className="flex gap-4">
                  <button className="flex-1 py-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-[10px] font-black uppercase tracking-widest text-emerald-400 hover:bg-emerald-500/20 transition-all">
                    Request Deep Scan
                  </button>
                  <button 
                    onClick={() => setSelectedBase(null)}
                    className="px-6 py-3 border border-emerald-900/50 rounded-xl text-[10px] font-black uppercase tracking-widest text-emerald-900 hover:text-emerald-500 transition-all"
                  >
                    Close Brief
                  </button>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* HUD Overlay */}
      {visibleLayers.hud && !embossed && (
        <div className="absolute inset-0 pointer-events-none z-0">
           <div className="absolute w-px h-full bg-emerald-500/10" style={{ left: cursorPos.x }} />
           <div className="absolute h-px w-full bg-emerald-500/10" style={{ top: cursorPos.y }} />
           <div className="absolute w-6 h-6 border border-emerald-500/20 rounded-full flex items-center justify-center" style={{ left: cursorPos.x - 12, top: cursorPos.y - 12 }}>
              <div className="w-1 h-1 bg-emerald-500/40 rounded-full" />
           </div>
        </div>
      )}

      {visibleLayers.hud && !embossed && (
        <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
          <div className="w-full h-[1px] bg-emerald-500/10 shadow-[0_0_15px_#10b98133] animate-scanline" />
        </div>
      )}

      <svg
        ref={svgRef}
        width="100%"
        height="100%"
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid meet"
        className="touch-none"
      />

      {tooltip && !embossed && (
        <div 
          className="fixed pointer-events-none z-50 transform -translate-x-1/2 -translate-y-full mb-6 px-4 py-3 bg-black/95 backdrop-blur-xl border border-emerald-500/30 rounded-lg shadow-2xl flex flex-col gap-1 ring-1 ring-emerald-500/10 min-w-[220px] max-w-[280px] animate-in fade-in zoom-in duration-200"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-emerald-400" />
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-emerald-400" />
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-emerald-400" />
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-emerald-400" />
          
          <div className="flex justify-between items-center gap-4 border-b border-emerald-500/20 pb-1.5 mb-1.5">
             <div className="flex flex-col gap-0.5">
               <span className="text-[9px] mono font-black uppercase tracking-[0.2em] text-emerald-500 leading-none drop-shadow-[0_0_8px_#10b981]">
                 {tooltip.isBase ? 'Tactical Facility' : 'Sector Detected'}
               </span>
               <div className="flex items-center gap-1.5 mt-0.5">
                 <span className="text-[8px] mono font-bold text-emerald-900 uppercase">ISO2: {tooltip.countryCode}</span>
                 {!tooltip.isBase && <span className="text-emerald-950 font-black">/ {tooltip.level}</span>}
               </div>
             </div>
             <div className="flex items-center gap-2">
                {tooltip.countryCode !== "??" && (
                  <img 
                    src={`https://flagcdn.com/w40/${tooltip.countryCode.toLowerCase()}.png`} 
                    alt="flag" 
                    className="h-3 w-auto rounded-[1px] border border-emerald-950 grayscale-[0.9] brightness-[0.6]"
                  />
                )}
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
             </div>
          </div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-sm font-black text-emerald-50 whitespace-nowrap uppercase tracking-tight">{tooltip.name}</span>
            {!tooltip.isBase && <div className="w-2 h-2 rounded-full" style={{ backgroundColor: RISK_COLORS[tooltip.level as RiskLevel] || '#10b981' }} />}
          </div>
          
          <div className="text-[9px] mono text-emerald-600/90 uppercase font-black tracking-tight leading-tight border-t border-emerald-500/5 pt-1.5">
             <Info size={10} className="inline-block mr-1 mb-0.5 opacity-60" />
             {tooltip.threats}
          </div>
        </div>
      )}
    </div>
  );
};

export default WorldMap;