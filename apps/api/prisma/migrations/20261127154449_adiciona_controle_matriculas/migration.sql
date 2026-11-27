-- CreateTable
CREATE TABLE "MatriculaSequencia" (
    "ano" INTEGER NOT NULL,
    "ultimoNumero" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "MatriculaSequencia_pkey" PRIMARY KEY ("ano")
);
