import React, { useState } from "react";

const STATUS_CONFIG = {
  draft: { label: "Draft", dot: "bg-yellow-400", bg: "bg-yellow-500/10", text: "text-yellow-300" },
  sent: { label: "Sent", dot: "bg-emerald-400", bg: "bg-emerald-500/10", text: "text-emerald-300" },
  closed: { label: "Closed", dot: "bg-slate-400", bg: "bg-slate-600/10", text: "text-slate-300" },
};

function StatusBadge({ status }) {
  const styles = {
    draft: {
      bg: "bg-yellow-500/10 border-yellow-500/20 text-yellow-300",
      dot: "bg-yellow-400",
      label: "Draft",
    },
    sent: {
      bg: "bg-emerald-500/10 border-emerald-500/20 text-emerald-300",
      dot: "bg-emerald-400",
      label: "Sent",
    },
    closed: {
      bg: "bg-slate-500/10 border-slate-500/20 text-slate-300",
      dot: "bg-slate-400",
      label: "Closed",
    },
  };

  const s = styles[status] || styles.closed;

  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-sm font-medium ${s.bg} ${s.text} select-none`}
    >
      <span className={`h-2.5 w-2.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}

export default function RfpsPage() {
  const [rfps, setRfps] = useState([
    {
      id: "6931aef6499b1b9ca8c50995",
      title: "Cloud Hosting Services for E-commerce Platform",
      budget: "4000 USD",
      status: "draft",
      created: "04/12/2025, 21:25:34",
      vendorsSent: 4,
      proposalsReceived: 2,
      description: "Cloud hosting services including auto-scaling, 99.9% uptime, 24/7 support."
    },
    {
      id: "6931aee9499b1b9ca8c50993",
      title: "Office Equipment Procurement",
      budget: "50000 USD",
      status: "draft",
      created: "04/12/2025, 21:25:21",
      vendorsSent: 3,
      proposalsReceived: 1,
      description: "Procurement for laptops and monitors for office."
    },
    {
      id: "69318aac499b1b9ca8c5096d",
      title: "Video Conferencing Equipment",
      budget: "15000 USD",
      status: "draft",
      created: "04/12/2025, 18:50:44",
      vendorsSent: 2,
      proposalsReceived: 0,
      description: "Equipment including cameras and microphones for video conferencing."
    },
    {
      id: "693088bf70f32f071e0e8645",
      title: "Procurement of Office 365 Business Standard Licenses",
      budget: "72000 USD",
      status: "sent",
      created: "04/12/2025, 00:30:15",
      vendorsSent: 5,
      proposalsReceived: 4,
      description: "Licenses for Microsoft Office 365 Business Standard."
    },
    {
      id: "69307eacf4ceebae796ae786",
      title: "Office IT Procurement — Laptops & Monitors (Default Seed)",
      budget: "50000 USD",
      status: "sent",
      created: "03/12/2025, 23:47:16",
      vendorsSent: 4,
      proposalsReceived: 3,
      description: "Full office IT procurement including laptops and monitors."
    },
  ]);

  const [selectedRfp, setSelectedRfp] = useState(null);

  const handleRowClick = (rfp) => {
    setSelectedRfp(rfp);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToList = () => {
    setSelectedRfp(null);
  };

  const updateStatus = (id, newStatus) => {
    setRfps((prev) => prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r)));
  };

  if (selectedRfp) {
    return (
      <div className="space-y-8 p-6 rounded-2xl bg-slate-900/80 border border-slate-800/50 shadow-2xl shadow-slate-900/40 backdrop-blur-xl max-w-6xl mx-auto">
        <button
          onClick={handleBackToList}
          className="text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-2 mb-6"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to RFPs list
        </button>

        <h2 className="text-3xl font-extrabold text-slate-100 mb-3">
          {selectedRfp.title}
        </h2>

        <div className="flex items-center gap-3">
          <StatusBadge status={selectedRfp.status} onChange={(s) => {
            // update local selectedRfp and list
            setSelectedRfp((prev) => ({ ...prev, status: s }));
            updateStatus(selectedRfp.id, s);
          }} />
          <p className="text-slate-400 text-sm font-medium">RFP status</p>
        </div>

        <p className="mt-4 text-slate-300 max-w-3xl">{selectedRfp.description}</p>

        <div className="grid grid-cols-2 gap-6 mt-8 max-w-3xl">
          <div>
            <h3 className="text-lg font-semibold text-slate-400 mb-1">Budget</h3>
            <p className="text-2xl font-bold text-emerald-400">
              {selectedRfp.budget}
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-400 mb-1">
              Created On
            </h3>
            <p className="text-lg text-slate-200">{selectedRfp.created}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-400 mb-1">
              Vendors Contacted
            </h3>
            <p className="text-lg text-slate-200">{selectedRfp.vendorsSent}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-400 mb-1">
              Proposals Received
            </h3>
            <p className="text-lg text-slate-200">{selectedRfp.proposalsReceived}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
		<div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800/50 shadow-2xl shadow-slate-900/40 backdrop-blur-xl max-w-7xl mx-auto overflow-auto">
			<div className="flex items-center justify-between mb-6">
				<h1 className="text-3xl font-extrabold bg-gradient-to-r from-slate-100 to-indigo-200 bg-clip-text text-transparent tracking-tight">
					RFPs
				</h1>
				<button className="rounded-lg bg-indigo-600 px-5 py-2 text-white font-semibold hover:bg-indigo-700 transition">
					+ New RFP
				</button>
			</div>

			<table className="w-full table-fixed border-collapse border border-slate-700 text-left text-sm">
				<thead>
					<tr className="bg-slate-800 text-slate-400 uppercase">
						<th className="p-3 border border-slate-700 w-5/12">
							Title
						</th>
						<th className="p-3 border border-slate-700 w-2/12">
							Budget
						</th>
						<th className="p-3 border border-slate-700 w-2/12">
							Status
						</th>
						<th className="p-3 border border-slate-700 w-3/12">
							Created
						</th>
					</tr>
				</thead>
				<tbody>
					{rfps.map((rfp) => (
						<tr
							key={rfp.id}
							className="cursor-pointer border border-slate-700 hover:bg-slate-800 hover:text-indigo-300 transition"
							onClick={() => handleRowClick(rfp)}>
							<td className="p-3 border border-slate-700 truncate max-w-xs">
								{rfp.title}
							</td>
							<td className="p-3 border border-slate-700">
								{rfp.budget}
							</td>
							<td className="p-3 border border-slate-700 text-center">
								<StatusBadge status={rfp.status} />
							</td>
							<td className="p-3 border border-slate-700">
								{rfp.created}
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
  );
}