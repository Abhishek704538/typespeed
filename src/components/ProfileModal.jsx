import React, { useState, useEffect } from "react";
import { X, User, BarChart2, ShieldAlert, Key, LogIn, Database, Trash2, Calendar, Award } from "lucide-react";

export default function ProfileModal({ isOpen, onClose }) {
  const [isLoginView, setIsLoginView] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userProfile, setUserProfile] = useState({ name: "guest_typist", email: "" });
  const [history, setHistory] = useState([]);
  
  // Load history from local storage on mount
  useEffect(() => {
    const loadedHistory = localStorage.getItem("typing_history");
    if (loadedHistory) {
      try {
        setHistory(JSON.parse(loadedHistory).reverse()); // newest first
      } catch (e) {
        console.error("Error loading history", e);
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Calculate statistics from local storage history
  const totalTests = history.length;
  const topWpm = totalTests > 0 ? Math.max(...history.map((h) => h.wpm)) : 0;
  const avgWpm = totalTests > 0 ? Math.round(history.reduce((acc, curr) => acc + curr.wpm, 0) / totalTests) : 0;
  const avgAccuracy = totalTests > 0 ? Math.round(history.reduce((acc, curr) => acc + curr.accuracy, 0) / totalTests) : 100;

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      setIsLoggedIn(true);
      setUserProfile({
        name: email.split("@")[0],
        email: email
      });
      // Mock login state storage
      localStorage.setItem("typing_user", JSON.stringify({ name: email.split("@")[0], email }));
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserProfile({ name: "guest_typist", email: "" });
    localStorage.removeItem("typing_user");
  };

  const handleClearHistory = () => {
    if (window.confirm("Are you sure you want to delete all typing results? This cannot be undone.")) {
      localStorage.removeItem("typing_history");
      setHistory([]);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 select-none animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-bg-dark border border-white/5 rounded-3xl overflow-hidden shadow-2xl glass-panel animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
          <h2 className="text-lg font-bold font-mono text-text-correct flex items-center gap-2">
            <User className="w-5 h-5 text-accent-yellow" />
            <span>Profile & Analytics</span>
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-text-correct transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-5 gap-6 max-h-[75vh] overflow-y-auto">
          {/* Left Column: Account Login or Status */}
          <div className="md:col-span-2 border-r border-white/5 md:pr-6 flex flex-col justify-between min-h-[300px]">
            {!isLoggedIn ? (
              <form onSubmit={handleLogin} className="flex flex-col gap-4">
                <div className="text-center md:text-left mb-2">
                  <h3 className="text-sm font-semibold font-mono text-gray-400">
                    {isLoginView ? "Sign In" : "Register Account"}
                  </h3>
                  <p className="text-[10px] text-gray-500 mt-1 leading-normal font-sans">
                    Synchronize your stats, leaderboard results, and history with Firebase Cloud.
                  </p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono font-semibold">Email</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="user@example.com"
                    className="p-2.5 bg-bg-darker/60 border border-white/5 rounded-xl text-text-correct text-xs font-mono focus:outline-none focus:border-accent-yellow/40"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono font-semibold">Password</span>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="p-2.5 bg-bg-darker/60 border border-white/5 rounded-xl text-text-correct text-xs font-mono focus:outline-none focus:border-accent-yellow/40"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-accent-yellow hover:scale-[1.02] active:scale-[0.98] text-bg-dark font-bold text-xs rounded-xl transition-all cursor-pointer font-mono mt-2"
                >
                  {isLoginView ? "Log In" : "Create Account"}
                </button>

                <div className="text-center mt-2">
                  <button
                    type="button"
                    onClick={() => setIsLoginView(!isLoginView)}
                    className="text-[10px] text-gray-500 hover:text-accent-yellow transition-colors font-mono cursor-pointer underline"
                  >
                    {isLoginView ? "Don't have an account? Sign up" : "Already have an account? Login"}
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex flex-col h-full justify-between gap-6">
                <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3">
                  <div className="w-16 h-16 rounded-full bg-accent-yellow/10 border border-accent-yellow/20 flex items-center justify-center">
                    <User className="w-8 h-8 text-accent-yellow" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold font-mono text-text-correct">
                      {userProfile.name}
                    </h3>
                    <span className="text-[10px] text-gray-500 font-mono">
                      {userProfile.email}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-green-500/10 text-green-400 border border-green-500/20 text-[9px] font-semibold uppercase tracking-wider font-mono">
                    Cloud Synced
                  </span>
                </div>

                <button
                  onClick={handleLogout}
                  className="w-full py-2 bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 text-text-wrong font-semibold text-xs rounded-xl transition-all cursor-pointer font-mono"
                >
                  Logout Account
                </button>
              </div>
            )}
            
            {/* Disclaimer block */}
            <div className="mt-6 p-3 rounded-xl border border-white/5 bg-bg-darker/20 flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
              <p className="text-[9px] text-gray-500 leading-normal">
                By default, typing speed runs in offline storage mode. Your credentials here simulate the Firebase integration.
              </p>
            </div>
          </div>

          {/* Right Column: Statistics & Practice History */}
          <div className="md:col-span-3 flex flex-col gap-6">
            
            {/* Stat panels */}
            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider font-mono mb-3 flex items-center gap-1.5">
                <BarChart2 className="w-4 h-4 text-accent-yellow" />
                <span>Typist Achievements</span>
              </h3>
              
              <div className="grid grid-cols-3 gap-3 font-mono">
                <div className="p-3 bg-bg-darker/40 border border-white/5 rounded-xl text-center">
                  <span className="text-[9px] text-gray-500 block font-semibold">TOP SPEED</span>
                  <span className="text-xl font-bold text-accent-yellow mt-0.5 block">{topWpm} <span className="text-[10px] text-gray-400 font-normal">WPM</span></span>
                </div>
                <div className="p-3 bg-bg-darker/40 border border-white/5 rounded-xl text-center">
                  <span className="text-[9px] text-gray-500 block font-semibold">AVERAGE</span>
                  <span className="text-xl font-bold text-text-correct mt-0.5 block">{avgWpm} <span className="text-[10px] text-gray-400 font-normal">WPM</span></span>
                </div>
                <div className="p-3 bg-bg-darker/40 border border-white/5 rounded-xl text-center">
                  <span className="text-[9px] text-gray-500 block font-semibold">TESTS RUN</span>
                  <span className="text-xl font-bold text-text-correct mt-0.5 block">{totalTests}</span>
                </div>
              </div>
            </div>

            {/* Test History List */}
            <div className="flex-grow flex flex-col min-h-[180px]">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-accent-yellow" />
                  <span>Practice Log</span>
                </h3>
                {totalTests > 0 && (
                  <button
                    onClick={handleClearHistory}
                    className="flex items-center gap-1 text-[9px] text-gray-500 hover:text-text-wrong transition-colors font-mono cursor-pointer border border-white/5 bg-white/5 px-2 py-1 rounded"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear Log</span>
                  </button>
                )}
              </div>

              <div className="bg-bg-darker/30 border border-white/5 rounded-xl overflow-hidden flex-grow max-h-[160px] overflow-y-auto">
                {totalTests > 0 ? (
                  <table className="w-full text-[11px] font-mono text-left border-collapse">
                    <thead>
                      <tr className="bg-bg-darker/60 border-b border-white/5 text-gray-500 text-[9px] uppercase font-semibold">
                        <th className="p-2 pl-3">Date</th>
                        <th className="p-2">Mode</th>
                        <th className="p-2">Speed</th>
                        <th className="p-2">Acc</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {history.slice(0, 15).map((log, idx) => (
                        <tr key={idx} className="hover:bg-white/5 transition-colors">
                          <td className="p-2 pl-3 text-gray-500 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            <span>{new Date(log.date).toLocaleDateString(undefined, {month: 'short', day: 'numeric'})}</span>
                          </td>
                          <td className="p-2 text-gray-400 capitalize">{log.mode}</td>
                          <td className="p-2 text-accent-yellow font-bold">{log.wpm} WPM</td>
                          <td className="p-2 text-text-correct">{log.accuracy}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="flex flex-col items-center justify-center h-[120px] text-gray-500 text-center p-4">
                    <Award className="w-8 h-8 text-gray-600 mb-1" />
                    <p className="text-[10px] leading-normal font-sans">
                      No typing sessions recorded yet. Start practicing to save historical graphs!
                    </p>
                  </div>
                )}
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
