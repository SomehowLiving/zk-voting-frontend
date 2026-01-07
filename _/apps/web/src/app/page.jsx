"use client";

import VotingHeader from "../components/VotingHeader";
import VotingFooter from "../components/VotingFooter";
import { ShieldCheck, Lock, Vote, Eye, Zap, CheckCircle } from "lucide-react";
import { useTranslation } from "../utils/translations";
import { getTheme } from "../utils/theme";

export default function LandingPage() {
  const { t } = useTranslation();
  const currentTheme = getTheme();

  const steps = [
    {
      icon: Lock,
      title: t.howItWorks.step1Title,
      description: t.howItWorks.step1Desc,
    },
    {
      icon: ShieldCheck,
      title: t.howItWorks.step2Title,
      description: t.howItWorks.step2Desc,
    },
    {
      icon: Vote,
      title: t.howItWorks.step3Title,
      description: t.howItWorks.step3Desc,
    },
  ];

  const features = [
    {
      icon: Eye,
      title: t.whyPrivacy.feature1Title,
      description: t.whyPrivacy.feature1Desc,
    },
    {
      icon: Zap,
      title: t.whyPrivacy.feature2Title,
      description: t.whyPrivacy.feature2Desc,
    },
    {
      icon: CheckCircle,
      title: t.whyPrivacy.feature3Title,
      description: t.whyPrivacy.feature3Desc,
    },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: currentTheme.bg }}>
      <VotingHeader />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-32 pb-24 px-8 relative overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 pointer-events-none opacity-30">
          <div
            className="absolute top-20 left-10 w-[600px] h-[600px] rounded-full filter blur-[180px]"
            style={{ backgroundColor: currentTheme.primary }}
          ></div>
          <div
            className="absolute bottom-20 right-10 w-[700px] h-[700px] rounded-full filter blur-[200px]"
            style={{ backgroundColor: currentTheme.accent }}
          ></div>
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          {/* Main headline */}
          <h1
            className="font-bold text-6xl md:text-7xl leading-tight mb-8"
            style={{
              letterSpacing: "-2px",
              color: currentTheme.text,
            }}
          >
            {t.hero.title}
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{
                background: `linear-gradient(to right, ${currentTheme.secondary}, ${currentTheme.primary})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {t.hero.titleHighlight}
            </span>
          </h1>

          {/* Subheadline */}
          <p
            className="text-xl md:text-2xl leading-relaxed max-w-4xl mx-auto mb-16"
            style={{
              color: currentTheme.textSecondary,
            }}
          >
            {t.hero.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-24">
            <button
              onClick={() => (window.location.href = "/elections")}
              className="group font-semibold text-lg px-10 py-5 rounded-2xl transition-all duration-300 min-w-[280px] hover:scale-105"
              style={{
                background: `linear-gradient(135deg, ${currentTheme.primary}, ${currentTheme.secondary})`,
                color: currentTheme.bg,
                boxShadow: `0 0 40px ${currentTheme.primary}66`,
              }}
              onMouseEnter={(e) => {
                e.target.style.boxShadow = `0 0 60px ${currentTheme.primary}99`;
                e.target.style.transform = "scale(1.05)";
              }}
              onMouseLeave={(e) => {
                e.target.style.boxShadow = `0 0 40px ${currentTheme.primary}66`;
                e.target.style.transform = "scale(1)";
              }}
            >
              {t.hero.startVoting}
            </button>

            <button
              onClick={() => (window.location.href = "/admin")}
              className="font-semibold text-lg px-10 py-5 rounded-2xl border backdrop-blur-2xl transition-all duration-300 min-w-[280px] hover:scale-105"
              style={{
                backgroundColor: currentTheme.glass,
                color: currentTheme.text,
                borderColor: currentTheme.glassBorder,
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = currentTheme.accent;
                e.target.style.boxShadow = `0 0 30px ${currentTheme.accent}66`;
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = currentTheme.glassBorder;
                e.target.style.boxShadow = "none";
              }}
            >
              {t.hero.createElection}
            </button>
          </div>

          {/* Secondary CTA */}
          <button
            onClick={() => (window.location.href = "/candidate/register")}
            className="font-medium text-base inline-flex items-center gap-2 hover:gap-3 transition-all duration-300"
            style={{
              color: currentTheme.accent,
            }}
            onMouseEnter={(e) =>
              (e.target.style.color = currentTheme.secondary)
            }
            onMouseLeave={(e) => (e.target.style.color = currentTheme.accent)}
          >
            {t.registerCandidate} →
          </button>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2
              className="font-bold text-5xl md:text-6xl leading-tight mb-6"
              style={{
                letterSpacing: "-1px",
                color: currentTheme.text,
              }}
            >
              {t.howItWorks.title}
            </h2>
            <p
              className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
              style={{
                color: currentTheme.textSecondary,
              }}
            >
              {t.howItWorks.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative border rounded-3xl p-12 backdrop-blur-2xl transition-all duration-300 hover:scale-105"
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
                {/* Step number */}
                <div
                  className="absolute top-6 right-6 w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg"
                  style={{
                    background: `linear-gradient(135deg, ${currentTheme.primary}, ${currentTheme.secondary})`,
                    color: currentTheme.bg,
                  }}
                >
                  {index + 1}
                </div>

                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 border"
                  style={{
                    backgroundColor: currentTheme.glass,
                    borderColor: currentTheme.primary,
                  }}
                >
                  <step.icon
                    size={32}
                    strokeWidth={2}
                    style={{ color: currentTheme.primary }}
                  />
                </div>

                <h3
                  className="font-bold text-2xl mb-4"
                  style={{
                    color: currentTheme.text,
                  }}
                >
                  {step.title}
                </h3>

                <p
                  className="text-base leading-relaxed"
                  style={{
                    color: currentTheme.textSecondary,
                  }}
                >
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Privacy Matters Section */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2
              className="font-bold text-5xl md:text-6xl leading-tight mb-6"
              style={{
                letterSpacing: "-1px",
                color: currentTheme.text,
              }}
            >
              {t.whyPrivacy.title}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div
                  className="w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-8 transition-all duration-300 hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${currentTheme.primary}, ${currentTheme.accent})`,
                    boxShadow: `0 10px 40px ${currentTheme.primary}4D`,
                  }}
                >
                  <feature.icon
                    size={40}
                    strokeWidth={2.5}
                    style={{ color: currentTheme.bg }}
                  />
                </div>

                <h3
                  className="font-bold text-2xl mb-4"
                  style={{
                    color: currentTheme.text,
                  }}
                >
                  {feature.title}
                </h3>

                <p
                  className="text-base leading-relaxed max-w-sm mx-auto"
                  style={{
                    color: currentTheme.textSecondary,
                  }}
                >
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <VotingFooter />
    </div>
  );
}
