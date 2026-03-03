import { useState } from 'react';
import { Activity, Users, Database, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import { supabase } from './lib/supabase';

function App() {
  const [dbStatus, setDbStatus] = useState('Desconectado');
  const [errorMsg, setErrorMsg] = useState('');

  const connectDB = async () => {
    setDbStatus('Conectando...');
    setErrorMsg('');

    try {
      // Tenta fazer uma requisição simples ao banco para checar o status
      // A tabela 'alunos' precisa existir no seu Supabase
      const { error } = await supabase.from('alunos').select('id').limit(1);

      if (error) {
        if (error.message.includes('fetch') || error.message.includes('URL')) {
          throw new Error("Chaves do Supabase não configuradas no arquivo .env");
        }
        throw error;
      }

      setDbStatus('Conectado');
    } catch (err: any) {
      setDbStatus('Falha na Conexão');
      setErrorMsg(err.message || 'Erro de rede ou banco de dados não encontrado.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-white selection:bg-emerald-500/30">

      {/* Header navigaton */}
      <nav className="fixed w-full z-50 top-0 bg-[#0d1117]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-emerald-300 flex items-center justify-center">
              <Activity className="text-[#0d1117]" size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight">Gaia Academia</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-gray-400 hover:text-white transition-colors">Recursos</a>
            <a href="#dashboard" className="text-sm text-gray-400 hover:text-white transition-colors">Plataforma</a>
            <a href="#database" className="text-sm text-gray-400 hover:text-white transition-colors">Banco de Dados</a>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium">
              <div className={`w-2 h-2 rounded-full ${dbStatus === 'Conectado' ? 'bg-emerald-500' : 'bg-red-500'}`} />
              <span className="text-gray-300">DB: {dbStatus}</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/20 rounded-full blur-[120px] -z-10" />

        <div className="max-w-7xl mx-auto text-center mt-20">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              Gerenciamento Inteligente <br />
            </span>
            para o Futuro Fitness
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            A plataforma definitiva para automatizar operações, analisar dados de retenção e acelerar o crescimento da Gaia Academia usando tecnologias avançadas de banco de dados e nuvem.
          </p>
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                className="h-14 px-8 rounded-full bg-emerald-500 hover:bg-emerald-600 text-[#0d1117] font-semibold text-lg transition-all flex items-center gap-2 disabled:opacity-50"
                onClick={connectDB}
                disabled={dbStatus === 'Conectando...'}
              >
                {dbStatus === 'Conectando...' ? 'Conectando...' : 'Testar Conexão Supabase'} <Database size={20} />
              </button>
              <a href="#dashboard" className="h-14 px-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 font-semibold text-lg transition-all flex items-center gap-2">
                Explorar Painel <ArrowRight size={20} />
              </a>
            </div>

            {errorMsg && (
              <div className="mt-4 flex items-center gap-2 text-sm text-red-500 bg-red-500/10 px-4 py-2 rounded-lg border border-red-500/20 max-w-lg mx-auto">
                <AlertCircle size={16} className="shrink-0" />
                <span className="text-left">{errorMsg}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-6 border-t border-white/5 bg-[#121820]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-4">Arquitetura Escalável</h2>
            <p className="text-gray-400 max-w-xl">Uma solução moderna pronta para o tráfego da academia, hospedada de forma distribuída para máxima velocidade e estabilidade.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col items-start hover:border-emerald-500/50 transition-colors">
              <div className="p-3 rounded-2xl bg-blue-500/20 text-blue-400 mb-6">
                <Users size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Controle de Alunos</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Gerencie check-ins, frequência mensal, mensalidades e acompanhe de perto os alunos que estão em risco de churn com visualização em tempo real.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col items-start hover:border-emerald-500/50 transition-colors">
              <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400 mb-6">
                <Database size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Banco de Dados Relacional</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Integração completa com PostgreSQL provisionado para armazenar milhares de registros de treinos, financeiro e métricas diárias com garantia ACID.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col items-start hover:border-emerald-500/50 transition-colors">
              <div className="p-3 rounded-2xl bg-purple-500/20 text-purple-400 mb-6">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Vercel Deployment</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Aplicação distribuída globalmente na borda usando Vercel. Performance imbatível, CI/CD automatizado e domínio personalizado gaiaacademia.vercel.app.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/10 text-center text-sm text-gray-500">
        <p>© 2026 Gaia Academia. Powered by Vite + React + Edge Network.</p>
      </footer>
    </div>
  );
}

export default App;
