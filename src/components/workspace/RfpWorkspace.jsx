import React, { useState } from "react";
import InputArea from "./rfp/InputArea";
import RfpDetails from "./rfp/RfpDetails";
import VendorsSection from "./rfp/VendorsSection";
import ProposalsSection from "./rfp/ProposalsSection";

export default function RfpWorkspace() {
  const [inputText, setInputText] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [rfpData, setRfpData] = useState(null);
  const [step, setStep] = useState("input");

  const cloudHostingRfp = {
    title: "Cloud Hosting Services for E-commerce Platform",
    status: "draft",
    budget: "4000 USD",
    deliveryTimeline: "1 year contract term",
    paymentTerms: "Not specified",
    warranty: "Not specified",
    items: [
      { name: "Cloud Hosting Services – Auto-scaling, 99.9% uptime, 24/7 support", quantity: 1, unitPrice: "TBD" }
    ],
    vendors: [
      { id: 1, name: "Nishant", email: "ncp1435@gmail.com" },
      { id: 2, name: "Alpha Tech Supplies", email: "sales@alphatech.example.com" },
      { id: 3, name: "Delta Systems", email: "procure@deltasystems.example.com" },
      { id: 4, name: "Omega Office Products", email: "contact@omegaoffice.example.com" }
    ],
    proposals: []
  };

const handleGenerateRfp = () => {
  setIsGenerating(true);
  setStep("generating");
  
  setTimeout(() => {
    setRfpData(cloudHostingRfp);
    setStep("preview");
    setIsGenerating(false);
    // Do NOT clear inputText here! Keep the prompt visible after submit
  }, 2000);
};

const handleNewRfp = () => {
  setInputText("");   // Clear ONLY when user clicks New RFP
  setRfpData(null);
  setStep("input");
};

  return (
<div className="flex w-full flex-col gap-6 p-4 md:p-8 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-slate-100 to-indigo-200 bg-clip-text text-transparent tracking-tight">
            Create RFP
          </h1>
          <p className="text-md text-slate-400 font-medium">Describe your procurement needs in natural language</p>
        </div>
        {rfpData && (
          <button
            onClick={handleNewRfp}
            className="rounded-lg bg-slate-800 px-4 py-1.5 text-sm font-semibold text-slate-200 hover:bg-slate-700 transition-colors"
          >
            + New RFP
          </button>
        )}
      </div>

      {/* Prompt */}
       <div className="w-full max-w-full">
        <InputArea
          inputText={inputText}
          onInputChange={setInputText}
          onGenerate={handleGenerateRfp}
          isGenerating={isGenerating}
          step={step}
        />
      </div>

      {/* Details scrollable */}
      {step === "preview" && rfpData && (
        <div className="flex flex-col gap-6 max-w-full">
          <RfpDetails rfpData={rfpData} />
          <VendorsSection vendors={rfpData.vendors} />
          <ProposalsSection proposals={rfpData.proposals} />
        </div>
      )}
    </div>
  );
}
