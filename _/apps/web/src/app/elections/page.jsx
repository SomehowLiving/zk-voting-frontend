"use client";

import { useEffect, useState } from "react";
import VotingHeader from "@/components/VotingHeader";
import VotingFooter from "@/components/VotingFooter";
import { Clock, Users, Vote, ArrowRight, Calendar } from "lucide-react";
import { getTheme } from "@/utils/theme";

export default function ElectionsListPage() {
  const [elections, setElections] = useState([]);
  const [filter, setFilter] = useState("active");
  const currentTheme = getTheme();

  useEffect(() => {
    // Mock elections data
    const mockElections = [
      {
        id: "1",
        name: "Student Council President 2026",
        description: "Annual election for student council president position",
        startTime: new Date("2026-01-15T09:00:00"),
        endTime: new Date("2026-01-20T17:00:00"),
        status: "active",
        totalVoters: 1250,
        voteCast: 432,
        candidateCount: 3,
      },
      {
        id: "2",
        name: "Community Board Representative",
        description: "Election for district 5 community board representative",
        startTime: new Date("2026-02-01T08:00:00"),
        endTime: new Date("2026-02-05T20:00:00"),
        status: "upcoming",
        totalVoters: 3400,
        voteCast: 0,
        candidateCount: 5,
      },
      {
        id: "3",
        name: "Department Head Selection",
        description: "Engineering department head for fiscal year 2026",
        startTime: new Date("2025-12-10T09:00:00"),
        endTime: new Date("2025-12-15T17:00:00"),
        status: "ended",
        totalVoters: 87,
        voteCast: 82,
        candidateCount: 2,
      },
    ];

    setElections(mockElections);
  }, []);

  const getTimeRemaining = (endTime) => {
    const now = new Date();
    const diff = endTime - now;

    if (diff < 0) return "Ended";

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (days > 0) return `${days}d ${hours}h remaining`;
    if (hours > 0) return `${hours}h remaining`;
    return "Less than 1h remaining";
  };

  const getStatusBadge = (status) => {
    const styles = {
      active: {
        bg: `${currentTheme.success}20`,
        text: currentTheme.success,
        border: currentTheme.success,
      },
      upcoming: {
        bg: `${currentTheme.primary}20`,
        text: currentTheme.primary,
        border: currentTheme.primary,
      },
      ended: {
        bg: `${currentTheme.textTertiary}20`,
        text: currentTheme.textTertiary,
        border: currentTheme.textTertiary,
      },
    };

    const labels = {
      active: "Voting Live",
      upcoming: "Upcoming",
      ended: "Ended",
    };

    const style = styles[status];

    return (
      <span
        className="px-4 py-2 rounded-2xl border text-xs font-bold uppercase tracking-wide"
        style={{
          backgroundColor: style.bg,
          color: style.text,
          borderColor: style.border,
        }}
      >
        {labels[status]}
      </span>
    );
  };

  const filteredElections = elections.filter((e) => {
    if (filter === "all") return true;
    return e.status === filter;
  });

  return (
    <div className="min-h-screen" style={{ backgroundColor: currentTheme.bg }}>
      <VotingHeader />

      <div className="pt-32 pb-24 px-8">
        <div className="max-w-7xl mx-auto">
          {/* Page header */}
          <div className="mb-20">
            <h1
              className="font-bold text-5xl md:text-6xl leading-tight mb-6"
              style={{
                letterSpacing: "-1px",
                color: currentTheme.text,
              }}
            >
              Elections
            </h1>
            <p
              className="text-lg md:text-xl leading-relaxed"
              style={{ color: currentTheme.textSecondary }}
            >
              Browse active elections and cast your anonymous vote
            </p>
          </div>

          {/* Filters */}
          <div className="flex gap-4 mb-12 flex-wrap">
            {["all", "active", "upcoming", "ended"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-8 py-4 rounded-2xl font-semibold text-base transition-all duration-300 ${
                  filter === f ? "hover:scale-105" : ""
                }`}
                style={{
                  background:
                    filter === f
                      ? `linear-gradient(135deg, ${currentTheme.primary}, ${currentTheme.secondary})`
                      : currentTheme.glass,
                  color:
                    filter === f ? currentTheme.bg : currentTheme.textSecondary,
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderColor:
                    filter === f ? "transparent" : currentTheme.glassBorder,
                }}
                onMouseEnter={(e) => {
                  if (filter !== f) {
                    e.target.style.borderColor = currentTheme.primary;
                  }
                }}
                onMouseLeave={(e) => {
                  if (filter !== f) {
                    e.target.style.borderColor = currentTheme.glassBorder;
                  }
                }}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          {/* Elections grid */}
          <div className="grid gap-8">
            {filteredElections.map((election) => (
              <div
                key={election.id}
                className="border rounded-3xl p-12 backdrop-blur-2xl transition-all duration-300 hover:scale-[1.02]"
                style={{
                  backgroundColor: currentTheme.glass,
                  borderColor: currentTheme.glassBorder,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = currentTheme.primary;
                  e.currentTarget.style.boxShadow = `0 20px 60px ${currentTheme.primary}33`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = currentTheme.glassBorder;
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
                  {/* Left content */}
                  <div className="flex-1">
                    <div className="flex items-start gap-4 mb-4 flex-wrap">
                      <h2
                        className="font-bold text-3xl leading-tight"
                        style={{ color: currentTheme.text }}
                      >
                        {election.name}
                      </h2>
                      {getStatusBadge(election.status)}
                    </div>

                    <p
                      className="text-base leading-relaxed mb-8"
                      style={{ color: currentTheme.textSecondary }}
                    >
                      {election.description}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                      <div className="flex items-start gap-3">
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center"
                          style={{
                            backgroundColor: `${currentTheme.primary}20`,
                            borderWidth: "1px",
                            borderStyle: "solid",
                            borderColor: currentTheme.primary,
                          }}
                        >
                          <Calendar
                            size={20}
                            style={{ color: currentTheme.primary }}
                          />
                        </div>
                        <div>
                          <p
                            className="text-xs font-semibold mb-1"
                            style={{ color: currentTheme.textTertiary }}
                          >
                            Start Date
                          </p>
                          <p
                            className="text-base font-bold"
                            style={{ color: currentTheme.text }}
                          >
                            {election.startTime.toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center"
                          style={{
                            backgroundColor: `${currentTheme.accent}20`,
                            borderWidth: "1px",
                            borderStyle: "solid",
                            borderColor: currentTheme.accent,
                          }}
                        >
                          <Clock
                            size={20}
                            style={{ color: currentTheme.accent }}
                          />
                        </div>
                        <div>
                          <p
                            className="text-xs font-semibold mb-1"
                            style={{ color: currentTheme.textTertiary }}
                          >
                            Time Left
                          </p>
                          <p
                            className="text-base font-bold"
                            style={{ color: currentTheme.text }}
                          >
                            {getTimeRemaining(election.endTime)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center"
                          style={{
                            backgroundColor: `${currentTheme.secondary}20`,
                            borderWidth: "1px",
                            borderStyle: "solid",
                            borderColor: currentTheme.secondary,
                          }}
                        >
                          <Users
                            size={20}
                            style={{ color: currentTheme.secondary }}
                          />
                        </div>
                        <div>
                          <p
                            className="text-xs font-semibold mb-1"
                            style={{ color: currentTheme.textTertiary }}
                          >
                            Eligible Voters
                          </p>
                          <p
                            className="text-base font-bold"
                            style={{ color: currentTheme.text }}
                          >
                            {election.totalVoters.toLocaleString()}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center"
                          style={{
                            backgroundColor: `${currentTheme.success}20`,
                            borderWidth: "1px",
                            borderStyle: "solid",
                            borderColor: currentTheme.success,
                          }}
                        >
                          <Vote
                            size={20}
                            style={{ color: currentTheme.success }}
                          />
                        </div>
                        <div>
                          <p
                            className="text-xs font-semibold mb-1"
                            style={{ color: currentTheme.textTertiary }}
                          >
                            Votes Cast
                          </p>
                          <p
                            className="text-base font-bold"
                            style={{ color: currentTheme.text }}
                          >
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

                  {/* Right CTA */}
                  <div className="flex flex-col gap-3 lg:min-w-[240px]">
                    {election.status === "active" && (
                      <a
                        href={`/election/${election.id}`}
                        className="group font-semibold text-lg px-10 py-5 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 hover:scale-105"
                        style={{
                          background: `linear-gradient(135deg, ${currentTheme.primary}, ${currentTheme.accent})`,
                          color: currentTheme.bg,
                          boxShadow: `0 10px 40px ${currentTheme.accent}66`,
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.boxShadow = `0 20px 60px ${currentTheme.accent}99`;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.boxShadow = `0 10px 40px ${currentTheme.accent}66`;
                        }}
                      >
                        Vote Now
                        <ArrowRight
                          size={20}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      </a>
                    )}

                    {election.status === "ended" && (
                      <a
                        href={`/results/${election.id}`}
                        className="font-semibold text-lg px-10 py-5 rounded-2xl border backdrop-blur-2xl transition-all duration-300 hover:scale-105 text-center"
                        style={{
                          backgroundColor: currentTheme.glass,
                          color: currentTheme.text,
                          borderColor: currentTheme.glassBorder,
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor =
                            currentTheme.secondary;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor =
                            currentTheme.glassBorder;
                        }}
                      >
                        View Results
                      </a>
                    )}

                    {election.status === "upcoming" && (
                      <a
                        href={`/election/${election.id}`}
                        className="font-semibold text-lg px-10 py-5 rounded-2xl border backdrop-blur-2xl transition-all duration-300 hover:scale-105 text-center"
                        style={{
                          backgroundColor: currentTheme.glass,
                          color: currentTheme.text,
                          borderColor: currentTheme.glassBorder,
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor =
                            currentTheme.primary;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor =
                            currentTheme.glassBorder;
                        }}
                      >
                        View Details
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredElections.length === 0 && (
            <div className="text-center py-32">
              <p
                className="text-xl"
                style={{ color: currentTheme.textSecondary }}
              >
                No elections found
              </p>
            </div>
          )}
        </div>
      </div>

      <VotingFooter />
    </div>
  );
}
