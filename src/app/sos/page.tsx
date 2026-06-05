'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, X } from 'lucide-react';
import { ExerciseCard } from '@/components/ui/ExerciseCard';
import { CountdownTimer } from '@/components/ui/CountdownTimer';

const SOS_ROUTINE = [
  {
    id: 901,
    title: 'Bombeamento Rápido',
    description: '1. Fique em pé (se possível) e afaste as pernas.\n2. Faça 30 contrações pélvicas o mais rápido que conseguir.\n3. Não segure a contração, apenas "pisque" o músculo freneticamente.\n\n🔥 Foco Prático: Sangue imediato. Esse movimento aumenta drasticamente o fluxo sanguíneo local em menos de 30 segundos.',
    reps: '30 pulsos explosivos',
  },
  {
    id: 902,
    title: 'Respiração de Combate',
    description: '1. Puxe o ar pelo nariz (4 segundos).\n2. Segure o ar (4 segundos).\n3. Solte o ar pela boca (4 segundos).\n4. Fique sem ar (4 segundos) e repita.\n\n🔥 Foco Prático: Cortar a Ansiedade. Esse é o "Box Breathing" usado por militares. Ele hackeia o sistema nervoso e desliga o "modo pânico" que faz o sangue fugir da pelve.',
    reps: '60 segundos (Box Breathing)',
    isTimer: true,
  }
];

export default function SOSPage() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isTimerDone, setIsTimerDone] = useState(false);
  const router = useRouter();

  const currentExercise = SOS_ROUTINE[currentStepIndex];
  const isLastStep = currentStepIndex === SOS_ROUTINE.length - 1;

  const handleNext = () => {
    setIsTimerDone(false);
    if (isLastStep) {
      router.push('/dashboard');
    } else {
      setDirection(1);
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setDirection(-1);
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0
    })
  };

  return (
    <div className="min-h-screen bg-[#1A0B0B] flex flex-col relative overflow-hidden">
      {/* Red ambient glow */}
      <div className="absolute top-[-20%] left-[-10%] w-[120%] h-[50%] bg-red-500/10 blur-[100px] pointer-events-none" />

      {/* Header */}
      <header className="px-6 py-6 flex items-center justify-between border-b border-red-500/20 bg-black/20 backdrop-blur-md sticky top-0 z-50">
        <button 
          onClick={handlePrev}
          className={`p-2 -ml-2 rounded-full hover:bg-white/5 transition-colors ${currentStepIndex === 0 ? 'invisible' : ''}`}
        >
          <ChevronLeft className="w-6 h-6 text-red-500" />
        </button>
        
        <div className="flex gap-1.5">
          {SOS_ROUTINE.map((_, idx) => (
            <div 
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentStepIndex 
                  ? 'w-6 bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]' 
                  : idx < currentStepIndex 
                    ? 'w-1.5 bg-red-500/50' 
                    : 'w-1.5 bg-red-950'
              }`}
            />
          ))}
        </div>

        <button 
          onClick={() => router.push('/dashboard')}
          className="p-2 -mr-2 rounded-full hover:bg-white/5 transition-colors"
        >
          <X className="w-6 h-6 text-red-500/60" />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 py-8 flex flex-col justify-center relative z-10">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={currentStepIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-full flex-1 flex flex-col justify-center"
          >
            <div className="mb-8 text-center">
              <h2 className="text-red-500 font-bold text-sm tracking-widest uppercase mb-2 flex items-center justify-center gap-2">
                <span className="animate-pulse">⚡</span> AÇÃO RÁPIDA {currentStepIndex + 1}
              </h2>
              <h1 className="text-3xl font-black text-white">
                {currentExercise.title}
              </h1>
            </div>

            {currentExercise.isTimer ? (
              <div className="bg-black/40 border border-red-500/20 rounded-3xl p-8 shadow-2xl flex flex-col items-center max-w-sm mx-auto w-full backdrop-blur-md">
                {isTimerDone ? (
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex flex-col items-center text-center py-6 w-full"
                  >
                    <div className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mb-6">
                      <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(239,68,68,0.5)]">
                        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                    </div>
                    <h3 className="text-2xl font-black text-white mb-2">Sistema Resetado!</h3>
                    <p className="text-white/60 text-sm mb-8">
                      Fluxo sanguíneo no máximo e mente sob controle. Vai pra cima.
                    </p>
                    <button
                      onClick={handleNext}
                      className="w-full bg-red-600 text-white font-bold py-4 rounded-xl hover:bg-red-500 active:scale-[0.98] transition-all flex justify-center items-center shadow-[0_0_20px_rgba(239,68,68,0.3)]"
                    >
                      Voltar ao Dashboard
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <p className="text-left text-white/80 mb-10 text-sm leading-relaxed whitespace-pre-line w-full">
                      {currentExercise.description}
                    </p>
                    <CountdownTimer 
                      initialSeconds={60} 
                      onComplete={() => setIsTimerDone(true)} 
                    />
                    <button
                      onClick={() => setIsTimerDone(true)}
                      className="w-full mt-8 text-red-500/40 text-sm font-bold uppercase tracking-wider hover:text-red-500/80 transition-colors"
                    >
                      Pular timer
                    </button>
                  </>
                )}
              </div>
            ) : (
              // Override Card styles for SOS mode (red theme)
              <div className="w-full max-w-sm mx-auto overflow-hidden rounded-3xl bg-black/40 border border-red-500/20 shadow-2xl relative backdrop-blur-md">
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-black text-white mb-1">{currentExercise.title}</h3>
                      <p className="text-sm text-red-400 font-bold tracking-wide">{currentExercise.reps}</p>
                    </div>
                  </div>
                  <p className="text-base text-white/80 leading-relaxed mb-8 whitespace-pre-line">
                    {currentExercise.description}
                  </p>
                  <button
                    onClick={handleNext}
                    className="w-full bg-red-600 text-white font-bold rounded-xl py-4 hover:bg-red-500 active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(239,68,68,0.3)]"
                  >
                    Concluído
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
