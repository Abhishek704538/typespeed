import { useState, useEffect, useCallback, useRef } from "react";
import { getRandomWords, getRandomQuote } from "../utils/words";
import { playKeySound } from "../utils/audio";

export const useTypingEngine = (initialMode = "time", initialModeValue = 30, language = "english") => {
  const [mode, setMode] = useState(initialMode); // time, words, quote, custom
  const [modeValue, setModeValue] = useState(initialModeValue);
  const [currentLanguage, setCurrentLanguage] = useState(language);
  const [customText, setCustomText] = useState("");

  const [words, setWords] = useState([]); // [{ text: 'hello', chars: [{ char: 'h', status: 'untyped' }] }]
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0); // within the current word
  
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(mode === "time" ? initialModeValue : 0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  
  // Tracking stats
  const [stats, setStats] = useState({
    wpm: 0,
    rawWpm: 0,
    accuracy: 100,
    correctChars: 0,
    incorrectChars: 0,
    extraChars: 0,
    missedChars: 0,
    mistakes: 0, // total mistakes made during session
  });
  
  // History for Recharts graph
  const [chartData, setChartData] = useState([]);
  
  const timerRef = useRef(null);
  const startTimeRef = useRef(null);
  const totalKeysPressedRef = useRef(0);
  const totalCorrectKeysRef = useRef(0);
  const totalMistakesRef = useRef(0);

  // Initialize words based on mode
  const initializeTest = useCallback((selectedMode = mode, selectedValue = modeValue, selectedLang = currentLanguage) => {
    let wordList = [];
    if (selectedMode === "time") {
      // time mode: generate a large block of words (e.g. 100 words)
      wordList = getRandomWords(selectedLang, 100);
      setTimeLeft(selectedValue);
    } else if (selectedMode === "words") {
      wordList = getRandomWords(selectedLang, selectedValue);
      setTimeLeft(0);
    } else if (selectedMode === "quote") {
      const quoteObj = getRandomQuote();
      wordList = quoteObj.text.split(" ");
      setTimeLeft(0);
    } else if (selectedMode === "custom") {
      wordList = (customText.trim() || "type something to start").split(/\s+/);
      setTimeLeft(0);
    }

    const wordsData = wordList.map((word) => {
      const chars = word.split("").map((c) => ({
        char: c,
        status: "untyped", // untyped, correct, incorrect, extra
      }));
      return {
        text: word,
        characters: chars,
        hasExtra: false,
      };
    });

    setWords(wordsData);
    setWordIndex(0);
    setCharIndex(0);
    setIsStarted(false);
    setIsFinished(false);
    setTimeElapsed(0);
    totalKeysPressedRef.current = 0;
    totalCorrectKeysRef.current = 0;
    totalMistakesRef.current = 0;
    setChartData([]);
    setStats({
      wpm: 0,
      rawWpm: 0,
      accuracy: 100,
      correctChars: 0,
      incorrectChars: 0,
      extraChars: 0,
      missedChars: 0,
      mistakes: 0,
    });
    
    if (timerRef.current) clearInterval(timerRef.current);
    startTimeRef.current = null;
  }, [mode, modeValue, currentLanguage, customText]);

  // Restart shortcut helper
  const restart = useCallback(() => {
    initializeTest(mode, modeValue, currentLanguage);
  }, [initializeTest, mode, modeValue, currentLanguage]);

  // End the typing session
  const finishTest = useCallback(() => {
    setIsFinished(true);
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  // Compute live speeds
  const computeStats = useCallback(() => {
    if (!startTimeRef.current) return;
    
    const elapsed = (Date.now() - startTimeRef.current) / 1000;
    if (elapsed <= 0) return;
    
    const minutes = elapsed / 60;
    
    // Count characters based on states
    let correct = 0;
    let incorrect = 0;
    let extra = 0;
    let untyped = 0;
    
    words.forEach((w) => {
      w.characters.forEach((c) => {
        if (c.status === "correct") correct++;
        else if (c.status === "incorrect") incorrect++;
        else if (c.status === "extra") extra++;
        else if (c.status === "untyped") untyped++;
      });
    });
    
    // WPM is standardly calculated on correct keystrokes
    // include spacebar clicks in correct characters
    const spacesCount = wordIndex;
    const totalCorrectChars = correct + spacesCount;
    const wpmVal = Math.round((totalCorrectChars / 5) / minutes);
    
    // Raw WPM: total keys typed / 5 / minutes
    const rawWpmVal = Math.round((totalKeysPressedRef.current / 5) / minutes);
    
    // Accuracy
    const totalPresses = totalKeysPressedRef.current;
    const accuracyVal = totalPresses > 0 ? Math.round((totalCorrectKeysRef.current / totalPresses) * 100) : 100;
    
    setStats({
      wpm: isNaN(wpmVal) || wpmVal < 0 ? 0 : wpmVal,
      rawWpm: isNaN(rawWpmVal) || rawWpmVal < 0 ? 0 : rawWpmVal,
      accuracy: accuracyVal,
      correctChars: correct,
      incorrectChars: incorrect,
      extraChars: extra,
      missedChars: untyped,
      mistakes: totalMistakesRef.current,
    });
  }, [words, wordIndex]);

  // Live timer interval
  useEffect(() => {
    if (isStarted && !isFinished) {
      startTimeRef.current = Date.now();
      
      timerRef.current = setInterval(() => {
        setTimeElapsed((prev) => {
          const newElapsed = prev + 1;
          
          // Chart updates
          setChartData((prevData) => {
            // Recalculate stats for the chart entry
            const elapsedMins = newElapsed / 60;
            let correct = 0;
            words.forEach((w) => {
              w.characters.forEach((c) => {
                if (c.status === "correct") correct++;
              });
            });
            const spacesCount = wordIndex;
            const currentWpm = Math.round(((correct + spacesCount) / 5) / elapsedMins) || 0;
            const currentRawWpm = Math.round((totalKeysPressedRef.current / 5) / elapsedMins) || 0;
            
            return [
              ...prevData,
              {
                time: newElapsed,
                wpm: currentWpm,
                raw: currentRawWpm,
                errors: totalMistakesRef.current,
              }
            ];
          });
          
          // Mode specific timer conditions
          if (mode === "time") {
            setTimeLeft((prevTime) => {
              if (prevTime <= 1) {
                finishTest();
                return 0;
              }
              return prevTime - 1;
            });
          }
          
          return newElapsed;
        });
      }, 1000);
    }
    
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isStarted, isFinished, mode, words, wordIndex, finishTest]);

  // Trigger stat recalculation on typing changes
  useEffect(() => {
    if (isStarted) {
      computeStats();
    }
  }, [words, wordIndex, charIndex, isStarted, computeStats]);

  // Main key-listener handler
  const handleKeyDown = useCallback((e) => {
    if (isFinished) return;
    
    const key = e.key;

    // Handle restart shortcut
    if (key === "Tab") {
      e.preventDefault();
      restart();
      return;
    }

    // Ignore modification keys
    if (e.ctrlKey || e.altKey || e.metaKey || key === "Shift" || key === "CapsLock" || key === "Control" || key === "Alt") {
      return;
    }

    // Prevent scrolling with Space
    if (key === " ") {
      e.preventDefault();
    }

    // Start timer on first keystroke
    if (!isStarted) {
      setIsStarted(true);
    }

    // Play synthesized switch noise
    playKeySound(key);

    const updatedWords = [...words];
    const currentWord = updatedWords[wordIndex];
    if (!currentWord) return;

    totalKeysPressedRef.current += 1;

    // --- CASE 1: BACKSPACE ---
    if (key === "Backspace") {
      // Deduct totalKeysPressed (backspace itself is not counted in speed calcs as positive keys)
      totalKeysPressedRef.current -= 2; // Subtract the backspace and the key it deleted
      if (totalKeysPressedRef.current < 0) totalKeysPressedRef.current = 0;
      
      // If inside a word and has extra characters
      if (charIndex > currentWord.characters.length) {
        currentWord.characters.pop();
        setCharIndex((prev) => prev - 1);
        
        // Update correct keys tracker
        if (totalCorrectKeysRef.current > 0) totalCorrectKeysRef.current -= 1;
      } 
      // If typing inside the word characters
      else if (charIndex > 0) {
        const prevCharObj = currentWord.characters[charIndex - 1];
        if (prevCharObj.status === "correct" && totalCorrectKeysRef.current > 0) {
          totalCorrectKeysRef.current -= 1;
        }
        prevCharObj.status = "untyped";
        setCharIndex((prev) => prev - 1);
      } 
      // If at the beginning of the word and we want to go back to the previous word
      else if (charIndex === 0 && wordIndex > 0) {
        const prevWord = updatedWords[wordIndex - 1];
        // Only allow going back if the previous word has mistakes or wasn't perfect
        const hasErrors = prevWord.characters.some(c => c.status === "incorrect" || c.status === "extra" || c.status === "untyped");
        if (hasErrors) {
          setWordIndex(wordIndex - 1);
          // Set char index to the end of the previous word (including extra characters)
          setCharIndex(prevWord.characters.length);
        }
      }
      setWords(updatedWords);
      return;
    }

    // --- CASE 2: SPACEBAR ---
    if (key === " ") {
      // If nothing has been typed in the current word, do nothing
      if (charIndex === 0) {
        totalKeysPressedRef.current -= 1; // Don't count empty spacebar presses
        return;
      }

      // Mark untyped characters in the word as incorrect (missed)
      for (let i = charIndex; i < currentWord.characters.length; i++) {
        currentWord.characters[i].status = "incorrect";
        totalMistakesRef.current += 1;
      }

      // Check if this was the last word
      if (wordIndex === words.length - 1) {
        totalCorrectKeysRef.current += 1; // spacebar counts
        finishTest();
      } else {
        totalCorrectKeysRef.current += 1;
        setWordIndex((prev) => prev + 1);
        setCharIndex(0);
      }
      
      setWords(updatedWords);
      return;
    }

    // --- CASE 3: TYPING CHARACTERS ---
    // If typing characters beyond the word limit (add extra characters)
    if (charIndex >= currentWord.characters.length) {
      // Cap extra characters per word to 8 to prevent infinite layout bloat
      if (currentWord.characters.length < 30) {
        currentWord.characters.push({
          char: key,
          status: "extra",
        });
        setCharIndex((prev) => prev + 1);
        totalMistakesRef.current += 1;
      }
      setWords(updatedWords);
      return;
    }

    // Standard character matching
    const targetCharObj = currentWord.characters[charIndex];
    if (key === targetCharObj.char) {
      targetCharObj.status = "correct";
      totalCorrectKeysRef.current += 1;
    } else {
      targetCharObj.status = "incorrect";
      totalMistakesRef.current += 1;
    }

    // Advance index
    const nextCharIndex = charIndex + 1;
    
    // Check if we typed the last character of the last word
    if (wordIndex === words.length - 1 && nextCharIndex === currentWord.characters.length) {
      finishTest();
    }
    
    setCharIndex(nextCharIndex);
    setWords(updatedWords);
  }, [words, wordIndex, charIndex, isStarted, isFinished, restart, finishTest]);

  // Initial load
  useEffect(() => {
    initializeTest();
  }, [mode, modeValue, currentLanguage, initializeTest]);

  // Active key styling feedback for the visualizer
  const [activeKey, setActiveKey] = useState(null);
  
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        restart();
        return;
      }
      setActiveKey(e.key.toLowerCase());
    };
    const handleGlobalKeyUp = () => {
      setActiveKey(null);
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    window.addEventListener("keyup", handleGlobalKeyUp);
    return () => {
      window.removeEventListener("keydown", handleGlobalKeyDown);
      window.removeEventListener("keyup", handleGlobalKeyUp);
    };
  }, [restart]);

  return {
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
    initializeTest,
  };
};
