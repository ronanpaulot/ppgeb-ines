-- CreateTable
CREATE TABLE "DocenteTurma" (
    "id" SERIAL NOT NULL,
    "turmaId" INTEGER NOT NULL,
    "docenteId" INTEGER NOT NULL,

    CONSTRAINT "DocenteTurma_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "DocenteTurma_turmaId_docenteId_key" ON "DocenteTurma"("turmaId", "docenteId");

-- AddForeignKey
ALTER TABLE "DocenteTurma" ADD CONSTRAINT "DocenteTurma_turmaId_fkey" FOREIGN KEY ("turmaId") REFERENCES "Turma"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocenteTurma" ADD CONSTRAINT "DocenteTurma_docenteId_fkey" FOREIGN KEY ("docenteId") REFERENCES "Docente"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
