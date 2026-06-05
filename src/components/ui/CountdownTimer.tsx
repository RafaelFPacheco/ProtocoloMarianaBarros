'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface CountdownTimerProps {
  initialSeconds?: number;
  onComplete?: () => void;
  className?: string;
}

export function CountdownTimer({
  initialSeconds = 60,
  onComplete,
  className = '',
}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (onComplete) onComplete();
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, onComplete]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(initialSeconds);
  };

  const progress = ((initialSeconds - timeLeft) / initialSeconds) * 100;

  // SVG properties
  const size = 160;
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className={`flex flex-col items-center gap-6 ${className}`}>
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90 drop-shadow-lg">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="var(--surface)"
            strokeWidth={strokeWidth}
            fill="transparent"
            className="text-surface"
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="var(--primary)"
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1, ease: 'linear' }}
            strokeLinecap="round"
            className="text-primary drop-shadow-[0_0_12px_rgba(45,212,191,0.6)]"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-black text-foreground tabular-nums">
            {timeLeft}s
          </span>
        </div>
      </div>
      
      <div className="flex gap-4">
        <button
          onClick={toggleTimer}
          className="px-8 py-3 rounded-full font-bold bg-primary text-background hover:bg-primary-hover active:scale-95 transition-transform"
        >
          {isActive ? 'Pausar' : timeLeft === 0 ? 'Concluído' : 'Iniciar'}
        </button>
        <button
          onClick={resetTimer}
          className="px-6 py-3 rounded-full font-bold bg-surface text-foreground hover:bg-opacity-80 active:scale-95 transition-transform"
        >
          Reiniciar
        </button>
      </div>
    </div>
  );
}
