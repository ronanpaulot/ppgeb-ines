
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  CalendarDays,
} from 'lucide-react';

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
    const pathname = usePathname();
  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* Cabeçalho institucional */}
      <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6">
        <div>
          <h1 className="text-xl font-bold text-slate-800">
            PPGEB <span className="text-primary">|</span> INES
          </h1>
          <p className="text-xs text-slate-500">
            Sistema de Gestão Acadêmica
          </p>
        </div>

        <div className="text-sm text-slate-500">
          Mestrado Profissional em Educação Bilíngue
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-4rem)]">

        {/* Menu lateral */}
        <aside className="w-60 shrink-0 bg-white border-r border-border p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
            Menu principal
          </p>

          
        <nav className="space-y-1">
        {/* Painel */}
        <Link
            href="/"
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
            pathname === '/'
                ? 'bg-amber-100 text-amber-900 font-semibold'
                : 'text-slate-700 hover:bg-amber-50'
            }`}
        >
            <LayoutDashboard size={18} />
            <span>Painel</span>
        </Link>

        {/* Alunos */}
        <Link
            href="/alunos"
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
            pathname.startsWith('/alunos')
                ? 'bg-amber-100 text-amber-900 font-semibold'
                : 'text-slate-700 hover:bg-amber-50'
            }`}
        >
            <Users size={18} />
            <span>Alunos</span>
        </Link>

        {/* Docentes */}
        <div className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400">
            <GraduationCap size={18} />
            <span>Docentes</span>
        </div>

        {/* Disciplinas */}
        <div className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400">
            <BookOpen size={18} />
            <span>Disciplinas</span>
        </div>

        {/* Turmas */}
        <div className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400">
            <CalendarDays size={18} />
            <span>Turmas</span>
        </div>
        </nav>

        </aside>

        {/* Área de conteúdo */}
        <main className="flex-1 min-w-0 p-6 md:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>

      </div>
    </div>
  );
}
