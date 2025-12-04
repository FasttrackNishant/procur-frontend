import React, { useState } from 'react';

const STATUS_CONFIG = {
	draft: {
		label: 'Draft',
		dot: 'bg-yellow-400',
		bg: 'bg-yellow-500/10',
		text: 'text-yellow-300',
	},
	sent: {
		label: 'Sent',
		dot: 'bg-emerald-400',
		bg: 'bg-emerald-500/10',
		text: 'text-emerald-300',
	},
	closed: {
		label: 'Closed',
		dot: 'bg-slate-400',
		bg: 'bg-slate-600/10',
		text: 'text-slate-300',
	},
};

function StatusBadge({ status }) {
	const styles = {
		draft: {
			bg: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-300',
			dot: 'bg-yellow-400',
			label: 'Draft',
		},
		sent: {
			bg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300',
			dot: 'bg-emerald-400',
			label: 'Sent',
		},
		closed: {
			bg: 'bg-slate-500/10 border-slate-500/20 text-slate-300',
			dot: 'bg-slate-400',
			label: 'Closed',
		},
	};

	const s = styles[status] || styles.closed;

	return (
		<span
			className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-sm font-medium ${s.bg} ${s.text} select-none`}>
			<span className={`h-2.5 w-2.5 rounded-full ${s.dot}`} />
			{s.label}
		</span>
	);
}

export default function RfpsPage() {
	const [rfps] = useState([
		{
			id: '6931aef6499b1b9ca8c50995',
			title: 'Cloud Hosting Services for E-commerce Platform',
			budget: '4000 USD',
			status: 'sent',
			created: '04/12/2025, 21:25:34',
			vendorsSent: 4,
			proposalsReceived: 2,
			description:
				'Cloud hosting services including auto-scaling, 99.9% uptime, 24/7 support.',
			vendors: [
				{ name: 'Nishant', email: 'ncp1435@gmail.com' },
				{
					name: 'Alpha Tech Supplies',
					email: 'sales@alphatech.example.com',
				},
				{
					name: 'Delta Systems',
					email: 'procure@deltasystems.example.com',
				},
				{
					name: 'Omega Office Products',
					email: 'contact@omegaoffice.example.com',
				},
			],
			proposals: [
				{
					vendorName: 'Alpha Tech Supplies',
					aiScore: 92,
					parsed: {
						summary:
							'Cloud hosting with auto-scaling, 99.99% uptime SLA, and 24/7 enterprise support.',
						pricing: {
							total: '$3,950',
							monthly: '$350',
							setupFee: '$0',
						},
						terms: [
							'Net 30 payment',
							'2 year warranty',
							'99.99% uptime guarantee',
						],
						delivery: 'Deployment within 7 business days',
					},
				},
				{
					vendorName: 'Delta Systems',
					aiScore: 85,
					parsed: {
						summary:
							'Reliable hosting services with guaranteed uptime and 24/7 support.',
						pricing: {
							total: '$3,800',
							monthly: '$320',
							setupFee: '$200',
						},
						terms: ['Net 45 payment', '1 year warranty'],
						delivery: 'Deployment within 14 business days',
					},
				},
			],
		},
		{
			id: '6931aee9499b1b9ca8c50993',
			title: 'Office Equipment Procurement',
			budget: '50000 USD',
			status: 'draft',
			created: '04/12/2025, 21:25:21',
			vendorsSent: 3,
			proposalsReceived: 1,
			description: 'Procurement for laptops and monitors for office.',
			vendors: [
				{ name: 'Nishant', email: 'ncp1435@gmail.com' },
				{
					name: 'Alpha Tech Supplies',
					email: 'sales@alphatech.example.com',
				},
			],
			proposals: [],
		},
	]);

	const [selectedRfp, setSelectedRfp] = useState(null);
	const [comparisonResult, setComparisonResult] = useState(null);

	const handleRowClick = (rfp) => {
		setSelectedRfp(rfp);
		setComparisonResult(null);
		window.scrollTo({ top: 0, behavior: 'smooth' });
	};

	const handleBackToList = () => {
		setSelectedRfp(null);
	};

	const handleCompare = () => {
		if (!selectedRfp.proposals || selectedRfp.proposals.length < 2) return;

		const bestProposal = selectedRfp.proposals.reduce((best, curr) => {
			return curr.aiScore > best.aiScore ? curr : best;
		}, selectedRfp.proposals[0]);

		setComparisonResult({
			summary: `✅ After evaluating ${selectedRfp.proposals.length} proposals, we recommend **${bestProposal.vendorName}** (Score: ${bestProposal.aiScore}%) as the best option.`,
			details: selectedRfp.proposals.map((p) => ({
				vendor: p.vendorName,
				score: p.aiScore,
				price: p.parsed.pricing.total,
				terms: p.parsed.terms.join(', '),
			})),
		});
	};

	const handleRefreshProposals = () => {
		// Simulate API call to refresh proposals
		console.log('🔄 Refreshing proposals for RFP:', selectedRfp.id);

		// Show loading state or fetch fresh data
		// setIsRefreshing(true);
		// fetch(`/api/rfps/${selectedRfp.id}/proposals`)
		//   .then(res => res.json())
		//   .then(proposals => {
		//     // Update selectedRfp.proposals
		//   });
	};

	if (selectedRfp) {
		const hasEnoughProposals =
			selectedRfp.proposals && selectedRfp.proposals.length > 1;

		return (
			<div className="min-h-screen bg-slate-900/90 p-6">
				<div className="max-w-7xl mx-auto space-y-8">
					{/* Header & Back */}
					<div className="flex items-center justify-between">
						<button
							onClick={handleBackToList}
							className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-semibold text-lg">
							<svg
								className="w-5 h-5"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24">
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M15 19l-7-7 7-7"
								/>
							</svg>
							Back to RFPs
						</button>
						<StatusBadge status={selectedRfp.status} />
					</div>

					{/* RFP Details */}
					<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
						<div className="lg:col-span-2">
							<h1 className="text-4xl font-black text-slate-100 mb-4">
								{selectedRfp.title}
							</h1>
							<p className="text-slate-300 text-lg max-w-4xl mb-8">
								{selectedRfp.description}
							</p>

							<div className="grid grid-cols-2 gap-6 mb-12">
								<div className="space-y-2">
									<h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
										Budget
									</h3>
									<p className="text-3xl font-bold text-emerald-400">
										{selectedRfp.budget}
									</p>
								</div>
								<div className="space-y-2">
									<h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
										Created
									</h3>
									<p className="text-xl font-semibold text-slate-200">
										{selectedRfp.created}
									</p>
								</div>
							</div>
						</div>
					</div>

					{/* Vendors Section - Read Only */}
					<div className="bg-slate-900/50 rounded-2xl p-8 border border-slate-800/50">
						<h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
							👥 Vendors ({selectedRfp.vendors.length})
						</h2>
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
							{selectedRfp.vendors.map((vendor, idx) => (
								<div
									key={idx}
									className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 hover:bg-slate-800/70 transition-all">
									<div className="font-semibold text-slate-200">
										{vendor.name}
									</div>
									<div className="text-sm text-slate-400 truncate">
										{vendor.email}
									</div>
								</div>
							))}
						</div>
					</div>

					
					{/* Proposals & Comparison Section */}
					<div className="bg-slate-900/50 rounded-2xl p-8 border border-slate-800/50">
						<div className="flex items-center justify-between mb-6">
							<h2 className="text-2xl font-bold flex items-center gap-3">
								📧 Proposals ({selectedRfp.proposalsReceived})
							</h2>

							<div className="flex items-center gap-3">
								<button
									onClick={handleRefreshProposals}
									className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold shadow-lg hover:shadow-emerald-500/50 hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 text-sm">
									<svg
										className="w-4 h-4"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24">
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
										/>
									</svg>
									Refresh Proposals
								</button>

								<button
									onClick={handleCompare}
									disabled={!hasEnoughProposals}
									className={`px-6 py-3 rounded-xl font-bold text-white shadow-lg transition-all ${
										hasEnoughProposals
											? 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:shadow-indigo-500/50 hover:-translate-y-1'
											: 'bg-slate-700/50 cursor-not-allowed opacity-50'
									}`}>
									⚖️ Compare Proposals
								</button>
							</div>
						</div>

						{selectedRfp.proposals &&
						selectedRfp.proposals.length > 0 ? (
							<div className="space-y-4 mb-8">
								{selectedRfp.proposals.map((proposal, idx) => (
									<div
										key={idx}
										className="p-6 bg-slate-800 rounded-xl border border-slate-700 hover:shadow-lg hover:shadow-emerald-500/20 transition-all">
										<div className="flex items-start justify-between mb-3">
											<h3 className="text-xl font-bold text-slate-100">
												{proposal.vendorName}
											</h3>
											<div className="flex items-center gap-4 text-sm">
												<span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full font-mono">
													Score: {proposal.aiScore}%
												</span>
												<span className="font-mono text-emerald-400 font-bold">
													{
														proposal.parsed.pricing
															.total
													}
												</span>
											</div>
										</div>
										<p className="text-slate-300 mb-3">
											{proposal.parsed.summary}
										</p>
										<div className="flex flex-wrap gap-2 text-sm text-slate-400">
											{proposal.parsed.terms.map(
												(term, tIdx) => (
													<span
														key={tIdx}
														className="px-2 py-1 bg-slate-700 rounded-md">
														{term}
													</span>
												)
											)}
										</div>
									</div>
								))}
							</div>
						) : (
							<div className="text-center py-12 text-slate-400">
								<p className="text-lg mb-2">
									No proposals received yet
								</p>
								<p className="text-sm">
									Vendors will reply here after RFP is sent
								</p>
							</div>
						)}

						{/* AI Comparison Result */}
						{comparisonResult && (
							<div className="p-8 bg-gradient-to-r from-indigo-900/80 to-purple-900/80 rounded-2xl border border-indigo-500/30 shadow-2xl shadow-indigo-500/20">
								<h3 className="text-2xl font-black text-indigo-100 mb-4 flex items-center gap-3">
									🎯 AI Recommendation
								</h3>
								<p className="text-xl text-indigo-200 mb-6 font-medium">
									{comparisonResult.summary}
								</p>

								<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
									{comparisonResult.details.map(
										(detail, idx) => (
											<div
												key={idx}
												className="p-4 bg-indigo-800/50 rounded-xl border border-indigo-500/30">
												<div className="font-bold text-indigo-200 mb-1">
													{detail.vendor}
												</div>
												<div className="text-indigo-300 text-sm space-y-1">
													<div>
														Score:{' '}
														<span className="font-mono text-indigo-100">
															{detail.score}%
														</span>
													</div>
													<div>
														Price:{' '}
														<span className="font-mono text-emerald-300">
															{detail.price}
														</span>
													</div>
													<div>
														Terms:{' '}
														<span className="font-mono">
															{detail.terms}
														</span>
													</div>
												</div>
											</div>
										)
									)}
								</div>
							</div>
						)}
					</div>
				</div>
			</div>
		);
	}

	// Table View
	return (
		<div className="min-h-screen bg-slate-900/90 p-6">
			<div className="max-w-7xl mx-auto">
				<div className="flex items-center justify-between mb-8">
					<h1 className="text-4xl font-black bg-gradient-to-r from-slate-100 to-indigo-200 bg-clip-text text-transparent tracking-tight">
						RFPs History
					</h1>
					<button className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-3 text-white font-bold shadow-lg hover:shadow-indigo-500/50 hover:-translate-y-1 transition-all">
						+ New RFP
					</button>
				</div>

				<div className="bg-slate-900/50 rounded-3xl border border-slate-800/50 shadow-2xl backdrop-blur-xl overflow-hidden">
					<table className="w-full">
						<thead>
							<tr className="bg-slate-800/50 border-b border-slate-700">
								<th className="p-6 text-left font-semibold text-slate-300 uppercase tracking-wider text-sm">
									Title
								</th>
								<th className="p-6 text-left font-semibold text-slate-300 uppercase tracking-wider text-sm">
									Budget
								</th>
								<th className="p-6 text-left font-semibold text-slate-300 uppercase tracking-wider text-sm">
									Status
								</th>
								<th className="p-6 text-left font-semibold text-slate-300 uppercase tracking-wider text-sm">
									Created
								</th>
								<th className="p-6 text-left font-semibold text-slate-300 uppercase tracking-wider text-sm">
									Proposals
								</th>
							</tr>
						</thead>
						<tbody>
							{rfps.map((rfp) => (
								<tr
									key={rfp.id}
									className="border-b border-slate-700 hover:bg-slate-800/70 transition-all cursor-pointer group"
									onClick={() => handleRowClick(rfp)}>
									<td className="p-6 group-hover:text-indigo-300">
										<div className="font-bold text-slate-200 group-hover:underline">
											{rfp.title}
										</div>
										<div className="text-sm text-slate-500 mt-1">
											{rfp.description}
										</div>
									</td>
									<td className="p-6 font-mono text-emerald-400 font-bold">
										{rfp.budget}
									</td>
									<td className="p-6">
										<StatusBadge status={rfp.status} />
									</td>
									<td className="p-6 font-mono text-slate-400">
										{rfp.created}
									</td>
									<td className="p-6">
										<span className="inline-flex items-center gap-1 bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-sm font-mono">
											{rfp.proposalsReceived}
										</span>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	);
}
