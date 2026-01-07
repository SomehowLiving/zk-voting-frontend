"use client";

import { useState } from "react";
import VotingHeader from "@/components/VotingHeader";
import VotingFooter from "@/components/VotingFooter";
import {
  UserPlus,
  FileText,
  Upload,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export default function CandidateRegistration() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    description: "",
    election: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-[#F9FAFB] dark:from-[#0A0B0D] dark:to-[#111827]">
        <VotingHeader />

        <div className="pt-24 pb-20 px-6">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#10B981]/30">
              <CheckCircle2
                size={40}
                className="text-white"
                strokeWidth={2.5}
              />
            </div>

            <h1
              className="font-bold text-[clamp(2rem,6vw,3rem)] leading-[1.1] text-[#0A0B0D] dark:text-white mb-4"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Registration Submitted!
            </h1>

            <p
              className="text-[16px] text-[#6B7280] dark:text-[#9CA3AF] mb-8"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Your candidacy registration has been submitted for review. You'll
              receive an email notification once it's been approved.
            </p>

            <a
              href="/elections"
              className="inline-flex bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] hover:from-[#2563EB] hover:to-[#7C3AED] text-white font-semibold text-[15px] px-8 py-3 rounded-lg transition-all shadow-lg hover:shadow-xl"
            >
              View Elections
            </a>
          </div>
        </div>

        <VotingFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#F9FAFB] dark:from-[#0A0B0D] dark:to-[#111827]">
      <VotingHeader />

      <div className="pt-24 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center mx-auto mb-6">
              <UserPlus size={32} className="text-white" />
            </div>
            <h1
              className="font-bold text-[clamp(2rem,6vw,3.5rem)] leading-[1.1] text-[#0A0B0D] dark:text-white mb-4"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Register as Candidate
            </h1>
            <p
              className="text-[16px] text-[#6B7280] dark:text-[#9CA3AF]"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Submit your candidacy for an upcoming election
            </p>
          </div>

          {/* Info Box */}
          <div className="bg-[#EFF6FF] dark:bg-[#1E3A8A] border border-[#BFDBFE] dark:border-[#3B82F6] rounded-xl p-6 mb-8">
            <div className="flex items-start gap-3">
              <AlertCircle
                size={20}
                className="text-[#3B82F6] dark:text-[#93C5FD] mt-0.5 flex-shrink-0"
              />
              <div>
                <h3 className="font-semibold text-[15px] text-[#1E40AF] dark:text-[#DBEAFE] mb-2">
                  Before You Register
                </h3>
                <ul className="text-[14px] text-[#3B82F6] dark:text-[#93C5FD] space-y-1">
                  <li>
                    • Your registration will be reviewed by administrators
                  </li>
                  <li>• Approval typically takes 24-48 hours</li>
                  <li>• You'll receive an email notification once approved</li>
                  <li>• All information must be accurate and verifiable</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="bg-white dark:bg-[#1F2937] border border-[#E5E7EB] dark:border-[#374151] rounded-xl p-8 mb-8">
              <h2
                className="font-bold text-[20px] text-[#0A0B0D] dark:text-white mb-6"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                Candidate Information
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-[14px] font-medium text-[#0A0B0D] dark:text-white mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#374151] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82F6] text-[#0A0B0D] dark:text-white"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-[14px] font-medium text-[#0A0B0D] dark:text-white mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#374151] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82F6] text-[#0A0B0D] dark:text-white"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-[14px] font-medium text-[#0A0B0D] dark:text-white mb-2">
                    Select Election *
                  </label>
                  <select
                    required
                    value={formData.election}
                    onChange={(e) =>
                      setFormData({ ...formData, election: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#374151] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82F6] text-[#0A0B0D] dark:text-white"
                  >
                    <option value="">Choose an election</option>
                    <option value="1">Student Council President 2026</option>
                    <option value="2">Community Board Representative</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[14px] font-medium text-[#0A0B0D] dark:text-white mb-2">
                    Candidate Statement *
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#374151] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82F6] text-[#0A0B0D] dark:text-white resize-none"
                    placeholder="Describe your qualifications, experience, and what you hope to accomplish if elected..."
                  />
                  <p className="mt-2 text-[13px] text-[#9CA3AF]">
                    This will be displayed to voters on the election page
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-4">
              <button
                type="button"
                onClick={() => window.history.back()}
                className="bg-white dark:bg-[#1F2937] text-[#0A0B0D] dark:text-white border border-[#E5E7EB] dark:border-[#374151] hover:border-[#3B82F6] font-semibold text-[15px] px-8 py-3 rounded-lg transition-all"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] hover:from-[#2563EB] hover:to-[#7C3AED] text-white font-semibold text-[15px] px-8 py-3 rounded-lg transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                <FileText size={18} />
                Submit Registration
              </button>
            </div>
          </form>
        </div>
      </div>

      <VotingFooter />
    </div>
  );
}
