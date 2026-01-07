"use client";

import { useEffect, useState } from "react";
import VotingHeader from "@/components/VotingHeader";
import VotingFooter from "@/components/VotingFooter";
import {
  CheckCircle2,
  ExternalLink,
  Share2,
  ArrowRight,
  Copy,
  Check,
} from "lucide-react";

export default function VoteSuccessPage({ params }) {
  const [txHash, setTxHash] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Mock transaction hash
    const hash =
      "0x" +
      Array(64)
        .fill(0)
        .map(() => Math.floor(Math.random() * 16).toString(16))
        .join("");
    setTxHash(hash);
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(txHash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#F9FAFB] dark:from-[#0A0B0D] dark:to-[#111827]">
      <VotingHeader />

      <div className="pt-24 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Success Animation */}
          <div className="text-center mb-12">
            <div className="relative inline-block mb-6">
              {/* Success rings animation */}
              <div className="absolute inset-0 rounded-full bg-[#10B981] opacity-20 animate-ping"></div>
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center shadow-2xl shadow-[#10B981]/40">
                <CheckCircle2
                  size={56}
                  className="text-white"
                  strokeWidth={2.5}
                />
              </div>
            </div>

            <h1
              className="font-bold text-[clamp(2rem,6vw,3.5rem)] leading-[1.1] text-[#0A0B0D] dark:text-white mb-4"
              style={{
                fontFamily: "Plus Jakarta Sans, sans-serif",
                letterSpacing: "-0.5px",
              }}
            >
              Vote Submitted Successfully!
            </h1>
            <p
              className="text-[18px] text-[#6B7280] dark:text-[#9CA3AF] max-w-2xl mx-auto"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Your anonymous vote has been recorded on the blockchain
            </p>
          </div>

          {/* Transaction Details */}
          <div className="bg-white dark:bg-[#1F2937] border border-[#E5E7EB] dark:border-[#374151] rounded-xl p-8 mb-8">
            <h2
              className="font-bold text-[20px] text-[#0A0B0D] dark:text-white mb-6"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Transaction Details
            </h2>

            <div className="space-y-4">
              <div>
                <label
                  className="block text-[13px] text-[#6B7280] dark:text-[#9CA3AF] mb-2 font-medium"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  Transaction Hash
                </label>
                <div className="flex items-center gap-3 bg-[#F9FAFB] dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#374151] rounded-lg p-4">
                  <code className="flex-1 text-[14px] font-mono text-[#0A0B0D] dark:text-white overflow-x-auto">
                    {txHash}
                  </code>
                  <button
                    onClick={copyToClipboard}
                    className="flex-shrink-0 w-9 h-9 rounded-lg bg-white dark:bg-[#1F2937] border border-[#E5E7EB] dark:border-[#374151] hover:border-[#3B82F6] dark:hover:border-[#3B82F6] flex items-center justify-center transition-all"
                  >
                    {copied ? (
                      <Check size={18} className="text-[#10B981]" />
                    ) : (
                      <Copy size={18} className="text-[#6B7280]" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex gap-3">
                <a
                  href={`https://sepolia.etherscan.io/tx/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-white dark:bg-[#374151] text-[#0A0B0D] dark:text-white border border-[#E5E7EB] dark:border-[#4B5563] hover:border-[#3B82F6] dark:hover:border-[#3B82F6] font-semibold text-[14px] px-5 py-3 rounded-lg transition-all flex items-center justify-center gap-2"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  View on Etherscan
                  <ExternalLink size={16} />
                </a>

                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: "I just voted anonymously!",
                        text: "Check out my zero-knowledge proof vote transaction",
                        url: `https://sepolia.etherscan.io/tx/${txHash}`,
                      });
                    }
                  }}
                  className="flex-1 bg-white dark:bg-[#374151] text-[#0A0B0D] dark:text-white border border-[#E5E7EB] dark:border-[#4B5563] hover:border-[#3B82F6] dark:hover:border-[#3B82F6] font-semibold text-[14px] px-5 py-3 rounded-lg transition-all flex items-center justify-center gap-2"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  Share
                  <Share2 size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* What Happened */}
          <div className="bg-gradient-to-r from-[#EFF6FF] to-[#DBEAFE] dark:from-[#1E3A8A] dark:to-[#1E40AF] border border-[#BFDBFE] dark:border-[#3B82F6] rounded-xl p-8 mb-8">
            <h3
              className="font-bold text-[18px] text-[#1E40AF] dark:text-[#DBEAFE] mb-4"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              What just happened?
            </h3>

            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2
                  size={20}
                  className="text-[#3B82F6] dark:text-[#93C5FD] mt-0.5 flex-shrink-0"
                />
                <span
                  className="text-[14px] text-[#1E40AF] dark:text-[#DBEAFE]"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  Your vote was encrypted and submitted through a relayer to
                  hide your wallet address
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2
                  size={20}
                  className="text-[#3B82F6] dark:text-[#93C5FD] mt-0.5 flex-shrink-0"
                />
                <span
                  className="text-[14px] text-[#1E40AF] dark:text-[#DBEAFE]"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  A zero-knowledge proof verified you're eligible without
                  revealing your identity
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2
                  size={20}
                  className="text-[#3B82F6] dark:text-[#93C5FD] mt-0.5 flex-shrink-0"
                />
                <span
                  className="text-[14px] text-[#1E40AF] dark:text-[#DBEAFE]"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  A nullifier hash prevents you from voting again while keeping
                  your identity private
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2
                  size={20}
                  className="text-[#3B82F6] dark:text-[#93C5FD] mt-0.5 flex-shrink-0"
                />
                <span
                  className="text-[14px] text-[#1E40AF] dark:text-[#DBEAFE]"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  Your vote is now permanently recorded on the blockchain and
                  will be counted in the results
                </span>
              </li>
            </ul>
          </div>

          {/* Next Steps */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/elections"
              className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] hover:from-[#2563EB] hover:to-[#7C3AED] text-white font-semibold text-[15px] px-8 py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center gap-2"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              View Other Elections
              <ArrowRight size={18} />
            </a>

            <a
              href={`/results/${params.id}`}
              className="bg-white dark:bg-[#1F2937] text-[#0A0B0D] dark:text-white border border-[#E5E7EB] dark:border-[#374151] hover:border-[#3B82F6] dark:hover:border-[#3B82F6] font-semibold text-[15px] px-8 py-3 rounded-lg transition-all flex items-center gap-2"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              View Results
            </a>
          </div>

          {/* Privacy Note */}
          <div className="mt-8 text-center">
            <p
              className="text-[13px] text-[#9CA3AF]"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              🔒 Your vote is private and cannot be traced back to you
            </p>
          </div>
        </div>
      </div>

      <VotingFooter />
    </div>
  );
}
