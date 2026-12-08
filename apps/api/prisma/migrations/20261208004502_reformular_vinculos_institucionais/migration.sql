/*
  Warnings:

  - You are about to drop the column `tipo` on the `VinculoInstitucional` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "VinculoInstitucional" DROP COLUMN "tipo",
ALTER COLUMN "situacao" SET DEFAULT 'Ativo';

-- CreateTable
CREATE TABLE "TipoVinculoInstitucional" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "ativo" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "TipoVinculoInstitucional_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HistoricoTipoVinculo" (
    "id" SERIAL NOT NULL,
    "vinculoId" INTEGER NOT NULL,
    "tipoVinculoId" INTEGER NOT NULL,
    "dataInicio" TIMESTAMP(3) NOT NULL,
    "dataTermino" TIMESTAMP(3),
    "situacao" TEXT NOT NULL DEFAULT 'Ativo',

    CONSTRAINT "HistoricoTipoVinculo_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TipoVinculoInstitucional_nome_key" ON "TipoVinculoInstitucional"("nome");

-- AddForeignKey
ALTER TABLE "HistoricoTipoVinculo" ADD CONSTRAINT "HistoricoTipoVinculo_vinculoId_fkey" FOREIGN KEY ("vinculoId") REFERENCES "VinculoInstitucional"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoricoTipoVinculo" ADD CONSTRAINT "HistoricoTipoVinculo_tipoVinculoId_fkey" FOREIGN KEY ("tipoVinculoId") REFERENCES "TipoVinculoInstitucional"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
