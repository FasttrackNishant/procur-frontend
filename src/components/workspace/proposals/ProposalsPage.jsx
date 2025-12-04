import React, { useState } from "react";

export default function ProposalsPage({ proposals = [] }) {
  const [expandedId, setExpandedId] = useState(null);

  // Sample placeholder if no proposals passed or available
  if (!proposals.length) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4 text-center text-slate-400">
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
        <p className="text-lg font-semibold">No proposals yet</p>
        <p className="text-sm">When vendors reply, their proposals will appear here.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-4 rounded-3xl bg-slate-900/80 border border-slate-800/50 shadow-2xl shadow-slate-900/30 backdrop-blur-xl overflow-auto max-h-full">
      {proposals.map((proposal, idx) => {
        const isExpanded = expandedId === idx;

        return (
          <div
            key={idx}
            className="rounded-xl border border-slate-800/50 bg-slate-950/50 shadow-inner hover:shadow-lg hover:shadow-indigo-500/30 transition-shadow duration-300 p-5"
          >
            <button
              onClick={() => setExpandedId(isExpanded ? null : idx)}
              className="w-full flex justify-between items-center text-left"
              aria-expanded={isExpanded}
              aria-controls={`proposal-details-${idx}`}
            >
              <span className="text-slate-200 font-semibold text-lg">
                {proposal.vendorName || `Vendor Proposal ${idx + 1}`}
              </span>
              <svg
                className={`h-5 w-5 text-indigo-400 transition-transform duration-300 ${isExpanded ? "rotate-180" : "rotate-0"}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {isExpanded && (
              <div
                id={`proposal-details-${idx}`}
                className="mt-4 border-t border-slate-700 pt-4 text-slate-300 font-mono text-sm select-text"
              >
                {/* Replace below with your detailed proposal structure */}
                <pre className="whitespace-pre-wrap">
                  {JSON.stringify(proposal.details, null, 2)}
                </pre>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
