"use client";

import { useEffect, useState } from "react";
import VotingHeader from "@/components/VotingHeader";
import VotingFooter from "@/components/VotingFooter";
import { ShieldCheck, Loader2, Check, Zap, Lock, Binary } from "lucide-react";

export default function ProofGenerationPage({ params }) {
  const [proofStage, setProofStage] = useState(0);
  const [progress, setProgress] = useState(0);

  const stages = [
    { label: "Initializing circuit", icon: Binary, duration: 1000 },
    { label: "Computing witness", icon: Lock, duration: 1500 },
    { label: "Generating ZK proof", icon: ShieldCheck, duration: 2000 },
    { label: "Verifying proof", icon: Zap, duration: 1200 },
  ];

  useEffect(() => {
    let interval;
    let stageTimeout;

    const startProofGeneration = () => {
      // Simulate proof generation with progress
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 1;
        });
      }, 50);

      // Move through stages
      stages.forEach((stage, index) => {
        const totalPreviousDuration = stages
          .slice(0, index)
          .reduce((sum, s) => sum + s.duration, 0);
        setTimeout(() => {
          setProofStage(index);
        }, totalPreviousDuration);
      });

      // Navigate to submit page when done
      const totalDuration = stages.reduce((sum, s) => sum + s.duration, 0);
      stageTimeout = setTimeout(() => {
        window.location.href = `/vote/${params.id}/submit`;
      }, totalDuration + 500);
    };

    startProofGeneration();

    return () => {
      clearInterval(interval);
      clearTimeout(stageTimeout);
    };
  }, [params.id]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#F9FAFB] dark:from-[#0A0B0D] dark:to-[#111827]">
      <VotingHeader />

      <div className="pt-24 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="relative inline-block mb-6">
              {/* Animated pulsing ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] opacity-20 animate-pulse"></div>
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center relative">
                <Loader2 size={48} className="text-white animate-spin" />
              </div>
            </div>

            <h1
              className="font-bold text-[clamp(1.75rem,5vw,2.75rem)] leading-[1.1] text-[#0A0B0D] dark:text-white mb-4"
              style={{
                fontFamily: "Plus Jakarta Sans, sans-serif",
                letterSpacing: "-0.5px",
              }}
            >
              Generating Zero-Knowledge Proof
            </h1>
            <p
              className="text-[16px] text-[#6B7280] dark:text-[#9CA3AF] max-w-2xl mx-auto"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Creating cryptographic proof that you're eligible to vote without
              revealing your identity
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-3">
              <span
                className="text-[14px] font-semibold text-[#6B7280] dark:text-[#9CA3AF]"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                Progress
              </span>
              <span
                className="text-[14px] font-bold text-[#3B82F6]"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                {progress}%
              </span>
            </div>
            <div className="h-3 bg-[#E5E7EB] dark:bg-[#374151] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] transition-all duration-300 ease-out rounded-full"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Stages */}
          <div className="space-y-4">
            {stages.map((stage, index) => {
              const isActive = proofStage === index;
              const isCompleted = proofStage > index;

              return (
                <div
                  key={index}
                  className={`bg-white dark:bg-[#1F2937] border-2 rounded-xl p-6 transition-all duration-300 ${
                    isActive
                      ? "border-[#3B82F6] shadow-lg shadow-[#3B82F6]/20"
                      : isCompleted
                        ? "border-[#10B981]"
                        : "border-[#E5E7EB] dark:border-[#374151]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                        isActive
                          ? "bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6]"
                          : isCompleted
                            ? "bg-[#10B981]"
                            : "bg-[#F3F4F6] dark:bg-[#374151]"
                      }`}
                    >
                      {isCompleted ? (
                        <Check size={24} className="text-white" />
                      ) : isActive ? (
                        <Loader2
                          size={24}
                          className="text-white animate-spin"
                        />
                      ) : (
                        <stage.icon
                          size={24}
                          className="text-[#9CA3AF] dark:text-[#6B7280]"
                        />
                      )}
                    </div>

                    <div className="flex-1">
                      <p
                        className={`font-semibold text-[16px] ${
                          isActive || isCompleted
                            ? "text-[#0A0B0D] dark:text-white"
                            : "text-[#9CA3AF]"
                        }`}
                        style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                      >
                        {stage.label}
                      </p>
                      {isActive && (
                        <p
                          className="text-[13px] text-[#3B82F6] mt-1"
                          style={{
                            fontFamily: "Plus Jakarta Sans, sans-serif",
                          }}
                        >
                          In progress...
                        </p>
                      )}
                      {isCompleted && (
                        <p
                          className="text-[13px] text-[#10B981] mt-1"
                          style={{
                            fontFamily: "Plus Jakarta Sans, sans-serif",
                          }}
                        >
                          Completed
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Technical Details */}
          <div className="mt-12 bg-[#F9FAFB] dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#374151] rounded-xl p-6">
            <h3
              className="font-semibold text-[14px] text-[#0A0B0D] dark:text-white mb-3"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              What's happening?
            </h3>
            <ul className="space-y-2 text-[13px] text-[#6B7280] dark:text-[#9CA3AF]">
              <li className="flex items-start gap-2">
                <span className="text-[#3B82F6] mt-1">•</span>
                <span>
                  Your browser is computing a cryptographic proof locally
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#3B82F6] mt-1">•</span>
                <span>
                  The proof verifies you're in the voter group without revealing
                  your identity
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#3B82F6] mt-1">•</span>
                <span>No personal information is transmitted</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#3B82F6] mt-1">•</span>
                <span>
                  This process ensures complete voter privacy and integrity
                </span>
              </li>
            </ul>
          </div>

          {/* Warning */}
          <div className="mt-6 text-center">
            <p
              className="text-[13px] text-[#9CA3AF]"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              ⚠️ Please don't close this window during proof generation
            </p>
          </div>
        </div>
      </div>

      <VotingFooter />
    </div>
  );
}
