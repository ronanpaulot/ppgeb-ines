
'use client';

import { useEffect, useState } from 'react';

interface StatusAPI {
  sistema: string;
  status: string;
  mensagem: string;
}

export default function Home() {
  const [dados, setDados] = useState<StatusAPI | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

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

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <section className="w-full max-w-lg rounded-xl bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-800">
          PPGEB
        </h1>

        <p className="mt-2 text-slate-500">
          Sistema de Gestão Acadêmica
        </p>

        <div className="mt-8 border-t border-slate-200 pt-6">
          <h2 className="text-lg font-semibold text-slate-700">
            Status do sistema
          </h2>

          {carregando && (
            <p className="mt-3 text-slate-500">
              Consultando servidor...
            </p>
          )}

          {erro && (
            <p className="mt-3 text-red-600">
              {erro}
            </p>
          )}

          {dados && (
            <div className="mt-4 rounded-lg bg-green-50 p-4">
              <p className="font-semibold text-green-700">
                {dados.status.toUpperCase()}
              </p>

              <p className="mt-1 text-sm text-green-700">
                {dados.mensagem}
              </p>

              <p className="mt-3 text-xs text-green-600">
                Sistema: {dados.sistema}
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
