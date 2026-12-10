-- CreateTable
CREATE TABLE "AreaConcentracao" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "cursoId" INTEGER NOT NULL,

    CONSTRAINT "AreaConcentracao_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LinhaPesquisa" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "areaConcentracaoId" INTEGER NOT NULL,

    CONSTRAINT "LinhaPesquisa_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AreaConcentracao_cursoId_nome_key" ON "AreaConcentracao"("cursoId", "nome");

-- CreateIndex
CREATE UNIQUE INDEX "LinhaPesquisa_areaConcentracaoId_nome_key" ON "LinhaPesquisa"("areaConcentracaoId", "nome");

-- AddForeignKey
ALTER TABLE "AreaConcentracao" ADD CONSTRAINT "AreaConcentracao_cursoId_fkey" FOREIGN KEY ("cursoId") REFERENCES "Curso"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LinhaPesquisa" ADD CONSTRAINT "LinhaPesquisa_areaConcentracaoId_fkey" FOREIGN KEY ("areaConcentracaoId") REFERENCES "AreaConcentracao"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
