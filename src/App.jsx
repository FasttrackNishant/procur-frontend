import React, { useState } from 'react';
import Landing from './components/Landing';
import AppLayout from './components/AppLayout';
import RfpWorkspace from './components/workspace/RfpWorkspace';

function PlaceholderContent({ title, description, icon }) {
	return (
		<div className="flex h-full flex-col items-center justify-center text-center">
			<div className="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-indigo-500/20 text-3xl">
				{icon}
			</div>
			<div className="max-w-md space-y-4">
				<h2 className="text-4xl font-black text-slate-100 tracking-tight">
					{title}
				</h2>
				<p className="text-xl text-slate-400 leading-relaxed">
					{description}
				</p>
				<div className="rounded-2xl bg-slate-900/50 p-6 text-sm text-slate-500 font-mono border border-slate-800/50">
					Coming next: Detailed UI for {title.toLowerCase()}
				</div>
			</div>
		</div>
	);
}

function App() {
	const [mode, setMode] = useState('landing'); // 'landing' | 'app'
	const [activeTab, setActiveTab] = useState('rfps');

	if (mode === 'landing') {
		return <Landing onGetStarted={() => setMode('app')} />;
	}

	let content = null;
	switch (activeTab) {
		case 'rfps':
			content = <RfpWorkspace />;
			break;

		case 'vendors':
			content = (
				<PlaceholderContent
					title="Vendor Management"
					description="Manage your vendor master data and select vendors for RFPs"
					icon="👥"
				/>
			);
			break;
		case 'proposals':
			content = (
				<PlaceholderContent
					title="Proposals Inbox"
					description="View AI-parsed vendor responses and proposals"
					icon="📧"
				/>
			);
			break;
		case 'comparison':
			content = (
				<PlaceholderContent
					title="Proposal Comparison"
					description="Compare proposals side-by-side with AI recommendations"
					icon="⚖️"
				/>
			);
			break;
		default:
			content = (
				<PlaceholderContent
					title="Welcome"
					description="Select a tab to get started"
					icon="🚀"
				/>
			);
	}

	return (
		<AppLayout activeTab={activeTab} onTabChange={setActiveTab}>
			{content}
		</AppLayout>
	);
}

export default App;
