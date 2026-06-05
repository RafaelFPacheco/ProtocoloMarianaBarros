'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ChevronLeft, FlaskConical, Zap, ShieldCheck } from 'lucide-react';

export default function ArsenalPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-[30%] bg-primary/10 blur-[120px] pointer-events-none" />

      <header className="px-6 py-6 flex items-center border-b border-white/5 bg-surface/50 backdrop-blur-md sticky top-0 z-50">
        <button 
          onClick={() => router.push('/dashboard')}
          className="p-2 -ml-2 rounded-full hover:bg-white/5 transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-foreground" />
        </button>
        <h2 className="ml-2 text-lg font-bold text-foreground">O Arsenal</h2>
      </header>

      <main className="flex-1 px-6 py-12 flex flex-col items-center justify-center relative z-10 text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 bg-[#151D2A] rounded-full flex items-center justify-center mb-8 border border-white/10 shadow-[0_0_30px_rgba(45,212,191,0.1)] relative"
        >
           <div className="absolute inset-0 rounded-full border border-primary border-t-transparent animate-spin opacity-30"></div>
           <FlaskConical className="w-10 h-10 text-primary" />
        </motion.div>
        
        <h1 className="text-3xl font-black text-foreground mb-4">Combustível Químico</h1>
        <p className="text-foreground/60 leading-relaxed mb-8 max-w-sm">
          A base pélvica está sendo blindada. O próximo passo é maximizar a grossura e a fluidez do sangue usando vasodilatadores naturais.
        </p>

        <div className="bg-surface border border-primary/20 p-6 rounded-3xl w-full max-w-sm relative overflow-hidden">
           <div className="absolute inset-0 bg-primary/5 blur-xl"></div>
           <div className="relative z-10">
              <div className="inline-block bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
                Em Desenvolvimento
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Acesso Restrito: Nível 2</h3>
              <p className="text-sm text-foreground/70 mb-6">
                Estamos finalizando os protocolos de suplementação exclusivos para alunos. Continue focado nos exercícios físicos por enquanto.
              </p>
              
              <div className="flex flex-col gap-3 text-left">
                 <div className="flex items-center gap-3 text-sm text-foreground/80">
                   <Zap className="w-4 h-4 text-primary" /> Protocolos Maca & Tribulus
                 </div>
                 <div className="flex items-center gap-3 text-sm text-foreground/80">
                   <ShieldCheck className="w-4 h-4 text-primary" /> Desintoxicação Venosa
                 </div>
              </div>
           </div>
        </div>
      </main>
    </div>
  );
}
