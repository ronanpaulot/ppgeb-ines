-- CreateEnum
CREATE TYPE "SituacaoFrequencia" AS ENUM ('FALTA', 'FALTA_JUSTIFICADA');

-- CreateTable
CREATE TABLE "Frequencia" (
    "id" SERIAL NOT NULL,
    "alunoTurmaId" INTEGER NOT NULL,
    "data" DATE NOT NULL,
    "situacao" "SituacaoFrequencia" NOT NULL,
    "observacao" TEXT,

    CONSTRAINT "Frequencia_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Frequencia_alunoTurmaId_data_key" ON "Frequencia"("alunoTurmaId", "data");

-- AddForeignKey
ALTER TABLE "Frequencia" ADD CONSTRAINT "Frequencia_alunoTurmaId_fkey" FOREIGN KEY ("alunoTurmaId") REFERENCES "AlunoTurma"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
