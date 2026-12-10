-- CreateEnum
CREATE TYPE "SituacaoAlunoTurma" AS ENUM ('MATRICULADO', 'TRANCADO', 'CANCELADO', 'APROVADO', 'REPROVADO');

-- CreateTable
CREATE TABLE "AlunoTurma" (
    "id" SERIAL NOT NULL,
    "alunoId" INTEGER NOT NULL,
    "turmaId" INTEGER NOT NULL,
    "situacao" "SituacaoAlunoTurma" NOT NULL DEFAULT 'MATRICULADO',

    CONSTRAINT "AlunoTurma_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AlunoTurma_alunoId_turmaId_key" ON "AlunoTurma"("alunoId", "turmaId");

-- AddForeignKey
ALTER TABLE "AlunoTurma" ADD CONSTRAINT "AlunoTurma_alunoId_fkey" FOREIGN KEY ("alunoId") REFERENCES "Aluno"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AlunoTurma" ADD CONSTRAINT "AlunoTurma_turmaId_fkey" FOREIGN KEY ("turmaId") REFERENCES "Turma"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
