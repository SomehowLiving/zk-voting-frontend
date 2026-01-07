"use client";

import { useState } from "react";
import VotingHeader from "@/components/VotingHeader";
import VotingFooter from "@/components/VotingFooter";
import {
  Plus,
  Settings,
  BarChart3,
  Users,
  Calendar,
  ArrowRight,
} from "lucide-react";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const elections = [
    {
      id: "1",
      name: "Student Council President 2026",
      status: "active",
      votes: 432,
      endDate: "2026-01-20",
    },
    {
      id: "2",
      name: "Community Board Representative",
      status: "upcoming",
      votes: 0,
      endDate: "2026-02-05",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#F9FAFB] dark:from-[#0A0B0D] dark:to-[#111827]">
      <VotingHeader />

      <div className="pt-24 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
            <div>
              <h1
                className="font-bold text-[clamp(2rem,6vw,3.5rem)] leading-[1.1] text-[#0A0B0D] dark:text-white mb-4"
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  letterSpacing: "-0.5px",
                }}
              >
                Admin Dashboard
              </h1>
              <p
                className="text-[16px] text-[#6B7280] dark:text-[#9CA3AF]"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                Manage elections, candidates, and voter groups
              </p>
            </div>

            <button
              onClick={() => (window.location.href = "/admin/create-election")}
              className="mt-6 md:mt-0 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] hover:from-[#2563EB] hover:to-[#7C3AED] text-white font-semibold text-[15px] px-6 py-3 rounded-lg transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              <Plus size={20} />
              Create Election
            </button>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="bg-white dark:bg-[#1F2937] border border-[#E5E7EB] dark:border-[#374151] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] dark:bg-[#1E3A8A] flex items-center justify-center">
                  <BarChart3 size={20} className="text-[#3B82F6]" />
                </div>
                <span className="text-[13px] text-[#9CA3AF] font-medium">
                  Active Elections
                </span>
              </div>
              <p className="text-[32px] font-bold text-[#0A0B0D] dark:text-white">
                1
              </p>
            </div>

            <div className="bg-white dark:bg-[#1F2937] border border-[#E5E7EB] dark:border-[#374151] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#F0FDF4] dark:bg-[#065F46] flex items-center justify-center">
                  <Users size={20} className="text-[#10B981]" />
                </div>
                <span className="text-[13px] text-[#9CA3AF] font-medium">
                  Total Voters
                </span>
              </div>
              <p className="text-[32px] font-bold text-[#0A0B0D] dark:text-white">
                1,250
              </p>
            </div>

            <div className="bg-white dark:bg-[#1F2937] border border-[#E5E7EB] dark:border-[#374151] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#FEF3C7] dark:bg-[#78350F] flex items-center justify-center">
                  <Calendar size={20} className="text-[#F59E0B]" />
                </div>
                <span className="text-[13px] text-[#9CA3AF] font-medium">
                  Upcoming
                </span>
              </div>
              <p className="text-[32px] font-bold text-[#0A0B0D] dark:text-white">
                1
              </p>
            </div>

            <div className="bg-white dark:bg-[#1F2937] border border-[#E5E7EB] dark:border-[#374151] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#FEE2E2] dark:bg-[#7F1D1D] flex items-center justify-center">
                  <Settings size={20} className="text-[#EF4444]" />
                </div>
                <span className="text-[13px] text-[#9CA3AF] font-medium">
                  Ended
                </span>
              </div>
              <p className="text-[32px] font-bold text-[#0A0B0D] dark:text-white">
                0
              </p>
            </div>
          </div>

          {/* Elections List */}
          <div className="bg-white dark:bg-[#1F2937] border border-[#E5E7EB] dark:border-[#374151] rounded-xl p-8">
            <h2
              className="font-bold text-[24px] text-[#0A0B0D] dark:text-white mb-6"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Manage Elections
            </h2>

            <div className="space-y-4">
              {elections.map((election) => (
                <div
                  key={election.id}
                  className="border border-[#E5E7EB] dark:border-[#374151] rounded-lg p-6 hover:border-[#3B82F6] transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-[18px] text-[#0A0B0D] dark:text-white">
                          {election.name}
                        </h3>
                        <span
                          className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase ${
                            election.status === "active"
                              ? "bg-[#D1FAE5] text-[#065F46]"
                              : "bg-[#DBEAFE] text-[#1E40AF]"
                          }`}
                        >
                          {election.status}
                        </span>
                      </div>
                      <p className="text-[14px] text-[#9CA3AF]">
                        Ends: {election.endDate} • Votes: {election.votes}
                      </p>
                    </div>

                    <a
                      href={`/admin/election/${election.id}`}
                      className="bg-white dark:bg-[#374151] text-[#0A0B0D] dark:text-white border border-[#E5E7EB] dark:border-[#4B5563] hover:border-[#3B82F6] font-semibold text-[14px] px-5 py-2.5 rounded-lg transition-all flex items-center gap-2"
                    >
                      Manage
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <VotingFooter />
    </div>
  );
}
