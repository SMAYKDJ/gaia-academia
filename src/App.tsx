import { useState, useEffect } from 'react';
import { Activity, Users, Database, ArrowRight, ShieldCheck, Plus, Search, Filter, Loader2, CheckCircle2 } from 'lucide-react';
import { supabase } from './lib/supabase';

interface Aluno {
  id: string;
  nome: string;
  plano: string;
  idade: number;
  data_matricula: string;
}

function App() {
  const [dbStatus, setDbStatus] = useState('Desconectado');
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [loading, setLoading] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  // States para o novo aluno
  const [novoNome, setNovoNome] = useState('');
  const [novoPlano, setNovoPlano] = useState('Mensal');
  const [novaIdade, setNovaIdade] = useState('');

  const fetchAlunos = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('alunos')
        .select('*')
        .order('criado_em', { ascending: false });

      if (error) throw error;
      setAlunos(data || []);
      setDbStatus('Conectado');
    } catch (err: any) {
      console.error(err.message);
      setDbStatus('Erro');
    } finally {
      setLoading(false);
    }
  };

  const addAluno = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoNome || !novaIdade) return;

    setIsAdding(true);
    try {
      const { error } = await supabase.from('alunos').insert([
        { nome: novoNome, plano: novoPlano, idade: parseInt(novaIdade) }
      ]);

      if (error) throw error;

      setNovoNome('');
      setNovaIdade('');
      fetchAlunos();
    } catch (err: any) {
      console.error(err.message);
    } finally {
      setIsAdding(false);
    }
  };

  useEffect(() => {
    fetchAlunos();
  }, []);

  const connectDB = async () => {
    setDbStatus('Conectando...');
    fetchAlunos();
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-white selection:bg-emerald-500/30 font-sans">

      {/* Header navigaton */}
      <nav className="fixed w-full z-50 top-0 bg-[#0d1117]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-emerald-300 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Activity className="text-[#0d1117]" size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight">Gaia Academia</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#hero" className="text-sm text-gray-400 hover:text-white transition-colors">Início</a>
            <a href="#dashboard" className="text-sm text-gray-400 hover:text-white transition-colors">Dashboard</a>
            <a href="#features" className="text-sm text-gray-400 hover:text-white transition-colors">Tecnologia</a>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium">
              <div className={`w-2 h-2 rounded-full animate-pulse ${dbStatus === 'Conectado' ? 'bg-emerald-500' : 'bg-red-500'}`} />
              <span className="text-gray-300">DB: {dbStatus}</span>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="hero" className="relative pt-44 pb-20 px-6 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[120px] -z-10" />

          <div className="max-w-7xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-widest mb-8">
              <CheckCircle2 size={14} /> Sistema Operacional Online
            </div>
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]">
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">
                GESTÃO <br />
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                ULTRA-RÁPIDA
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
              Conectamos seu banco de dados Supabase em tempo real para transformar registros de academia em inteligência competitiva.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button
                className="h-16 px-10 rounded-2xl bg-emerald-500 hover:bg-emerald-400 hover:scale-105 active:scale-95 text-[#0d1117] font-bold text-lg transition-all shadow-xl shadow-emerald-500/25 flex items-center gap-3"
                onClick={() => document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Acessar Dashboard <ArrowRight size={20} />
              </button>
              <button
                onClick={connectDB}
                className="h-16 px-10 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 font-bold text-lg transition-all flex items-center gap-3 backdrop-blur-sm"
              >
                Sincronizar Banco <Database size={20} />
              </button>
            </div>
          </div>
        </section>

        {/* Dashboard Live Section */}
        <section id="dashboard" className="py-24 px-6 relative border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
              <div>
                <h2 className="text-4xl font-black mb-3 text-white tracking-tight">Painel de Alunos</h2>
                <p className="text-gray-400 font-light italic">Dados em tempo real extraídos do PostgreSQL</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 min-w-[140px] text-center">
                  <div className="text-xs text-gray-500 uppercase font-bold mb-1">Total Ativos</div>
                  <div className="text-3xl font-black text-emerald-400">{alunos.length}</div>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 min-w-[140px] text-center">
                  <div className="text-xs text-gray-500 uppercase font-bold mb-1">Planos Mensais</div>
                  <div className="text-3xl font-black text-cyan-400">
                    {alunos.filter(a => a.plano === 'Mensal').length}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cadastro Form Card */}
              <div className="lg:col-span-1 p-8 rounded-3xl bg-gradient-to-b from-white/10 to-transparent border border-white/10 backdrop-blur-xl">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Plus className="text-emerald-400" /> Novo Cadastro
                </h3>
                <form onSubmit={addAluno} className="space-y-5">
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Nome Completo</label>
                    <input
                      type="text"
                      value={novoNome}
                      onChange={(e) => setNovoNome(e.target.value)}
                      placeholder="Ex: Pedro Alvares"
                      className="w-full h-12 bg-[#0d1117] border border-white/10 rounded-xl px-4 focus:border-emerald-500 outline-none transition-all placeholder:text-gray-700"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Idade</label>
                      <input
                        type="number"
                        value={novaIdade}
                        onChange={(e) => setNovaIdade(e.target.value)}
                        placeholder="22"
                        className="w-full h-12 bg-[#0d1117] border border-white/10 rounded-xl px-4 focus:border-emerald-500 outline-none transition-all"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Plano</label>
                      <select
                        value={novoPlano}
                        onChange={(e) => setNovoPlano(e.target.value)}
                        title="Selecione o plano do aluno"
                        aria-label="Plano"
                        className="w-full h-12 bg-[#0d1117] border border-white/10 rounded-xl px-3 focus:border-emerald-500 outline-none transition-all"
                      >
                        <option value="Mensal">Mensal</option>
                        <option value="Trimestral">Trimestral</option>
                        <option value="Anual">Anual</option>
                      </select>
                    </div>
                  </div>
                  <button
                    disabled={isAdding}
                    className="w-full h-14 bg-emerald-500 hover:bg-emerald-400 text-[#0d1117] font-bold rounded-xl transition-all shadow-lg shadow-emerald-500/10 flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isAdding ? <Loader2 className="animate-spin" /> : 'Registrar Atleta'}
                  </button>
                </form>
              </div>

              {/* Listagem Card */}
              <div className="lg:col-span-2 rounded-3xl bg-white/5 border border-white/10 overflow-hidden flex flex-col">
                <div className="p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/[0.02]">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input
                      type="text"
                      placeholder="Filtrar alunos..."
                      className="h-10 pl-10 pr-4 bg-[#0d1117] border border-white/10 rounded-full text-sm outline-none focus:border-emerald-500 transition-all w-64"
                    />
                  </div>
                  <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                    <Filter size={16} /> Filtros avançados
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-xs font-bold text-gray-500 uppercase border-b border-white/5">
                        <th className="px-8 py-5">Atleta</th>
                        <th className="px-6 py-5">Plano</th>
                        <th className="px-6 py-5 text-center">Idade</th>
                        <th className="px-6 py-5 text-right">Ação</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {loading ? (
                        <tr>
                          <td colSpan={4} className="px-8 py-20 text-center">
                            <Loader2 className="animate-spin mx-auto mb-4 text-emerald-500" size={32} />
                            <p className="text-gray-500 animate-pulse">Consultando PostgreSQL...</p>
                          </td>
                        </tr>
                      ) : alunos.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="px-8 py-20 text-center text-gray-500">
                            Nenhum aluno cadastrado no banco.
                          </td>
                        </tr>
                      ) : (
                        alunos.map((aluno) => (
                          <tr key={aluno.id} className="hover:bg-white/[0.02] transition-colors group">
                            <td className="px-8 py-5">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold border border-emerald-500/20 group-hover:bg-emerald-500 group-hover:text-[#0d1117] transition-all">
                                  {aluno.nome[0].toUpperCase()}
                                </div>
                                <div>
                                  <div className="font-bold">{aluno.nome}</div>
                                  <div className="text-[10px] text-gray-600 font-mono">{aluno.id.split('-')[0]}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-5">
                              <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${aluno.plano === 'Anual' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' :
                                aluno.plano === 'Trimestral' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' :
                                  'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                }`}>
                                {aluno.plano}
                              </span>
                            </td>
                            <td className="px-6 py-5 text-center font-mono text-emerald-400/80">{aluno.idade}</td>
                            <td className="px-6 py-5 text-right">
                              <button
                                title="Ver detalhes do atleta"
                                aria-label="Ver detalhes"
                                className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-500 hover:text-white"
                              >
                                <ArrowRight size={18} />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Features */}
        <section id="features" className="py-32 px-6 border-t border-white/5 bg-gradient-to-b from-[#121820] to-[#0d1117]">
          <div className="max-w-7xl mx-auto text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black mb-6">Stack Gaia Academia</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Uma infraestrutura desenhada para escala global e performance de baixa latência em cada check-in.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-10 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-all group">
              <div className="w-16 h-16 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-lg shadow-blue-500/10">
                <Users size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Gerenciamento</h3>
              <p className="text-gray-400 leading-relaxed font-light">
                Fluxo de trabalho otimizado para recepção e instrutores. Controle total sobre a vida útil do aluno e retenção proativa.
              </p>
            </div>

            <div className="p-10 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-all group">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-lg shadow-emerald-500/10">
                <Database size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">PostgreSQL + RLS</h3>
              <p className="text-gray-400 leading-relaxed font-light">
                Todos os dados são protegidos por Row Level Security no Supabase. Máxima segurança sem sacrificar a velocidade de consulta.
              </p>
            </div>

            <div className="p-10 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-all group">
              <div className="w-16 h-16 rounded-2xl bg-white/10 text-white flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-lg shadow-white/5">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Vercel Edge</h3>
              <p className="text-gray-400 leading-relaxed font-light">
                Renderização na borda da rede para tempos de resposta sub-100ms em qualquer lugar do mundo. Gaia Academia nunca para.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 bg-[#0d1117]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Activity className="text-emerald-500" size={20} />
            <span className="font-bold text-sm tracking-widest uppercase opacity-50">GAIA ACADEMIA 2026</span>
          </div>
          <p className="text-sm text-gray-600 font-light italic">Desenvolvido com tecnologia de ponta para alta performance.</p>
          <div className="flex gap-8 text-xs text-gray-500 uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-emerald-500 transition-colors">Sistema</a>
            <a href="#" className="hover:text-emerald-500 transition-colors">Privacidade</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
