"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

interface Aluno {
  id: number;
  nome: string;
  matricula: string;
  situacao: string;
  anoIngresso: number;
}

export default function AlunoDetalhes() {
  const params = useParams();
  const router = useRouter();
  const id = params.id;

  const [aluno, setAluno] = useState<Aluno | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [editando, setEditando] = useState(false);
  const [salvandoEdicao, setSalvandoEdicao] = useState(false);
  const [nome, setNome] = useState("");
  const [situacao, setSituacao] = useState("");
  const [confirmarExclusao, setConfirmarExclusao] = useState(false);
  const [excluindo, setExcluindo] = useState(false);
  const [erroExclusao, setErroExclusao] = useState("");

  useEffect(() => {
    async function buscarAluno() {
      try {
        const resposta = await fetch(`http://localhost:3001/api/alunos/${id}`);

        if (!resposta.ok) {
          throw new Error("Não foi possível localizar o aluno.");
        }

        const resultado: Aluno = await resposta.json();
        setAluno(resultado);
      } catch {
        setErro("Não foi possível carregar os dados do aluno.");
      } finally {
        setCarregando(false);
      }
    }

    buscarAluno();
  }, [id]);

  function iniciarEdicao() {
    if (!aluno) return;

    setNome(aluno!.nome);
    setSituacao(aluno!.situacao);
    setEditando(true);
  }

  function cancelarEdicao() {
    if (!aluno) return;

    setNome(aluno.nome);
    setSituacao(aluno.situacao);
    setEditando(false);
  }

  async function salvarEdicao() {
    try {
      setErro("");
      setSalvandoEdicao(true);
      const resposta = await fetch(`http://localhost:3001/api/alunos/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome,
          situacao,
        }),
      });

      if (!resposta.ok) {
        throw new Error("Não foi possível atualizar o aluno.");
      }

      const alunoAtualizado: Aluno = await resposta.json();

      setAluno(alunoAtualizado);
      setEditando(false);
    } catch {
      setErro("Não foi possível salvar as alterações.");
    } finally {
      setSalvandoEdicao(false);
    }
  }

  async function excluirAluno() {
    try {
      setExcluindo(true);
      setErroExclusao("");

      const resposta = await fetch(`http://localhost:3001/api/alunos/${id}`, {
        method: "DELETE",
      });

      if (!resposta.ok) {
        throw new Error("Não foi possível excluir o aluno.");
      }

      router.push("/alunos");
    } catch {
      setErroExclusao("Não foi possível excluir o aluno.");
      setExcluindo(false);
    }
  }

  if (carregando) {
    return (
      <p className="text-sm text-slate-500">Carregando dados do aluno...</p>
    );
  }

  if (erro || !aluno) {
    return (
      <div className="rounded-xl border border-red-200 bg-white p-6">
        <h1 className="font-semibold text-red-700">Aluno não encontrado</h1>
        <p className="mt-2 text-sm text-slate-600">
          {erro || "Não existem dados para este aluno."}
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-8">
      {/* Cabeçalho da página */}
      <div>
        <p className="text-sm text-slate-500">
          Gestão acadêmica / Alunos / Detalhes
        </p>

        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-800">
          Detalhes do aluno
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Consulte as informações cadastrais e acadêmicas do aluno.
        </p>
      </div>

      {/* Identificação do aluno */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-500">Identificação</p>
            <h2 className="mt-1 text-xl font-semibold text-slate-800">
              {aluno.nome}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Matrícula: {aluno.matricula}
            </p>
          </div>

          <span className="inline-flex w-fit items-center rounded-full bg-green-50 px-3 py-1 text-sm font-medium text-green-700">
            {aluno.situacao}
          </span>
          {!editando && (
            <div className="flex gap-2">
              <button
                onClick={iniciarEdicao}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Editar aluno
              </button>

              <button
                onClick={() => setConfirmarExclusao(true)}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
              >
                Excluir aluno
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Dados cadastrais */}
      {editando ? (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-semibold text-slate-800">
            Editar dados cadastrais
          </h2>

          <div className="mt-5 space-y-2">
            <label
              htmlFor="nome"
              className="block text-sm font-medium text-slate-700"
            >
              Nome completo
            </label>

            <input
              id="nome"
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="mt-5 space-y-2">
            <label
              htmlFor="situacao"
              className="block text-sm font-medium text-slate-700"
            >
              Situação acadêmica
            </label>

            <select
              id="situacao"
              value={situacao}
              onChange={(e) => setSituacao(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="Ativo">Ativo</option>
              <option value="Inativo">Inativo</option>
              <option value="Concluído">Concluído</option>
            </select>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={cancelarEdicao}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancelar
            </button>

            <button
              type="button"
              onClick={salvarEdicao}
              disabled={salvandoEdicao}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              {salvandoEdicao ? "Salvando..." : "Salvar alterações"}
            </button>
          </div>
        </section>
      ) : (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-semibold text-slate-800">
            Dados cadastrais
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Nome completo
              </p>
              <p className="mt-1 text-sm text-slate-700">{aluno.nome}</p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Matrícula
              </p>
              <p className="mt-1 text-sm text-slate-700">{aluno.matricula}</p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Ano de ingresso
              </p>
              <p className="mt-1 text-sm text-slate-700">{aluno.anoIngresso}</p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Situação acadêmica
              </p>
              <p className="mt-1 text-sm text-slate-700">{aluno.situacao}</p>
            </div>
          </div>
        </section>
      )}

      {confirmarExclusao && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6">
          <h2 className="font-semibold text-red-800">Confirmar exclusão</h2>
          <p className="mt-2 text-sm text-red-700">
            Tem certeza de que deseja excluir este aluno? Esta operação não
            poderá ser desfeita.
          </p>
          {erroExclusao && (
            <p className="mt-3 text-sm font-medium text-red-700">
              {erroExclusao}
            </p>
          )}
          <div className="mt-5 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setConfirmarExclusao(false);
                setErroExclusao("");
              }}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={excluirAluno}
              disabled={excluindo}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              {excluindo ? "Excluindo..." : "Confirmar exclusão"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
