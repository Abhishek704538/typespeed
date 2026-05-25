import React, { useRef, useState, useEffect, useLayoutEffect } from "react";
import { EyeOff, MousePointerClick } from "lucide-react";

export default function TypingArea({
  words,
  wordIndex,
  charIndex,
  isStarted,
  handleKeyDown,
  isFinished
}) {
  const containerRef = useRef(null);
  const wordsBoxRef = useRef(null);
  const activeCharRef = useRef(null);
  const inputRef = useRef(null);
  
  const [caretStyle, setCaretStyle] = useState({ left: 0, top: 0, height: 0 });
  const [isFocused, setIsFocused] = useState(true);
  const [scrollOffset, setScrollOffset] = useState(0);

  // Position caret and handle line scroll updates
  const updateCaretAndScroll = () => {
    if (!containerRef.current || !wordsBoxRef.current) return;

    const activeSpan = activeCharRef.current;
    if (activeSpan) {
      const activeRect = activeSpan.getBoundingClientRect();
      const containerRect = containerRef.current.getBoundingClientRect();

      // Set caret coordinates relative to container
      const currentWord = words[wordIndex];
      const atEndOfWord = currentWord && charIndex >= currentWord.characters.length;

      const newLeft = atEndOfWord
        ? activeRect.right - containerRect.left
        : activeRect.left - containerRect.left;
      const newTop = activeRect.top - containerRect.top;
      
      setCaretStyle({
        left: newLeft,
        top: newTop,
        height: activeRect.height
      });

      // Deterministic scrolling logic based on active word's offsetTop
      const activeWord = activeSpan.closest('.word');
      if (activeWord) {
        const wordTop = activeWord.offsetTop;
        const wordHeight = activeWord.offsetHeight || 36;
        
        // If the word is beyond the second line, scroll it up so it stays on the second line
        if (wordTop > wordHeight) {
          setScrollOffset(wordHeight - wordTop);
        } else {
          setScrollOffset(0);
        }
      }
    } else {
      // Fallback caret position at the beginning if no activeSpan is found
      const firstWordSpan = wordsBoxRef.current.querySelector(".word");
      if (firstWordSpan) {
        const firstCharSpan = firstWordSpan.querySelector(".char");
        if (firstCharSpan) {
          const charRect = firstCharSpan.getBoundingClientRect();
          const containerRect = containerRef.current.getBoundingClientRect();
          setCaretStyle({
            left: charRect.left - containerRect.left,
            top: charRect.top - containerRect.top,
            height: charRect.height
          });
        }
      }
    }
  };

  // Run layout updates before paint for maximum responsiveness
  useLayoutEffect(() => {
    if (!isFinished) {
      updateCaretAndScroll();
    }
  }, [wordIndex, charIndex, words, isFinished]);

  // Adjust scroll offset when test restarts
  useEffect(() => {
    if (!isStarted) {
      setScrollOffset(0);
    }
  }, [isStarted]);

  // Focus hidden input on click
  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
      setIsFocused(true);
    }
  };

  useEffect(() => {
    focusInput();
  }, [isFinished]);

  return (
    <div className="w-full max-w-4xl mx-auto mt-16 select-none relative">
      
      {/* Hidden input listener */}
      <textarea
        ref={inputRef}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="absolute opacity-0 pointer-events-none w-0 h-0"
        autoFocus
        tabIndex={0}
      />

      {/* Typing box container */}
      <div
        ref={containerRef}
        onClick={focusInput}
        className={`w-full min-h-[140px] max-h-[145px] p-2 relative overflow-hidden font-mono text-xl sm:text-2xl transition-all cursor-text rounded-2xl ${
          isFocused ? "" : "blur-xs opacity-40"
        }`}
      >
        {/* Blinking Caret */}
        {isFocused && !isFinished && (
          <div
            className={`absolute w-[2.5px] bg-accent-yellow rounded-full transition-all duration-75 ease-out ${
              isStarted ? "" : "animate-caret-blink"
            }`}
            style={{
              left: `${caretStyle.left}px`,
              top: `${caretStyle.top + 4}px`,
              height: `${caretStyle.height - 8}px`,
              boxShadow: "0 0 8px #e2b714"
            }}
          />
        )}

        {/* Scrollable Words Box */}
        <div
          ref={wordsBoxRef}
          className="flex flex-wrap gap-x-4 gap-y-2 select-none text-left transition-transform duration-300 ease-out"
          style={{ transform: `translateY(${scrollOffset}px)` }}
        >
          {words.map((word, wIdx) => {
            const isWordActive = wIdx === wordIndex;
            
            // Check if this word contains any typos
            const hasErrors = word.characters.some(
              (c) => c.status === "incorrect" || c.status === "extra"
            );

            return (
              <div
                key={wIdx}
                className={`word flex items-center relative py-1 rounded-md transition-all ${
                  isWordActive ? "border-b border-white/5 bg-white/[0.01]" : ""
                } ${hasErrors && !isWordActive ? "border-b border-red-500/30" : ""}`}
              >
                {word.characters.map((cObj, cIdx) => {
                  const isCharActive = isWordActive && cIdx === charIndex;
                  
                  // Setup reference to measure caret position
                  const isRef = isCharActive;

                  let colorClass = "text-text-upcoming";
                  if (cObj.status === "correct") {
                    colorClass = "text-text-correct";
                  } else if (cObj.status === "incorrect") {
                    colorClass = "text-text-wrong font-bold border-b-2 border-red-500/50";
                  } else if (cObj.status === "extra") {
                    colorClass = "text-text-wrong font-bold border-b border-red-500/80";
                  }

                  return (
                    <span
                      key={cIdx}
                      ref={isRef ? activeCharRef : null}
                      className={`char transition-colors duration-100 ${colorClass} ${
                        isCharActive ? "text-accent-yellow" : ""
                      }`}
                    >
                      {cObj.char}
                    </span>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* Focus Overlay */}
      {!isFocused && !isFinished && (
        <div
          onClick={focusInput}
          className="absolute inset-0 bg-bg-dark/45 flex flex-col items-center justify-center rounded-2xl cursor-pointer select-none gap-2 animate-in fade-in duration-200"
        >
          <MousePointerClick className="w-6 h-6 text-accent-yellow animate-bounce" />
          <span className="text-xs font-mono text-gray-400 font-semibold tracking-wider uppercase">
            Click here to resume focus
          </span>
        </div>
      )}
    </div>
  );
}
