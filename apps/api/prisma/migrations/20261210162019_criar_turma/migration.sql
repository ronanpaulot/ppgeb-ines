-- CreateTable
CREATE TABLE "Turma" (
    "id" SERIAL NOT NULL,
    "codigo" TEXT NOT NULL,
    "ofertaDisciplinaId" INTEGER NOT NULL,

    CONSTRAINT "Turma_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Turma_ofertaDisciplinaId_codigo_key" ON "Turma"("ofertaDisciplinaId", "codigo");

-- AddForeignKey
ALTER TABLE "Turma" ADD CONSTRAINT "Turma_ofertaDisciplinaId_fkey" FOREIGN KEY ("ofertaDisciplinaId") REFERENCES "OfertaDisciplina"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
