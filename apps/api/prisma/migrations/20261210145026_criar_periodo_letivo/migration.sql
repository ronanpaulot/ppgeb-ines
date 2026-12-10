-- CreateEnum
CREATE TYPE "SituacaoPeriodoLetivo" AS ENUM ('PLANEJADO', 'EM_ANDAMENTO', 'ENCERRADO');

-- CreateTable
CREATE TABLE "PeriodoLetivo" (
    "id" SERIAL NOT NULL,
    "ano" INTEGER NOT NULL,
    "semestre" INTEGER NOT NULL,
    "dataInicio" DATE NOT NULL,
    "dataFim" DATE NOT NULL,
    "inicioMatriculas" DATE NOT NULL,
    "fimMatriculas" DATE NOT NULL,
    "situacao" "SituacaoPeriodoLetivo" NOT NULL DEFAULT 'PLANEJADO',

    CONSTRAINT "PeriodoLetivo_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PeriodoLetivo_ano_semestre_key" ON "PeriodoLetivo"("ano", "semestre");
