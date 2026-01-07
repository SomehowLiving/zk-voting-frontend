"use client";

import { useState } from "react";
import VotingHeader from "@/components/VotingHeader";
import VotingFooter from "@/components/VotingFooter";
import {
  Plus,
  Calendar,
  Users,
  FileText,
  Settings,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { getTheme } from "@/utils/theme";

export default function CreateElectionPage() {
  const currentTheme = getTheme();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    startDate: "",
    startTime: "",
    endDate: "",
    endTime: "",
    voterGroup: "",
    merkleTreeDepth: "20",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className="min-h-screen"
        style={{ backgroundColor: currentTheme.bg }}
      >
        <VotingHeader />

        <div className="pt-32 pb-24 px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div
              className="w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-8"
              style={{
                background: `linear-gradient(135deg, ${currentTheme.success}, ${currentTheme.success}dd)`,
                boxShadow: `0 20px 60px ${currentTheme.success}66`,
              }}
            >
              <CheckCircle2
                size={48}
                style={{ color: currentTheme.bg }}
                strokeWidth={2.5}
              />
            </div>

            <h1
              className="font-bold text-5xl md:text-6xl leading-tight mb-6"
              style={{
                letterSpacing: "-1px",
                color: currentTheme.text,
              }}
            >
              Election Created!
            </h1>

            <p
              className="text-xl leading-relaxed mb-12"
              style={{ color: currentTheme.textSecondary }}
            >
              Your election has been successfully created and is ready for
              candidates to register.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/admin"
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
                Back to Dashboard
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>

              <a
                href="/admin/create-election"
                className="font-semibold text-lg px-10 py-5 rounded-2xl border backdrop-blur-2xl transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: currentTheme.glass,
                  color: currentTheme.text,
                  borderColor: currentTheme.glassBorder,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = currentTheme.primary;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = currentTheme.glassBorder;
                }}
              >
                Create Another Election
              </a>
            </div>
          </div>
        </div>

        <VotingFooter />
      </div>
    );
  }

  const steps = [
    { number: 1, title: "Basic Info", icon: FileText },
    { number: 2, title: "Schedule", icon: Calendar },
    { number: 3, title: "Voters", icon: Users },
    { number: 4, title: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: currentTheme.bg }}>
      <VotingHeader />

      <div className="pt-32 pb-24 px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20">
            <div
              className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-8"
              style={{
                background: `linear-gradient(135deg, ${currentTheme.primary}, ${currentTheme.secondary})`,
                boxShadow: `0 20px 60px ${currentTheme.primary}66`,
              }}
            >
              <Plus size={40} style={{ color: currentTheme.bg }} />
            </div>
            <h1
              className="font-bold text-5xl md:text-6xl leading-tight mb-6"
              style={{
                letterSpacing: "-1px",
                color: currentTheme.text,
              }}
            >
              Create Election
            </h1>
            <p
              className="text-xl leading-relaxed"
              style={{ color: currentTheme.textSecondary }}
            >
              Set up a new anonymous voting election
            </p>
          </div>

          {/* Stepper */}
          <div className="mb-16">
            <div className="flex items-center justify-between">
              {steps.map((s, index) => {
                const Icon = s.icon;
                const isActive = step === s.number;
                const isCompleted = step > s.number;

                return (
                  <div key={s.number} className="flex items-center flex-1">
                    <div className="flex flex-col items-center flex-1">
                      <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-3 transition-all duration-300"
                        style={{
                          background:
                            isActive || isCompleted
                              ? `linear-gradient(135deg, ${currentTheme.primary}, ${currentTheme.secondary})`
                              : currentTheme.glass,
                          borderWidth: "2px",
                          borderStyle: "solid",
                          borderColor:
                            isActive || isCompleted
                              ? "transparent"
                              : currentTheme.glassBorder,
                          boxShadow: isActive
                            ? `0 10px 40px ${currentTheme.primary}66`
                            : "none",
                        }}
                      >
                        {isCompleted ? (
                          <CheckCircle2
                            size={28}
                            style={{ color: currentTheme.bg }}
                          />
                        ) : (
                          <Icon
                            size={28}
                            style={{
                              color:
                                isActive || isCompleted
                                  ? currentTheme.bg
                                  : currentTheme.textTertiary,
                            }}
                          />
                        )}
                      </div>
                      <p
                        className="text-sm font-semibold text-center"
                        style={{
                          color:
                            isActive || isCompleted
                              ? currentTheme.text
                              : currentTheme.textTertiary,
                        }}
                      >
                        {s.title}
                      </p>
                    </div>

                    {index < steps.length - 1 && (
                      <div
                        className="h-0.5 flex-1 mx-4 transition-all duration-300"
                        style={{
                          backgroundColor: isCompleted
                            ? currentTheme.primary
                            : currentTheme.glassBorder,
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div
              className="border rounded-3xl p-10 backdrop-blur-2xl mb-12"
              style={{
                backgroundColor: currentTheme.glass,
                borderColor: currentTheme.glassBorder,
              }}
            >
              {/* Step 1: Basic Info */}
              {step === 1 && (
                <div className="space-y-8">
                  <div>
                    <h2
                      className="font-bold text-3xl mb-8"
                      style={{ color: currentTheme.text }}
                    >
                      Basic Information
                    </h2>
                  </div>

                  <div>
                    <label
                      className="block text-base font-semibold mb-3"
                      style={{ color: currentTheme.text }}
                    >
                      Election Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full p-4 rounded-2xl border backdrop-blur-2xl transition-all duration-300 text-base"
                      style={{
                        backgroundColor: currentTheme.bgSecondary,
                        borderColor: currentTheme.glassBorder,
                        color: currentTheme.text,
                      }}
                      placeholder="e.g., Student Council President 2026"
                      onFocus={(e) => {
                        e.target.style.borderColor = currentTheme.primary;
                        e.target.style.boxShadow = `0 0 0 3px ${currentTheme.primary}22`;
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = currentTheme.glassBorder;
                        e.target.style.boxShadow = "none";
                      }}
                    />
                  </div>

                  <div>
                    <label
                      className="block text-base font-semibold mb-3"
                      style={{ color: currentTheme.text }}
                    >
                      Description *
                    </label>
                    <textarea
                      required
                      rows={6}
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          description: e.target.value,
                        })
                      }
                      className="w-full p-4 rounded-2xl border backdrop-blur-2xl transition-all duration-300 resize-none text-base"
                      style={{
                        backgroundColor: currentTheme.bgSecondary,
                        borderColor: currentTheme.glassBorder,
                        color: currentTheme.text,
                      }}
                      placeholder="Describe the purpose and context of this election..."
                      onFocus={(e) => {
                        e.target.style.borderColor = currentTheme.primary;
                        e.target.style.boxShadow = `0 0 0 3px ${currentTheme.primary}22`;
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = currentTheme.glassBorder;
                        e.target.style.boxShadow = "none";
                      }}
                    />
                    <p
                      className="mt-3 text-sm"
                      style={{ color: currentTheme.textTertiary }}
                    >
                      This will be displayed to voters on the election page
                    </p>
                  </div>
                </div>
              )}

              {/* Step 2: Schedule */}
              {step === 2 && (
                <div className="space-y-8">
                  <div>
                    <h2
                      className="font-bold text-3xl mb-8"
                      style={{ color: currentTheme.text }}
                    >
                      Election Schedule
                    </h2>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <label
                        className="block text-base font-semibold mb-3"
                        style={{ color: currentTheme.text }}
                      >
                        Start Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.startDate}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            startDate: e.target.value,
                          })
                        }
                        className="w-full p-4 rounded-2xl border backdrop-blur-2xl transition-all duration-300 text-base"
                        style={{
                          backgroundColor: currentTheme.bgSecondary,
                          borderColor: currentTheme.glassBorder,
                          color: currentTheme.text,
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = currentTheme.primary;
                          e.target.style.boxShadow = `0 0 0 3px ${currentTheme.primary}22`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = currentTheme.glassBorder;
                          e.target.style.boxShadow = "none";
                        }}
                      />
                    </div>

                    <div>
                      <label
                        className="block text-base font-semibold mb-3"
                        style={{ color: currentTheme.text }}
                      >
                        Start Time *
                      </label>
                      <input
                        type="time"
                        required
                        value={formData.startTime}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            startTime: e.target.value,
                          })
                        }
                        className="w-full p-4 rounded-2xl border backdrop-blur-2xl transition-all duration-300 text-base"
                        style={{
                          backgroundColor: currentTheme.bgSecondary,
                          borderColor: currentTheme.glassBorder,
                          color: currentTheme.text,
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = currentTheme.primary;
                          e.target.style.boxShadow = `0 0 0 3px ${currentTheme.primary}22`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = currentTheme.glassBorder;
                          e.target.style.boxShadow = "none";
                        }}
                      />
                    </div>

                    <div>
                      <label
                        className="block text-base font-semibold mb-3"
                        style={{ color: currentTheme.text }}
                      >
                        End Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.endDate}
                        onChange={(e) =>
                          setFormData({ ...formData, endDate: e.target.value })
                        }
                        className="w-full p-4 rounded-2xl border backdrop-blur-2xl transition-all duration-300 text-base"
                        style={{
                          backgroundColor: currentTheme.bgSecondary,
                          borderColor: currentTheme.glassBorder,
                          color: currentTheme.text,
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = currentTheme.primary;
                          e.target.style.boxShadow = `0 0 0 3px ${currentTheme.primary}22`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = currentTheme.glassBorder;
                          e.target.style.boxShadow = "none";
                        }}
                      />
                    </div>

                    <div>
                      <label
                        className="block text-base font-semibold mb-3"
                        style={{ color: currentTheme.text }}
                      >
                        End Time *
                      </label>
                      <input
                        type="time"
                        required
                        value={formData.endTime}
                        onChange={(e) =>
                          setFormData({ ...formData, endTime: e.target.value })
                        }
                        className="w-full p-4 rounded-2xl border backdrop-blur-2xl transition-all duration-300 text-base"
                        style={{
                          backgroundColor: currentTheme.bgSecondary,
                          borderColor: currentTheme.glassBorder,
                          color: currentTheme.text,
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = currentTheme.primary;
                          e.target.style.boxShadow = `0 0 0 3px ${currentTheme.primary}22`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = currentTheme.glassBorder;
                          e.target.style.boxShadow = "none";
                        }}
                      />
                    </div>
                  </div>

                  <div
                    className="border rounded-2xl p-6"
                    style={{
                      backgroundColor: `${currentTheme.accent}15`,
                      borderColor: currentTheme.accent,
                    }}
                  >
                    <p className="text-sm" style={{ color: currentTheme.text }}>
                      <strong>Note:</strong> Voting will be available between
                      the start and end times. Make sure to allow enough time
                      for all eligible voters to participate.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 3: Voters */}
              {step === 3 && (
                <div className="space-y-8">
                  <div>
                    <h2
                      className="font-bold text-3xl mb-8"
                      style={{ color: currentTheme.text }}
                    >
                      Voter Group
                    </h2>
                  </div>

                  <div>
                    <label
                      className="block text-base font-semibold mb-3"
                      style={{ color: currentTheme.text }}
                    >
                      Select Voter Group *
                    </label>
                    <select
                      required
                      value={formData.voterGroup}
                      onChange={(e) =>
                        setFormData({ ...formData, voterGroup: e.target.value })
                      }
                      className="w-full p-4 rounded-2xl border backdrop-blur-2xl transition-all duration-300 text-base"
                      style={{
                        backgroundColor: currentTheme.bgSecondary,
                        borderColor: currentTheme.glassBorder,
                        color: currentTheme.text,
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = currentTheme.primary;
                        e.target.style.boxShadow = `0 0 0 3px ${currentTheme.primary}22`;
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = currentTheme.glassBorder;
                        e.target.style.boxShadow = "none";
                      }}
                    >
                      <option value="">Choose a voter group</option>
                      <option value="all-students">
                        All Students (1,250 voters)
                      </option>
                      <option value="engineering">
                        Engineering Department (387 voters)
                      </option>
                      <option value="business">
                        Business School (521 voters)
                      </option>
                      <option value="faculty">
                        Faculty Members (156 voters)
                      </option>
                    </select>
                    <p
                      className="mt-3 text-sm"
                      style={{ color: currentTheme.textTertiary }}
                    >
                      Only members of the selected group will be able to vote
                    </p>
                  </div>

                  <div className="flex items-start gap-4">
                    <a
                      href="/admin/voters"
                      className="font-semibold text-base px-8 py-4 rounded-2xl border backdrop-blur-2xl transition-all duration-300 hover:scale-105"
                      style={{
                        backgroundColor: currentTheme.glass,
                        color: currentTheme.primary,
                        borderColor: currentTheme.primary,
                      }}
                    >
                      Manage Voter Groups
                    </a>
                  </div>
                </div>
              )}

              {/* Step 4: Settings */}
              {step === 4 && (
                <div className="space-y-8">
                  <div>
                    <h2
                      className="font-bold text-3xl mb-8"
                      style={{ color: currentTheme.text }}
                    >
                      Advanced Settings
                    </h2>
                  </div>

                  <div>
                    <label
                      className="block text-base font-semibold mb-3"
                      style={{ color: currentTheme.text }}
                    >
                      Merkle Tree Depth
                    </label>
                    <select
                      value={formData.merkleTreeDepth}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          merkleTreeDepth: e.target.value,
                        })
                      }
                      className="w-full p-4 rounded-2xl border backdrop-blur-2xl transition-all duration-300 text-base"
                      style={{
                        backgroundColor: currentTheme.bgSecondary,
                        borderColor: currentTheme.glassBorder,
                        color: currentTheme.text,
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = currentTheme.primary;
                        e.target.style.boxShadow = `0 0 0 3px ${currentTheme.primary}22`;
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = currentTheme.glassBorder;
                        e.target.style.boxShadow = "none";
                      }}
                    >
                      <option value="16">16 (up to 65,536 voters)</option>
                      <option value="20">
                        20 (up to 1,048,576 voters) - Recommended
                      </option>
                      <option value="24">24 (up to 16,777,216 voters)</option>
                    </select>
                    <p
                      className="mt-3 text-sm"
                      style={{ color: currentTheme.textTertiary }}
                    >
                      Determines the maximum number of voters that can
                      participate
                    </p>
                  </div>

                  <div
                    className="border rounded-2xl p-8"
                    style={{
                      backgroundColor: `${currentTheme.secondary}15`,
                      borderColor: currentTheme.secondary,
                    }}
                  >
                    <h3
                      className="font-bold text-lg mb-4"
                      style={{ color: currentTheme.text }}
                    >
                      Zero-Knowledge Privacy
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: currentTheme.text }}
                    >
                      This election uses zero-knowledge proofs to ensure
                      complete voter anonymity. Voters can prove they are
                      eligible without revealing their identity, and the system
                      prevents double-voting through nullifiers while
                      maintaining privacy.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Navigation */}
            <div className="flex justify-between gap-4">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="font-semibold text-lg px-10 py-5 rounded-2xl border backdrop-blur-2xl transition-all duration-300 hover:scale-105"
                  style={{
                    backgroundColor: currentTheme.glass,
                    color: currentTheme.text,
                    borderColor: currentTheme.glassBorder,
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.borderColor = currentTheme.primary;
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.borderColor = currentTheme.glassBorder;
                  }}
                >
                  Previous
                </button>
              ) : (
                <a
                  href="/admin"
                  className="font-semibold text-lg px-10 py-5 rounded-2xl border backdrop-blur-2xl transition-all duration-300 hover:scale-105"
                  style={{
                    backgroundColor: currentTheme.glass,
                    color: currentTheme.text,
                    borderColor: currentTheme.glassBorder,
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.borderColor = currentTheme.primary;
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.borderColor = currentTheme.glassBorder;
                  }}
                >
                  Cancel
                </a>
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="group font-semibold text-lg px-10 py-5 rounded-2xl transition-all duration-300 flex items-center gap-3 hover:scale-105"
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
                  Next Step
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
              ) : (
                <button
                  type="submit"
                  className="group font-semibold text-lg px-10 py-5 rounded-2xl transition-all duration-300 flex items-center gap-3 hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${currentTheme.success}, ${currentTheme.success}dd)`,
                    color: currentTheme.bg,
                    boxShadow: `0 10px 40px ${currentTheme.success}66`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 20px 60px ${currentTheme.success}99`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = `0 10px 40px ${currentTheme.success}66`;
                  }}
                >
                  <CheckCircle2 size={20} />
                  Create Election
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <VotingFooter />
    </div>
  );
}
