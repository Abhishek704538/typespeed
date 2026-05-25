import React from "react";

// Standard QWERTY Layout rows
const keyRows = [
  // Row 1
  [
    { key: "`", label: "~", size: "w-10 sm:w-12" },
    { key: "1", label: "1", size: "w-10 sm:w-12" },
    { key: "2", label: "2", size: "w-10 sm:w-12" },
    { key: "3", label: "3", size: "w-10 sm:w-12" },
    { key: "4", label: "4", size: "w-10 sm:w-12" },
    { key: "5", label: "5", size: "w-10 sm:w-12" },
    { key: "6", label: "6", size: "w-10 sm:w-12" },
    { key: "7", label: "7", size: "w-10 sm:w-12" },
    { key: "8", label: "8", size: "w-10 sm:w-12" },
    { key: "9", label: "9", size: "w-10 sm:w-12" },
    { key: "0", label: "0", size: "w-10 sm:w-12" },
    { key: "-", label: "-", size: "w-10 sm:w-12" },
    { key: "=", label: "+", size: "w-10 sm:w-12" },
    { key: "backspace", label: "back", size: "flex-grow" },
  ],
  // Row 2
  [
    { key: "tab", label: "tab", size: "w-14 sm:w-16" },
    { key: "q", label: "Q", size: "w-10 sm:w-12" },
    { key: "w", label: "W", size: "w-10 sm:w-12" },
    { key: "e", label: "E", size: "w-10 sm:w-12" },
    { key: "r", label: "R", size: "w-10 sm:w-12" },
    { key: "t", label: "T", size: "w-10 sm:w-12" },
    { key: "y", label: "Y", size: "w-10 sm:w-12" },
    { key: "u", label: "U", size: "w-10 sm:w-12" },
    { key: "i", label: "I", size: "w-10 sm:w-12" },
    { key: "o", label: "O", size: "w-10 sm:w-12" },
    { key: "p", label: "P", size: "w-10 sm:w-12" },
    { key: "[", label: "{", size: "w-10 sm:w-12" },
    { key: "]", label: "}", size: "w-10 sm:w-12" },
    { key: "\\", label: "|", size: "w-10 sm:w-12" },
  ],
  // Row 3
  [
    { key: "capslock", label: "caps", size: "w-16 sm:w-20" },
    { key: "a", label: "A", size: "w-10 sm:w-12" },
    { key: "s", label: "S", size: "w-10 sm:w-12" },
    { key: "d", label: "D", size: "w-10 sm:w-12" },
    { key: "f", label: "F", size: "w-10 sm:w-12" },
    { key: "g", label: "G", size: "w-10 sm:w-12" },
    { key: "h", label: "H", size: "w-10 sm:w-12" },
    { key: "j", label: "J", size: "w-10 sm:w-12" },
    { key: "k", label: "K", size: "w-10 sm:w-12" },
    { key: "l", label: "L", size: "w-10 sm:w-12" },
    { key: ";", label: ":", size: "w-10 sm:w-12" },
    { key: "'", label: "\"", size: "w-10 sm:w-12" },
    { key: "enter", label: "enter", size: "flex-grow" },
  ],
  // Row 4
  [
    { key: "shift", label: "shift", size: "w-20 sm:w-24" },
    { key: "z", label: "Z", size: "w-10 sm:w-12" },
    { key: "x", label: "X", size: "w-10 sm:w-12" },
    { key: "c", label: "C", size: "w-10 sm:w-12" },
    { key: "v", label: "V", size: "w-10 sm:w-12" },
    { key: "b", label: "B", size: "w-10 sm:w-12" },
    { key: "n", label: "N", size: "w-10 sm:w-12" },
    { key: "m", label: "M", size: "w-10 sm:w-12" },
    { key: ",", label: "<", size: "w-10 sm:w-12" },
    { key: ".", label: ">", size: "w-10 sm:w-12" },
    { key: "/", label: "?", size: "w-10 sm:w-12" },
    { key: "shift-right", label: "shift", size: "flex-grow" },
  ],
  // Row 5
  [
    { key: "control", label: "ctrl", size: "w-12 sm:w-14" },
    { key: "meta", label: "cmd", size: "w-10 sm:w-12" },
    { key: "alt", label: "opt", size: "w-10 sm:w-12" },
    { key: " ", label: "", size: "w-[180px] sm:w-[280px] md:w-[320px] flex-grow" }, // Spacebar
    { key: "alt-right", label: "opt", size: "w-10 sm:w-12" },
    { key: "meta-right", label: "cmd", size: "w-10 sm:w-12" },
    { key: "control-right", label: "ctrl", size: "w-12 sm:w-14" },
  ],
];

export default function KeyboardVisualizer({ activeKey }) {
  // Normalize some key combinations for the visualizer
  const isKeyActive = (key) => {
    if (!activeKey) return false;
    
    const lowerActive = activeKey.toLowerCase();
    
    if (key === " ") return lowerActive === "space" || lowerActive === " ";
    if (key === "backspace") return lowerActive === "backspace";
    if (key === "tab") return lowerActive === "tab";
    if (key === "capslock") return lowerActive === "capslock";
    if (key === "enter") return lowerActive === "enter";
    if (key === "shift" || key === "shift-right") return lowerActive === "shift";
    if (key === "control" || key === "control-right") return lowerActive === "control";
    if (key === "alt" || key === "alt-right") return lowerActive === "alt";
    if (key === "meta" || key === "meta-right") return lowerActive === "meta";
    
    return key.toLowerCase() === lowerActive;
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-12 p-5 rounded-2xl bg-bg-darker/40 border border-white/5 shadow-2xl glass-panel hidden md:block select-none">
      <div className="flex flex-col gap-1.5 sm:gap-2">
        {keyRows.map((row, rIdx) => (
          <div key={rIdx} className="flex justify-center gap-1.5 sm:gap-2">
            {row.map((kObj) => {
              const active = isKeyActive(kObj.key);
              return (
                <div
                  key={kObj.key}
                  className={`h-10 sm:h-12 rounded-lg flex items-center justify-center text-[10px] sm:text-xs font-mono font-semibold transition-all border ${kObj.size} ${
                    active
                      ? "bg-accent-yellow border-accent-yellow text-bg-dark font-bold scale-[0.96] translate-y-0.5 shadow-lg shadow-accent-yellow/30"
                      : "bg-bg-darker/70 border-white/5 text-gray-500 hover:text-gray-400 hover:border-white/10"
                  }`}
                >
                  {kObj.label}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-3 text-[10px] text-gray-500 font-mono">
        Visual Keyboard feedback &bull; response rate: ultra-fast
      </div>
    </div>
  );
}
