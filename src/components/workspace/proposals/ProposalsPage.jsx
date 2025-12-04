import React, { useState } from "react";

export default function ProposalsPage() {
  const [proposals] = useState([
    {
      id: "prop1",
      rfpTitle: "Cloud Hosting Services for E-commerce Platform",
      vendorName: "Alpha Tech Supplies",
      receivedDate: "2025-12-03 16:45",
      rawContent:
        "Price: $3950/year\nTerms: Net 30 payment, 2 year warranty\nNotes: Includes premium support and auto-scaling.\n\nAttached: pricing.pdf",
      parsed: {
        summary:
          "Cloud hosting with auto-scaling, 99.99% uptime SLA, and 24/7 enterprise support.",
        pricing: {
          total: "$3,950",
          monthly: "$350",
          setupFee: "$0",
        },
        terms: ["Net 30 payment", "2 year warranty", "99.99% uptime guarantee"],
        delivery: "Deployment within 7 business days",
        attachments: ["pricing.pdf"],
      },
      aiScore: 92,
    },
    {
      id: "prop2",
      rfpTitle: "Cloud Hosting Services for E-commerce Platform",
      vendorName: "Delta Systems",
      receivedDate: "2025-12-03 14:37",
      rawContent:
        "Total Price: $3,800\nPayment Terms: Net 45\nWarranty: 1 year\nAdditional notes: Basic support package included.\n\nAttachments: contract.docx",
      parsed: {
        summary:
          "Reliable hosting services with guaranteed uptime and 24/7 support.",
        pricing: {
          total: "$3,800",
          monthly: "$320",
          setupFee: "$200",
        },
        terms: ["Net 45 payment", "1 year warranty"],
        delivery: "Deployment within 14 business days",
        attachments: ["contract.docx"],
      },
      aiScore: 85,
    },
  ]);

  const [expandedId, setExpandedId] = useState(null);

  const toggleExpanded = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="flex flex-col h-full p-6 max-w-6xl mx-auto rounded-2xl bg-slate-900/80 border border-slate-800/50 shadow-2xl shadow-slate-900/40 backdrop-blur-xl overflow-auto">
      <h1 className="text-3xl font-extrabold text-slate-100 mb-8">Vendor Proposals</h1>
      {proposals.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full text-center text-slate-400 space-y-4">
          <svg
            className="w-20 h-20 opacity-40"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
          <p className="text-lg font-semibold">No proposals yet</p>
          <p className="text-sm">Vendor replies will appear here after submission.</p>
        </div>
      ) : (
        <ul className="space-y-6 overflow-auto">
          {proposals.map((proposal) => {
            const isExpanded = expandedId === proposal.id;
            return (
              <li key={proposal.id} className="rounded-xl border border-slate-700/50 bg-slate-950/50 shadow-inner hover:shadow-lg hover:shadow-indigo-500/20 transition-shadow duration-300 p-5">
                <button
                  onClick={() => toggleExpanded(proposal.id)}
                  aria-expanded={isExpanded}
                  className="w-full flex justify-between items-center text-left cursor-pointer"
                >
                  <div className="flex flex-col gap-1">
                    <p className="text-sm text-indigo-400 font-semibold">
                      RFP: {proposal.rfpTitle}
                    </p>
                    <h2 className="text-xl font-bold text-slate-100">{proposal.vendorName}</h2>
                    <p className="text-sm text-slate-400">Received: {proposal.receivedDate}</p>
                    <p className="mt-1 text-sm text-indigo-400 font-semibold">
                      AI Score: {proposal.aiScore}%
                    </p>
                    <p className="mt-2 text-sm text-slate-300 truncate max-w-md">
                      {proposal.parsed.summary}
                    </p>
                  </div>
                  <svg
                    className={`w-6 h-6 text-indigo-400 transition-transform duration-300 ${isExpanded ? "rotate-180" : "rotate-0"}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isExpanded && (
                  <div className="mt-4 border-t border-slate-700 pt-4 grid grid-cols-1 md:grid-cols-2 gap-6 text-slate-300 font-mono text-sm max-w-full">
                    {/* Pricing Info */}
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold border-b border-slate-700 pb-1">Pricing</h3>
                      <p>Total: {proposal.parsed.pricing.total}</p>
                      <p>Monthly: {proposal.parsed.pricing.monthly}</p>
                      <p>Setup Fee: {proposal.parsed.pricing.setupFee}</p>
                    </div>

                    {/* Terms */}
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold border-b border-slate-700 pb-1">Terms & Delivery</h3>
                      <ul className="list-disc list-inside">
                        {proposal.parsed.terms.map((term, idx) => (
                          <li key={idx}>{term}</li>
                        ))}
                      </ul>
                      <p className="mt-2">Delivery: {proposal.parsed.delivery}</p>
                    </div>

                    {/* Notes */}
                    <div className="md:col-span-2 space-y-2 mt-4">
                      <h3 className="text-lg font-semibold border-b border-slate-700 pb-1">Additional Notes</h3>
                      <p>{proposal.parsed.notes}</p>
                    </div>

                    {/* Attachments */}
                    <div className="md:col-span-2 space-y-2">
                      <h3 className="text-lg font-semibold border-b border-slate-700 pb-1">Attachments</h3>
                      {proposal.parsed.attachments.length ? (
                        <ul className="list-disc list-inside">
                          {proposal.parsed.attachments.map((a, idx) => (
                            <li key={idx} className="text-indigo-400 cursor-pointer hover:underline">
                              {a}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p>No attachments</p>
                      )}
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
