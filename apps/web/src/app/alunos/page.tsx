"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Aluno {
  id: number;
  nome: string;
  matricula: string;
  situacao: string;
  anoIngresso: number;
}

export default function Alunos() {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [nome, setNome] = useState("");
  const [anoIngresso, setAnoIngresso] = useState<number | "">(
    new Date().getFullYear(),
  );
  const [salvando, setSalvando] = useState(false);
  const [mensagemCadastro, setMensagemCadastro] = useState("");

  useEffect(() => {
    async function buscarAlunos() {
      try {
        const resposta = await fetch("http://localhost:3001/api/alunos");

        if (!resposta.ok) {
          throw new Error("Não foi possível consultar os alunos.");
        }

        const resultado: Aluno[] = await resposta.json();
        setAlunos(resultado);
      } catch {
        setErro("Não foi possível carregar a lista de alunos.");
      } finally {
        setCarregando(false);
      }
    }

    buscarAlunos();
  }, []);

  async function cadastrarAluno(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (anoIngresso === "") {
      setMensagemCadastro("Informe o ano de ingresso.");
      return;
    }
    setSalvando(true);
    setMensagemCadastro("");

    try {
      const resposta = await fetch("http://localhost:3001/api/alunos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nome, anoIngresso }),
      });

      if (!resposta.ok) {
        throw new Error("Não foi possível cadastrar o aluno.");
      }

      const novoAluno: Aluno = await resposta.json();

      setAlunos((listaAtual) =>
        [...listaAtual, novoAluno].sort((a, b) => a.nome.localeCompare(b.nome)),
      );

      setNome("");
      setAnoIngresso(new Date().getFullYear());
      setMostrarFormulario(false);
      setMensagemCadastro("Aluno cadastrado com sucesso!");
    } catch {
      setMensagemCadastro("Erro ao cadastrar aluno.");
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Cabeçalho da página */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-slate-500">Gestão acadêmica / Alunos</p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-800">
            Alunos
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Consulte e gerencie os alunos vinculados ao PPGEB.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setMostrarFormulario(!mostrarFormulario)}
          className="rounded-lg bg-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-amber-500"
        >
          {mostrarFormulario ? "Cancelar" : "+ Novo aluno"}
        </button>
      </div>

      {/* Tabela de alunos */}
      {/* Formulário de cadastro */}
      {mostrarFormulario && (
        <section className="rounded-xl border border-amber-200 bg-white p-6 shadow-sm">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-slate-800">
              Cadastrar novo aluno
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Informe os dados iniciais do aluno.
            </p>
          </div>

          <form onSubmit={cadastrarAluno} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="nome"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Nome completo
                </label>
                <input
                  id="nome"
                  type="text"
                  value={nome}
                  onChange={(event) => setNome(event.target.value)}
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                  placeholder="Digite o nome completo"
                />
              </div>

              <div>
                <label
                  htmlFor="anoIngresso"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Ano de ingresso
                </label>
                <input
                  id="anoIngresso"
                  type="number"
                  min="2000"
                  max="2100"
                  value={anoIngresso}
                  onChange={(event) =>
                    setAnoIngresso(
                      event.target.value === ""
                        ? ""
                        : Number(event.target.value),
                    )
                  }
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setMostrarFormulario(false)}
                className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
              >
                Cancelar
              </button>

              <button
                type="submit"
                disabled={salvando}
                className="rounded-lg bg-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-amber-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {salvando ? "Salvando..." : "Cadastrar aluno"}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Mensagem do cadastro */}
      {mensagemCadastro && (
        <div
          role="status"
          className={`rounded-lg border p-4 text-sm ${
            mensagemCadastro.includes("sucesso")
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {mensagemCadastro}
        </div>
      )}

      <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-5">
          <h2 className="text-lg font-semibold text-slate-800">
            Alunos cadastrados
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Relação de alunos registrados no sistema.
          </p>
        </div>

        {carregando && (
          <p className="p-5 text-sm text-slate-500">Carregando alunos...</p>
        )}

        {erro && <p className="p-5 text-sm text-red-600">{erro}</p>}

        {!carregando && !erro && alunos.length === 0 && (
          <p className="p-5 text-sm text-slate-500">Nenhum aluno cadastrado.</p>
        )}

        {!carregando && !erro && alunos.length > 0 && (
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
                    <td className="px-5 py-4 font-medium">
                      <Link
                        href={`/alunos/${aluno.id}`}
                        className="text-slate-800 hover:text-amber-700 hover:underline"
                      >
                        {aluno.nome}
                      </Link>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {aluno.matricula}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {aluno.anoIngresso}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                          aluno.situacao === "Ativo"
                            ? "bg-green-100 text-green-700"
                            : aluno.situacao === "Inativo"
                              ? "bg-slate-100 text-slate-600"
                              : "bg-amber-100 text-amber-800"
                        }`}
                      >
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
