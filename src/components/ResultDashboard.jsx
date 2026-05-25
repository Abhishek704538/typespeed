import React, { useEffect } from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { RefreshCw, Copy, Share2, Award, Zap, AlertCircle, Percent } from "lucide-react";
import confetti from "canvas-confetti";

export default function ResultDashboard({ stats, chartData, mode, modeValue, onRestart }) {
  // Fire confetti on completion for premium reward feeling
  useEffect(() => {
    const duration = 2 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#e2b714", "#ffffff", "#646669"]
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#e2b714", "#ffffff", "#646669"]
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  const copyStats = () => {
    const text = `Monkeytype Clone Results:
WPM: ${stats.wpm}
Raw WPM: ${stats.rawWpm}
Accuracy: ${stats.accuracy}%
Mistakes: ${stats.mistakes}
Correct Characters: ${stats.correctChars}
Incorrect Characters: ${stats.incorrectChars}
Typed on premium speed typist website.`;
    navigator.clipboard.writeText(text);
    alert("Results copied to clipboard!");
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 select-none animate-in fade-in zoom-in duration-300">
      {/* Top metrics grids */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 text-mono">
        {/* WPM Panel */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden border border-white/5 bg-bg-darker/30">
          <div className="absolute top-2 right-2 text-accent-yellow/20">
            <Zap className="w-12 h-12" />
          </div>
          <span className="text-[11px] text-gray-500 uppercase tracking-widest font-semibold mb-1">
            WPM
          </span>
          <span className="text-5xl font-bold text-accent-yellow">
            {stats.wpm}
          </span>
          <span className="text-[10px] text-gray-400 mt-1">
            raw: {stats.rawWpm}
          </span>
        </div>

        {/* Accuracy Panel */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden border border-white/5 bg-bg-darker/30">
          <div className="absolute top-2 right-2 text-text-correct/20">
            <Percent className="w-12 h-12" />
          </div>
          <span className="text-[11px] text-gray-500 uppercase tracking-widest font-semibold mb-1">
            Accuracy
          </span>
          <span className="text-5xl font-bold text-text-correct">
            {stats.accuracy}%
          </span>
          <span className="text-[10px] text-gray-400 mt-1">
            errors: {stats.mistakes}
          </span>
        </div>

        {/* Key Metrics Panel */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden border border-white/5 bg-bg-darker/30">
          <div className="absolute top-2 right-2 text-text-correct/20">
            <Award className="w-12 h-12" />
          </div>
          <span className="text-[11px] text-gray-500 uppercase tracking-widest font-semibold mb-1">
            Characters
          </span>
          <span className="text-3xl font-bold text-text-correct">
            {stats.correctChars} <span className="text-gray-600">/</span> <span className="text-text-wrong">{stats.incorrectChars}</span>
          </span>
          <span className="text-[9px] text-gray-400 mt-2 font-semibold">
            extra: {stats.extraChars} &bull; missed: {stats.missedChars}
          </span>
        </div>

        {/* Mode info Panel */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden border border-white/5 bg-bg-darker/30">
          <div className="absolute top-2 right-2 text-gray-500/10">
            <AlertCircle className="w-12 h-12" />
          </div>
          <span className="text-[11px] text-gray-500 uppercase tracking-widest font-semibold mb-1">
            Mode Info
          </span>
          <span className="text-2xl font-bold text-text-correct capitalize">
            {mode}
          </span>
          <span className="text-[10px] text-gray-400 mt-1 font-semibold">
            {mode === "time" ? `${modeValue} seconds` : `custom settings`}
          </span>
        </div>
      </div>

      {/* Speed chart graph */}
      <div className="glass-panel p-6 rounded-3xl border border-white/5 bg-bg-darker/20 mb-8">
        <h3 className="text-sm font-semibold font-mono text-gray-400 mb-6 flex items-center gap-2">
          <span>Performance Graph</span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent-yellow animate-ping"></span>
        </h3>
        
        <div className="w-full h-64 md:h-72">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{ top: 5, right: 20, left: -20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                <XAxis 
                  dataKey="time" 
                  stroke="#4b5563" 
                  tickLine={false}
                  axisLine={false}
                  label={{ value: "seconds", position: "insideBottomRight", offset: -5, fill: "#6b7280" }}
                />
                <YAxis 
                  stroke="#4b5563" 
                  tickLine={false}
                  axisLine={false}
                  label={{ value: "WPM", angle: -90, position: "insideLeft", offset: 10, fill: "#6b7280" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(30, 32, 36, 0.95)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "12px",
                    color: "#f3f4f6"
                  }}
                />
                <Legend iconType="circle" />
                <Line
                  type="monotone"
                  dataKey="wpm"
                  name="WPM"
                  stroke="#e2b714"
                  strokeWidth={3}
                  dot={{ r: 2, strokeWidth: 1 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="raw"
                  name="Raw WPM"
                  stroke="#4b5563"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-500 font-mono text-xs">
              No chart points captured. Try typing longer!
            </div>
          )}
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={onRestart}
          className="flex items-center gap-2 px-6 py-3 bg-accent-yellow text-bg-dark font-bold text-sm rounded-xl cursor-pointer shadow-lg shadow-accent-yellow/10 hover:shadow-accent-yellow/20 hover:scale-[1.02] active:scale-[0.98] transition-all font-mono"
        >
          <RefreshCw className="w-4 h-4 animate-spin-hover" />
          <span>Restart Practice</span>
        </button>

        <button
          onClick={copyStats}
          className="flex items-center gap-2 px-5 py-3 border border-white/5 bg-bg-darker/60 hover:bg-bg-darker text-text-correct text-sm rounded-xl cursor-pointer hover:border-white/10 hover:scale-[1.02] active:scale-[0.98] transition-all font-mono"
        >
          <Copy className="w-4 h-4" />
          <span>Copy Results</span>
        </button>

        <button
          onClick={() => {
            const tweetUrl = `https://twitter.com/intent/tweet?text=I%20just%20achieved%20${stats.wpm}%20WPM%20with%20${stats.accuracy}%25%20accuracy%20on%20Monkeytype%20Clone!%20Can%20you%20beat%20me?`;
            window.open(tweetUrl, "_blank");
          }}
          className="flex items-center gap-2 px-5 py-3 border border-white/5 bg-bg-darker/60 hover:bg-bg-darker text-text-correct text-sm rounded-xl cursor-pointer hover:border-white/10 hover:scale-[1.02] active:scale-[0.98] transition-all font-mono"
        >
          <Share2 className="w-4 h-4" />
          <span>Share to X</span>
        </button>
      </div>

      <div className="text-center mt-6 text-xs text-gray-500 font-mono">
        Protip: Press <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5">Tab</span> key to instantly start a new test.
      </div>
    </div>
  );
}
