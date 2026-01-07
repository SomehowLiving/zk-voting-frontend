"use client";

import { useEffect, useState } from "react";
import VotingHeader from "@/components/VotingHeader";
import VotingFooter from "@/components/VotingFooter";
import {
  Calendar,
  Clock,
  Users,
  AlertCircle,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export default function ElectionDetailsPage({ params }) {
  const [election, setElection] = useState(null);
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    // Mock election data
    const mockElection = {
      id: params.id,
      name: "Student Council President 2026",
      description:
        "Annual election for student council president position. The elected president will serve a one-year term starting in February 2026.",
      startTime: new Date("2026-01-15T09:00:00"),
      endTime: new Date("2026-01-20T17:00:00"),
      status: "active",
      totalVoters: 1250,
      voteCast: 432,
      semaphoreGroupId: "0x7a3f9c82...",
      merkleTreeDepth: 20,
    };

    const mockCandidates = [
      {
        id: "c1",
        name: "Alex Chen",
        description:
          "Computer Science major with experience in student advocacy and technology initiatives.",
        status: "approved",
      },
      {
        id: "c2",
        name: "Jordan Smith",
        description:
          "Business Administration major focused on improving campus sustainability and student wellness programs.",
        status: "approved",
      },
      {
        id: "c3",
        name: "Taylor Rodriguez",
        description:
          "Engineering student passionate about inclusive campus culture and academic support services.",
        status: "approved",
      },
    ];

    setElection(mockElection);
    setCandidates(mockCandidates);
  }, [params.id]);

  if (!election) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-[#F9FAFB] dark:from-[#0A0B0D] dark:to-[#111827]">
        <VotingHeader />
        <div className="pt-24 pb-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-[#9CA3AF]">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  const getTimeRemaining = (endTime) => {
    const now = new Date();
    const diff = endTime - now;

    if (diff < 0) return "Ended";

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (days > 0) return `${days} days, ${hours} hours remaining`;
    if (hours > 0) return `${hours} hours remaining`;
    return "Less than 1 hour remaining";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#F9FAFB] dark:from-[#0A0B0D] dark:to-[#111827]">
      <VotingHeader />

      <div className="pt-24 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <h1
                className="font-bold text-[clamp(1.75rem,5vw,2.75rem)] leading-[1.1] text-[#0A0B0D] dark:text-white"
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  letterSpacing: "-0.5px",
                }}
              >
                {election.name}
              </h1>
              {election.status === "active" && (
                <span className="px-3 py-1 rounded-full bg-[#D1FAE5] text-[#065F46] border border-[#6EE7B7] text-[12px] font-semibold uppercase tracking-wide">
                  Voting Live
                </span>
              )}
            </div>

            <p
              className="text-[16px] text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              {election.description}
            </p>
          </div>

          {/* Election Info */}
          <div className="bg-white dark:bg-[#1F2937] border border-[#E5E7EB] dark:border-[#374151] rounded-xl p-6 md:p-8 mb-8">
            <h2
              className="font-bold text-[20px] text-[#0A0B0D] dark:text-white mb-6"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Election Information
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <Calendar size={20} className="text-[#3B82F6] mt-0.5" />
                <div>
                  <p className="text-[13px] text-[#9CA3AF] font-medium mb-1">
                    Voting Period
                  </p>
                  <p className="text-[15px] text-[#0A0B0D] dark:text-white font-semibold">
                    {election.startTime.toLocaleDateString()} -{" "}
                    {election.endTime.toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock size={20} className="text-[#3B82F6] mt-0.5" />
                <div>
                  <p className="text-[13px] text-[#9CA3AF] font-medium mb-1">
                    Time Remaining
                  </p>
                  <p className="text-[15px] text-[#0A0B0D] dark:text-white font-semibold">
                    {getTimeRemaining(election.endTime)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Users size={20} className="text-[#3B82F6] mt-0.5" />
                <div>
                  <p className="text-[13px] text-[#9CA3AF] font-medium mb-1">
                    Eligible Voters
                  </p>
                  <p className="text-[15px] text-[#0A0B0D] dark:text-white font-semibold">
                    {election.totalVoters.toLocaleString()} voters
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 size={20} className="text-[#3B82F6] mt-0.5" />
                <div>
                  <p className="text-[13px] text-[#9CA3AF] font-medium mb-1">
                    Votes Cast
                  </p>
                  <p className="text-[15px] text-[#0A0B0D] dark:text-white font-semibold">
                    {election.voteCast.toLocaleString()} (
                    {Math.round(
                      (election.voteCast / election.totalVoters) * 100,
                    )}
                    %)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Important Notice */}
          <div className="bg-gradient-to-r from-[#FEF3C7] to-[#FDE68A] dark:from-[#78350F] dark:to-[#92400E] border border-[#FDE68A] dark:border-[#92400E] rounded-xl p-6 mb-8">
            <div className="flex items-start gap-3">
              <AlertCircle
                size={20}
                className="text-[#92400E] dark:text-[#FDE68A] mt-0.5 flex-shrink-0"
              />
              <div>
                <h3
                  className="font-bold text-[16px] text-[#92400E] dark:text-[#FDE68A] mb-2"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  You can vote only once
                </h3>
                <p
                  className="text-[14px] text-[#92400E] dark:text-[#FDE68A] leading-relaxed"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  Zero-knowledge cryptography ensures your vote is anonymous
                  while preventing double-voting. Once you submit your vote, a
                  nullifier is generated to block any future voting attempts
                  while preserving your privacy.
                </p>
              </div>
            </div>
          </div>

          {/* Candidates */}
          <div className="mb-8">
            <h2
              className="font-bold text-[24px] text-[#0A0B0D] dark:text-white mb-6"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Candidates
            </h2>

            <div className="grid gap-4">
              {candidates.map((candidate) => (
                <div
                  key={candidate.id}
                  className="bg-white dark:bg-[#1F2937] border border-[#E5E7EB] dark:border-[#374151] rounded-xl p-6 hover:border-[#3B82F6] dark:hover:border-[#3B82F6] transition-all duration-200"
                >
                  <h3
                    className="font-bold text-[18px] text-[#0A0B0D] dark:text-white mb-2"
                    style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                  >
                    {candidate.name}
                  </h3>
                  <p
                    className="text-[14px] text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed"
                    style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                  >
                    {candidate.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          {election.status === "active" && (
            <div className="flex justify-center">
              <a
                href={`/vote/${election.id}`}
                className="group bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] hover:from-[#2563EB] hover:to-[#7C3AED] text-white font-semibold text-[16px] px-10 py-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center gap-3"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                Proceed to Vote Anonymously
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
            </div>
          )}
        </div>
      </div>

      <VotingFooter />
    </div>
  );
}
