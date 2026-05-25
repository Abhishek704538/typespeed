import React, { useState, useEffect } from "react";
import { Trophy, Clock, Zap, Target, Award, User } from "lucide-react";

const MOCK_LEADERS = {
  15: [
    { rank: 1, name: "wpm_wizard", wpm: 184, accuracy: 100, date: "2026-05-24" },
    { rank: 2, name: "fingers_of_fire", wpm: 169, accuracy: 98, date: "2026-05-23" },
    { rank: 3, name: "clicky_mx_blue", wpm: 152, accuracy: 99, date: "2026-05-22" },
  ],
  30: [
    { rank: 1, name: "type_lord", wpm: 172, accuracy: 100, date: "2026-05-24" },
    { rank: 2, name: "spacebar_ninja", wpm: 158, accuracy: 97, date: "2026-05-21" },
    { rank: 3, name: "qwerty_queen", wpm: 145, accuracy: 99, date: "2026-05-20" },
  ],
  60: [
    { rank: 1, name: "keyboard_cat", wpm: 161, accuracy: 99, date: "2026-05-23" },
    { rank: 2, name: "mechanical_monk", wpm: 151, accuracy: 100, date: "2026-05-22" },
    { rank: 3, name: "double_shift", wpm: 138, accuracy: 96, date: "2026-05-19" },
  ],
};

export default function Leaderboard() {
  const [activeDuration, setActiveDuration] = useState(30);
  const [leaderboardData, setLeaderboardData] = useState([]);

  useEffect(() => {
    // Load local history to insert user high score if they qualify
    const localHistory = localStorage.getItem("typing_history");
    const mockLeaders = [...MOCK_LEADERS[activeDuration]];
    
    if (localHistory) {
      try {
        const parsed = JSON.parse(localHistory);
        // Find best score for activeDuration
        const eligible = parsed.filter(
          (h) => h.mode === "time" && parseInt(h.modeValue) === activeDuration
        );
        if (eligible.length > 0) {
          const bestUserScore = Math.max(...eligible.map((h) => h.wpm));
          const bestLog = eligible.find((h) => h.wpm === bestUserScore);
          
          // Insert user
          mockLeaders.push({
            rank: 0, // calculated later
            name: "guest_typist (You)",
            wpm: bestLog.wpm,
            accuracy: bestLog.accuracy,
            date: bestLog.date.split("T")[0]
          });
        }
      } catch (e) {
        console.error(e);
      }
    }

    // Sort by WPM descending
    mockLeaders.sort((a, b) => b.wpm - a.wpm);
    
    // Assign ranks
    const ranked = mockLeaders.map((item, idx) => ({
      ...item,
      rank: idx + 1
    }));

    setLeaderboardData(ranked);
  }, [activeDuration]);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 select-none animate-in fade-in duration-300">
      
      {/* Title */}
      <div className="flex flex-col items-center justify-center gap-2 mb-8 text-center">
        <div className="w-12 h-12 rounded-2xl bg-accent-yellow/10 flex items-center justify-center border border-accent-yellow/20">
          <Trophy className="w-6 h-6 text-accent-yellow" />
        </div>
        <h2 className="text-xl font-bold font-mono text-text-correct">
          Global Typing Arena
        </h2>
        <p className="text-xs text-gray-500 max-w-md leading-relaxed font-sans">
          Top typists worldwide. Complete a time trial test to insert your name on the hall of fame.
        </p>
      </div>

      {/* Mode Filters */}
      <div className="flex items-center justify-center gap-2 mb-6 font-mono">
        {[15, 30, 60].map((duration) => (
          <button
            key={duration}
            onClick={() => setActiveDuration(duration)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer flex items-center gap-1.5 ${
              activeDuration === duration
                ? "bg-accent-yellow border-accent-yellow text-bg-dark font-bold"
                : "bg-bg-darker/60 border-white/5 text-gray-400 hover:text-text-correct hover:border-white/10"
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{duration}s Mode</span>
          </button>
        ))}
      </div>

      {/* Leaderboard Table */}
      <div className="glass-panel border border-white/5 rounded-3xl overflow-hidden bg-bg-darker/10 shadow-2xl">
        <table className="w-full text-left font-mono text-xs border-collapse">
          <thead>
            <tr className="bg-bg-darker/60 border-b border-white/5 text-gray-500 uppercase text-[10px] font-semibold">
              <th className="p-4 pl-6 w-20">Rank</th>
              <th className="p-4">Typist</th>
              <th className="p-4 flex items-center gap-1"><Zap className="w-3.5 h-3.5" /> Speed</th>
              <th className="p-4"><Target className="w-3.5 h-3.5" /> Accuracy</th>
              <th className="p-4 pr-6">Record Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {leaderboardData.map((leader) => {
              const isUser = leader.name.includes("You");
              
              // Top-3 styling badge
              let rankStyle = "text-gray-400";
              let rankBg = "";
              if (leader.rank === 1) {
                rankStyle = "text-yellow-400 font-extrabold";
                rankBg = "bg-yellow-400/15 border border-yellow-400/20";
              } else if (leader.rank === 2) {
                rankStyle = "text-slate-300 font-extrabold";
                rankBg = "bg-slate-300/15 border border-slate-300/20";
              } else if (leader.rank === 3) {
                rankStyle = "text-amber-600 font-extrabold";
                rankBg = "bg-amber-600/15 border border-amber-600/20";
              }

              return (
                <tr
                  key={leader.rank + "-" + leader.name}
                  className={`transition-colors ${
                    isUser
                      ? "bg-accent-yellow/10 hover:bg-accent-yellow/15"
                      : "hover:bg-white/5"
                  }`}
                >
                  <td className="p-4 pl-6">
                    {leader.rank <= 3 ? (
                      <span className={`px-2.5 py-1 rounded-lg text-[10px] ${rankStyle} ${rankBg}`}>
                        #{leader.rank}
                      </span>
                    ) : (
                      <span className="pl-2.5">#{leader.rank}</span>
                    )}
                  </td>
                  <td className="p-4 font-bold flex items-center gap-2">
                    <User className={`w-4 h-4 ${isUser ? 'text-accent-yellow' : 'text-gray-500'}`} />
                    <span className={isUser ? "text-accent-yellow" : "text-text-correct"}>
                      {leader.name}
                    </span>
                  </td>
                  <td className="p-4 text-accent-yellow font-extrabold text-sm">
                    {leader.wpm} WPM
                  </td>
                  <td className="p-4 text-text-correct font-semibold">
                    {leader.accuracy}%
                  </td>
                  <td className="p-4 pr-6 text-gray-500">
                    {leader.date}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
