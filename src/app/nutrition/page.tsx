'use client';

import { useRouter } from 'next/navigation';
import { ChevronLeft, Apple, Flame, AlertOctagon } from 'lucide-react';

export default function NutritionPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden pb-24">
      <header className="px-6 py-6 flex items-center border-b border-white/5 bg-surface/50 backdrop-blur-md sticky top-0 z-50">
        <button onClick={() => router.push('/dashboard')} className="p-2 -ml-2 rounded-full hover:bg-white/5 transition-colors">
          <ChevronLeft className="w-6 h-6 text-foreground" />
        </button>
        <h2 className="ml-2 text-lg font-bold text-foreground flex items-center gap-2">
          <Apple className="w-5 h-5 text-primary" /> Nutrição
        </h2>
      </header>

      <main className="px-6 py-8 space-y-8">
        <div>
          <h1 className="text-3xl font-black text-foreground mb-2">Guia Nutricional</h1>
          <p className="text-foreground/60 text-sm">Engrossando o sangue e os vasos.</p>
        </div>

        <section className="bg-gradient-to-br from-[#1A0B0B] to-[#151D2A] p-6 rounded-3xl border border-red-500/20 shadow-xl">
          <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mb-4">
            <AlertOctagon className="w-6 h-6 text-red-500" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-4">A Lista Vermelha (Pare Imediatamente)</h3>
          <ul className="space-y-3 text-sm text-foreground/80">
            <li><strong className="text-red-400">1. Açúcar Refinado:</strong> Inflama as veias capilares do pênis, entupindo o fluxo.</li>
            <li><strong className="text-red-400">2. Álcool em Excesso:</strong> É um depressor do sistema nervoso. Ele desliga os sinais elétricos que o cérebro manda para manter o pênis ereto.</li>
          </ul>
        </section>

        <section className="bg-surface p-6 rounded-3xl border border-white/5 shadow-xl">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
            <Flame className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-4">Lista Verde (Vasodilatadores do Mercado)</h3>
          <p className="text-sm text-foreground/80 mb-4">
            Não é preciso suplemento caro se você consome os precursores certos de Óxido Nítrico:
          </p>
          <ul className="space-y-3 text-sm text-foreground/80">
            <li><strong className="text-primary">1. Melancia (Parte Branca):</strong> Rica em Citrulina, o maior dilatador de vasos sanguíneos pélvicos.</li>
            <li><strong className="text-primary">2. Beterraba & Espinafre:</strong> Entopem o sangue de nitratos, facilitando a bomba cardíaca na hora H.</li>
            <li><strong className="text-primary">3. Ostras / Sementes de Abóbora:</strong> Altíssima dose de Zinco puro para a produção de Testosterona noturna.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
