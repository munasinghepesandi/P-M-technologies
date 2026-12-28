import { useEffect, useState } from "react";

export const LoadingScreen = ({ onComplete }) => {
  const [text, setText] = useState("");
  const fullText = "Pesandi Munasinghe";

  useEffect(() => {
    let index = 0;
    let finishTimer;
    const interval = setInterval(() => {
      setText(fullText.substring(0, index));
      index++;
      if (index > fullText.length) {
        clearInterval(interval);
        finishTimer = setTimeout(() => onComplete(), 450);
      }
    }, 45);
    return () => {
      clearInterval(interval);
      if (finishTimer) clearTimeout(finishTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#020617]">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(37,99,235,0.28),transparent)]" />

      <div className="relative flex flex-col items-center gap-5 px-4">
        {/* Role badge */}
        <div className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-5 py-1.5 text-[0.7rem] uppercase tracking-[0.28em] text-cyan-300 font-medium">
          Junior Web Developer
        </div>

        {/* Typing name */}
        <div className="text-center text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight section-title">
          <span className="gradient-text">{text}</span>
          <span className="animate-blink ml-1 text-cyan-400 font-light">|</span>
        </div>

        {/* Loading bar */}
        <div className="w-52 overflow-hidden rounded-full bg-white/[0.06] border border-blue-500/20 p-[2px]">
          <div className="h-[3px] w-[45%] rounded-full bg-gradient-to-r from-blue-600 via-indigo-400 to-cyan-400 shadow-[0_0_16px_rgba(56,189,248,0.75)] animate-loading-bar" />
        </div>
      </div>
    </div>
  );
};
