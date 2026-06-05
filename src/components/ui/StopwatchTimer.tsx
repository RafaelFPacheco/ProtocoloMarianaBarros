'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

interface StopwatchTimerProps {
  onStop: (seconds: number) => void;
}

export function StopwatchTimer({ onStop }: StopwatchTimerProps) {
  const [isActive, setIsActive] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const handleStop = () => {
    setIsActive(false);
    onStop(seconds);
  };

  const formatTime = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-48 h-48 mb-8">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="96" cy="96" r="88" className="stroke-white/10" strokeWidth="12" fill="none" />
          <motion.circle
            cx="96" cy="96" r="88"
            className="stroke-red-500" strokeWidth="12" fill="none"
            strokeDasharray="553"
            strokeDashoffset={isActive ? 0 : 553}
            transition={{ duration: 60, ease: "linear", repeat: Infinity }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Flame className={`w-8 h-8 mb-2 ${isActive ? 'text-red-500 animate-pulse' : 'text-white/20'}`} />
          <span className="text-4xl font-black text-white font-mono">{formatTime(seconds)}</span>
        </div>
      </div>

      {!isActive && seconds === 0 ? (
        <button
          onClick={() => setIsActive(true)}
          className="w-full bg-red-600 text-white font-bold py-4 rounded-xl hover:bg-red-500 transition-all shadow-[0_0_20px_rgba(239,68,68,0.3)]"
        >
          Iniciar Teste de Fogo
        </button>
      ) : isActive ? (
        <button
          onClick={handleStop}
          className="w-full bg-[#1A0B0B] border border-red-500/50 text-red-500 font-bold py-4 rounded-xl hover:bg-red-950 transition-all"
        >
          Falhei / Soltei o Músculo
        </button>
      ) : null}
    </div>
  );
}
