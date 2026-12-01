
'use client';

import { useEffect, useState } from 'react';

interface StatusAPI {
  sistema: string;
  status: string;
  mensagem: string;
}

interface Aluno {
  id: number;
  nome: string;
  matricula: string;
  situacao: string;
  anoIngresso: number | null;
}

export default function Home() {
  const [dados, setDados] = useState<StatusAPI | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [erroAlunos, setErroAlunos] = useState('');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [nome, setNome] = useState('');
  const [anoIngresso, setAnoIngresso] = useState(new Date().getFullYear());
  const [salvando, setSalvando] = useState(false);
  const [mensagemCadastro, setMensagemCadastro] = useState('');

  useEffect(() => {
    async function buscarStatus() {
      try {
        const resposta = await fetch('http://localhost:3001/api/status');

        if (!resposta.ok) {
          throw new Error('Não foi possível consultar a API.');
        }

        const resultado: StatusAPI = await resposta.json();
        setDados(resultado);
      } catch {
        setErro('Não foi possível conectar ao backend.');
      } finally {
        setCarregando(false);
      }
    }

    buscarStatus();
  }, []);

  useEffect(() => {
  async function buscarAlunos() {
    try {
      const resposta = await fetch('http://localhost:3001/api/alunos');

      if (!resposta.ok) {
        throw new Error('Não foi possível consultar os alunos.');
      }

      const resultado: Aluno[] = await resposta.json();
      setAlunos(resultado);
    } catch {
      setErroAlunos('Não foi possível carregar a lista de alunos.');
    }
  }

  buscarAlunos();
}, []);

async function cadastrarAluno(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();

  setSalvando(true);
  setMensagemCadastro('');

  try {
    const resposta = await fetch('http://localhost:3001/api/alunos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        nome,
        anoIngresso,
      }),
    });

    if (!resposta.ok) {
      throw new Error('Não foi possível cadastrar o aluno.');
    }

    const novoAluno: Aluno = await resposta.json();

    setAlunos((listaAtual) =>
      [...listaAtual, novoAluno].sort((a, b) =>
        a.nome.localeCompare(b.nome),
      ),
    );

    setNome('');
    setAnoIngresso(new Date().getFullYear());
    setMostrarFormulario(false);
    setMensagemCadastro('Aluno cadastrado com sucesso!');
  } catch {
    setMensagemCadastro('Erro ao cadastrar aluno.');
  } finally {
    setSalvando(false);
  }
}

  // Indicadores do painel
  const totalAlunos = alunos.length;

  const alunosAtivos = alunos.filter(
    (aluno) => aluno.situacao === 'Ativo',
  ).length;

  const alunosInativos = alunos.filter(
    (aluno) => aluno.situacao === 'Inativo',
  ).length;

  const alunosConcluidos = alunos.filter(
    (aluno) => aluno.situacao === 'Concluído',
  ).length;

  return (
  <div className="space-y-8">

    {/* Título da página */}
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm text-slate-500">Visão geral</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-800">
          Painel acadêmico
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Acompanhamento das informações acadêmicas do PPGEB.
        </p>
      </div>
    </div>

    {/* Indicadores */}
    <section>
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
        Indicadores acadêmicos
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total de alunos</p>
          <p className="mt-2 text-3xl font-bold text-slate-800">
            {totalAlunos}
          </p>
          <p className="mt-2 text-xs text-slate-400">Alunos cadastrados</p>
        </div>

        <div className="rounded-xl border border-green-100 bg-green-50/50 p-5 shadow-sm">
          <p className="text-sm text-green-700">Ativos</p>
          <p className="mt-2 text-3xl font-bold text-green-800">
            {alunosAtivos}
          </p>
          <p className="mt-2 text-xs text-green-600">Matrículas ativas</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Inativos</p>
          <p className="mt-2 text-3xl font-bold text-slate-700">
            {alunosInativos}
          </p>
          <p className="mt-2 text-xs text-slate-400">Matrículas inativas</p>
        </div>

        <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-5 shadow-sm">
          <p className="text-sm text-amber-700">Concluídos</p>
          <p className="mt-2 text-3xl font-bold text-amber-800">
            {alunosConcluidos}
          </p>
          <p className="mt-2 text-xs text-amber-600">Alunos que concluíram</p>
        </div>

      </div>
    </section>

    {/* Status da API */}
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-slate-800">Status do sistema</h2>

        {carregando && (
          <span className="text-sm text-slate-500">Consultando...</span>
        )}

        {erro && (
          <span className="text-sm text-red-600">{erro}</span>
        )}

        {dados && (
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
            {dados.status.toUpperCase()}
          </span>
        )}
      </div>

      {dados && (
        <p className="mt-2 text-sm text-slate-500">
          {dados.mensagem}
        </p>
      )}
    </section>

    {/* Área de alunos */}
    <section className="rounded-xl border border-slate-200 bg-white shadow-sm">

      <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">
            Alunos cadastrados
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Consulte e gerencie os registros acadêmicos.
          </p>
        </div>

        {!mostrarFormulario && (
          <button
            onClick={() => {
              setMostrarFormulario(true);
              setMensagemCadastro('');
            }}
            className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition-colors hover:bg-amber-400"
          >
            + Novo aluno
          </button>
        )}
      </div>

      {/* Formulário de cadastro */}
      {mostrarFormulario && (
        <form
          onSubmit={cadastrarAluno}
          className="border-b border-slate-200 bg-slate-50/70 p-5"
        >
          <h3 className="mb-4 font-semibold text-slate-800">
            Cadastrar aluno
          </h3>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Nome completo
              </label>
              <input
                type="text"
                value={nome}
                onChange={(event) => setNome(event.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                placeholder="Digite o nome do aluno"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Ano de ingresso
              </label>
              <input
                type="number"
                value={anoIngresso}
                onChange={(event) => setAnoIngresso(Number(event.target.value))}
                min="2000"
                max="2100"
                required
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
              />
            </div>
          </div>

          <div className="mt-5 flex gap-3">
            <button
              type="submit"
              disabled={salvando}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-400 disabled:opacity-50"
            >
              {salvando ? 'Salvando...' : 'Salvar aluno'}
            </button>

            <button
              type="button"
              onClick={() => setMostrarFormulario(false)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
            >
              Cancelar
            </button>
          </div>
        </form>
      )}

      {mensagemCadastro && (
        <p className="border-b border-slate-100 px-5 py-3 text-sm text-green-700">
          {mensagemCadastro}
        </p>
      )}

      {/* Tabela */}
      {erroAlunos && (
        <p className="p-5 text-sm text-red-600">{erroAlunos}</p>
      )}

      {!erroAlunos && alunos.length === 0 && (
        <p className="p-5 text-sm text-slate-500">
          Nenhum aluno cadastrado.
        </p>
      )}

      {alunos.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Nome</th>
                <th className="px-5 py-4 font-semibold">Matrícula</th>
                <th className="px-5 py-4 font-semibold">Ingresso</th>
                <th className="px-5 py-4 font-semibold">Situação</th>
              </tr>
            </thead>

            <tbody>
              {alunos.map((aluno) => (
                <tr
                  key={aluno.id}
                  className="border-t border-slate-100 transition-colors hover:bg-amber-50/40"
                >
                  <td className="px-5 py-4 font-medium text-slate-800">
                    {aluno.nome}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {aluno.matricula}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {aluno.anoIngresso ?? '—'}
                  </td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                      aluno.situacao === 'Ativo'
                        ? 'bg-green-100 text-green-700'
                        : aluno.situacao === 'Inativo'
                          ? 'bg-slate-100 text-slate-600'
                          : 'bg-amber-100 text-amber-800'
                    }`}>
                      {aluno.situacao}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </section>

  </div>
);

}
