import React, { useState, useEffect } from "react";
import { X, Play, RefreshCw, FileCode, Type } from "lucide-react";

const PRESETS = [
  {
    name: "JavaScript Methods",
    text: "const doubled = numbers.map(n => n * 2); const active = users.filter(u => u.isActive); const total = items.reduce((acc, curr) => acc + curr.price, 0);"
  },
  {
    name: "HTML Semantic Layout",
    text: "<main className='container mx-auto px-4 py-8'> <header className='flex justify-between items-center mb-12'> <nav> <ul className='flex gap-6'> <li>Home</li> <li>Practice</li> </ul> </nav> </header> </main>"
  },
  {
    name: "CSS Flexbox & Grid",
    text: "display: flex; flex-direction: column; justify-content: space-between; items-center: center; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));"
  },
  {
    name: "English Pangrams",
    text: "The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs. Jackdaws love my big sphinx of quartz. How vexingly quick daft zebras jump!"
  },
  {
    name: "SQL Queries",
    text: "SELECT users.id, profiles.bio, posts.title FROM users JOIN profiles ON users.id = profiles.user_id LEFT JOIN posts ON users.id = posts.author_id WHERE users.status = 'active';"
  }
];

export default function CustomTextModal({
  isOpen,
  onClose,
  customText,
  onCustomTextChange,
  setMode
}) {
  const [text, setText] = useState(customText || "");
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    setText(customText || "");
  }, [customText, isOpen]);

  useEffect(() => {
    const trimmed = text.trim();
    if (trimmed === "") {
      setWordCount(0);
      setCharCount(0);
    } else {
      setWordCount(trimmed.split(/\s+/).length);
      setCharCount(trimmed.length);
    }
  }, [text]);

  if (!isOpen) return null;

  const handleApply = (shouldRandomize = false) => {
    let finalPayload = text.trim() || "type something to start";
    if (shouldRandomize) {
      const wordsArr = finalPayload.split(/\s+/);
      // Fisher-Yates shuffle
      for (let i = wordsArr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [wordsArr[i], wordsArr[j]] = [wordsArr[j], wordsArr[i]];
      }
      finalPayload = wordsArr.join(" ");
    }
    onCustomTextChange(finalPayload);
    setMode("custom");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 select-none animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-bg-dark border border-white/5 rounded-3xl overflow-hidden shadow-2xl glass-panel animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
          <h2 className="text-lg font-bold font-mono text-text-correct flex items-center gap-2">
            <Type className="w-5 h-5 text-accent-yellow" />
            <span>Custom Text Practice</span>
            <span className="text-[10px] text-accent-yellow px-2 py-0.5 rounded bg-accent-yellow/10 font-sans uppercase">
              Mode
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
        <div className="p-6 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider font-mono">
              Presets & Quick Templates
            </span>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => setText(preset.text)}
                  className="px-3 py-1.5 text-xs rounded-xl border border-white/5 bg-bg-darker/40 hover:bg-white/5 text-gray-400 hover:text-accent-yellow transition-all cursor-pointer font-mono flex items-center gap-1.5"
                >
                  <FileCode className="w-3.5 h-3.5" />
                  <span>{preset.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 relative">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider font-mono flex justify-between">
              <span>Your Custom Text</span>
              <span className="text-gray-600 lowercase font-normal">
                {wordCount} words / {charCount} chars
              </span>
            </span>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste or write your custom code snippet, poem, paragraph, or typing drill here..."
              rows={8}
              className="w-full p-4 bg-bg-darker/60 border border-white/5 rounded-2xl text-text-correct text-sm font-mono focus:outline-none focus:border-accent-yellow/40 focus:ring-1 focus:ring-accent-yellow/20 resize-none placeholder:text-gray-600 placeholder:font-sans"
              autoFocus
            />
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
            <button
              onClick={() => handleApply(true)}
              disabled={!text.trim()}
              className="py-3 px-4 bg-bg-darker hover:bg-white/5 border border-white/5 disabled:opacity-40 disabled:pointer-events-none text-gray-400 hover:text-text-correct font-semibold text-xs rounded-2xl transition-all cursor-pointer font-mono flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Randomize & Practice</span>
            </button>
            <button
              onClick={() => handleApply(false)}
              disabled={!text.trim()}
              className="py-3 px-4 bg-accent-yellow text-bg-dark hover:bg-accent-yellow/90 disabled:opacity-40 disabled:pointer-events-none font-bold text-xs rounded-2xl transition-all cursor-pointer font-mono flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Start Practice</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
