'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Play, CheckCircle2, Activity, Shield, Zap, Waves } from 'lucide-react';

interface ExerciseCardProps {
  title: string;
  description: string;
  reps: string;
  imageUrl?: string;
  isCompleted?: boolean;
  onComplete?: () => void;
}

export function ExerciseCard({
  title,
  description,
  reps,
  imageUrl,
  isCompleted = false,
  onComplete,
}: ExerciseCardProps) {
  const getVisual = () => {
    const t = title.toLowerCase();
    if (t.includes('kegel') || t.includes('ponte') || t.includes('impulso')) {
      return (
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }} className="relative">
          <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full"></div>
          <Shield className="w-16 h-16 text-primary relative z-10" />
        </motion.div>
      );
    }
    if (t.includes('rápido') || t.includes('explosivo')) {
      return (
        <motion.div animate={{ scale: [1, 1.3, 1], opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 0.5 }} className="relative">
          <Zap className="w-16 h-16 text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
        </motion.div>
      );
    }
    if (t.includes('respiração') || t.includes('relaxamento') || t.includes('criança')) {
      return (
        <motion.div animate={{ y: [0, -10, 0], opacity: [0.4, 0.8, 0.4] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} className="relative">
          <Waves className="w-16 h-16 text-blue-400 drop-shadow-[0_0_15px_rgba(96,165,250,0.5)]" />
        </motion.div>
      );
    }
    return (
      <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }} className="relative">
        <Activity className="w-16 h-16 text-primary drop-shadow-[0_0_15px_rgba(45,212,191,0.5)]" />
      </motion.div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ scale: 1.02 }}
      className="w-full max-w-sm mx-auto overflow-hidden rounded-3xl bg-surface border border-white/5 shadow-2xl relative"
    >
      <div className="h-40 w-full bg-[#151D2A] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface z-0"></div>
        {getVisual()}
      </div>

      <div className="p-8 pt-4">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-2xl font-black text-foreground mb-1">{title}</h3>
            <p className="text-sm text-primary font-semibold tracking-wide">{reps}</p>
          </div>
        </div>
        
        <p className="text-base text-foreground/80 leading-relaxed mb-8 whitespace-pre-line">
          {description}
        </p>

        <button
          onClick={onComplete}
          disabled={isCompleted}
          className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
            isCompleted 
              ? 'bg-primary/20 text-primary cursor-default' 
              : 'bg-primary text-background hover:bg-primary-hover active:scale-[0.98]'
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="w-5 h-5" />
              Concluído
            </>
          ) : (
            'Marcar como Concluído'
          )}
        </button>
      </div>
    </motion.div>
  );
}
