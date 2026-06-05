'use client';

import { useRouter } from 'next/navigation';
import { ChevronLeft, HelpCircle } from 'lucide-react';

export default function FAQPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden pb-24">
      <header className="px-6 py-6 flex items-center border-b border-white/5 bg-surface/50 backdrop-blur-md sticky top-0 z-50">
        <button onClick={() => router.push('/dashboard')} className="p-2 -ml-2 rounded-full hover:bg-white/5 transition-colors">
          <ChevronLeft className="w-6 h-6 text-foreground" />
        </button>
        <h2 className="ml-2 text-lg font-bold text-foreground flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-primary" /> F.A.Q
        </h2>
      </header>

      <main className="px-6 py-8 space-y-6">
        <div>
          <h1 className="text-3xl font-black text-foreground mb-2">Central de Dúvidas</h1>
          <p className="text-foreground/60 text-sm">Respostas médicas para matar sua ansiedade.</p>
        </div>

        <div className="space-y-4 mt-8">
          <div className="bg-surface p-6 rounded-3xl border border-white/5 shadow-xl">
            <h3 className="font-bold text-foreground mb-2">Sinto uma leve dor/desconforto abaixo da barriga. É normal?</h3>
            <p className="text-sm text-foreground/70 leading-relaxed">
              Totalmente normal. O músculo PC está ligado ao transverso do abdômen. Se você foi sedentário a vida toda, esse músculo está atrofiado. O desconforto é o sinal de que ele finalmente está sendo forçado a trabalhar.
            </p>
          </div>

          <div className="bg-surface p-6 rounded-3xl border border-white/5 shadow-xl">
            <h3 className="font-bold text-foreground mb-2">Quanto tempo demora para a ereção não cair mais?</h3>
            <p className="text-sm text-foreground/70 leading-relaxed">
              O sangue responde na mesma semana, mas a hipertrofia muscular (a capacidade de "trancar" a veia sem cansar) demora cerca de 15 a 21 dias para se estabilizar. Não pule os treinos.
            </p>
          </div>

          <div className="bg-surface p-6 rounded-3xl border border-white/5 shadow-xl">
            <h3 className="font-bold text-foreground mb-2">Como sei que estou contraindo o músculo certo?</h3>
            <p className="text-sm text-foreground/70 leading-relaxed">
              Faça o Teste da Interrupção: na próxima vez que for urinar, tente prender o jato no meio. O músculo que você usou para parar o xixi é o exato músculo PC que usamos no Kegel. (Não faça isso sempre, apenas para achar o músculo).
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
