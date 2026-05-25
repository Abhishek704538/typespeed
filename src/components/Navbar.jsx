import React from "react";
import { Keyboard, Trophy, Info, Settings, Bell, User, Check, Sparkles } from "lucide-react";

export const THEMES = [
  { id: "charcoal", name: "Midnight Charcoal", bg: "#2c2e33", accent: "#e2b714", text: "#d1d0c5" },
  { id: "cyberpunk", name: "Neon Cyberpunk", bg: "#0d0e15", accent: "#00f0ff", text: "#e0e0e6" },
  { id: "matrix", name: "Digital Matrix", bg: "#050a05", accent: "#00ff41", text: "#a0ffa0" },
  { id: "sakura", name: "Blossom Sakura", bg: "#1f1418", accent: "#ff8da1", text: "#fcdce2" },
  { id: "glass", name: "Frosted Glass", bg: "#141517", accent: "#818cf8", text: "#f3f4f6" }
];

export default function Navbar({
  activeTab,
  setActiveTab,
  onOpenSettings,
  onOpenProfile,
  theme,
  setTheme
}) {
  const handleThemeChange = (newThemeId) => {
    setTheme(newThemeId);
    
    // Dynamically apply styles based on selected theme
    const themeObj = THEMES.find(t => t.id === newThemeId);
    if (!themeObj) return;
    
    const root = document.documentElement;
    root.style.setProperty("--color-bg-dark", themeObj.bg);
    root.style.setProperty("--color-accent-yellow", themeObj.accent);
    root.style.setProperty("--color-text-correct", themeObj.text);
    
    // Additional theme adjustments for cyberpunk, matrix etc.
    if (newThemeId === "matrix") {
      root.style.setProperty("--color-text-upcoming", "#005511");
      root.style.setProperty("--color-text-wrong", "#ff3333");
      root.style.setProperty("--color-bg-glass", "rgba(5, 10, 5, 0.7)");
    } else if (newThemeId === "cyberpunk") {
      root.style.setProperty("--color-text-upcoming", "#4b5563");
      root.style.setProperty("--color-text-wrong", "#ff007f");
      root.style.setProperty("--color-bg-glass", "rgba(13, 14, 21, 0.7)");
    } else if (newThemeId === "sakura") {
      root.style.setProperty("--color-text-upcoming", "#805c68");
      root.style.setProperty("--color-text-wrong", "#ff4d6d");
      root.style.setProperty("--color-bg-glass", "rgba(31, 20, 24, 0.7)");
    } else {
      // standard charcoal / glass
      root.style.setProperty("--color-text-upcoming", "#646669");
      root.style.setProperty("--color-text-wrong", "#ca4754");
      root.style.setProperty("--color-bg-glass", "rgba(30, 32, 36, 0.7)");
    }
  };

  return (
    <nav className="w-full max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[rgba(255,255,255,0.04)] select-none">
      {/* Left side: Logo */}
      <div 
        onClick={() => setActiveTab("typing")}
        className="flex items-center gap-2 cursor-pointer group transition-all"
      >
        <div className="relative w-9 h-9 bg-accent-yellow rounded-lg flex items-center justify-center shadow-lg shadow-accent-yellow/20 transform group-hover:scale-105 transition-all">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2c2e33"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <path d="M20 16V8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2z" />
            <path d="M6 12h.01M10 12h.01M14 12h.01M18 12h.01M6 9h.01M10 9h.01M14 9h.01M18 9h.01M8 15h8" />
          </svg>
          {/* Neon micro glow */}
          <span className="absolute inset-0 rounded-lg bg-accent-yellow opacity-0 group-hover:opacity-30 blur-md transition-opacity"></span>
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-bold tracking-tight text-text-correct group-hover:text-accent-yellow transition-colors font-mono">
            monkeytype<span className="text-accent-yellow group-hover:text-text-correct">_</span>
          </span>
          <span className="text-[10px] text-gray-500 font-mono tracking-widest mt-[-2px]">
            premium speed v2.0
          </span>
        </div>
      </div>

      {/* Middle side: Main Navigation Buttons */}
      <div className="flex items-center gap-2 bg-bg-darker/60 border border-white/5 p-1 rounded-xl glass-panel">
        <button
          onClick={() => setActiveTab("typing")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 cursor-pointer ${
            activeTab === "typing"
              ? "bg-accent-yellow text-bg-dark shadow-md font-semibold"
              : "text-gray-400 hover:text-text-correct hover:bg-white/5"
          }`}
        >
          <Keyboard className="w-4 h-4" />
          <span className="hidden sm:inline">Practice</span>
        </button>

        <button
          onClick={() => setActiveTab("leaderboard")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 cursor-pointer ${
            activeTab === "leaderboard"
              ? "bg-accent-yellow text-bg-dark shadow-md font-semibold"
              : "text-gray-400 hover:text-text-correct hover:bg-white/5"
          }`}
        >
          <Trophy className="w-4 h-4" />
          <span className="hidden sm:inline">Leaderboard</span>
        </button>

        <button
          onClick={() => setActiveTab("about")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 cursor-pointer ${
            activeTab === "about"
              ? "bg-accent-yellow text-bg-dark shadow-md font-semibold"
              : "text-gray-400 hover:text-text-correct hover:bg-white/5"
          }`}
        >
          <Info className="w-4 h-4" />
          <span className="hidden sm:inline">About</span>
        </button>
      </div>

      {/* Right side: Actions / Profile / Settings */}
      <div className="flex items-center gap-3">
        {/* Custom Theme Dropdown */}
        <div className="relative group/theme py-1">
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/5 bg-bg-darker/40 hover:bg-bg-darker text-xs text-gray-400 hover:text-accent-yellow transition-all cursor-pointer font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{THEMES.find((t) => t.id === theme)?.name || "Theme"}</span>
          </button>
          
          {/* Dropdown Menu */}
          <div className="absolute right-0 top-full mt-2 w-48 bg-bg-darker border border-white/5 rounded-xl shadow-2xl scale-95 opacity-0 pointer-events-none group-hover/theme:scale-100 group-hover/theme:opacity-100 group-hover/theme:pointer-events-auto transition-all origin-top-right z-50 p-1 glass-panel">
            <div className="px-2 py-1.5 text-[10px] text-gray-500 uppercase tracking-wider border-b border-white/5 mb-1 font-semibold">
              Select Theme
            </div>
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => handleThemeChange(t.id)}
                className={`flex items-center justify-between w-full px-3 py-2 text-xs rounded-lg text-left transition-colors cursor-pointer ${
                  theme === t.id
                    ? "bg-accent-yellow/10 text-accent-yellow"
                    : "text-gray-400 hover:bg-white/5 hover:text-text-correct"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-white/10"
                    style={{ backgroundColor: t.accent }}
                  ></span>
                  <span>{t.name}</span>
                </div>
                {theme === t.id && <Check className="w-3 h-3" />}
              </button>
            ))}
          </div>
        </div>

        {/* Settings Bell */}
        <button
          onClick={onOpenSettings}
          className="p-2 rounded-lg border border-white/5 bg-bg-darker/40 hover:bg-bg-darker text-gray-400 hover:text-accent-yellow transition-all cursor-pointer relative"
          title="Settings"
        >
          <Settings className="w-4.5 h-4.5" />
        </button>

        {/* Profile */}
        <button
          onClick={onOpenProfile}
          className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border border-white/5 bg-bg-darker/40 hover:bg-bg-darker text-gray-400 hover:text-accent-yellow transition-all cursor-pointer group"
          title="Profile"
        >
          <div className="w-6 h-6 rounded-lg bg-white/5 group-hover:bg-accent-yellow/10 flex items-center justify-center transition-colors">
            <User className="w-4 h-4 text-gray-400 group-hover:text-accent-yellow transition-colors" />
          </div>
          <span className="text-xs font-semibold font-mono hidden md:inline">
            guest_typist
          </span>
        </button>
      </div>
    </nav>
  );
}
