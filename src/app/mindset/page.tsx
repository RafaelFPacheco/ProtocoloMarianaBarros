'use client';

import { useRouter } from 'next/navigation';
import { ChevronLeft, Brain, Crosshair, ShieldAlert } from 'lucide-react';

export default function MindsetPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden pb-24">
      <header className="px-6 py-6 flex items-center border-b border-white/5 bg-surface/50 backdrop-blur-md sticky top-0 z-50">
        <button onClick={() => router.push('/dashboard')} className="p-2 -ml-2 rounded-full hover:bg-white/5 transition-colors">
          <ChevronLeft className="w-6 h-6 text-foreground" />
        </button>
        <h2 className="ml-2 text-lg font-bold text-foreground flex items-center gap-2">
          <Brain className="w-5 h-5 text-primary" /> Mindset
        </h2>
      </header>

      <main className="px-6 py-8 space-y-8">
        <div>
          <h1 className="text-3xl font-black text-foreground mb-2">Jogo Psicológico</h1>
          <p className="text-foreground/60 text-sm">O que fazer quando as coisas começam a dar errado.</p>
        </div>

        <section className="bg-surface p-6 rounded-3xl border border-white/5 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[50px]"></div>
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4 relative z-10">
            <Crosshair className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-4 relative z-10">Tire o Foco do Problema</h3>
          <p className="text-sm text-foreground/80 leading-relaxed mb-4 relative z-10">
            Quando você percebe que a ereção está diminuindo, a primeira reação é entrar em pânico e ficar olhando ou pensando no pênis. <strong>Isso mata a ereção em 2 segundos</strong> (libera adrenalina).
          </p>
          <p className="text-sm text-foreground/80 leading-relaxed relative z-10">
            Tire o foco. Mude a atenção para a parceira. Volte a focar na respiração (lembra do Box Breathing que você treina no S.O.S?). Feche os olhos, inspire fundo e volte a focar apenas na sensação térmica e no momento.
          </p>
        </section>

        <section className="bg-surface p-6 rounded-3xl border border-white/5 shadow-xl">
          <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center mb-4">
            <ShieldAlert className="w-6 h-6 text-yellow-500" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-4">A Comunicação de Emergência</h3>
          <p className="text-sm text-foreground/80 leading-relaxed mb-4">
            O pior erro é tentar continuar forçando a penetração com meia-bomba. Isso esmaga sua confiança.
          </p>
          <p className="text-sm text-foreground/80 leading-relaxed">
            Se a firmeza cair, mude de posição ou volte para as preliminares voluntariamente antes de falhar completamente. Diga: "Espera, eu quero sentir você de outro jeito agora". Essa pequena pausa de 1 a 2 minutos é o tempo exato que seu cérebro precisa para relaxar a ansiedade e as veias encherem novamente.
          </p>
        </section>
      </main>
    </div>
  );
}
