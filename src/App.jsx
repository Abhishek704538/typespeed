import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import TypingArea from "./components/TypingArea";
import KeyboardVisualizer from "./components/KeyboardVisualizer";
import LiveStats from "./components/LiveStats";
import ResultDashboard from "./components/ResultDashboard";
import Leaderboard from "./components/Leaderboard";
import SettingsModal from "./components/SettingsModal";
import ProfileModal from "./components/ProfileModal";
import CustomTextModal from "./components/CustomTextModal";
import { useTypingEngine } from "./hooks/useTypingEngine";
import { Clock, BookOpen, Quote, FileText, Settings, RefreshCw } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("typing"); // typing, leaderboard, about
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isCustomTextOpen, setIsCustomTextOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [theme, setTheme] = useState("charcoal");

  // Custom typing engine hook
  const {
    mode,
    setMode,
    modeValue,
    setModeValue,
    currentLanguage,
    setCurrentLanguage,
    customText,
    setCustomText,
    words,
    wordIndex,
    charIndex,
    isStarted,
    isFinished,
    timeLeft,
    timeElapsed,
    stats,
    chartData,
    activeKey,
    handleKeyDown,
    restart,
    initializeTest
  } = useTypingEngine("time", 30, "english");

  // Handle ESC shortcut for settings
  useEffect(() => {
    const handleGlobalKeys = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsSettingsOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalKeys);
    return () => window.removeEventListener("keydown", handleGlobalKeys);
  }, []);

  // Save results to local storage on test completion
  useEffect(() => {
    if (isFinished && stats.wpm > 0) {
      const record = {
        date: new Date().toISOString(),
        wpm: stats.wpm,
        accuracy: stats.accuracy,
        mode: mode,
        modeValue: modeValue,
        language: currentLanguage
      };
      
      try {
        const history = JSON.parse(localStorage.getItem("typing_history") || "[]");
        // Prevent duplicate logs from double renders
        const isDuplicate = history.some(
          (h) => Math.abs(new Date(h.date) - new Date(record.date)) < 1500
        );
        if (!isDuplicate) {
          history.push(record);
          localStorage.setItem("typing_history", JSON.stringify(history));
        }
      } catch (e) {
        console.error("Failed to save result to history", e);
      }
    }
  }, [isFinished, stats.wpm, stats.accuracy, mode, modeValue, currentLanguage]);

  return (
    <div className="min-h-screen bg-bg-dark text-text-correct flex flex-col justify-between font-sans selection:bg-accent-yellow/20 selection:text-accent-yellow">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Main Content Body */}
      <main className="flex-grow flex items-center justify-center py-10">
        
        {/* Practice Mode Tab */}
        {activeTab === "typing" && (
          <div className="w-full flex flex-col items-center">
            
            {!isFinished ? (
              <>
                {/* Subheader Mode Selectors (Visible only when not typing) */}
                {!isStarted && (
                  <div className="flex flex-wrap items-center justify-center gap-4 bg-bg-darker/50 border border-white/5 px-4 py-2.5 rounded-2xl mb-8 glass-panel text-xs font-mono font-semibold select-none">
                    
                    {/* Left: Mode Buttons */}
                    <div className="flex items-center gap-1.5 border-r border-white/5 pr-4 mr-2">
                      <button
                        onClick={() => {
                          setMode("time");
                          setModeValue(30);
                        }}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                          mode === "time"
                            ? "text-accent-yellow bg-accent-yellow/10"
                            : "text-gray-400 hover:text-text-correct hover:bg-white/5"
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5" />
                        <span>time</span>
                      </button>

                      <button
                        onClick={() => {
                          setMode("words");
                          setModeValue(25);
                        }}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                          mode === "words"
                            ? "text-accent-yellow bg-accent-yellow/10"
                            : "text-gray-400 hover:text-text-correct hover:bg-white/5"
                        }`}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>words</span>
                      </button>

                      <button
                        onClick={() => {
                          setMode("quote");
                        }}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                          mode === "quote"
                            ? "text-accent-yellow bg-accent-yellow/10"
                            : "text-gray-400 hover:text-text-correct hover:bg-white/5"
                        }`}
                      >
                        <Quote className="w-3.5 h-3.5" />
                        <span>quote</span>
                      </button>

                      <button
                        onClick={() => setIsCustomTextOpen(true)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                          mode === "custom"
                            ? "text-accent-yellow bg-accent-yellow/10"
                            : "text-gray-400 hover:text-text-correct hover:bg-white/5"
                        }`}
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>custom</span>
                      </button>
                    </div>

                    {/* Right: Sub-values (e.g. durations or wordcounts) */}
                    <div className="flex items-center gap-1">
                      {mode === "time" &&
                        [15, 30, 60, 120].map((v) => (
                          <button
                            key={v}
                            onClick={() => setModeValue(v)}
                            className={`px-2.5 py-1.5 rounded-md transition-colors cursor-pointer ${
                              modeValue === v
                                ? "text-accent-yellow font-bold"
                                : "text-gray-500 hover:text-text-correct"
                            }`}
                          >
                            {v}
                          </button>
                        ))}
                      {mode === "words" &&
                        [10, 25, 50, 100].map((v) => (
                          <button
                            key={v}
                            onClick={() => setModeValue(v)}
                            className={`px-2.5 py-1.5 rounded-md transition-colors cursor-pointer ${
                              modeValue === v
                                ? "text-accent-yellow font-bold"
                                : "text-gray-500 hover:text-text-correct"
                            }`}
                          >
                            {v}
                          </button>
                        ))}
                      {mode === "quote" && (
                        <span className="text-[10px] text-gray-500 px-2 py-0.5 rounded border border-white/5 bg-white/5">
                          standard quotes mode
                        </span>
                      )}
                      {mode === "custom" && (
                        <span className="text-[10px] text-gray-500 px-2 py-0.5 rounded border border-white/5 bg-white/5 max-w-[120px] truncate">
                          {customText ? "active snippet" : "unconfigured"}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Live Stats */}
                <LiveStats
                  mode={mode}
                  modeValue={modeValue}
                  wordIndex={wordIndex}
                  wordsCount={words.length}
                  timeLeft={timeLeft}
                  timeElapsed={timeElapsed}
                  isStarted={isStarted}
                  stats={stats}
                />

                {/* Core Typing Engine */}
                <TypingArea
                  words={words}
                  wordIndex={wordIndex}
                  charIndex={charIndex}
                  isStarted={isStarted}
                  handleKeyDown={handleKeyDown}
                  isFinished={isFinished}
                />

                {/* Restart helper */}
                <div className="mt-8 flex flex-col items-center justify-center gap-2 select-none">
                  <button
                    onClick={restart}
                    className="p-3 rounded-full hover:bg-white/5 text-gray-500 hover:text-accent-yellow transition-all duration-200 cursor-pointer active:scale-95 group"
                    title="Restart Practice"
                  >
                    <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-300" />
                  </button>
                  <div className="flex items-center gap-1.5 text-[10px] text-gray-500 font-mono">
                    <span className="px-1.5 py-0.5 rounded border border-white/5 bg-bg-darker/60 font-semibold shadow">
                      tab
                    </span>
                    <span>- restart</span>
                  </div>
                </div>

                {/* Keyboard Visualizer */}
                <KeyboardVisualizer activeKey={activeKey} />
              </>
            ) : (
              /* End of Test - Result dashboard panel */
              <ResultDashboard
                stats={stats}
                chartData={chartData}
                mode={mode}
                modeValue={modeValue}
                onRestart={restart}
              />
            )}
          </div>
        )}

        {/* Global Leaderboard Tab */}
        {activeTab === "leaderboard" && <Leaderboard />}

        {/* About Section Tab */}
        {activeTab === "about" && (
          <div className="w-full max-w-2xl mx-auto px-4 select-none animate-in fade-in duration-300">
            <div className="glass-panel p-8 rounded-3xl border border-white/5 bg-bg-darker/15">
              <h2 className="text-xl font-bold font-mono text-text-correct mb-4 flex items-center gap-2">
                <span>Monkeytype Clone</span>
                <span className="text-[10px] text-accent-yellow bg-accent-yellow/10 px-2 py-0.5 rounded font-sans uppercase">
                  Open Source
                </span>
              </h2>
              
              <p className="text-sm text-gray-400 leading-relaxed mb-6 font-sans">
                A state-of-the-art, premium typing speed application designed to test your limits. Emulates the iconic Monkeytype distraction-free layout, offering beautiful color variables, keypress sound effects, dynamic analytics graphs, and zero input lag.
              </p>

              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-widest font-mono mb-3">
                Main Highlights
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono text-gray-400 mb-8">
                <li className="flex items-start gap-2">
                  <span className="text-accent-yellow font-extrabold">&bull;</span>
                  <span>Synthesized audio mechanical clicks (linear, clicky, tactiles)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-yellow font-extrabold">&bull;</span>
                  <span>ANSI keyboard visualizer highlighting active presses</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-yellow font-extrabold">&bull;</span>
                  <span>Recharts responsive speed & error analytics graphing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-yellow font-extrabold">&bull;</span>
                  <span>Offline Local Storage and mock Firebase authentication profile systems</span>
                </li>
              </ul>

              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-widest font-mono mb-3">
                Shortcut Reference
              </h3>
              <div className="p-4 rounded-2xl bg-bg-darker border border-white/5 grid grid-cols-3 gap-4 text-center font-mono text-xs">
                <div>
                  <span className="px-2 py-0.5 rounded border border-white/5 bg-white/5 font-semibold text-[11px] block mx-auto w-fit mb-1">
                    Tab
                  </span>
                  <span className="text-gray-500 text-[10px]">Restart test</span>
                </div>
                <div>
                  <span className="px-2 py-0.5 rounded border border-white/5 bg-white/5 font-semibold text-[11px] block mx-auto w-fit mb-1">
                    Escape
                  </span>
                  <span className="text-gray-500 text-[10px]">Toggle settings</span>
                </div>
                <div>
                  <span className="px-2 py-0.5 rounded border border-white/5 bg-white/5 font-semibold text-[11px] block mx-auto w-fit mb-1">
                    Space
                  </span>
                  <span className="text-gray-500 text-[10px]">Next word</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer Info */}
      <footer className="w-full text-center py-6 text-xs text-gray-500 font-mono select-none border-t border-[rgba(255,255,255,0.02)]">
        <div className="flex items-center justify-center gap-4">
          <button 
            onClick={() => setIsSettingsOpen(true)}
            className="hover:text-accent-yellow transition-colors flex items-center gap-1 cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Settings</span>
          </button>
          <span>&bull;</span>
          <span>esc - settings menu</span>
          <span>&bull;</span>
          <span className="text-gray-600">inspired by monkeytype</span>
        </div>
      </footer>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        currentLanguage={currentLanguage}
        onLanguageChange={setCurrentLanguage}
        customText={customText}
        onCustomTextChange={setCustomText}
        mode={mode}
        setMode={setMode}
        onOpenCustomText={() => {
          setIsSettingsOpen(false);
          setIsCustomTextOpen(true);
        }}
      />

      {/* Custom Text Modal */}
      <CustomTextModal
        isOpen={isCustomTextOpen}
        onClose={() => setIsCustomTextOpen(false)}
        customText={customText}
        onCustomTextChange={setCustomText}
        setMode={setMode}
      />

      {/* Profile Modal */}
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />
    </div>
  );
}
