import React, { useState } from "react";
import { X, Volume2, Music, Globe, FileText, Check } from "lucide-react";
import { setSoundType, setVolume } from "../utils/audio";

export default function SettingsModal({
  isOpen,
  onClose,
  currentLanguage,
  onLanguageChange,
  customText,
  onCustomTextChange,
  mode,
  setMode,
  onOpenCustomText
}) {
  const [activeSound, setActiveSound] = useState("clicky");
  const [activeVolume, setActiveVolume] = useState(50);

  if (!isOpen) return null;

  const handleSoundChange = (type) => {
    setActiveSound(type);
    setSoundType(type);
  };

  const handleVolumeChange = (e) => {
    const vol = parseInt(e.target.value);
    setActiveVolume(vol);
    setVolume(vol / 100);
  };

  const handleCustomTextSubmit = (text) => {
    onCustomTextChange(text);
    setMode("custom");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 select-none animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-bg-dark border border-white/5 rounded-3xl overflow-hidden shadow-2xl glass-panel animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
          <h2 className="text-lg font-bold font-mono text-text-correct flex items-center gap-2">
            <span>Settings</span>
            <span className="text-[10px] text-accent-yellow px-2 py-0.5 rounded bg-accent-yellow/10 font-sans uppercase">
              Configure
            </span>
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-text-correct transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col gap-6 overflow-y-auto max-h-[75vh]">
          {/* Sounds Config */}
          <div className="flex flex-col gap-3">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider font-mono flex items-center gap-1.5">
              <Music className="w-3.5 h-3.5" />
              <span>Keypress Sounds</span>
            </label>
            <div className="grid grid-cols-4 gap-2">
              {["clicky", "tactile", "linear", "bubble"].map((type) => (
                <button
                  key={type}
                  onClick={() => handleSoundChange(type)}
                  className={`py-2 px-1 text-xs rounded-xl font-semibold border transition-all cursor-pointer capitalize font-mono ${
                    activeSound === type
                      ? "bg-accent-yellow/10 border-accent-yellow text-accent-yellow"
                      : "bg-bg-darker/40 border-white/5 text-gray-400 hover:text-text-correct hover:bg-white/5"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {/* Volume slider */}
            <div className="flex items-center gap-4 mt-2 bg-bg-darker/30 border border-white/5 p-3 rounded-xl">
              <Volume2 className="w-4 h-4 text-gray-500" />
              <input
                type="range"
                min="0"
                max="100"
                value={activeVolume}
                onChange={handleVolumeChange}
                className="flex-grow h-1.5 rounded-lg bg-gray-700 accent-accent-yellow cursor-pointer"
              />
              <span className="text-xs font-mono text-gray-400 min-w-8 text-right">
                {activeVolume}%
              </span>
            </div>
          </div>

          {/* Language Selection */}
          <div className="flex flex-col gap-3">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider font-mono flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" />
              <span>Language Pack</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "english", label: "English" },
                { id: "spanish", label: "Spanish" },
                { id: "code", label: "Code Mode" },
              ].map((lang) => (
                <button
                  key={lang.id}
                  onClick={() => {
                    onLanguageChange(lang.id);
                    if (mode === "custom") setMode("time"); // reset if was custom
                  }}
                  className={`py-2.5 px-3 text-xs rounded-xl font-semibold border transition-all cursor-pointer flex items-center justify-between font-mono ${
                    currentLanguage === lang.id
                      ? "bg-accent-yellow/10 border-accent-yellow text-accent-yellow"
                      : "bg-bg-darker/40 border-white/5 text-gray-400 hover:text-text-correct hover:bg-white/5"
                  }`}
                >
                  <span>{lang.label}</span>
                  {currentLanguage === lang.id && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Text Mode */}
          <div className="flex flex-col gap-3 border-t border-white/5 pt-4">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider font-mono flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" />
              <span>Custom Text Mode</span>
            </label>
            <p className="text-[11px] text-gray-500 leading-relaxed font-sans">
              Enter custom text, code snippets, or quotes, randomize words, and load quick templates.
            </p>
            <button
              onClick={onOpenCustomText}
              className="w-full py-3 bg-white/5 border border-white/5 hover:bg-white/10 text-text-correct font-semibold text-xs rounded-xl transition-all cursor-pointer font-mono"
            >
              Configure Custom Text
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
