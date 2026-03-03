-- Crie a tabela de alunos (o App vai tentar ler essa tabela para testar conexão)
CREATE TABLE IF NOT EXISTS alunos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome TEXT NOT NULL,
    plano TEXT,
    idade INTEGER,
    data_matricula TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Ativar RLS (Row Level Security) - Importante para segurança
ALTER TABLE alunos ENABLE ROW LEVEL SECURITY;

-- Permitir leitura pública pros alunos (como é só pra teste de conexão agora, permitimos select de forma anônima)
CREATE POLICY "Permitir leitura pública" ON alunos
    FOR SELECT USING (true);

-- Permitir inserção anônima (Apenas para demonstração e setup inicial)
CREATE POLICY "Permitir inserção anônima" ON alunos
    FOR INSERT WITH CHECK (true);

-- (Opcional) Insira um aluno de teste para ver funcionar logo!
INSERT INTO alunos (nome, plano, idade) VALUES 
('Smayk Treinador', 'Anual', 30),
('João Silva', 'Mensal', 25),
('Maria Santos', 'Trimestral', 28)
ON CONFLICT DO NOTHING;
