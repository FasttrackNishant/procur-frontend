import React, { useState } from "react";

export default function VendorsPage() {
  const [vendors, setVendors] = useState([
    { id: 1, name: "Alpha Tech Supplies", email: "sales@alphatech.example.com", company: "Alpha Tech" },
    { id: 2, name: "Delta Systems", email: "procure@deltasystems.example.com", company: "Delta Systems" },
    { id: 3, name: "Omega Office Products", email: "contact@omegaoffice.example.com", company: "Omega Office" },
    { id: 4, name: "Nishant", email: "ncp1435@gmail.com", company: "" }, // optional
  ]);

  const [search, setSearch] = useState("");
  const [selectedVendorIds, setSelectedVendorIds] = useState([]);

  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newCompany, setNewCompany] = useState(""); // OPTIONAL company

  const filteredVendors = vendors.filter(
    (v) =>
      v.name.toLowerCase().includes(search.toLowerCase()) ||
      v.email.toLowerCase().includes(search.toLowerCase()) ||
      (v.company && v.company.toLowerCase().includes(search.toLowerCase()))
  );

  const toggleVendor = (id) => {
    setSelectedVendorIds((prev) =>
      prev.includes(id) ? prev.filter((vid) => vid !== id) : [...prev, id]
    );
  };

  const handleAddVendor = () => {
    if (!newName.trim() || !newEmail.trim()) return;

    const newVendor = {
      id: vendors.length ? Math.max(...vendors.map((v) => v.id)) + 1 : 1,
      name: newName.trim(),
      email: newEmail.trim(),
      company: newCompany.trim() || "", // optional
    };

    setVendors((prev) => [...prev, newVendor]);
    setNewName("");
    setNewEmail("");
    setNewCompany("");
  };

  return (
    <div className="flex flex-col p-6 bg-slate-900/80 rounded-3xl border border-slate-800/50 shadow-2xl shadow-slate-900/30 backdrop-blur-xl h-full max-w-4xl mx-auto">
      <h2 className="text-2xl font-extrabold text-slate-100 mb-6">Vendor Management</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search vendors by name, email, or company"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-6 rounded-lg border border-slate-700/50 bg-slate-950/50 p-3 text-slate-200 placeholder-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition"
      />

      {/* Vendor List */}
      <div className="mb-6 max-h-60 overflow-y-auto divide-y divide-slate-700 border border-slate-800 rounded-lg">
        {filteredVendors.length === 0 ? (
          <p className="p-4 text-center text-slate-500 font-medium">No vendors found.</p>
        ) : (
          filteredVendors.map((vendor) => (
            <label
              key={vendor.id}
              className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-800/70 transition"
            >
              <div className="flex items-center gap-4">
                <input
                  type="checkbox"
                  checked={selectedVendorIds.includes(vendor.id)}
                  onChange={() => toggleVendor(vendor.id)}
                  className="h-5 w-5 rounded border-slate-600 bg-slate-800 text-indigo-500 focus:ring-indigo-500/50"
                />
                <div>
                  <p className="text-slate-200 font-semibold">{vendor.name}</p>
                  <p className="text-sm text-slate-400">{vendor.email}</p>
                  {vendor.company && (
                    <p className="text-xs text-slate-500 mt-1">{vendor.company}</p>
                  )}
                </div>
              </div>
            </label>
          ))
        )}
      </div>

      {/* Add New Vendor */}
      <div className="border-t border-slate-800 pt-6">
        <h3 className="text-lg font-semibold text-slate-300 mb-4">Add New Vendor</h3>
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
          <input
            type="text"
            placeholder="Vendor Name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="flex-1 rounded-lg border border-slate-700/50 bg-slate-950/50 p-3 text-slate-200 placeholder-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition"
          />
          <input
            type="email"
            placeholder="Vendor Email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            className="flex-1 rounded-lg border border-slate-700/50 bg-slate-950/50 p-3 text-slate-200 placeholder-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition"
          />
          <input
            type="text"
            placeholder="Company (Optional)"
            value={newCompany}
            onChange={(e) => setNewCompany(e.target.value)}
            className="flex-1 rounded-lg border border-slate-700/50 bg-slate-950/50 p-3 text-slate-200 placeholder-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition"
          />
          <button
            onClick={handleAddVendor}
            className="whitespace-nowrap rounded-lg bg-indigo-600 px-6 py-3 text-white font-semibold shadow-lg shadow-indigo-700/50 hover:bg-indigo-700 transition"
          >
            Add Vendor
          </button>
        </div>
      </div>
    </div>
  );
}