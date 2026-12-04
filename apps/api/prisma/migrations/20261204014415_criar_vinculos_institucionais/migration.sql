-- CreateTable
CREATE TABLE "VinculoInstitucional" (
    "id" SERIAL NOT NULL,
    "tipo" TEXT NOT NULL,
    "instituicaoId" INTEGER NOT NULL,
    "pessoaId" INTEGER NOT NULL,
    "situacao" TEXT NOT NULL,
    "dataInicio" TIMESTAMP(3) NOT NULL,
    "dataTermino" TIMESTAMP(3),

    CONSTRAINT "VinculoInstitucional_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Instituicao" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "sigla" TEXT,

    CONSTRAINT "Instituicao_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Instituicao_nome_key" ON "Instituicao"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "Instituicao_sigla_key" ON "Instituicao"("sigla");

-- AddForeignKey
ALTER TABLE "VinculoInstitucional" ADD CONSTRAINT "VinculoInstitucional_pessoaId_fkey" FOREIGN KEY ("pessoaId") REFERENCES "Pessoa"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VinculoInstitucional" ADD CONSTRAINT "VinculoInstitucional_instituicaoId_fkey" FOREIGN KEY ("instituicaoId") REFERENCES "Instituicao"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
