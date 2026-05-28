import React from 'react';
import { X, HelpCircle, AlertCircle, Plus, Sparkles, CheckCircle2 } from 'lucide-react';
import { ACADEMY_LESSONS } from '../data/academyData';

interface BlockDetailProps {
  isOpen: boolean;
  onClose: () => void;
  blockId: string;
  onAddCard: (text: string, color: string, priority: 'high' | 'medium' | 'low') => void;
}

// Map suggestion arrays for easy creation
const QUICK_SUGGESTIONS: Record<string, { text: string; color: string; priority: 'high' | 'medium' | 'low' }[]> = {
  kp: [
    { text: "Payment processor (e.g. Stripe, PayPal)", color: "teal", priority: "high" },
    { text: "Cloud server provider (e.g. AWS, GCP)", color: "blue", priority: "high" },
    { text: "Marketing agencies & affiliates", color: "indigo", priority: "medium" },
    { text: "Outsourced customer support call center", color: "purple", priority: "low" }
  ],
  ka: [
    { text: "Software platform R&D & maintenance", color: "teal", priority: "high" },
    { text: "Direct sales & lead generation outreach", color: "indigo", priority: "high" },
    { text: "Content creation & digital marketing", color: "amber", priority: "medium" },
    { text: "Inventory handling & supply logistics", color: "rose", priority: "high" }
  ],
  kr: [
    { text: "Proprietary software codebase & APIs", color: "blue", priority: "high" },
    { text: "Talented software engineers & designers", color: "indigo", priority: "high" },
    { text: "Capital reserves & venture funding", color: "emerald", priority: "medium" },
    { text: "Strong brand name & organic domain authority", color: "purple", priority: "medium" }
  ],
  vp: [
    { text: "Affordable SaaS monthly subscription access", color: "teal", priority: "high" },
    { text: "Highly customized personal consulting advice", color: "indigo", priority: "high" },
    { text: "Instant 1-click booking convenience", color: "emerald", priority: "high" },
    { text: "Ad-free streaming content accessibility", color: "purple", priority: "medium" }
  ],
  cr: [
    { text: "Highly automated self-service dashboard", color: "teal", priority: "medium" },
    { text: "Co-creation through reciprocal user reviews", color: "indigo", priority: "medium" },
    { text: "Dedicated account manager (high touch)", color: "rose", priority: "high" },
    { text: "Community forums & localized user groups", color: "blue", priority: "low" }
  ],
  ch: [
    { text: "Sleek official web application and landing page", color: "teal", priority: "high" },
    { text: "Native mobile app (App Store / Play Store)", color: "indigo", priority: "high" },
    { text: "Search Engine Optimization (SEO) organic traffic", color: "emerald", priority: "medium" },
    { text: "Direct B2B enterprise outbound sales force", color: "purple", priority: "high" }
  ],
  cs: [
    { text: "Mass market casual users", color: "teal", priority: "medium" },
    { text: "Niche B2B enterprise software clients", color: "indigo", priority: "high" },
    { text: "Tech-savvy millennial early adopters", color: "emerald", priority: "medium" },
    { text: "Budget-conscious student travelers", color: "rose", priority: "low" }
  ],
  cost: [
    { text: "Developer and corporate salaries payroll", color: "rose", priority: "high" },
    { text: "Servers, hosting, and cloud databases", color: "indigo", priority: "high" },
    { text: "Paid advertisements (Google / Meta Ads)", color: "amber", priority: "high" },
    { text: "Legal compliance, insurance, & accountant fees", color: "blue", priority: "medium" }
  ],
  revenue: [
    { text: "Monthly recurring subscription (SaaS fee)", color: "emerald", priority: "high" },
    { text: "Pay-per-use transactional fee (commission)", color: "teal", priority: "high" },
    { text: "Ad-supported free-tier views", color: "purple", priority: "medium" },
    { text: "Premium hardware or asset one-time sales", color: "indigo", priority: "high" }
  ]
};

export const BlockDetail: React.FC<BlockDetailProps> = ({
  isOpen,
  onClose,
  blockId,
  onAddCard
}) => {
  const lesson = ACADEMY_LESSONS.find(l => l.id === blockId);
  const suggestions = QUICK_SUGGESTIONS[blockId] || [];

  if (!isOpen || !lesson) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-40 flex w-full max-w-lg border-l border-white/10 bg-slate-900/95 p-6 shadow-2xl backdrop-blur-xl transition-all duration-300 animate-slide-up sm:h-full">
      {/* Container */}
      <div className="flex h-full w-full flex-col overflow-y-auto pr-2">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <span className={`h-3.5 w-3.5 rounded-full bg-gradient-to-r ${lesson.color}`} />
            <h2 className="text-xl font-bold text-white">{lesson.shortName} Guide</h2>
          </div>
          <button 
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Lesson Intro */}
        <div className="mt-5 space-y-4">
          <div>
            <span className="text-[10px] font-bold tracking-widest uppercase text-teal-400">Purpose</span>
            <p className="mt-1 text-sm leading-relaxed text-slate-300">{lesson.purpose}</p>
          </div>

          {/* Guiding Questions */}
          <div className="rounded-xl border border-white/5 bg-slate-950/40 p-4">
            <div className="flex items-center gap-2 text-indigo-400 mb-2">
              <HelpCircle size={16} />
              <span className="text-xs font-bold uppercase tracking-wider">Key Questions</span>
            </div>
            <ul className="list-disc pl-4 space-y-1.5 text-xs text-slate-300">
              {lesson.coreQuestions.map((q, idx) => (
                <li key={idx} className="leading-relaxed">{q}</li>
              ))}
            </ul>
          </div>

          {/* Rapid Prototyping Suggestions */}
          <div>
            <div className="flex items-center gap-1.5 text-teal-400 mb-2.5">
              <Sparkles size={15} />
              <span className="text-[10px] font-bold tracking-widest uppercase">Quick Add Suggestions</span>
            </div>
            <p className="text-[11px] text-slate-400 mb-3">Click on a suggestion to immediately add it as a draft note on your canvas:</p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {suggestions.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => onAddCard(s.text, s.color, s.priority)}
                  className="flex items-center justify-between rounded-lg border border-white/5 bg-white/5 p-2.5 text-left text-xs font-medium text-slate-200 transition-all hover:bg-white/10 hover:border-teal-500/30 hover:text-teal-300 active:scale-[0.98]"
                >
                  <span className="line-clamp-2 pr-1">{s.text}</span>
                  <Plus size={14} className="shrink-0 text-teal-400" />
                </button>
              ))}
            </div>
          </div>

          {/* Common Pitfalls */}
          <div className="rounded-xl border border-rose-500/10 bg-rose-500/5 p-4">
            <div className="flex items-center gap-2 text-rose-400 mb-2">
              <AlertCircle size={16} />
              <span className="text-xs font-bold uppercase tracking-wider">Pitfalls to Avoid</span>
            </div>
            <ul className="list-decimal pl-4 space-y-1.5 text-xs text-rose-200/80">
              {lesson.pitfalls.map((p, idx) => (
                <li key={idx} className="leading-relaxed">{p}</li>
              ))}
            </ul>
          </div>

          {/* Interactive Checklist */}
          <div className="rounded-xl border border-emerald-500/10 bg-emerald-500/5 p-4">
            <div className="flex items-center gap-2 text-emerald-400 mb-2">
              <CheckCircle2 size={16} />
              <span className="text-xs font-bold uppercase tracking-wider">Completeness Checklist</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <input type="checkbox" className="mt-0.5 rounded border-white/20 bg-slate-950 text-teal-500 focus:ring-0" />
                <span>Avoid simple placeholders (e.g. 'Software' - write 'Proprietary FSD software codebase')</span>
              </li>
              <li className="flex items-start gap-2">
                <input type="checkbox" className="mt-0.5 rounded border-white/20 bg-slate-950 text-teal-500 focus:ring-0" />
                <span>Color-code similar segments across blocks (e.g. Host-related items in rose, guest in blue)</span>
              </li>
              <li className="flex items-start gap-2">
                <input type="checkbox" className="mt-0.5 rounded border-white/20 bg-slate-950 text-teal-500 focus:ring-0" />
                <span>Verify that every cost card supports a Key Resource or Key Activity</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
