"use client";

import { ShieldCheck, Menu, X, Globe } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "../utils/translations";
import { getTheme } from "../utils/theme";

export default function VotingHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { t, lang, changeLang } = useTranslation();
  const currentTheme = getTheme();

  const navItems = [
    { label: t.elections, href: "/elections" },
    { label: t.admin, href: "/admin" },
    { label: t.registerCandidate, href: "/candidate/register" },
  ];

  const languages = [
    { code: "en", name: "English" },
    { code: "hi", name: "हिन्दी" },
    { code: "kn", name: "ಕನ್ನಡ" },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-2xl border-b"
      style={{
        backgroundColor: currentTheme.glass,
        borderColor: currentTheme.glassBorder,
      }}
    >
      <div className="max-w-7xl mx-auto px-8 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => (window.location.href = "/")}
            className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
          >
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
              className="font-bold text-xl hidden sm:block"
              style={{
                color: currentTheme.text,
              }}
            >
              {t.zkVote}
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <nav className="flex items-center gap-8">
              {navItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => (window.location.href = item.href)}
                  className="font-medium text-base hover:opacity-80 transition-all cursor-pointer"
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
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-2 px-6 py-3 rounded-xl border transition-all duration-300"
                style={{
                  borderColor: currentTheme.glassBorder,
                  backgroundColor: currentTheme.glass,
                }}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = currentTheme.primary;
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = currentTheme.glassBorder;
                }}
              >
                <Globe size={20} style={{ color: currentTheme.primary }} />
                <span
                  className="font-medium text-sm"
                  style={{
                    color: currentTheme.secondary,
                  }}
                >
                  {languages.find((l) => l.code === lang)?.name}
                </span>
              </button>

              {isLangOpen && (
                <div
                  className="absolute right-0 mt-2 w-40 border rounded-xl shadow-2xl overflow-hidden backdrop-blur-2xl"
                  style={{
                    backgroundColor: currentTheme.bgSecondary,
                    borderColor: currentTheme.glassBorder,
                  }}
                >
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      onClick={() => {
                        changeLang(language.code);
                        setIsLangOpen(false);
                      }}
                      className="w-full text-left px-4 py-3 transition-all duration-300"
                      style={{
                        backgroundColor:
                          lang === language.code
                            ? currentTheme.glass
                            : "transparent",
                        color:
                          lang === language.code
                            ? currentTheme.primary
                            : currentTheme.textSecondary,
                      }}
                      onMouseEnter={(e) => {
                        if (lang !== language.code) {
                          e.target.style.backgroundColor = currentTheme.glass;
                          e.target.style.color = currentTheme.text;
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (lang !== language.code) {
                          e.target.style.backgroundColor = "transparent";
                          e.target.style.color = currentTheme.textSecondary;
                        }
                      }}
                    >
                      {language.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden w-12 h-12 flex items-center justify-center cursor-pointer hover:bg-opacity-10 transition-all rounded-xl"
            style={{
              backgroundColor: isMenuOpen ? currentTheme.glass : "transparent",
            }}
          >
            {isMenuOpen ? (
              <X
                size={24}
                strokeWidth={2}
                style={{ color: currentTheme.text }}
              />
            ) : (
              <Menu
                size={24}
                strokeWidth={2}
                style={{ color: currentTheme.text }}
              />
            )}
          </button>
        </div>

        {/* Mobile menu dropdown */}
        {isMenuOpen && (
          <div
            className="md:hidden mt-6 py-6 border-t rounded-2xl"
            style={{
              borderColor: currentTheme.glassBorder,
              backgroundColor: currentTheme.glass,
            }}
          >
            <nav className="flex flex-col gap-4 mb-6 px-4">
              {navItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    window.location.href = item.href;
                    setIsMenuOpen(false);
                  }}
                  className="font-medium text-base hover:opacity-80 transition-all text-left py-2"
                  style={{
                    color: currentTheme.textSecondary,
                  }}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Language Switcher Mobile */}
            <div
              className="pt-6 border-t px-4"
              style={{ borderColor: currentTheme.glassBorder }}
            >
              <p
                className="text-xs mb-3 uppercase tracking-wide font-semibold"
                style={{ color: currentTheme.textSecondary }}
              >
                Language
              </p>
              <div className="flex gap-2">
                {languages.map((language) => (
                  <button
                    key={language.code}
                    onClick={() => {
                      changeLang(language.code);
                      setIsMenuOpen(false);
                    }}
                    className="px-4 py-2 rounded-xl transition-all duration-300 text-sm font-medium border"
                    style={{
                      backgroundColor:
                        lang === language.code
                          ? currentTheme.glass
                          : "transparent",
                      color:
                        lang === language.code
                          ? currentTheme.primary
                          : currentTheme.textSecondary,
                      borderColor:
                        lang === language.code
                          ? currentTheme.primary
                          : currentTheme.glassBorder,
                    }}
                  >
                    {language.code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
