import React from 'react';
import { ShieldCheck, ShieldAlert, TrendingUp, Sparkles, CheckCircle, BarChart2 } from 'lucide-react';
import type { BusinessModelCanvas } from '../data/templates';

interface DashboardProps {
  canvas: BusinessModelCanvas;
}

export const Dashboard: React.FC<DashboardProps> = ({ canvas }) => {
  const { kp, ka, kr, vp, cr, ch, cs, cost, revenue } = canvas.blocks;

  // 1. Calculate Canvas Completeness Score
  const calculateCompleteness = () => {
    let score = 0;
    
    // Core blocks check (45% max: 5% per active block)
    const blocksList = [kp, ka, kr, vp, cr, ch, cs, cost, revenue];
    const activeBlocksCount = blocksList.filter(b => b.length > 0).length;
    score += activeBlocksCount * 5;

    // Density check (25% max: average card count across blocks)
    const totalCards = blocksList.reduce((acc, curr) => acc + curr.length, 0);
    const densityScore = Math.min(25, (totalCards / 9) * 8);
    score += densityScore;

    // Detail thickness check (30% max: characters per card description)
    let totalChars = 0;
    blocksList.forEach(b => {
      b.forEach(card => {
        totalChars += card.text.length;
      });
    });
    const avgChars = totalCards > 0 ? totalChars / totalCards : 0;
    const detailScore = Math.min(30, (avgChars / 35) * 30);
    score += detailScore;

    return Math.round(score);
  };

  const completeness = calculateCompleteness();

  // 2. Pillar Distribution Data
  // Desirability: VP, CS, CR, CH
  const desirabilityCount = vp.length + cs.length + cr.length + ch.length;
  // Feasibility: KP, KA, KR
  const feasibilityCount = kp.length + ka.length + kr.length;
  // Viability: Cost, Revenue
  const viabilityCount = cost.length + revenue.length;

  const totalPillarCount = desirabilityCount + feasibilityCount + viabilityCount;
  
  const desirabilityPct = totalPillarCount > 0 ? Math.round((desirabilityCount / totalPillarCount) * 100) : 0;
  const feasibilityPct = totalPillarCount > 0 ? Math.round((feasibilityCount / totalPillarCount) * 100) : 0;
  const viabilityPct = totalPillarCount > 0 ? Math.round((viabilityCount / totalPillarCount) * 100) : 0;

  // 3. Smart Audit Engine Rules
  const runSmartAudit = () => {
    const alerts: { type: 'error' | 'warning' | 'info' | 'success'; text: string }[] = [];

    // Rule 1: No Value Proposition
    if (vp.length === 0) {
      alerts.push({
        type: 'error',
        text: "Critical: Your business model lacks a Value Proposition. Define what value you create and deliver."
      });
    }

    // Rule 2: Multi-sided segment checking
    if (cs.length > 0 && ch.length === 0) {
      alerts.push({
        type: 'warning',
        text: "Warning: Customer Segments are defined, but no Channels are listed to reach them."
      });
    }

    // Rule 3: Revenue without Customers
    if (revenue.length > 0 && cs.length === 0) {
      alerts.push({
        type: 'error',
        text: "Critical: Revenue Streams exist, but no Customer Segments are defined to pay for them."
      });
    }

    // Rule 4: Activities without Resources
    if (ka.length > 0 && kr.length === 0) {
      alerts.push({
        type: 'warning',
        text: "Warning: You've listed Key Activities, but haven't specified Key Resources required to perform them."
      });
    }

    // Rule 5: Cost missing for Activities/Resources
    if ((ka.length > 0 || kr.length > 0) && cost.length === 0) {
      alerts.push({
        type: 'warning',
        text: "Warning: Key Activities or Resources exist, but your Cost Structure lists no expense drivers."
      });
    }

    // Rule 6: Customer Relationship without Segments
    if (cr.length > 0 && cs.length === 0) {
      alerts.push({
        type: 'info',
        text: "Tip: Customer Relationships are detailed, but Customer Segments are empty."
      });
    }

    // Rule 7: Clean completeness check
    if (alerts.length === 0 && activeBlocksCount === 9) {
      alerts.push({
        type: 'success',
        text: "Excellent: Your canvas is structurally complete, robustly balanced, and passes all sanity audits!"
      });
    } else if (alerts.length === 0) {
      alerts.push({
        type: 'info',
        text: "Audit Clean: No structural issues detected. Continue filling out missing sections to finish your canvas."
      });
    }

    return alerts;
  };

  const activeBlocksCount = [kp, ka, kr, vp, cr, ch, cs, cost, revenue].filter(b => b.length > 0).length;
  const auditAlerts = runSmartAudit();

  return (
    <div className="space-y-6">
      
      {/* Overview Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Completeness Gauge */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-white/5 bg-slate-900/40 p-6 text-center backdrop-blur-sm shadow-xl">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1.5">
            <TrendingUp size={14} className="text-teal-400" />
            <span>Completeness Index</span>
          </h3>

          <div className="relative flex h-36 w-36 items-center justify-center">
            {/* SVG Circle Gauge */}
            <svg className="absolute inset-0 h-full w-full -rotate-90">
              <circle
                cx="72"
                cy="72"
                r="60"
                stroke="rgba(255,255,255,0.03)"
                strokeWidth="10"
                fill="none"
              />
              <circle
                cx="72"
                cy="72"
                r="60"
                stroke="url(#progressGrad)"
                strokeWidth="10"
                fill="none"
                strokeDasharray="377"
                strokeDashoffset={377 - (377 * completeness) / 100}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
              />
              <defs>
                <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#2dd4bf" />
                  <stop offset="100%" stop-color="#6366f1" />
                </linearGradient>
              </defs>
            </svg>
            <div className="text-center">
              <span className="text-3xl font-black text-white">{completeness}%</span>
              <span className="block text-[9px] font-bold uppercase tracking-widest text-slate-400 mt-0.5">
                {completeness >= 80 ? 'Robust' : completeness >= 50 ? 'Developing' : 'Drafting'}
              </span>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 mt-4 leading-relaxed">
            Measures section coverage, card count balance, and detail text density.
          </p>
        </div>

        {/* Card 2: Pillar Balanced Chart */}
        <div className="rounded-2xl border border-white/5 bg-slate-900/40 p-6 backdrop-blur-sm shadow-xl">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-5 flex items-center gap-1.5">
            <BarChart2 size={14} className="text-indigo-400" />
            <span>Pillar Balanced Score</span>
          </h3>

          <div className="space-y-4">
            {/* Desirability Row */}
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
                <span className="text-rose-400 uppercase tracking-wide">Desirability (Market)</span>
                <span className="text-slate-300">{desirabilityPct}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-rose-500 to-pink-500 transition-all duration-500" 
                  style={{ width: `${desirabilityPct}%` }}
                />
              </div>
              <span className="text-[9px] text-slate-400 mt-0.5 block font-medium">CS, CR, CH, VP card weights</span>
            </div>

            {/* Feasibility Row */}
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
                <span className="text-indigo-400 uppercase tracking-wide">Feasibility (Delivery)</span>
                <span className="text-slate-300">{feasibilityPct}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500" 
                  style={{ width: `${feasibilityPct}%` }}
                />
              </div>
              <span className="text-[9px] text-slate-400 mt-0.5 block font-medium">KP, KA, KR card weights</span>
            </div>

            {/* Viability Row */}
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
                <span className="text-emerald-400 uppercase tracking-wide">Viability (Finance)</span>
                <span className="text-slate-300">{viabilityPct}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500" 
                  style={{ width: `${viabilityPct}%` }}
                />
              </div>
              <span className="text-[9px] text-slate-400 mt-0.5 block font-medium">Cost &amp; Revenue card weights</span>
            </div>
          </div>
        </div>

        {/* Card 3: Model Classification */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/5 bg-slate-900/40 p-6 backdrop-blur-sm shadow-xl">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1.5">
              <Sparkles size={14} className="text-amber-400" />
              <span>Canvas Statistics</span>
            </h3>
            
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="font-semibold text-slate-400">Total Canvas Items</span>
                <span className="font-bold text-white text-sm">
                  {kp.length + ka.length + kr.length + vp.length + cr.length + ch.length + cs.length + cost.length + revenue.length}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="font-semibold text-slate-400">Active Canvas Blocks</span>
                <span className="font-bold text-teal-400">{activeBlocksCount} / 9</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="font-semibold text-slate-400">Primary Business Logic</span>
                <span className="font-bold text-indigo-400">
                  {desirabilityCount > feasibilityCount ? 'Market-Driven' : 'Product-Driven'}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-slate-950/40 border border-white/5 p-3 text-center">
            <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wide">Audit Status</span>
            <div className="mt-1 flex items-center justify-center gap-1.5">
              {auditAlerts.some(a => a.type === 'error') ? (
                <>
                  <ShieldAlert className="text-rose-400" size={14} />
                  <span className="text-xs font-bold text-rose-300">Unbalanced Areas</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="text-emerald-400 animate-pulse" size={14} />
                  <span className="text-xs font-bold text-emerald-300">Audit Passed</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Smart Audit Diagnostics Engine Log */}
      <div className="rounded-2xl border border-white/5 bg-slate-900/40 p-6 backdrop-blur-sm shadow-xl">
        <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 text-indigo-400">
            <ShieldCheck size={18} />
            <h3 className="text-sm font-bold tracking-wider uppercase text-white">Smart Audit Advisor</h3>
          </div>
          <span className="rounded-full bg-slate-950/60 px-2 py-0.5 text-[10px] font-bold text-slate-400">
            {auditAlerts.length} messages
          </span>
        </div>

        <div className="space-y-3">
          {auditAlerts.map((alert, idx) => {
            let alertBg = "border-white/5 bg-slate-950/40 text-slate-300";
            let iconColor = "text-slate-400";
            
            if (alert.type === 'error') {
              alertBg = "border-rose-500/15 bg-rose-500/5 text-rose-200/90";
              iconColor = "text-rose-400";
            } else if (alert.type === 'warning') {
              alertBg = "border-amber-500/15 bg-amber-500/5 text-amber-200/90";
              iconColor = "text-amber-400";
            } else if (alert.type === 'success') {
              alertBg = "border-emerald-500/15 bg-emerald-500/5 text-emerald-200/90";
              iconColor = "text-emerald-400";
            } else if (alert.type === 'info') {
              alertBg = "border-indigo-500/15 bg-indigo-500/5 text-indigo-200/90";
              iconColor = "text-indigo-400";
            }

            return (
              <div 
                key={idx} 
                className={`flex items-start gap-3 rounded-xl border p-4 text-xs font-semibold leading-relaxed transition-all duration-300 ${alertBg}`}
              >
                {alert.type === 'error' && <ShieldAlert size={16} className={`shrink-0 ${iconColor} mt-0.5`} />}
                {alert.type === 'warning' && <ShieldAlert size={16} className={`shrink-0 ${iconColor} mt-0.5`} />}
                {alert.type === 'info' && <Sparkles size={16} className={`shrink-0 ${iconColor} mt-0.5`} />}
                {alert.type === 'success' && <CheckCircle size={16} className={`shrink-0 ${iconColor} mt-0.5`} />}
                
                <span>{alert.text}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
