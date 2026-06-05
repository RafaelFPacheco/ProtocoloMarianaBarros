'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, X } from 'lucide-react';
import { ExerciseCard } from '@/components/ui/ExerciseCard';
import { CountdownTimer } from '@/components/ui/CountdownTimer';
import { StopwatchTimer } from '@/components/ui/StopwatchTimer';
import { createClient } from '@/utils/supabase/client';

// Define the 3 distinct training days
const ROUTINES = {
  1: [
    {
      id: 11,
      title: 'Borboletinha',
      description: '1. Sente-se no chão, junte a sola dos pés e traga os calcanhares o mais perto possível da pelve.\n2. Segure os pés com as mãos, mantendo a coluna totalmente ereta e o peito aberto.\n3. Faça movimentos suaves e rítmicos com os joelhos para cima e para baixo, como bater asas.\n\n🔥 Foco Prático: Destravar a região da virilha. Uma base pélvica tensa estrangula a circulação. Isso aqui abre caminho para o sangue fluir forte na hora H.',
      reps: '3 séries de 15 repetições',
    },
    {
      id: 12,
      title: 'Ponte Pélvica',
      description: '1. Deite-se de costas, dobre os joelhos e apoie os pés no chão na largura dos quadris.\n2. Inspire profundamente. Ao expirar, contraia os glúteos e eleve o quadril em direção ao teto.\n3. No topo do movimento, faça uma forte contração do assoalho pélvico (como se estivesse segurando a urina) por 2 segundos.\n4. Desça o quadril lentamente enquanto relaxa completamente.\n\n🔥 Foco Prático: É aqui que você cria a "trava" contra o vazamento venoso. Esse movimento ensina o corpo a prender o sangue e manter a ereção de pedra.',
      reps: '3 séries de 12 repetições',
    },
    {
      id: 13,
      title: 'Abdominal Diamante',
      description: '1. Deite-se de barriga para cima e junte as solas dos pés, deixando os joelhos caírem para os lados.\n2. Coloque as mãos atrás da cabeça e inspire expandindo o abdômen.\n3. Expire esvaziando o ar, contraia o abdômen puxando o umbigo para dentro e eleve levemente os ombros do chão.\n\n🔥 Foco Prático: Estabilidade. Sem um core forte, sua base pélvica cansa rápido durante a relação. Isso te dá o fôlego e a força que faltam.',
      reps: '3 séries de 10 repetições',
    },
    {
      id: 14,
      title: 'Impulso de Quadril',
      description: '1. Apoie a parte superior das costas em uma superfície estável (como um sofá ou banco).\n2. Mantenha os pés fixos no chão. Desça o quadril controladamente inspirando o ar.\n3. Expire de forma explosiva enquanto empurra o chão com os calcanhares para elevar o quadril.\n4. No topo, mantenha a coluna neutra e contraia fortemente os glúteos para blindar a pelve.\n\n🔥 Foco Prático: Força explosiva. Isso traduz diretamente para o movimento durante o ato, garantindo que você não perca o ritmo nem a firmeza.',
      reps: '3 séries de 12 repetições',
    },
    {
      id: 15,
      title: 'Postura da Criança',
      description: '1. Ajoelhe-se e sente-se sobre os calcanhares, afastando levemente os joelhos.\n2. Deslize as mãos pelo chão até esticar totalmente os braços à frente e apoiar a testa no solo.\n3. Feche os olhos. Concentre-se em respirar fundo, direcionando o ar para a região pélvica e lombar.\n\n🔥 Foco Prático: Reset do sistema. O assoalho pélvico não pode viver contraído, senão ele falha por estresse (ansiedade de performance). Aprenda a relaxar o músculo para poder usá-lo com força total depois.',
      reps: '60 segundos de relaxamento',
      isTimer: true,
    },
  ],
  2: [
    {
      id: 21,
      title: 'Kegel Isométrico',
      description: '1. Sente-se em uma cadeira com a coluna reta e os pés bem apoiados no chão.\n2. Inspire e, ao expirar, contraia os músculos do assoalho pélvico (como se fosse interromper o fluxo de urina).\n3. Segure essa contração com força máxima por 5 segundos.\n4. Relaxe totalmente por 5 segundos antes da próxima repetição.\n\n🔥 Foco Prático: Controle ejaculatório. Dominar essa trava de 5 segundos é o que vai te fazer segurar a vontade quando estiver quase chegando lá. Você no comando.',
      reps: '3 séries de 10 repetições (5s cada)',
    },
    {
      id: 22,
      title: 'Agachamento Sumô',
      description: '1. Fique em pé com as pernas mais afastadas que a largura dos ombros, com as pontas dos pés viradas levemente para fora.\n2. Desça o quadril jogando o peso para os calcanhares, mantendo o peito aberto.\n3. Ao subir, contraia ativamente o assoalho pélvico e os glúteos no topo do movimento.\n\n🔥 Foco Prático: Vaso-dilatação massiva. Esse movimento bombeia testosterona natural e força o sangue para a parte inferior do seu corpo.',
      reps: '3 séries de 12 repetições',
    },
    {
      id: 23,
      title: 'Prancha com Ativação',
      description: '1. Apoie os antebraços e as pontas dos pés no chão, alinhando o corpo como uma prancha reta.\n2. Puxe o umbigo em direção à coluna para ativar o transverso do abdômen.\n3. Faça uma leve contração pélvica enquanto mantém a posição.\n\n🔥 Foco Prático: Resistência na cama. Homens que desistem por cansaço não têm o abdômen alinhado com a pelve. Isso corrige essa falha brutal.',
      reps: '3 séries de 30 segundos',
    },
    {
      id: 24,
      title: 'Respiração Diafragmática',
      description: '1. Deite-se de costas com uma mão sobre o peito e a outra sobre o abdômen.\n2. Inspire profundamente pelo nariz, fazendo a barriga subir (a mão no peito não deve se mover).\n3. Expire lentamente pela boca, sentindo a barriga murchar.\n\n🔥 Foco Prático: Desligar o "modo fuga". Muitos perdem a ereção por pura ansiedade. Esse treino ensina o seu cérebro a relaxar as artérias pélvicas para o sangue não fugir.',
      reps: '60 segundos de concentração',
      isTimer: true,
    },
  ],
  3: [
    {
      id: 31,
      title: 'Ponte Unilateral',
      description: '1. Deite-se de costas na posição de Ponte Pélvica tradicional.\n2. Estenda uma das pernas reta no ar.\n3. Empurre o chão com o calcanhar da perna dobrada, elevando o quadril.\n4. Contraia os glúteos no topo, desça lentamente e depois troque de perna.\n\n🔥 Foco Prático: Corrigir desequilíbrios. Muitas vezes um lado da sua pelve é mais fraco, deixando o fluxo sanguíneo torto. Esse movimento equilibra as travas venosas.',
      reps: '3 séries de 8 repetições (cada perna)',
    },
    {
      id: 32,
      title: 'Kegel Explosivo',
      description: '1. Na posição sentada ou em pé.\n2. Faça contrações pélvicas rápidas e explosivas (piscar a musculatura).\n3. Contraia e solte no intervalo de 1 segundo para cada repetição.\n\n🔥 Foco Prático: Reflexo vascular rápido. Se a ereção começar a cair, este é o movimento exato (piscar o músculo rápido) que bombeia o sangue de volta na mesma hora.',
      reps: '3 séries de 20 pulsos',
    },
    {
      id: 33,
      title: 'Rotação de Tronco',
      description: '1. Deite-se de costas com os braços abertos em cruz e as pernas dobradas a 90 graus no ar.\n2. Deixe as pernas caírem lentamente para um lado sem encostar no chão.\n3. Use o abdômen oblíquo para trazer as pernas de volta ao centro e repita para o outro lado.\n\n🔥 Foco Prático: Destravar nervos comprimidos. A coluna rígida prende os nervos que mandam o sinal de rigidez para o membro. Solte isso e o sinal chega 10x mais rápido.',
      reps: '3 séries de 10 repetições (alternando)',
    },
    {
      id: 34,
      title: 'Alongamento de Glúteo',
      description: '1. Deite-se de costas, dobre o joelho direito e apoie o tornozelo esquerdo sobre a coxa direita (formando um 4).\n2. Puxe a perna direita em direção ao peito com as duas mãos.\n3. Relaxe os ombros no chão e respire fundo.\n\n🔥 Foco Prático: Glúteos tensos esmagam o fluxo sanguíneo pélvico. Esse alongamento tira a pressão da mangueira e permite que a ereção aconteça naturalmente.',
      reps: '60 segundos (30s cada perna)',
      isTimer: true,
    },
  ],
};

export default function RoutinePlayerPage() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const router = useRouter();
  const params = useParams();
  
  // Calculate which routine to show (cycles 1, 2, 3 for any day)
  const rawDay = params.day ? parseInt(params.day as string) : 1;
  const isFireTestDay = rawDay % 7 === 0;

  const exercises = isFireTestDay ? [
    {
      id: 999,
      title: 'Teste de Fogo',
      description: 'Chegou o dia de provar sua evolução.\n\n1. Contraia o músculo pélvico (PC) com força máxima.\n2. Segure a contração o máximo de tempo que conseguir, respirando normalmente.\n3. Quando o músculo tremer e falhar (você soltar a contração), clique no botão abaixo para registrar o seu limite.',
      reps: 'Isometria Máxima',
      isFireTest: true
    }
  ] : ROUTINES[(((rawDay - 1) % 3) + 1) as keyof typeof ROUTINES];

  const currentExercise = exercises[currentStepIndex];
  const isLastStep = currentStepIndex === exercises.length - 1;
  const supabase = createClient();
  const [isSaving, setIsSaving] = useState(false);
  const [isTimerDone, setIsTimerDone] = useState(false);

  const handleFireTestStop = async (seconds: number) => {
    setIsSaving(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase.from('fire_test_logs').insert([{
        user_id: user.id,
        duration_seconds: seconds,
        day_number: rawDay
      }]);
      // Mark day as completed
      const { data: progress } = await supabase.from('user_progress').select('*').eq('user_id', user.id).single();
      if (progress) {
        const updatedDays = Array.from(new Set([...(progress.completed_days || []), rawDay]));
        const nextDay = rawDay >= progress.current_day ? rawDay + 1 : progress.current_day;
        await supabase.from('user_progress').update({ completed_days: updatedDays, current_day: nextDay }).eq('user_id', user.id);
      }
      router.push('/dashboard');
    }
  };

  const handleNext = async () => {
    setIsTimerDone(false); // Reset for next exercise if any
    if (isLastStep) {
      setIsSaving(true);
      // Finish routine - save to database
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: progress } = await supabase
          .from('user_progress')
          .select('*')
          .eq('user_id', user.id)
          .single();
          
        if (progress) {
          // If the day isn't already completed, add it
          const updatedDays = Array.from(new Set([...(progress.completed_days || []), rawDay]));
          // Increment the current day marker only if they completed their current targeted day
          const nextDay = rawDay >= progress.current_day ? rawDay + 1 : progress.current_day;
          
          await supabase.from('user_progress').update({
            completed_days: updatedDays,
            current_day: nextDay
          }).eq('user_id', user.id);

          // Unlock achievements
          const newCompletedCount = updatedDays.length;
          const badgesToUnlock = [];
          if (newCompletedCount >= 1) badgesToUnlock.push('first_step');
          if (newCompletedCount >= 7) badgesToUnlock.push('warrior_7');
          badgesToUnlock.push('ice_veins'); // Finished the timer

          for (const badge of badgesToUnlock) {
             await supabase.from('user_achievements').insert([{ user_id: user.id, achievement_id: badge }]);
          }
        }
      }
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
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="px-6 py-6 flex items-center justify-between border-b border-white/5 bg-surface/50 backdrop-blur-md sticky top-0 z-50">
        <button 
          onClick={handlePrev}
          className={`p-2 -ml-2 rounded-full hover:bg-white/5 transition-colors ${currentStepIndex === 0 ? 'invisible' : ''}`}
        >
          <ChevronLeft className="w-6 h-6 text-foreground" />
        </button>
        
        <div className="flex gap-1.5">
          {exercises.map((_, idx) => (
            <div 
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentStepIndex 
                  ? 'w-6 bg-primary' 
                  : idx < currentStepIndex 
                    ? 'w-1.5 bg-primary/50' 
                    : 'w-1.5 bg-surface'
              }`}
            />
          ))}
        </div>

        <button 
          onClick={() => router.push('/dashboard')}
          className="p-2 -mr-2 rounded-full hover:bg-white/5 transition-colors"
        >
          <X className="w-6 h-6 text-foreground/60" />
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 px-6 py-8 flex flex-col justify-center overflow-hidden relative">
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
              <h2 className="text-primary font-bold text-sm tracking-widest uppercase mb-2">
                Passo {currentStepIndex + 1}
              </h2>
              <h1 className="text-3xl font-black text-foreground">
                {currentExercise.title}
              </h1>
            </div>

            {('isFireTest' in currentExercise && currentExercise.isFireTest) ? (
              <div className="bg-[#1A0B0B] border border-red-500/20 rounded-3xl p-8 shadow-2xl flex flex-col items-center max-w-sm mx-auto w-full relative overflow-hidden">
                <div className="absolute inset-0 bg-red-500/5 blur-xl pointer-events-none"></div>
                <p className="text-left text-white/80 mb-10 text-sm leading-relaxed whitespace-pre-line w-full relative z-10">
                  {currentExercise.description}
                </p>
                <StopwatchTimer onStop={handleFireTestStop} />
              </div>
            ) : ('isTimer' in currentExercise && currentExercise.isTimer) ? (
              <div className="bg-surface border border-white/5 rounded-3xl p-8 shadow-2xl flex flex-col items-center max-w-sm mx-auto w-full">
                {isTimerDone ? (
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex flex-col items-center text-center py-6 w-full"
                  >
                    <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(45,212,191,0.5)]">
                        <svg className="w-8 h-8 text-background" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                    <h3 className="text-2xl font-black text-foreground mb-2">Treino Concluído!</h3>
                    <p className="text-foreground/60 text-sm mb-8">
                      Sua pelve agradece. Você está um passo mais perto do controle absoluto na cama.
                    </p>
                    <button
                      onClick={handleNext}
                      disabled={isSaving}
                      className="w-full bg-primary text-background font-bold py-4 rounded-xl hover:bg-primary-hover active:scale-[0.98] transition-all flex justify-center items-center"
                    >
                      {isSaving ? 'Salvando...' : 'Salvar e Voltar'}
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <p className="text-left text-foreground/80 mb-10 text-sm leading-relaxed whitespace-pre-line w-full">
                      {currentExercise.description}
                    </p>
                    <CountdownTimer 
                      initialSeconds={60} 
                      onComplete={() => setIsTimerDone(true)} 
                    />
                    
                    <button
                      onClick={() => setIsTimerDone(true)}
                      className="w-full mt-8 text-foreground/40 text-sm font-bold uppercase tracking-wider hover:text-foreground/80 transition-colors"
                    >
                      Pular relaxamento e concluir
                    </button>
                  </>
                )}
              </div>
            ) : (
              <ExerciseCard
                title={currentExercise.title}
                description={currentExercise.description}
                reps={currentExercise.reps}
                onComplete={handleNext}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
