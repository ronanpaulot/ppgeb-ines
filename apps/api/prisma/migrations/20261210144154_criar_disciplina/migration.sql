-- CreateTable
CREATE TABLE "Disciplina" (
    "id" SERIAL NOT NULL,
    "codigo" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "ementa" TEXT,
    "cargaHoraria" INTEGER NOT NULL,
    "creditos" INTEGER NOT NULL,
    "cursoId" INTEGER NOT NULL,
    "linhaPesquisaId" INTEGER,

    CONSTRAINT "Disciplina_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Disciplina_cursoId_codigo_key" ON "Disciplina"("cursoId", "codigo");

-- CreateIndex
CREATE UNIQUE INDEX "Disciplina_cursoId_nome_key" ON "Disciplina"("cursoId", "nome");

-- AddForeignKey
ALTER TABLE "Disciplina" ADD CONSTRAINT "Disciplina_cursoId_fkey" FOREIGN KEY ("cursoId") REFERENCES "Curso"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Disciplina" ADD CONSTRAINT "Disciplina_linhaPesquisaId_fkey" FOREIGN KEY ("linhaPesquisaId") REFERENCES "LinhaPesquisa"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
