'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';

const QUESTIONS = [
  {
    title: "Análise de Tônus Muscular",
    question: "Com que frequência você sente que perde a firmeza ao mudar de posição durante a relação?",
    options: [
      { text: "Raramente, é bem estável.", points: 25 },
      { text: "Às vezes, principalmente se eu cansar.", points: 15 },
      { text: "Frequentemente, quase toda vez.", points: 5 },
    ]
  },
  {
    title: "Fluxo Sanguíneo Matinal",
    question: "Como estão suas ereções espontâneas ao acordar (marcador crucial de saúde venosa)?",
    options: [
      { text: "Diárias e fortes.", points: 25 },
      { text: "Inconsistentes, alguns dias sim, outros não.", points: 15 },
      { text: "Raras ou inexistentes.", points: 0 },
    ]
  },
  {
    title: "Bloqueio de Ansiedade",
    question: "Você sente que o nervosismo ou ansiedade 'suga' sua ereção instantaneamente?",
    options: [
      { text: "Não, consigo me manter calmo.", points: 25 },
      { text: "Sim, se eu pensar demais, a firmeza some.", points: 10 },
      { text: "Sim, é o meu maior problema hoje.", points: 0 },
    ]
  },
  {
    title: "Resistência Isométrica",
    question: "Se você tentar contrair o assoalho pélvico (como tentar segurar o xixi) agora, por quanto tempo consegue manter firme?",
    options: [
      { text: "Mais de 10 segundos.", points: 25 },
      { text: "Uns 5 segundos e ele começa a tremer.", points: 10 },
      { text: "Não sei se estou contraindo o músculo certo.", points: 0 },
    ]
  }
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [isCalculating, setIsCalculating] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleAnswer = (points: number) => {
    const newScore = score + points;
    setScore(newScore);
    if (step < QUESTIONS.length - 1) {
      setStep(prev => prev + 1);
    } else {
      finishOnboarding(newScore);
    }
  };

  const finishOnboarding = async (finalScore: number) => {
    setIsCalculating(true);
    
    setTimeout(async () => {
      setIsCalculating(false);
      setShowResult(true);
      
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase.from('user_progress').select('*').eq('user_id', user.id).single();
        if (data) {
          await supabase.from('user_progress').update({ bio_score: finalScore }).eq('user_id', user.id);
        } else {
          await supabase.from('user_progress').insert([{ user_id: user.id, bio_score: finalScore, current_day: 1, completed_days: [] }]);
        }
      }
    }, 3500); // 3.5s for dramatic calculation effect
  };

  const finalize = () => {
    router.push('/dashboard');
  };

  if (showResult) {
    const isCritical = score < 50;
    const isWarning = score >= 50 && score < 80;

    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10 blur-[150px] pointer-events-none" />
        
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }}>
           <div className="w-32 h-32 mx-auto border-4 border-primary/30 rounded-full flex items-center justify-center relative mb-8">
              <div className="absolute inset-0 rounded-full border-t-4 border-primary animate-spin" style={{ animationDuration: '3s' }}></div>
              <span className="text-4xl font-black text-primary">{score}</span>
           </div>
           
           <h1 className="text-3xl font-black text-foreground mb-4">
             Índice de Blindagem: {isCritical ? 'Crítico' : isWarning ? 'Atenção' : 'Aceitável'}
           </h1>
           <p className="text-foreground/70 mb-8 max-w-sm mx-auto leading-relaxed">
             {isCritical 
               ? "Sua musculatura pélvica está operando muito abaixo do potencial máximo. A falta de tônus no músculo PC é a principal causa física da perda de ereção sob pressão."
               : "Você tem um tônus razoável, mas ainda está propenso a falhas de resistência. Precisamos estabilizar esse fluxo sanguíneo."}
           </p>
           
           <div className="bg-[#151D2A] border border-white/10 p-6 rounded-2xl mb-8">
              <h3 className="font-bold text-primary mb-2">Protocolo de Choque</h3>
              <p className="text-sm text-foreground/80">
                A meta dos próximos 30 dias é reativar as vias venosas e levar esse índice para <strong className="text-white">95/100</strong>.
              </p>
           </div>

           <button onClick={finalize} className="w-full bg-primary text-background font-bold py-4 rounded-xl hover:bg-primary-hover active:scale-[0.98] transition-all">
             Iniciar Reabilitação Pélvica
           </button>
        </motion.div>
      </div>
    );
  }

  if (isCalculating) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
        <Activity className="w-16 h-16 text-primary animate-pulse mb-6 mx-auto" />
        <h2 className="text-xl font-bold text-foreground animate-pulse">Compilando Dados Clínicos...</h2>
        <p className="text-foreground/50 text-sm mt-2">Avaliando integridade venosa e muscular</p>
      </div>
    );
  }

  const currentQ = QUESTIONS[step];

  return (
    <div className="min-h-screen bg-background flex flex-col p-6 relative">
      <div className="w-full h-1 bg-surface rounded-full mb-12 mt-6 overflow-hidden">
        <motion.div 
          className="h-full bg-primary" 
          initial={{ width: 0 }} 
          animate={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }} 
          transition={{ duration: 0.3 }}
        />
      </div>

      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
         <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className="text-primary text-sm font-bold tracking-widest uppercase mb-3">{currentQ.title}</h3>
              <h1 className="text-2xl font-black text-foreground mb-10 leading-tight">{currentQ.question}</h1>
              
              <div className="space-y-4">
                {currentQ.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleAnswer(opt.points)}
                    className="w-full bg-surface border border-white/5 p-5 rounded-2xl text-left hover:border-primary/50 hover:bg-[#151D2A] transition-all active:scale-[0.98]"
                  >
                    <span className="text-foreground/90 font-medium">{opt.text}</span>
                  </button>
                ))}
              </div>
            </motion.div>
         </AnimatePresence>
      </div>
    </div>
  );
}
