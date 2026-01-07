"use client";

import { ShieldCheck, Github, Twitter, Mail } from "lucide-react";
import { useTranslation } from "../utils/translations";
import { getTheme } from "../utils/theme";

export default function VotingFooter() {
  const { t } = useTranslation();
  const currentTheme = getTheme();

  const links = {
    product: [
      { label: t.elections, href: "/elections" },
      { label: t.admin, href: "/admin" },
      { label: t.registerCandidate, href: "/candidate/register" },
    ],
    social: [
      { icon: Github, href: "#", label: "GitHub" },
      { icon: Twitter, href: "#", label: "Twitter" },
      { icon: Mail, href: "#", label: "Contact" },
    ],
  };

  return (
    <footer
      className="border-t backdrop-blur-2xl"
      style={{
        backgroundColor: currentTheme.glass,
        borderColor: currentTheme.glassBorder,
      }}
    >
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg"
                style={{
                  background: `linear-gradient(135deg, ${currentTheme.primary}, ${currentTheme.secondary})`,
                }}
              >
                <ShieldCheck
                  size={24}
                  strokeWidth={2.5}
                  style={{ color: currentTheme.bg }}
                />
              </div>
              <span
                className="font-bold text-xl"
                style={{
                  color: currentTheme.text,
                }}
              >
                {t.zkVote}
              </span>
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{
                color: currentTheme.textSecondary,
              }}
            >
              {t.footer?.description ||
                "Private, secure, and transparent voting powered by zero-knowledge proofs."}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="font-semibold text-base mb-6"
              style={{ color: currentTheme.text }}
            >
              Quick Links
            </h3>
            <nav className="flex flex-col gap-3">
              {links.product.map((link, index) => (
                <button
                  key={index}
                  onClick={() => (window.location.href = link.href)}
                  className="text-sm hover:opacity-80 transition-all text-left"
                  style={{
                    color: currentTheme.textSecondary,
                  }}
                  onMouseEnter={(e) =>
                    (e.target.style.color = currentTheme.accent)
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.color = currentTheme.textSecondary)
                  }
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div>
            <h3
              className="font-semibold text-base mb-6"
              style={{ color: currentTheme.text }}
            >
              Connect
            </h3>
            <div className="flex gap-4">
              {links.social.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-12 h-12 rounded-xl border flex items-center justify-center transition-all duration-300 hover:scale-105"
                  style={{
                    backgroundColor: currentTheme.glass,
                    borderColor: currentTheme.glassBorder,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = currentTheme.primary;
                    e.currentTarget.style.boxShadow = `0 0 20px ${currentTheme.primary}66`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor =
                      currentTheme.glassBorder;
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <social.icon
                    size={20}
                    style={{ color: currentTheme.textSecondary }}
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="pt-8 border-t text-center"
          style={{ borderColor: currentTheme.glassBorder }}
        >
          <p className="text-sm" style={{ color: currentTheme.textSecondary }}>
            © 2026 zkVote. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
