"use client";

import { useEffect, useState } from "react";
import VotingHeader from "@/components/VotingHeader";
import VotingFooter from "@/components/VotingFooter";
import {
  Send,
  ShieldCheck,
  Eye,
  Lock,
  Loader2,
  ArrowRight,
  Info,
} from "lucide-react";

export default function VoteSubmitPage({ params }) {
  const [submitting, setSubmitting] = useState(false);
  const [proofData, setProofData] = useState(null);
  const [relayerInfo, setRelayerInfo] = useState(null);

  useEffect(() => {
    // Mock proof data
    setProofData({
      proof:
        "0x" +
        Array(256)
          .fill(0)
          .map(() => Math.floor(Math.random() * 16).toString(16))
          .join(""),
      publicSignals: ["0x1a2b3c4d...", "0x5e6f7g8h..."],
    });

    // Mock relayer info
    setRelayerInfo({
      address: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb5",
      fee: "0.001 ETH",
      network: "Sepolia Testnet",
    });
  }, []);

  const handleSubmit = async () => {
    setSubmitting(true);
    // Simulate transaction submission
    setTimeout(() => {
      window.location.href = `/vote/${params.id}/success`;
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#F9FAFB] dark:from-[#0A0B0D] dark:to-[#111827]">
      <VotingHeader />

      <div className="pt-24 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#10B981]/30">
              <ShieldCheck size={40} className="text-white" strokeWidth={2.5} />
            </div>
            <h1
              className="font-bold text-[clamp(1.75rem,5vw,2.75rem)] leading-[1.1] text-[#0A0B0D] dark:text-white mb-4"
              style={{
                fontFamily: "Plus Jakarta Sans, sans-serif",
                letterSpacing: "-0.5px",
              }}
            >
              Review and Submit Vote
            </h1>
            <p
              className="text-[16px] text-[#6B7280] dark:text-[#9CA3AF] max-w-2xl mx-auto"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Your zero-knowledge proof has been generated. Review the details
              and submit your anonymous vote to the blockchain.
            </p>
          </div>

          {/* Proof Verification Status */}
          <div className="bg-gradient-to-r from-[#D1FAE5] to-[#A7F3D0] dark:from-[#065F46] dark:to-[#047857] border border-[#6EE7B7] dark:border-[#10B981] rounded-xl p-6 mb-8">
            <div className="flex items-center gap-3">
              <ShieldCheck
                size={24}
                className="text-[#065F46] dark:text-[#D1FAE5] flex-shrink-0"
              />
              <div>
                <h3
                  className="font-bold text-[16px] text-[#065F46] dark:text-[#D1FAE5] mb-1"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  Proof Verified Successfully
                </h3>
                <p
                  className="text-[14px] text-[#065F46] dark:text-[#D1FAE5]"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  Your vote is valid and ready to be submitted anonymously
                </p>
              </div>
            </div>
          </div>

          {/* Vote Summary */}
          <div className="bg-white dark:bg-[#1F2937] border border-[#E5E7EB] dark:border-[#374151] rounded-xl p-8 mb-8">
            <h2
              className="font-bold text-[20px] text-[#0A0B0D] dark:text-white mb-6"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Privacy Guarantees
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] dark:bg-[#1E3A8A] flex items-center justify-center flex-shrink-0">
                  <Eye size={20} className="text-[#3B82F6]" />
                </div>
                <div>
                  <h3
                    className="font-semibold text-[15px] text-[#0A0B0D] dark:text-white mb-1"
                    style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                  >
                    Anonymous Voting
                  </h3>
                  <p
                    className="text-[14px] text-[#6B7280] dark:text-[#9CA3AF]"
                    style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                  >
                    Your identity is cryptographically hidden. No one can link
                    this vote to you.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] dark:bg-[#1E3A8A] flex items-center justify-center flex-shrink-0">
                  <Lock size={20} className="text-[#3B82F6]" />
                </div>
                <div>
                  <h3
                    className="font-semibold text-[15px] text-[#0A0B0D] dark:text-white mb-1"
                    style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                  >
                    Double-Vote Prevention
                  </h3>
                  <p
                    className="text-[14px] text-[#6B7280] dark:text-[#9CA3AF]"
                    style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                  >
                    A unique nullifier prevents voting twice while maintaining
                    privacy.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] dark:bg-[#1E3A8A] flex items-center justify-center flex-shrink-0">
                  <ShieldCheck size={20} className="text-[#3B82F6]" />
                </div>
                <div>
                  <h3
                    className="font-semibold text-[15px] text-[#0A0B0D] dark:text-white mb-1"
                    style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                  >
                    Verifiable Integrity
                  </h3>
                  <p
                    className="text-[14px] text-[#6B7280] dark:text-[#9CA3AF]"
                    style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                  >
                    Anyone can verify your vote was counted without knowing how
                    you voted.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Relayer Information */}
          <div className="bg-white dark:bg-[#1F2937] border border-[#E5E7EB] dark:border-[#374151] rounded-xl p-8 mb-8">
            <h2
              className="font-bold text-[20px] text-[#0A0B0D] dark:text-white mb-6"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Transaction Relayer
            </h2>

            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <span
                  className="text-[14px] text-[#6B7280] dark:text-[#9CA3AF]"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  Relayer Address
                </span>
                <span
                  className="text-[14px] font-mono text-[#0A0B0D] dark:text-white"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  {relayerInfo?.address.slice(0, 10)}...
                  {relayerInfo?.address.slice(-8)}
                </span>
              </div>

              <div className="flex justify-between items-start">
                <span
                  className="text-[14px] text-[#6B7280] dark:text-[#9CA3AF]"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  Network
                </span>
                <span
                  className="text-[14px] font-semibold text-[#0A0B0D] dark:text-white"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  {relayerInfo?.network}
                </span>
              </div>

              <div className="flex justify-between items-start">
                <span
                  className="text-[14px] text-[#6B7280] dark:text-[#9CA3AF]"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  Relayer Fee
                </span>
                <span
                  className="text-[14px] font-semibold text-[#0A0B0D] dark:text-white"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  {relayerInfo?.fee}
                </span>
              </div>
            </div>

            <div className="mt-6 bg-[#EFF6FF] dark:bg-[#1E3A8A] border border-[#BFDBFE] dark:border-[#3B82F6] rounded-lg p-4">
              <div className="flex items-start gap-2">
                <Info
                  size={16}
                  className="text-[#3B82F6] dark:text-[#93C5FD] mt-0.5 flex-shrink-0"
                />
                <p
                  className="text-[13px] text-[#3B82F6] dark:text-[#93C5FD]"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  The relayer submits your vote on your behalf, preventing
                  blockchain analysis from linking the transaction to your
                  wallet.
                </p>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex flex-col items-center gap-4">
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="group bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] hover:from-[#2563EB] hover:to-[#7C3AED] text-white font-semibold text-[16px] px-12 py-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              {submitting ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Submitting Vote...
                </>
              ) : (
                <>
                  <Send size={20} />
                  Submit Anonymous Vote
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </>
              )}
            </button>

            <p
              className="text-[13px] text-[#9CA3AF] text-center max-w-md"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              By submitting, you confirm that you understand this action is
              final and cannot be reversed
            </p>
          </div>
        </div>
      </div>

      <VotingFooter />
    </div>
  );
}
