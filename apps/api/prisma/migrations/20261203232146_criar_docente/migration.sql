-- CreateTable
CREATE TABLE "Docente" (
    "id" SERIAL NOT NULL,
    "pessoaId" INTEGER NOT NULL,

    CONSTRAINT "Docente_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Docente_pessoaId_key" ON "Docente"("pessoaId");

-- AddForeignKey
ALTER TABLE "Docente" ADD CONSTRAINT "Docente_pessoaId_fkey" FOREIGN KEY ("pessoaId") REFERENCES "Pessoa"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
