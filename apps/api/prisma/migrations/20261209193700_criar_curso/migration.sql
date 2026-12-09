-- CreateTable
CREATE TABLE "Curso" (
    "id" SERIAL NOT NULL,
    "siglaGeral" TEXT NOT NULL,
    "tipoCurso" TEXT NOT NULL,
    "nomePrograma" TEXT NOT NULL,
    "siglaPrograma" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "grau" TEXT NOT NULL,
    "turnos" TEXT[],
    "modalidade" TEXT NOT NULL,
    "areaBasica" TEXT NOT NULL,
    "areaAvaliacao" TEXT NOT NULL,
    "departamentoId" INTEGER NOT NULL,

    CONSTRAINT "Curso_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Curso_departamentoId_nome_key" ON "Curso"("departamentoId", "nome");

-- AddForeignKey
ALTER TABLE "Curso" ADD CONSTRAINT "Curso_departamentoId_fkey" FOREIGN KEY ("departamentoId") REFERENCES "Departamento"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
