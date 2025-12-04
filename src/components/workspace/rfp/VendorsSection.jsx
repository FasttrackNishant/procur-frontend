import React, { useState } from "react";

const VendorsSection = ({ vendors }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const filteredVendors = vendors.filter(v =>
    v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.email.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const [selected, setSelected] = useState([]);

  const toggleSelect = (id) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]));

  return (
    <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-500/10 to-indigo-500/10 border border-emerald-500/30">
      <h5 className="text-xl font-semibold text-slate-300 mb-4 font-mono tracking-wide uppercase">
        Send to Vendors
      </h5>
      <input
        type="text"
        placeholder="Search vendors..."
        className="w-full mb-4 rounded-md border border-slate-700/50 bg-slate-900/70 p-3 text-sm placeholder-slate-500 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        onChange={e => setSearchTerm(e.target.value)}
        value={searchTerm}
      />
      <div className="max-h-48 overflow-y-auto space-y-2 mb-4">
        {filteredVendors.map(vendor => (
          <label key={vendor.id} className="flex items-center gap-4 rounded-lg border border-slate-700/70 p-3 hover:border-indigo-500/60 hover:bg-slate-800/60 cursor-pointer group">
            <input
              type="checkbox"
              checked={selected.includes(vendor.id)}
              onChange={() => toggleSelect(vendor.id)}
              className="h-5 w-5 rounded border-slate-600 bg-slate-800 text-indigo-500 focus:ring-indigo-500/50"
            />
            <div className="min-w-0">
              <p className="font-semibold text-slate-200 truncate group-hover:text-indigo-300">{vendor.name}</p>
              <p className="text-xs text-slate-400 truncate">{vendor.email}</p>
            </div>
          </label>
        ))}
        {filteredVendors.length === 0 && (
          <p className="text-center text-slate-500 font-mono">No vendors found</p>
        )}
      </div>
      <button className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 px-6 py-3 text-lg font-bold text-white shadow-xl shadow-emerald-700/40 hover:shadow-emerald-600/60 transition-all duration-300 hover:-translate-y-0.5">
        Send RFP via email
      </button>
    </div>
  );
};

export default VendorsSection;
