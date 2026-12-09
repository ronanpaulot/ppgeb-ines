-- CreateTable
CREATE TABLE "Departamento" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "sigla" TEXT NOT NULL,
    "instituicaoId" INTEGER NOT NULL,

    CONSTRAINT "Departamento_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Departamento_instituicaoId_nome_key" ON "Departamento"("instituicaoId", "nome");

-- CreateIndex
CREATE UNIQUE INDEX "Departamento_instituicaoId_sigla_key" ON "Departamento"("instituicaoId", "sigla");

-- AddForeignKey
ALTER TABLE "Departamento" ADD CONSTRAINT "Departamento_instituicaoId_fkey" FOREIGN KEY ("instituicaoId") REFERENCES "Instituicao"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
