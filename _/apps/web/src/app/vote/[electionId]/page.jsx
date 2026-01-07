"use client";

import { useState, useEffect } from "react";
import VotingHeader from "@/components/VotingHeader";
import VotingFooter from "@/components/VotingFooter";
import {
  Check,
  Lock,
  ShieldCheck,
  Radio,
  ArrowRight,
  Loader2,
  Info,
} from "lucide-react";

export default function VotingPage({ params }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [identity, setIdentity] = useState(null);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [generating, setGenerating] = useState(false);
  const [election, setElection] = useState(null);

  useEffect(() => {
    // Mock data
    setElection({
      id: params.electionId,
      name: "Student Council President 2026",
    });

    setCandidates([
      { id: "c1", name: "Alex Chen" },
      { id: "c2", name: "Jordan Smith" },
      { id: "c3", name: "Taylor Rodriguez" },
    ]);
  }, [params.electionId]);

  const generateIdentity = () => {
    setGenerating(true);
    // Simulate identity generation
    setTimeout(() => {
      const mockIdentity = {
        commitment:
          "0x" +
          Array(64)
            .fill(0)
            .map(() => Math.floor(Math.random() * 16).toString(16))
            .join(""),
        nullifier:
          "0x" +
          Array(64)
            .fill(0)
            .map(() => Math.floor(Math.random() * 16).toString(16))
            .join(""),
        trapdoor:
          "0x" +
          Array(64)
            .fill(0)
            .map(() => Math.floor(Math.random() * 16).toString(16))
            .join(""),
      };
      setIdentity(mockIdentity);
      setGenerating(false);
      setCurrentStep(2);
    }, 1500);
  };

  const proceedToProof = () => {
    if (selectedCandidate) {
      // Store selection in localStorage
      localStorage.setItem("selectedCandidate", selectedCandidate);
      localStorage.setItem("voterIdentity", JSON.stringify(identity));
      window.location.href = `/vote/${params.electionId}/proof`;
    }
  };

  const steps = [
    { number: 1, title: "Generate Identity", completed: currentStep > 1 },
    { number: 2, title: "Select Candidate", completed: currentStep > 2 },
    { number: 3, title: "Generate Proof", completed: false },
    { number: 4, title: "Submit Vote", completed: false },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#F9FAFB] dark:from-[#0A0B0D] dark:to-[#111827]">
      <VotingHeader />

      <div className="pt-24 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Progress Steps */}
          <div className="mb-12">
            <div className="flex items-center justify-between max-w-3xl mx-auto">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                        step.completed
                          ? "bg-[#10B981] border-[#10B981]"
                          : currentStep === step.number
                          ? "border-[#3B82F6] bg-[#3B82F6]"
                          : "border-[#D1D5DB] bg-white dark:bg-[#1F2937]"
                      }`}
                    >
                      {step.completed ? (
                        <Check size={20} className="text-white" />
                      ) : (
                        <span
                          className={`text-[14px] font-bold ${
                            currentStep === step.number
                              ? "text-white"
                              : "text-[#9CA3AF]"
                          }`}
                        >
                          {step.number}
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-[12px] mt-2 text-center ${
                        currentStep === step.number
                          ? "text-[#0A0B0D] dark:text-white font-semibold"
                          : "text-[#9CA3AF]"
                      }`}
                      style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                    >
                      {step.title}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`h-[2px] flex-1 mx-2 ${
                        step.completed
                          ? "bg-[#10B981]"
                          : "bg-[#E5E7EB] dark:bg-[#374151]"
                      }`}
                    ></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="bg-white dark:bg-[#1F2937] border border-[#E5E7EB] dark:border-[#374151] rounded-xl p-8 md:p-10">
            {/* Step 1: Generate Identity */}
            {currentStep === 1 && (
              <div>
                <div className="text-center mb-8">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#3B82F6]/10 to-[#8B5CF6]/10 flex items-center justify-center mx-auto mb-4">
                    <Lock size={32} className="text-[#3B82F6]" />
                  </div>
                  <h2
                    className="font-bold text-[28px] text-[#0A0B0D] dark:text-white mb-3"
                    style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                  >
                    Generate Anonymous Identity
                  </h2>
                  <p
                    className="text-[15px] text-[#6B7280] dark:text-[#9CA3AF] max-w-2xl mx-auto"
                    style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                  >
                    Your anonymous identity is created locally using
                    cryptographic secrets. This identity commitment will be used
                    to prove you're eligible to vote without revealing who you
                    are.
                  </p>
                </div>

                {/* Info Box */}
                <div className="bg-[#EFF6FF] dark:bg-[#1E3A8A] border border-[#BFDBFE] dark:border-[#3B82F6] rounded-lg p-6 mb-8">
                  <div className="flex items-start gap-3">
                    <Info
                      size={20}
                      className="text-[#3B82F6] dark:text-[#93C5FD] mt-0.5 flex-shrink-0"
                    />
                    <div>
                      <h3 className="font-semibold text-[15px] text-[#1E40AF] dark:text-[#DBEAFE] mb-2">
                        Your identity never leaves this device
                      </h3>
                      <ul className="text-[14px] text-[#3B82F6] dark:text-[#93C5FD] space-y-1">
                        <li>• Generated using secure random values</li>
                        <li>• Stored locally in your browser</li>
                        <li>• Never transmitted to any server</li>
                        <li>• Used only to create zero-knowledge proofs</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <button
                    onClick={generateIdentity}
                    disabled={generating}
                    className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] hover:from-[#2563EB] hover:to-[#7C3AED] text-white font-semibold text-[15px] px-10 py-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                  >
                    {generating ? (
                      <>
                        <Loader2 size={20} className="animate-spin" />
                        Generating Identity...
                      </>
                    ) : (
                      <>
                        Generate Identity
                        <ArrowRight size={20} />
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Select Candidate */}
            {currentStep === 2 && (
              <div>
                <div className="text-center mb-8">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#3B82F6]/10 to-[#8B5CF6]/10 flex items-center justify-center mx-auto mb-4">
                    <Radio size={32} className="text-[#3B82F6]" />
                  </div>
                  <h2
                    className="font-bold text-[28px] text-[#0A0B0D] dark:text-white mb-3"
                    style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                  >
                    Select Your Candidate
                  </h2>
                  <p
                    className="text-[15px] text-[#6B7280] dark:text-[#9CA3AF] max-w-2xl mx-auto"
                    style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                  >
                    Choose the candidate you wish to vote for. Your selection
                    will be encrypted and included in the zero-knowledge proof.
                  </p>
                </div>

                <div className="space-y-4 mb-8">
                  {candidates.map((candidate) => (
                    <button
                      key={candidate.id}
                      onClick={() => setSelectedCandidate(candidate.id)}
                      className={`w-full text-left p-6 rounded-xl border-2 transition-all ${
                        selectedCandidate === candidate.id
                          ? "border-[#3B82F6] bg-[#EFF6FF] dark:bg-[#1E3A8A]"
                          : "border-[#E5E7EB] dark:border-[#374151] hover:border-[#3B82F6] dark:hover:border-[#3B82F6]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[18px] text-[#0A0B0D] dark:text-white">
                          {candidate.name}
                        </span>
                        {selectedCandidate === candidate.id && (
                          <Check size={24} className="text-[#3B82F6]" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="flex justify-center">
                  <button
                    onClick={proceedToProof}
                    disabled={!selectedCandidate}
                    className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] hover:from-[#2563EB] hover:to-[#7C3AED] text-white font-semibold text-[15px] px-10 py-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                  >
                    Continue to Proof Generation
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <VotingFooter />
    </div>
  );
}