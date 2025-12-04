import React, { useState } from "react";
import Landing from "./components/Landing";

function App() {
  const [mode, setMode] = useState("landing"); // 'landing' | 'app'

  if (mode === "landing") {
    return <Landing onGetStarted={() => setMode("app")} />;
  }

  // Temporary placeholder for the main app until we build layout
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center">
      <div className="space-y-2 text-center">
        <p className="text-sm text-slate-200 font-medium">
          AI RFP Manager Workspace
        </p>
        <p className="text-xs text-slate-400">
          Next: add layout with tabs for RFPs, Vendors, Proposals, Comparison.
        </p>
        <button
          onClick={() => setMode("landing")}
          className="mt-3 rounded-md border border-slate-700 px-3 py-1.5 text-[11px] text-slate-200 hover:border-slate-500"
        >
          Back to landing
        </button>
      </div>
    </div>
  );
}

export default App;
