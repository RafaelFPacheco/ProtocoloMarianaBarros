'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, LogOut, TrendingUp, Medal, CheckCircle2, Download, FlaskConical, BookOpen, Info, ShieldCheck, HelpCircle, Apple, Brain, ChevronLeft } from 'lucide-react';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { Skeleton } from '@/components/ui/Skeleton';
import { createClient } from '@/utils/supabase/client';
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { generateCertificate } from '@/utils/generateCertificate';

const BADGES = [
  { id: 'first_step', name: 'Primeiro Passo', desc: 'Iniciou a jornada de blindagem.' },
  { id: 'warrior_7', name: 'Guerreiro', desc: '7 dias de consistência implacável.' },
  { id: 'ice_veins', name: 'Sangue Frio', desc: 'Dominou a respiração tática.' }
];

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [currentDay, setCurrentDay] = useState(1);
  const [completedDays, setCompletedDays] = useState<number[]>([]);
  const [symptoms, setSymptoms] = useState<any[]>([]);
  const [achievements, setAchievements] = useState<string[]>([]);
  const [bioScore, setBioScore] = useState<number | null>(null);
  
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [erectionQuality, setErectionQuality] = useState(3);
  const [anxietyLevel, setAnxietyLevel] = useState(3);
  
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    async function loadData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setLoading(false);
        return;
      }

      // Fetch user progress
      const { data: progData, error: progError } = await supabase
        .from('user_progress')
        .select('*')
        .eq('user_id', user.id)
        .single();
        
      if (progData) {
        if (progData.bio_score == null) {
          router.push('/onboarding');
          return;
        }
        setCurrentDay(progData.current_day);
        setCompletedDays(progData.completed_days || []);
        setBioScore(progData.bio_score);
      } else if (progError && progError.code === 'PGRST116') {
        const { data: newData } = await supabase
          .from('user_progress')
          .insert([{ user_id: user.id, current_day: 1, completed_days: [] }])
          .select()
          .single();
        if (newData) {
          router.push('/onboarding');
          return;
        }
      }

      // Fetch symptoms
      const { data: sympData } = await supabase
        .from('symptom_logs')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: true });
        
      if (sympData) {
        // Format for chart
        const formatted = sympData.map((s, i) => ({
          name: `Dia ${i + 1}`,
          Firmeza: s.erection_quality,
          Ansiedade: s.anxiety_level
        }));
        setSymptoms(formatted);
        
        // Check if logged today (simple logic: compare date strings)
        const todayStr = new Date().toISOString().split('T')[0];
        const hasLoggedToday = sympData.some(s => s.created_at.startsWith(todayStr));
        if (!hasLoggedToday) {
          setShowCheckIn(true);
        }
      } else {
        setShowCheckIn(true); // First time ever
      }

      // Fetch achievements
      const { data: achData } = await supabase
        .from('user_achievements')
        .select('achievement_id')
        .eq('user_id', user.id);
        
      if (achData) {
        setAchievements(achData.map(a => a.achievement_id));
      }
      
      setLoading(false);
    }
    
    setTimeout(() => loadData(), 800);
  }, [supabase, router]);

  const progressPercentage = (completedDays.length / 30) * 100;
  
  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  const handleSaveCheckIn = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase.from('symptom_logs').insert([{
        user_id: user.id,
        erection_quality: erectionQuality,
        anxiety_level: anxietyLevel
      }]);
      
      // Update local chart optimistically
      setSymptoms(prev => [...prev, {
        name: `Dia ${prev.length + 1}`,
        Firmeza: erectionQuality,
        Ansiedade: anxietyLevel
      }]);
    }
    setShowCheckIn(false);
  };

  return (
    <div className="min-h-screen bg-background pb-24 relative">
      {/* Check-In Modal Overlay */}
      <AnimatePresence>
        {showCheckIn && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/90 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              className="bg-surface border border-primary/20 p-8 rounded-3xl w-full max-w-sm shadow-[0_0_50px_rgba(45,212,191,0.1)]"
            >
              <h3 className="text-2xl font-black text-foreground mb-2 text-center">Check-in Diário</h3>
              <p className="text-sm text-foreground/60 text-center mb-8">Para medir sua evolução real.</p>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-foreground mb-3 text-center">
                    Qualidade da Ereção Matinal (1-5)
                  </label>
                  <input type="range" min="1" max="5" value={erectionQuality} onChange={e => setErectionQuality(Number(e.target.value))} className="w-full accent-primary" />
                  <div className="flex justify-between text-xs text-foreground/40 mt-1">
                    <span>Nula</span><span>Rocha</span>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-foreground mb-3 text-center">
                    Nível de Ansiedade (1-5)
                  </label>
                  <input type="range" min="1" max="5" value={anxietyLevel} onChange={e => setAnxietyLevel(Number(e.target.value))} className="w-full accent-red-500" />
                  <div className="flex justify-between text-xs text-foreground/40 mt-1">
                    <span>Calmo</span><span>Pânico</span>
                  </div>
                </div>
              </div>

              <button onClick={handleSaveCheckIn} className="w-full mt-10 bg-primary text-background font-bold py-4 rounded-xl hover:bg-primary-hover active:scale-[0.98] transition-all">
                Salvar Registro
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="px-6 py-8 flex justify-between items-center">
        <div>
          <h2 className="text-sm font-semibold text-primary tracking-wider uppercase">Protocolo</h2>
          <h1 className="text-2xl font-black text-foreground">Mariana Barros</h1>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => router.push('/library')} className="p-2 rounded-full bg-surface text-foreground/60 hover:text-primary transition-colors">
            <BookOpen className="w-5 h-5" />
          </button>
          <button onClick={() => router.push('/arsenal')} className="p-2 rounded-full bg-surface text-foreground/60 hover:text-primary transition-colors relative">
            <FlaskConical className="w-5 h-5" />
            <div className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          </button>
          <button onClick={handleSignOut} className="p-2 rounded-full bg-surface text-foreground/60 hover:text-foreground transition-colors">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="px-6 space-y-8">
        <section className="flex flex-col items-center justify-center bg-surface p-8 rounded-[2rem] shadow-2xl border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-background via-primary to-background opacity-20"></div>
          <h3 className="text-foreground/80 font-medium mb-6 text-center">Sua Jornada de Blindagem Pélvica</h3>
          {loading ? (
            <Skeleton className="w-[160px] h-[160px] rounded-full" />
          ) : (
            <ProgressRing progress={progressPercentage} size={160} strokeWidth={10} />
          )}
          <p className="mt-6 text-sm text-foreground/60">
            Dia <span className="font-bold text-foreground">{currentDay}</span> de 30 rumo ao <span className="text-primary font-bold">Controle Total</span>
          </p>

          {bioScore !== null && (
            <div className="mt-6 w-full flex items-center justify-between bg-[#151D2A] border border-white/10 p-4 rounded-2xl">
              <div>
                <p className="text-xs text-foreground/50 font-bold uppercase tracking-wider mb-1">Índice de Blindagem</p>
                <p className="text-lg font-black text-primary">{bioScore} <span className="text-sm text-foreground/50 font-normal">/ 100</span></p>
              </div>
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/30">
                <ShieldCheck className="w-5 h-5 text-primary" />
              </div>
            </div>
          )}
        </section>

        <button onClick={() => router.push('/sos')} className="w-full bg-[#1A0B0B] border border-red-500/30 hover:bg-red-950 text-red-400 font-bold py-5 rounded-3xl shadow-[0_0_30px_rgba(239,68,68,0.1)] active:scale-[0.98] transition-all flex items-center justify-center gap-3 relative overflow-hidden group">
          <div className="absolute inset-0 bg-red-500/10 opacity-50 blur-xl group-hover:bg-red-500/20 transition-all"></div>
          <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center relative z-10">
            <span className="text-lg">⚡</span>
          </div>
          <span className="relative z-10 uppercase tracking-widest text-sm">S.O.S: Tático de Emergência</span>
        </button>

        <section>
          <h3 className="text-xl font-bold text-foreground mb-4">Próxima Sessão</h3>
          {loading ? (
            <Skeleton className="w-full h-32 rounded-3xl" />
          ) : (
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => router.push(`/routine/${currentDay}`)} className="bg-gradient-to-br from-primary to-[#0D9488] p-6 rounded-3xl shadow-xl shadow-primary/20 cursor-pointer relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
                <Play className="w-24 h-24 text-background" />
              </div>
              <div className="relative z-10">
                <div className="bg-background/20 backdrop-blur-md w-fit px-3 py-1 rounded-full text-xs font-bold text-background mb-3">Dia {currentDay}</div>
                <h4 className="text-2xl font-black text-background mb-1">Treinar Hoje</h4>
                <p className="text-background/80 text-sm font-medium">5 exercícios • ~10 minutos</p>
              </div>
            </motion.div>
          )}
        </section>

        {/* Pílulas Científicas (Horizontal Scroll) */}
        <section className="-mx-6 pl-6">
          <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
            <Info className="w-5 h-5 text-primary" />
            Base Científica
          </h3>
          <div className="flex gap-4 overflow-x-auto pb-4 pr-6 snap-x hide-scrollbar">
            <div className="min-w-[240px] bg-[#151D2A] p-5 rounded-3xl border border-white/5 snap-start shadow-xl">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <span className="text-primary font-bold text-sm">1</span>
              </div>
              <h4 className="font-bold text-foreground mb-2">A Falha do Óxido Nítrico</h4>
              <p className="text-xs text-foreground/60 leading-relaxed">Pílulas azuis dilatam as veias, mas sem o músculo pélvico forte para fechar a "porta", o sangue vaza de volta.</p>
            </div>
            <div className="min-w-[240px] bg-[#151D2A] p-5 rounded-3xl border border-white/5 snap-start shadow-xl">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <span className="text-primary font-bold text-sm">2</span>
              </div>
              <h4 className="font-bold text-foreground mb-2">Anatomia do Pânico</h4>
              <p className="text-xs text-foreground/60 leading-relaxed">A ansiedade ativa o sistema simpático, que ordena as artérias pélvicas a se contraírem em 3 segundos.</p>
            </div>
          </div>
        </section>

        {/* Módulos de Apoio */}
        <section className="mb-10">
          <h3 className="text-lg font-bold text-foreground mb-4">Módulos de Apoio</h3>
          <div className="grid grid-cols-1 gap-4">
            <button onClick={() => router.push('/nutrition')} className="w-full bg-[#151D2A] border border-white/5 p-4 rounded-2xl flex items-center justify-between hover:border-primary/50 transition-all text-left group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Apple className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">Nutrição Prática</h4>
                  <p className="text-xs text-foreground/60">Alimentos vasodilatadores</p>
                </div>
              </div>
              <ChevronLeft className="w-5 h-5 text-foreground/30 rotate-180 group-hover:text-primary transition-colors" />
            </button>
            
            <button onClick={() => router.push('/mindset')} className="w-full bg-[#151D2A] border border-white/5 p-4 rounded-2xl flex items-center justify-between hover:border-primary/50 transition-all text-left group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Brain className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">Mindset e Foco</h4>
                  <p className="text-xs text-foreground/60">Táticas contra ansiedade</p>
                </div>
              </div>
              <ChevronLeft className="w-5 h-5 text-foreground/30 rotate-180 group-hover:text-primary transition-colors" />
            </button>
            
            <button onClick={() => router.push('/faq')} className="w-full bg-[#151D2A] border border-white/5 p-4 rounded-2xl flex items-center justify-between hover:border-primary/50 transition-all text-left group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <HelpCircle className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">Central de Dúvidas</h4>
                  <p className="text-xs text-foreground/60">Respostas médicas rápidas</p>
                </div>
              </div>
              <ChevronLeft className="w-5 h-5 text-foreground/30 rotate-180 group-hover:text-primary transition-colors" />
            </button>
          </div>
        </section>

        {/* Gráfico de Evolução */}
        <section className="bg-surface p-6 rounded-3xl border border-white/5 shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Evolução Real
            </h3>
          </div>
          {symptoms.length > 0 ? (
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={symptoms}>
                  <XAxis dataKey="name" stroke="#ffffff40" fontSize={10} tickMargin={10} />
                  <Tooltip contentStyle={{ backgroundColor: '#1E293B', border: 'none', borderRadius: '12px' }} />
                  <Line type="monotone" dataKey="Firmeza" stroke="#2DD4BF" strokeWidth={3} dot={{ r: 4, fill: '#2DD4BF' }} />
                  <Line type="monotone" dataKey="Ansiedade" stroke="#EF4444" strokeWidth={3} dot={{ r: 4, fill: '#EF4444' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-48 flex items-center justify-center border-2 border-dashed border-white/10 rounded-2xl">
              <p className="text-sm text-foreground/40">Faça seu primeiro check-in amanhã.</p>
            </div>
          )}
        </section>

        {/* Sistema de Conquistas */}
        <section className="bg-surface p-6 rounded-3xl border border-white/5 shadow-xl mb-10">
          <h3 className="text-lg font-bold text-foreground flex items-center gap-2 mb-6">
            <Medal className="w-5 h-5 text-primary" />
            Conquistas
          </h3>
          <div className="space-y-4">
            {BADGES.map((badge) => {
              const unlocked = achievements.includes(badge.id);
              return (
                <div key={badge.id} className={`flex items-center gap-4 p-4 rounded-2xl border ${unlocked ? 'border-primary/30 bg-primary/5' : 'border-white/5 bg-[#151D2A] opacity-50'}`}>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${unlocked ? 'bg-primary/20 text-primary shadow-[0_0_15px_rgba(45,212,191,0.2)]' : 'bg-white/5 text-white/20'}`}>
                    {unlocked ? <CheckCircle2 className="w-6 h-6" /> : <Medal className="w-6 h-6" />}
                  </div>
                  <div>
                    <h4 className={`font-bold ${unlocked ? 'text-foreground' : 'text-foreground/40'}`}>{badge.name}</h4>
                    <p className={`text-xs ${unlocked ? 'text-foreground/70' : 'text-foreground/30'}`}>{badge.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Certificação Oficial */}
        <section className="bg-gradient-to-br from-[#1A0B0B] to-[#151D2A] p-6 rounded-3xl border border-primary/20 shadow-[0_0_30px_rgba(45,212,191,0.05)] mb-10">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Download className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-black text-foreground mb-2">Laudo de Alta Oficial</h3>
            <p className="text-sm text-foreground/70 mb-6">
              Complete os 30 dias de blindagem pélvica para gerar seu certificado em PDF assinado pela Dra. Mariana.
            </p>
            
            {completedDays.length >= 30 ? (
              <button 
                onClick={async () => {
                  const { data: { user } } = await supabase.auth.getUser();
                  const name = user?.email?.split('@')[0] || 'Guerreiro';
                  generateCertificate(name);
                }}
                className="w-full bg-primary text-background font-bold py-4 rounded-xl hover:bg-primary-hover active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(45,212,191,0.3)]"
              >
                Baixar Laudo (PDF)
              </button>
            ) : (
              <div className="w-full bg-surface border border-white/5 py-4 rounded-xl text-foreground/40 font-bold flex items-center justify-center gap-2">
                <span>Faltam {30 - completedDays.length} dias</span>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
