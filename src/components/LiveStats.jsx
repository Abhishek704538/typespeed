import React from "react";

export default function LiveStats({
  mode,
  modeValue,
  wordIndex,
  wordsCount,
  timeLeft,
  timeElapsed,
  isStarted,
  stats
}) {
  if (!isStarted) return null;

  return (
    <div className="w-full max-w-4xl mx-auto mb-6 px-4 flex items-center justify-between font-mono select-none">
      {/* Time or Words Progress */}
      <div className="text-3xl sm:text-4xl font-semibold text-accent-yellow transition-all duration-300">
        {mode === "time" ? (
          <span>{timeLeft}s</span>
        ) : (
          <span>
            {wordIndex}/{wordsCount}
          </span>
        )}
      </div>

      {/* Live Speed metrics */}
      <div className="flex items-center gap-6 text-sm text-gray-500">
        <div className="flex flex-col items-end">
          <span className="text-xs text-gray-500 uppercase tracking-wider">Live WPM</span>
          <span className="text-lg sm:text-xl font-semibold text-text-correct">
            {stats.wpm}
          </span>
        </div>

        <div className="w-[1px] h-8 bg-white/5"></div>

        <div className="flex flex-col items-end">
          <span className="text-xs text-gray-500 uppercase tracking-wider">Accuracy</span>
          <span className="text-lg sm:text-xl font-semibold text-text-correct">
            {stats.accuracy}%
          </span>
        </div>

        <div className="w-[1px] h-8 bg-white/5"></div>

        <div className="flex flex-col items-end">
          <span className="text-xs text-gray-500 uppercase tracking-wider">Mistakes</span>
          <span className="text-lg sm:text-xl font-semibold text-text-wrong">
            {stats.mistakes}
          </span>
        </div>
      </div>
    </div>
  );
}
