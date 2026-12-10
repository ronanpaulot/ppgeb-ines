-- CreateTable
CREATE TABLE "PreRequisitoDisciplina" (
    "id" SERIAL NOT NULL,
    "disciplinaId" INTEGER NOT NULL,
    "preRequisitoId" INTEGER NOT NULL,

    CONSTRAINT "PreRequisitoDisciplina_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PreRequisitoDisciplina_disciplinaId_preRequisitoId_key" ON "PreRequisitoDisciplina"("disciplinaId", "preRequisitoId");

-- AddForeignKey
ALTER TABLE "PreRequisitoDisciplina" ADD CONSTRAINT "PreRequisitoDisciplina_disciplinaId_fkey" FOREIGN KEY ("disciplinaId") REFERENCES "Disciplina"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreRequisitoDisciplina" ADD CONSTRAINT "PreRequisitoDisciplina_preRequisitoId_fkey" FOREIGN KEY ("preRequisitoId") REFERENCES "Disciplina"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
