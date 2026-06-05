'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { createClient } from '@/utils/supabase/client';
import { Loader2 } from 'lucide-react';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError('Credenciais inválidas. Tente novamente.');
        setLoading(false);
      } else {
        router.push('/dashboard');
      }
    } else {
      // Signup flow
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        setError('Erro ao criar conta. A senha deve ter no mínimo 6 caracteres.');
        setLoading(false);
      } else {
        if (data.session) {
          router.push('/dashboard');
        } else {
          // Tenta logar automaticamente caso o SQL Trigger tenha confirmado o email no banco
          const { data: loginData, error: loginError } = await supabase.auth.signInWithPassword({
            email,
            password,
          });

          if (!loginError && loginData.session) {
            router.push('/dashboard');
          } else {
            setError('Conta criada! Por favor, verifique seu email para continuar.');
            setLoading(false);
          }
        }
      }
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm"
      >
        <div className="text-center mb-10">
          <div className="inline-block bg-primary/20 text-primary border border-primary/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            Área Restrita
          </div>
          <h1 className="text-3xl font-black text-foreground mb-2">
            Protocolo
            <br />
            <span className="text-primary">Mariana Barros</span>
          </h1>
          <p className="text-foreground/70 text-sm mt-4 leading-relaxed">
            O fim do vazamento venoso e da dependência de pílulas.<br/>
            <span className="font-bold text-foreground/90">Resgate sua firmeza natural e o controle na cama.</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 bg-surface p-6 rounded-3xl shadow-2xl border border-white/5 relative overflow-hidden">
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }}
              className="p-3 bg-red-500/10 border border-red-500/50 rounded-xl text-red-500 text-sm text-center font-medium"
            >
              {error}
            </motion.div>
          )}
          
          <div className="space-y-1">
            <label className="text-xs font-semibold text-foreground/80 uppercase tracking-wider ml-2">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#151D2A] text-foreground border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              placeholder="seu@email.com"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-foreground/80 uppercase tracking-wider ml-2">Senha</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#151D2A] text-foreground border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-background font-bold rounded-xl py-4 mt-4 hover:bg-primary-hover active:scale-[0.98] transition-all flex justify-center items-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (isLogin ? 'Entrar' : 'Criar Conta')}
          </button>
        </form>
        
        <div className="text-center mt-8 space-y-2">
          <p className="text-sm text-foreground/60">
            {isLogin ? "Ainda não faz parte do protocolo?" : "Já possui acesso?"}
          </p>
          <button 
            onClick={toggleMode}
            type="button"
            className="text-primary font-bold hover:text-primary-hover transition-colors"
          >
            {isLogin ? "Criar sua conta" : "Fazer login"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
