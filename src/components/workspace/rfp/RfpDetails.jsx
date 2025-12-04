import React from "react";

const RfpDetails = ({ rfpData }) => (
  <div className="rounded-3xl bg-slate-900/80 border border-slate-800/50 p-8 shadow-2xl shadow-slate-900/30 backdrop-blur-xl">
    <div className="flex items-center justify-between mb-6">
      <div>
        <h3 className="text-3xl font-black text-slate-100 tracking-tight mb-2">{rfpData.title}</h3>
        <span className="inline-flex items-center gap-2 rounded-full bg-slate-800/50 px-4 py-1.5 text-sm font-mono text-slate-400 border border-slate-700/50">
          <div className="h-2 w-2 rounded-full bg-yellow-400 animate-pulse" />
          Status: {rfpData.status}
        </span>
      </div>
      <div className="rounded-full bg-emerald-500/20 text-emerald-400 px-5 py-2 text-sm font-semibold border border-emerald-500/30">
        Ready to send
      </div>
    </div>

    <div className="space-y-4">
      <h4 className="text-xl font-semibold text-slate-300 font-mono tracking-wide uppercase mb-6">Structured Details</h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-950/50 border border-slate-800/50">
            <div className="h-4 w-4 rounded-full bg-emerald-400" />
            <div>
              <span className="text-slate-500 font-mono text-sm block">Budget</span>
              <p className="font-bold text-emerald-300 text-lg">{rfpData.budget}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-950/50 border border-slate-800/50">
            <div className="h-4 w-4 rounded-full bg-indigo-400" />
            <div>
              <span className="text-slate-500 font-mono text-sm block">Delivery timeline</span>
              <p className="font-bold text-indigo-300 text-lg">{rfpData.deliveryTimeline}</p>
            </div>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-950/50 border border-slate-800/50">
            <div className="h-4 w-4 rounded-full bg-purple-400" />
            <div>
              <span className="text-slate-500 font-mono text-sm block">Payment terms</span>
              <p className="font-bold text-purple-300 text-lg">{rfpData.paymentTerms}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-950/50 border border-slate-800/50">
            <div className="h-4 w-4 rounded-full bg-amber-400" />
            <div>
              <span className="text-slate-500 font-mono text-sm block">Warranty</span>
              <p className="font-bold text-amber-300 text-lg">{rfpData.warranty}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="mt-8 space-y-3">
      <h5 className="text-xl font-semibold text-slate-300 font-mono tracking-wide uppercase mb-4 flex items-center gap-2">📦 Items</h5>
      <div className="p-6 rounded-xl bg-slate-950/50 border border-slate-800/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400 text-lg font-bold border-2 border-indigo-500/30">
              1
            </div>
            <div>
              <p className="font-semibold text-slate-200 text-lg">{rfpData.items[0].name}</p>
              <p className="text-sm text-slate-400">Qty: {rfpData.items[0].quantity}</p>
            </div>
          </div>
          <span className="text-xl font-black text-slate-300 bg-slate-800/50 px-4 py-2 rounded-lg">
            {rfpData.items[0].unitPrice}
          </span>
        </div>
      </div>
    </div>
  </div>
);

export default RfpDetails;
