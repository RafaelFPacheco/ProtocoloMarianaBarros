'use client';

import { useRouter } from 'next/navigation';
import { ChevronLeft, BookOpen } from 'lucide-react';

export default function LibraryPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden pb-24">
      <header className="px-6 py-6 flex items-center border-b border-white/5 bg-surface/50 backdrop-blur-md sticky top-0 z-50">
        <button 
          onClick={() => router.push('/dashboard')}
          className="p-2 -ml-2 rounded-full hover:bg-white/5 transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-foreground" />
        </button>
        <h2 className="ml-2 text-lg font-bold text-foreground">Biblioteca Médica</h2>
      </header>

      <main className="px-6 py-8 space-y-8">
        <div className="mb-4">
           <h1 className="text-2xl font-black text-foreground mb-2">Acervo de Conhecimento</h1>
           <p className="text-foreground/60 text-sm">Entenda a máquina que você está operando.</p>
        </div>

        <section className="bg-surface p-6 rounded-3xl border border-white/5 shadow-xl">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
            <BookOpen className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-4">Anatomia Pélvica Masculina</h3>
          <p className="text-sm text-foreground/80 leading-relaxed mb-4">
            O assoalho pélvico é uma rede de músculos (principalmente o pubococcígeo ou PC) que se estende do osso púbico até o cóccix. Ele age como uma "cinta" que sustenta os órgãos e controla a válvula que prende o sangue dentro do corpo cavernoso durante a ereção.
          </p>
          <p className="text-sm text-foreground/80 leading-relaxed">
            Se esse músculo for fraco, o sangue entra no pênis, mas "vaza" de volta para o corpo, causando a famosa perda de ereção na hora de mudar de posição ou colocar o preservativo.
          </p>
        </section>

        <section className="bg-surface p-6 rounded-3xl border border-white/5 shadow-xl">
          <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mb-4">
            <BookOpen className="w-6 h-6 text-red-500" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-4">A Química do Estresse</h3>
          <p className="text-sm text-foreground/80 leading-relaxed mb-4">
            Quando você fica ansioso, seu corpo libera adrenalina e cortisol. Estes são hormônios vasoconstritores (eles fecham os vasos sanguíneos).
          </p>
          <p className="text-sm text-foreground/80 leading-relaxed">
            O corpo faz isso porque, em uma situação de perigo (ansiedade), ele precisa redirecionar o sangue da pélvis para o coração e para as pernas para você "correr". É por isso que técnicas de respiração como o Box Breathing (Treino S.O.S) são tão cruciais quanto o fortalecimento físico. Sem relaxamento do sistema nervoso, as veias pélvicas não abrem.
          </p>
        </section>
      </main>
    </div>
  );
}
