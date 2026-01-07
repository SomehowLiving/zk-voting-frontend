"use client";

import { useEffect, useState } from "react";
import VotingHeader from "@/components/VotingHeader";
import VotingFooter from "@/components/VotingFooter";
import { Trophy, Users, TrendingUp, Award, ExternalLink } from "lucide-react";

export default function ResultsPage({ params }) {
  const [election, setElection] = useState(null);
  const [results, setResults] = useState([]);
  const [totalVotes, setTotalVotes] = useState(0);

  useEffect(() => {
    // Mock election data
    setElection({
      id: params.id,
      name: "Student Council President 2026",
      description: "Annual election for student council president position",
      endTime: new Date("2026-01-20T17:00:00"),
      status: "ended",
      totalVoters: 1250,
    });

    // Mock results
    const mockResults = [
      { candidate: "Alex Chen", votes: 542, percentage: 48.6 },
      { candidate: "Jordan Smith", votes: 398, percentage: 35.7 },
      { candidate: "Taylor Rodriguez", votes: 175, percentage: 15.7 },
    ];

    setResults(mockResults);
    setTotalVotes(mockResults.reduce((sum, r) => sum + r.votes, 0));
  }, [params.id]);

  const winner = results[0];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#F9FAFB] dark:from-[#0A0B0D] dark:to-[#111827]">
      <VotingHeader />

      <div className="pt-24 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#F59E0B] to-[#D97706] flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#F59E0B]/30">
              <Trophy size={40} className="text-white" strokeWidth={2.5} />
            </div>
            <h1
              className="font-bold text-[clamp(2rem,6vw,3.5rem)] leading-[1.1] text-[#0A0B0D] dark:text-white mb-4"
              style={{
                fontFamily: "Plus Jakarta Sans, sans-serif",
                letterSpacing: "-0.5px",
              }}
            >
              Election Results
            </h1>
            <p
              className="text-[18px] text-[#6B7280] dark:text-[#9CA3AF] max-w-2xl mx-auto mb-2"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              {election?.name}
            </p>
            <p
              className="text-[14px] text-[#9CA3AF]"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Ended on {election?.endTime.toLocaleDateString()}
            </p>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white dark:bg-[#1F2937] border border-[#E5E7EB] dark:border-[#374151] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] dark:bg-[#1E3A8A] flex items-center justify-center">
                  <Users size={20} className="text-[#3B82F6]" />
                </div>
                <span
                  className="text-[13px] text-[#9CA3AF] font-medium"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  Total Votes
                </span>
              </div>
              <p
                className="text-[32px] font-bold text-[#0A0B0D] dark:text-white"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                {totalVotes.toLocaleString()}
              </p>
            </div>

            <div className="bg-white dark:bg-[#1F2937] border border-[#E5E7EB] dark:border-[#374151] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#F0FDF4] dark:bg-[#065F46] flex items-center justify-center">
                  <TrendingUp size={20} className="text-[#10B981]" />
                </div>
                <span
                  className="text-[13px] text-[#9CA3AF] font-medium"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  Turnout
                </span>
              </div>
              <p
                className="text-[32px] font-bold text-[#0A0B0D] dark:text-white"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                {Math.round((totalVotes / election?.totalVoters) * 100)}%
              </p>
            </div>

            <div className="bg-white dark:bg-[#1F2937] border border-[#E5E7EB] dark:border-[#374151] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#FEF3C7] dark:bg-[#78350F] flex items-center justify-center">
                  <Award size={20} className="text-[#F59E0B]" />
                </div>
                <span
                  className="text-[13px] text-[#9CA3AF] font-medium"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  Candidates
                </span>
              </div>
              <p
                className="text-[32px] font-bold text-[#0A0B0D] dark:text-white"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                {results.length}
              </p>
            </div>
          </div>

          {/* Winner Announcement */}
          {winner && (
            <div className="bg-gradient-to-r from-[#FEF3C7] to-[#FDE68A] dark:from-[#78350F] dark:to-[#92400E] border-2 border-[#F59E0B] rounded-xl p-8 mb-8">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#F59E0B] to-[#D97706] flex items-center justify-center flex-shrink-0">
                  <Trophy size={32} className="text-white" strokeWidth={2.5} />
                </div>

                <div className="flex-1 text-center md:text-left">
                  <p
                    className="text-[14px] text-[#92400E] dark:text-[#FDE68A] font-semibold mb-1 uppercase tracking-wide"
                    style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                  >
                    Winner
                  </p>
                  <h2
                    className="font-bold text-[28px] text-[#92400E] dark:text-white mb-2"
                    style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                  >
                    {winner.candidate}
                  </h2>
                  <p
                    className="text-[16px] text-[#92400E] dark:text-[#FDE68A] font-semibold"
                    style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                  >
                    {winner.votes.toLocaleString()} votes ({winner.percentage}%)
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Results Breakdown */}
          <div className="bg-white dark:bg-[#1F2937] border border-[#E5E7EB] dark:border-[#374151] rounded-xl p-8 mb-8">
            <h2
              className="font-bold text-[24px] text-[#0A0B0D] dark:text-white mb-6"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Vote Distribution
            </h2>

            <div className="space-y-6">
              {results.map((result, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span
                        className="text-[18px] font-semibold text-[#0A0B0D] dark:text-white"
                        style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                      >
                        {result.candidate}
                      </span>
                      {index === 0 && (
                        <span className="px-2 py-1 rounded-full bg-[#FEF3C7] dark:bg-[#78350F] text-[#92400E] dark:text-[#FDE68A] text-[11px] font-bold uppercase tracking-wide">
                          Winner
                        </span>
                      )}
                    </div>
                    <div className="text-right">
                      <p
                        className="text-[16px] font-bold text-[#0A0B0D] dark:text-white"
                        style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                      >
                        {result.votes.toLocaleString()}
                      </p>
                      <p
                        className="text-[13px] text-[#9CA3AF]"
                        style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                      >
                        {result.percentage}%
                      </p>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="h-3 bg-[#F3F4F6] dark:bg-[#374151] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${
                        index === 0
                          ? "bg-gradient-to-r from-[#F59E0B] to-[#D97706]"
                          : index === 1
                            ? "bg-gradient-to-r from-[#3B82F6] to-[#2563EB]"
                            : "bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED]"
                      }`}
                      style={{ width: `${result.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verification */}
          <div className="bg-gradient-to-r from-[#EFF6FF] to-[#DBEAFE] dark:from-[#1E3A8A] dark:to-[#1E40AF] border border-[#BFDBFE] dark:border-[#3B82F6] rounded-xl p-8">
            <h3
              className="font-bold text-[18px] text-[#1E40AF] dark:text-[#DBEAFE] mb-4"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Verifiable Results
            </h3>
            <p
              className="text-[14px] text-[#1E40AF] dark:text-[#DBEAFE] mb-4"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              All votes are cryptographically verified on-chain. You can verify
              the integrity of this election by examining the smart contract
              state.
            </p>
            <a
              href="https://sepolia.etherscan.io"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white dark:bg-[#1E3A8A] text-[#1E40AF] dark:text-[#DBEAFE] border border-[#3B82F6] hover:bg-[#3B82F6] hover:text-white dark:hover:bg-[#3B82F6] font-semibold text-[14px] px-5 py-2.5 rounded-lg transition-all"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              View on Blockchain
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </div>

      <VotingFooter />
    </div>
  );
}
