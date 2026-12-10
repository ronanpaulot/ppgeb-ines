-- CreateTable
CREATE TABLE "OfertaDisciplina" (
    "id" SERIAL NOT NULL,
    "disciplinaId" INTEGER NOT NULL,
    "periodoLetivoId" INTEGER NOT NULL,

    CONSTRAINT "OfertaDisciplina_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "OfertaDisciplina_disciplinaId_periodoLetivoId_key" ON "OfertaDisciplina"("disciplinaId", "periodoLetivoId");

-- AddForeignKey
ALTER TABLE "OfertaDisciplina" ADD CONSTRAINT "OfertaDisciplina_disciplinaId_fkey" FOREIGN KEY ("disciplinaId") REFERENCES "Disciplina"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OfertaDisciplina" ADD CONSTRAINT "OfertaDisciplina_periodoLetivoId_fkey" FOREIGN KEY ("periodoLetivoId") REFERENCES "PeriodoLetivo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
